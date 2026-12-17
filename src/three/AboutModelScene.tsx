import { Bounds, ContactShadows, Html, OrbitControls, PerspectiveCamera, useGLTF, useProgress } from '@react-three/drei';
import { Canvas, useThree, type ThreeEvent } from '@react-three/fiber';
import { Suspense, useEffect, useMemo, useState } from 'react';
import { Raycaster, Vector2, type Mesh, type MeshStandardMaterial, type Object3D, type Texture } from 'three';

const modelPath = `${import.meta.env.BASE_URL}models/el2-editable-model.glb`;
const editablePartOptions = Array.from({ length: 183 }, (_, index) => `Editable Part ${String(index + 1).padStart(3, '0')}`);

type ModelProps = {
  colors: Record<string, string>;
  onSelectPart: (name: string) => void;
  solidParts: string[];
  selectedPart: string | null;
};

function Model({ colors, onSelectPart, selectedPart, solidParts }: ModelProps) {
  const { scene } = useGLTF(modelPath);
  const { camera, gl } = useThree();
  const raycaster = useMemo(() => new Raycaster(), []);
  const pointer = useMemo(() => new Vector2(), []);
  const originalMaps = useMemo(() => new Map<string, Texture | null>(), []);
  const editableParts = useMemo(() => {
    const clone = scene.clone(true);
    clone.updateMatrixWorld(true);
    const parts: Mesh[] = [];
    clone.traverse((object) => {
      if (!(object as Mesh).isMesh) return;
      const sourceMesh = object as Mesh;
      const part = sourceMesh.clone(false);
      part.name = sourceMesh.name.replaceAll('_', ' ');
      const cloneMaterial = (material: MeshStandardMaterial) => {
        const copy = material.clone();
        originalMaps.set(copy.uuid, copy.map);
        return copy;
      };
      part.material = Array.isArray(sourceMesh.material)
        ? sourceMesh.material.map((material) => cloneMaterial(material as MeshStandardMaterial))
        : cloneMaterial(sourceMesh.material as MeshStandardMaterial);
      part.matrix.copy(sourceMesh.matrixWorld);
      part.matrixAutoUpdate = false;
      parts.push(part);
    });
    return parts;
  }, [scene]);

  useEffect(() => {
    editableParts.forEach((mesh) => {
      const color = colors[mesh.name] ?? '#ffffff';
      const materials = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
      materials.forEach((material) => {
        const standardMaterial = material as MeshStandardMaterial;
        standardMaterial.color.set(color);
        const isSelected = mesh.name === selectedPart;
        standardMaterial.map = solidParts.includes(mesh.name)
          ? null
          : originalMaps.get(standardMaterial.uuid) ?? standardMaterial.map;
        standardMaterial.emissive.set(isSelected ? color : '#000000');
        standardMaterial.emissiveIntensity = isSelected ? 0.28 : 0;
        standardMaterial.needsUpdate = true;
      });
    });
  }, [colors, editableParts, originalMaps, selectedPart, solidParts]);

  useEffect(() => {
    const canvas = gl.domElement;

    let pointerStart: { x: number; y: number } | null = null;
    const handlePointerDown = (event: PointerEvent) => {
      pointerStart = { x: event.clientX, y: event.clientY };
    };
    const handlePointerUp = (event: PointerEvent) => {
      if (!pointerStart || Math.hypot(event.clientX - pointerStart.x, event.clientY - pointerStart.y) > 5) {
        pointerStart = null;
        return;
      }
      pointerStart = null;
      const rect = canvas.getBoundingClientRect();
      pointer.set(
        ((event.clientX - rect.left) / rect.width) * 2 - 1,
        -((event.clientY - rect.top) / rect.height) * 2 + 1,
      );
      camera.updateMatrixWorld(true);
      editableParts.forEach((part) => part.updateMatrixWorld(true));
      raycaster.setFromCamera(pointer, camera);
      const hit = raycaster.intersectObjects(editableParts, false)[0]?.object;
      let part: Object3D | null = hit ?? null;
      while (part && !part.name.startsWith('Editable Part ')) part = part.parent;
      if (part) onSelectPart(part.name);
    };

    canvas.addEventListener('pointerdown', handlePointerDown);
    canvas.addEventListener('pointerup', handlePointerUp);
    return () => {
      canvas.removeEventListener('pointerdown', handlePointerDown);
      canvas.removeEventListener('pointerup', handlePointerUp);
    };
  }, [camera, editableParts, gl, onSelectPart, pointer, raycaster]);

  return (
    <Bounds fit clip observe margin={0.95}>
      <group>
        {editableParts.map((part) => (
          <primitive
            key={part.uuid}
            object={part}
            onClick={(event: ThreeEvent<MouseEvent>) => {
              event.stopPropagation();
              onSelectPart(part.name);
            }}
          />
        ))}
      </group>
    </Bounds>
  );
}

function ModelLoader() {
  const { progress } = useProgress();

  return (
    <Html center>
      <div className="about-model-loading__label" role="status">Loading 3D model {Math.round(progress)}%</div>
    </Html>
  );
}

