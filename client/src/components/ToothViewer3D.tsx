import { useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, PerspectiveCamera } from "@react-three/drei";
import * as THREE from "three";

function Tooth() {
  const groupRef = useRef<THREE.Group>(null);
  const [hovered, setHovered] = useState(false);

  useFrame((state) => {
    if (groupRef.current && !hovered) {
      groupRef.current.rotation.y += 0.002;
    }
  });

  return (
    <group 
      ref={groupRef}
      onPointerOver={() => setHovered(true)}
      onPointerOut={() => setHovered(false)}
    >
      <mesh position={[0, -0.5, 0]}>
        <cylinderGeometry args={[0.6, 0.5, 2, 32]} />
        <meshStandardMaterial
          color={hovered ? "#f0f0f0" : "#ffffff"}
          roughness={0.3}
          metalness={0.1}
        />
      </mesh>
      <mesh position={[0, 0.8, 0]}>
        <sphereGeometry args={[0.65, 32, 32]} />
        <meshStandardMaterial
          color={hovered ? "#f0f0f0" : "#ffffff"}
          roughness={0.3}
          metalness={0.1}
        />
      </mesh>
    </group>
  );
}

export function ToothViewer3D() {
  return (
    <div className="w-full h-full bg-card rounded-md border border-card-border">
      <Canvas>
        <PerspectiveCamera makeDefault position={[0, 0, 5]} />
        <ambientLight intensity={0.5} />
        <directionalLight position={[10, 10, 5]} intensity={1} />
        <directionalLight position={[-10, -10, -5]} intensity={0.5} />
        <Tooth />
        <OrbitControls enablePan={false} minDistance={3} maxDistance={8} />
      </Canvas>
    </div>
  );
}
