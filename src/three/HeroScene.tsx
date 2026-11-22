import { Canvas, useFrame, type ThreeEvent } from '@react-three/fiber';
import { ContactShadows, PerspectiveCamera, RoundedBox, useTexture } from '@react-three/drei';
import { Suspense, useRef } from 'react';
import type { Group } from 'three';
import heroVisual from '../assets/el2-hero-visual-transparent.png';
import { DataPacketsOverlay } from './DataPacketsOverlay';

function ImageCard() {
  const texture = useTexture(heroVisual);
  const group = useRef<Group>(null);
  const isDragging = useRef(false);
  const lastPointer = useRef({ x: 0, y: 0 });
  const velocity = useRef({ x: 0, y: 0 });
  const targetRotation = useRef({ x: 0.04, y: -0.06 });

  useFrame(({ clock }) => {
    if (!group.current) return;
    if (!isDragging.current) {
      targetRotation.current.x = Math.max(-0.55, Math.min(0.55, targetRotation.current.x + velocity.current.x));
      targetRotation.current.y = Math.max(-0.65, Math.min(0.65, targetRotation.current.y + velocity.current.y));
      velocity.current.x *= 0.92;
      velocity.current.y *= 0.92;
    }

    group.current.rotation.x += (targetRotation.current.x - group.current.rotation.x) * 0.12;
    group.current.rotation.y += (targetRotation.current.y - group.current.rotation.y) * 0.12;
    group.current.position.y = Math.sin(clock.getElapsedTime() * 0.8) * 0.025;
  });

  const handlePointerDown = (event: ThreeEvent<PointerEvent>) => {
    event.stopPropagation();
    isDragging.current = true;
    lastPointer.current = { x: event.nativeEvent.clientX, y: event.nativeEvent.clientY };
    velocity.current = { x: 0, y: 0 };
  };

  const handlePointerMove = (event: ThreeEvent<PointerEvent>) => {
    if (!isDragging.current) return;
    event.stopPropagation();
    const deltaX = event.nativeEvent.clientX - lastPointer.current.x;
    const deltaY = event.nativeEvent.clientY - lastPointer.current.y;
    lastPointer.current = { x: event.nativeEvent.clientX, y: event.nativeEvent.clientY };
    velocity.current = { x: deltaY * 0.0025, y: deltaX * 0.0025 };
    targetRotation.current.x = Math.max(-0.55, Math.min(0.55, targetRotation.current.x + velocity.current.x));
    targetRotation.current.y = Math.max(-0.65, Math.min(0.65, targetRotation.current.y + velocity.current.y));
  };

  const handlePointerUp = (event: ThreeEvent<PointerEvent>) => {
    event.stopPropagation();
    isDragging.current = false;
  };

  return (
    <group ref={group} rotation={[0.04, -0.06, 0]}>
      <RoundedBox args={[3.82, 2.18, 0.12]} radius={0.16} smoothness={5} position={[0, 0, -0.08]}>
        <meshStandardMaterial color="#b9c8d4" metalness={0.35} roughness={0.3} />
      </RoundedBox>
      <mesh position={[0, 0, 0.01]}>
        <planeGeometry args={[3.7, 2.08]} />
        <meshBasicMaterial map={texture} toneMapped={false} />
      </mesh>
      <mesh position={[0, 0, 0.08]} onPointerDown={handlePointerDown} onPointerMove={handlePointerMove} onPointerUp={handlePointerUp} onPointerCancel={handlePointerUp}>
        <planeGeometry args={[3.82, 2.18]} />
        <meshBasicMaterial transparent opacity={0} depthWrite={false} />
      </mesh>
    </group>
  );
}

export function HeroScene() {
  return (
    <figure className="hero-scene" aria-label="EL2 Square connected industrial systems">
      <img className="hero-scene__fallback" src={heroVisual} alt="Connected industrial systems with EL2 Square hardware, dashboard, factories, energy, and cloud infrastructure" />
      <Canvas className="hero-scene__canvas" style={{ pointerEvents: 'none' }} dpr={[1, 1.5]} gl={{ antialias: true, alpha: true }}>
        <PerspectiveCamera makeDefault position={[0, 0, 4.8]} fov={36} />
        <ambientLight intensity={1.5} />
        <directionalLight position={[3, 4, 4]} intensity={2.5} color="#ffffff" />
        <pointLight position={[-2, 1, 2]} intensity={1.5} color="#44d9ff" />
        <Suspense fallback={null}><ImageCard /></Suspense>
        <ContactShadows position={[0, -1.25, 0]} opacity={0.25} scale={5} blur={2.5} far={4} />
      </Canvas>
      <DataPacketsOverlay />
    </figure>
  );
}
