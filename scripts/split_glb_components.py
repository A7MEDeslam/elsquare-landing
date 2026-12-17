#!/usr/bin/env python3
"""Split connected components from a single-mesh GLB into individually materialed parts."""

from __future__ import annotations

import copy
import json
import struct
import sys
from array import array
from collections import defaultdict
from pathlib import Path


def read_glb(path: Path) -> tuple[dict, bytearray]:
    data = path.read_bytes()
    magic, version, declared_length = struct.unpack_from("<4sII", data, 0)
    if magic != b"glTF" or version != 2 or declared_length != len(data):
        raise ValueError("Expected a valid GLB 2.0 file")

    json_length, json_kind = struct.unpack_from("<I4s", data, 12)
    if json_kind != b"JSON":
        raise ValueError("The first GLB chunk is not JSON")
    document = json.loads(data[20 : 20 + json_length])

    bin_header = 20 + json_length
    bin_length, bin_kind = struct.unpack_from("<I4s", data, bin_header)
    if bin_kind != b"BIN\x00":
        raise ValueError("The second GLB chunk is not BIN")
    binary = bytearray(data[bin_header + 8 : bin_header + 8 + bin_length])
    return document, binary


def view_bytes(document: dict, binary: bytearray, accessor: dict) -> tuple[dict, int, int]:
    view = document["bufferViews"][accessor["bufferView"]]
    start = view.get("byteOffset", 0) + accessor.get("byteOffset", 0)
    length = view["byteLength"] - accessor.get("byteOffset", 0)
    return view, start, length