export function AboutModelScene() {
  const [editorOpen, setEditorOpen] = useState(false);
  const [selectedPart, setSelectedPart] = useState<string | null>(null);
  const [solidParts, setSolidParts] = useState<string[]>(() => {
    try {
      return JSON.parse(window.localStorage.getItem('el2-model-solid-parts') ?? '[]') as string[];
    } catch {
      return [];
    }
  });
  const [colors, setColors] = useState<Record<string, string>>(() => {
    try {
      return JSON.parse(window.localStorage.getItem('el2-model-part-colors') ?? '{}') as Record<string, string>;
    } catch {
      return {};
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem('el2-model-part-colors', JSON.stringify(colors));
    } catch {
      // Color changes still work for the current page if browser storage is unavailable.
    }
  }, [colors]);

  useEffect(() => {
    try {
      window.localStorage.setItem('el2-model-solid-parts', JSON.stringify(solidParts));
    } catch {
      // Solid-color changes still work for the current page if browser storage is unavailable.
    }
  }, [solidParts]);

  const selectedColor = selectedPart ? colors[selectedPart] ?? '#ffffff' : '#ffffff';

  return (
    <figure className="about-model-scene" aria-label="Interactive 3D model of EL2 Labs connected industrial systems">
      <Canvas className="about-model-scene__canvas" dpr={[1, 1.5]} gl={{ antialias: true, alpha: true }}>
        <PerspectiveCamera makeDefault position={[-4.2, 1.3, 2.8]} fov={38} />
        <ambientLight intensity={2} />
        <directionalLight position={[3, 4, 4]} intensity={3.2} color="#ffffff" />
        <pointLight position={[-2, 1, 2]} intensity={2.1} color="#44d9ff" />
        <pointLight position={[4, 2, -3]} intensity={1.2} color="#ffffff" />
        <Suspense fallback={<ModelLoader />}>
          <Model
            colors={colors}
            selectedPart={selectedPart}
            solidParts={solidParts}
            onSelectPart={(name) => {
              setSelectedPart(name);
              setEditorOpen(true);
            }}
          />
        </Suspense>
        <OrbitControls
          makeDefault
          enableDamping
          dampingFactor={0.08}
          enablePan={false}
          minDistance={2}
          maxDistance={12}
          minPolarAngle={Math.PI / 2 - 0.65}
          maxPolarAngle={Math.PI / 2 + 0.65}
          autoRotate
          autoRotateSpeed={0.45}
        />
        <ContactShadows position={[0, -1.25, 0]} opacity={0.25} scale={5} blur={2.5} far={4} />
      </Canvas>
      <div className="about-model-tools">
        <button
          className="about-model-tools__toggle"
          type="button"
          aria-expanded={editorOpen}
          aria-controls="about-model-color-editor"
          onClick={() => setEditorOpen((open) => !open)}
        >
          <span className="about-model-tools__color-dot" style={{ backgroundColor: selectedColor }} />
          {editorOpen ? 'Close color editor' : 'Customize colors'}
        </button>
        {editorOpen && (
          <div className="about-model-editor" id="about-model-color-editor">
            <p className="about-model-editor__eyebrow">MODEL COLOR</p>
            <p className="about-model-editor__instruction">
              {selectedPart ? `Selected: ${selectedPart.replace('Editable Part ', 'Part ')}` : 'Click a part or choose it from the list.'}
            </p>
            <label className="about-model-editor__select">
              <span>Model part</span>
              <select value={selectedPart ?? ''} onChange={(event) => setSelectedPart(event.target.value || null)}>
                <option value="">Choose a part…</option>
                {editablePartOptions.map((part) => <option key={part} value={part}>{part.replace('Editable Part ', 'Part ')}</option>)}
              </select>
            </label>
            <label className={`about-model-editor__picker${selectedPart ? '' : ' is-disabled'}`}>
              <span>Part color</span>
              <span className="about-model-editor__value">{selectedColor.toUpperCase()}</span>
              <span className="about-model-editor__swatch" style={{ backgroundColor: selectedColor }} />
              <input
                aria-label="Choose selected model part color"
                type="color"
                value={selectedColor}
                disabled={!selectedPart}
                onChange={(event) => {
                  if (!selectedPart) return;
                  setColors((current) => ({ ...current, [selectedPart]: event.target.value }));
                }}
              />
            </label>
            <label className={`about-model-editor__solid${selectedPart ? '' : ' is-disabled'}`}>
              <input
                type="checkbox"
                checked={selectedPart ? solidParts.includes(selectedPart) : false}
                disabled={!selectedPart}
                onChange={(event) => {
                  if (!selectedPart) return;
                  setSolidParts((current) => event.target.checked
                    ? [...new Set([...current, selectedPart])]
                    : current.filter((part) => part !== selectedPart));
                }}
              />
              <span>Use solid color, hide original texture</span>
            </label>
            <button
              className="about-model-editor__reset"
              type="button"
              disabled={Object.keys(colors).length === 0 && solidParts.length === 0}
              onClick={() => {
                setColors({});
                setSolidParts([]);
              }}
            >
              Reset all colors
            </button>
          </div>
        )}
      </div>
      <span className="about-model-scene__hint">Drag to rotate <span>·</span> Scroll to zoom <span>·</span> Click a part to recolor</span>
    </figure>
  );
}
