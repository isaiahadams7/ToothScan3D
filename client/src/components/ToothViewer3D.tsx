import { useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, PerspectiveCamera } from "@react-three/drei";
import * as THREE from "three";

function Tooth() {
  const meshRef = useRef<THREE.Mesh>(null);
  const [hovered, setHovered] = useState(false);

  useFrame((state) => {
    if (meshRef.current && !hovered) {
      meshRef.current.rotation.y += 0.002;
    }
  });

  const toothGeometry = new THREE.CylinderGeometry(0.6, 0.5, 2, 32);
  const crownGeometry = new THREE.SphereGeometry(0.65, 32, 32);

  return (
    <group>
      <mesh
        ref={meshRef}
        position={[0, -0.5, 0]}
        onPointerOver={() => setHovered(true)}
        onPointerOut={() => setHovered(false)}
      >
        <primitive object={toothGeometry} />
        <meshStandardMaterial
          color={hovered ? "#f0f0f0" : "#ffffff"}
          roughness={0.3}
          metalness={0.1}
        />
      </mesh>
      <mesh position={[0, 0.8, 0]}>
        <primitive object={crownGeometry} />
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