def split_components(document: dict, binary: bytearray) -> tuple[dict, bytearray, int]:
    meshes = document.get("meshes", [])
    if len(meshes) != 1 or len(meshes[0].get("primitives", [])) != 1:
        raise ValueError("This splitter expects one mesh with one primitive")
    if len(document.get("materials", [])) != 1:
        raise ValueError("This splitter expects one source material")
    if len(document.get("buffers", [])) != 1:
        raise ValueError("This splitter expects a single GLB buffer")

    primitive = meshes[0]["primitives"][0]
    if primitive.get("mode", 4) != 4:
        raise ValueError("Only triangle-list primitives are supported")

    accessors = document["accessors"]
    index_accessor = accessors[primitive["indices"]]
    position_accessor = accessors[primitive["attributes"]["POSITION"]]
    uv_accessor = accessors[primitive["attributes"]["TEXCOORD_0"]]
    if index_accessor["componentType"] != 5125 or index_accessor["type"] != "SCALAR":
        raise ValueError("Expected unsigned 32-bit triangle indices")
    if position_accessor["componentType"] != 5126 or position_accessor["type"] != "VEC3":
        raise ValueError("Expected float VEC3 positions")
    if uv_accessor["componentType"] != 5126 or uv_accessor["type"] != "VEC2":
        raise ValueError("Expected float VEC2 texture coordinates")

    index_view, index_start, index_length = view_bytes(document, binary, index_accessor)
    position_view, position_start, position_length = view_bytes(document, binary, position_accessor)
    uv_view, uv_start, uv_length = view_bytes(document, binary, uv_accessor)
    if index_view.get("byteStride") or position_view.get("byteStride") or uv_view.get("byteStride"):
        raise ValueError("Interleaved vertex buffers are not supported")

    indices = array("I")
    indices.frombytes(binary[index_start : index_start + index_length])
    if len(indices) % 3:
        raise ValueError("Index count is not divisible by three")

    vertex_count = position_accessor["count"]
    if uv_accessor["count"] != vertex_count or position_length < vertex_count * 12 or uv_length < vertex_count * 8:
        raise ValueError("Position and UV accessor lengths do not match")

    parent = list(range(vertex_count))
    rank = bytearray(vertex_count)

    def find(vertex: int) -> int:
        while parent[vertex] != vertex:
            parent[vertex] = parent[parent[vertex]]
            vertex = parent[vertex]
        return vertex

    def union(left: int, right: int) -> None:
        left_root, right_root = find(left), find(right)
        if left_root == right_root:
            return
        if rank[left_root] < rank[right_root]:
            left_root, right_root = right_root, left_root
        parent[right_root] = left_root
        if rank[left_root] == rank[right_root]:
            rank[left_root] += 1

    for offset in range(0, len(indices), 3):
        a, b, c = indices[offset : offset + 3]
        union(a, b)
        union(a, c)

    faces_by_root: dict[int, array] = defaultdict(lambda: array("I"))
    for offset in range(0, len(indices), 3):
        a, b, c = indices[offset : offset + 3]
        faces_by_root[find(a)].extend((a, b, c))

    vertices_by_root: dict[int, list[int]] = defaultdict(list)
    for vertex in range(vertex_count):
        vertices_by_root[find(vertex)].append(vertex)

    roots = sorted(faces_by_root, key=lambda root: vertices_by_root[root][0])
    source_positions = bytes(binary[position_start : position_start + vertex_count * 12])
    source_uvs = bytes(binary[uv_start : uv_start + vertex_count * 8])
    remap = array("I", [0]) * vertex_count

    grouped_indices = bytearray()
    grouped_positions = bytearray()
    grouped_uvs = bytearray()
    component_accessors = []

    for root in roots:
        vertices = vertices_by_root[root]
        local_by_old = {old: local for local, old in enumerate(vertices)}
        for old, local in local_by_old.items():
            remap[old] = local

        position_offset = len(grouped_positions)
        uv_offset = len(grouped_uvs)
        index_offset = len(grouped_indices)
        mins = [float("inf")] * 3
        maxs = [float("-inf")] * 3
        uv_mins = [float("inf")] * 2
        uv_maxs = [float("-inf")] * 2

        for old in vertices:
            p_offset = old * 12
            xyz = struct.unpack_from("<fff", source_positions, p_offset)
            grouped_positions.extend(source_positions[p_offset : p_offset + 12])
            for axis in range(3):
                mins[axis] = min(mins[axis], xyz[axis])
                maxs[axis] = max(maxs[axis], xyz[axis])

            uv_offset_old = old * 8
            uv = struct.unpack_from("<ff", source_uvs, uv_offset_old)
            grouped_uvs.extend(source_uvs[uv_offset_old : uv_offset_old + 8])
            for axis in range(2):
                uv_mins[axis] = min(uv_mins[axis], uv[axis])
                uv_maxs[axis] = max(uv_maxs[axis], uv[axis])

        part_indices = array("I", (remap[index] for index in faces_by_root[root]))
        grouped_indices.extend(part_indices.tobytes())
        component_accessors.append({
            "indexOffset": index_offset,
            "indexCount": len(part_indices),
            "indexMax": max(part_indices),
            "positionOffset": position_offset,
            "positionCount": len(vertices),
            "positionMin": mins,
            "positionMax": maxs,
            "uvOffset": uv_offset,
            "uvCount": len(vertices),
            "uvMin": uv_mins,
            "uvMax": uv_maxs,
        })

    if len(grouped_indices) != index_view["byteLength"]:
        raise ValueError("Component indices changed the GLB buffer length")
    if len(grouped_positions) != position_view["byteLength"]:
        raise ValueError("Component positions changed the GLB buffer length")
    if len(grouped_uvs) != uv_view["byteLength"]:
        raise ValueError("Component UVs changed the GLB buffer length")

    binary[index_start : index_start + len(grouped_indices)] = grouped_indices
    binary[position_start : position_start + len(grouped_positions)] = grouped_positions
    binary[uv_start : uv_start + len(grouped_uvs)] = grouped_uvs

    # Keep the original, now-unused accessors internally consistent after index remapping.
    index_accessor["min"], index_accessor["max"] = [0], [max(max(item["indexMax"] for item in component_accessors), 0)]
    document["buffers"][0]["byteLength"] = len(binary)

    material_template = copy.deepcopy(document["materials"][0])
    new_materials = []
    new_meshes = []
    new_nodes = []
    next_accessor = len(accessors)

    for part_number, part in enumerate(component_accessors, start=1):
        name = f"Editable Part {part_number:03d}"
        index_id, position_id, uv_id = next_accessor, next_accessor + 1, next_accessor + 2
        next_accessor += 3
        accessors.extend([
            {
                "bufferView": index_accessor["bufferView"],
                "byteOffset": part["indexOffset"],
                "componentType": 5125,
                "count": part["indexCount"],
                "max": [part["indexMax"]],
                "min": [0],
                "type": "SCALAR",
            },
            {
                "bufferView": position_accessor["bufferView"],
                "byteOffset": part["positionOffset"],
                "componentType": 5126,
                "count": part["positionCount"],
                "max": part["positionMax"],
                "min": part["positionMin"],
                "type": "VEC3",
            },
            {
                "bufferView": uv_accessor["bufferView"],
                "byteOffset": part["uvOffset"],
                "componentType": 5126,
                "count": part["uvCount"],
                "max": part["uvMax"],
                "min": part["uvMin"],
                "type": "VEC2",
            },
        ])

        material = copy.deepcopy(material_template)
        material["name"] = f"{name} Material"
        material_id = len(new_materials)
        new_materials.append(material)
        new_meshes.append({
            "name": name,
            "primitives": [{
                "attributes": {"POSITION": position_id, "TEXCOORD_0": uv_id},
                "indices": index_id,
                "material": material_id,
                "mode": 4,
            }],
        })
        new_nodes.append({
            "name": name,
            "mesh": len(new_meshes) - 1,
            "extras": {"editablePart": part_number, "triangleCount": part["indexCount"] // 3},
        })

    root = copy.deepcopy(document["nodes"][0])
    old_mesh_node = document["nodes"][1]
    transform_keys = ("matrix", "translation", "rotation", "scale", "weights", "skin")
    for node in new_nodes:
        for key in transform_keys:
            if key in old_mesh_node:
                node[key] = copy.deepcopy(old_mesh_node[key])
    root["children"] = list(range(1, len(new_nodes) + 1))
    document["nodes"] = [root] + new_nodes
    document["meshes"] = new_meshes
    document["materials"] = new_materials
    return document, binary, len(component_accessors)


def write_glb(path: Path, document: dict, binary: bytearray) -> None:
    json_bytes = json.dumps(document, separators=(",", ":"), ensure_ascii=False).encode("utf-8")
    json_bytes += b" " * ((-len(json_bytes)) % 4)
    bin_bytes = bytes(binary)
    bin_bytes += b"\x00" * ((-len(bin_bytes)) % 4)
    total_length = 12 + 8 + len(json_bytes) + 8 + len(bin_bytes)
    output = bytearray(struct.pack("<4sII", b"glTF", 2, total_length))
    output.extend(struct.pack("<I4s", len(json_bytes), b"JSON"))
    output.extend(json_bytes)
    output.extend(struct.pack("<I4s", len(bin_bytes), b"BIN\x00"))
    output.extend(bin_bytes)
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_bytes(output)


def main() -> None:
    source = Path(sys.argv[1]) if len(sys.argv) > 1 else Path("public/models/el2-landing-model.glb")
    target = Path(sys.argv[2]) if len(sys.argv) > 2 else Path("public/models/el2-editable-model.glb")
    document, binary = read_glb(source)
    document, binary, parts = split_components(document, binary)
    write_glb(target, document, binary)
    print(f"Wrote {target} with {parts} independently materialed parts ({target.stat().st_size:,} bytes)")


if __name__ == "__main__":
    main()
