import { useRef, useState, useEffect } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, PerspectiveCamera } from "@react-three/drei";
import * as THREE from "three";
import { AlertCircle } from "lucide-react";

function Tooth() {
  const groupRef = useRef<THREE.Group>(null);
  const [hovered, setHovered] = useState(false);

  useFrame(() => {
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
      {/* Tooth root (cylinder) */}
      <mesh position={[0, -0.5, 0]}>
        <cylinderGeometry args={[0.6, 0.5, 2, 32]} />
        <meshStandardMaterial
          color={hovered ? "#f0f0f0" : "#ffffff"}
          roughness={0.3}
          metalness={0.1}
        />
      </mesh>
      {/* Tooth crown (sphere) */}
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

function WebGLFallback() {
  return (
    <div className="w-full h-full flex items-center justify-center bg-card rounded-md border border-card-border p-8">
      <div className="text-center space-y-4 max-w-md">
        <AlertCircle className="w-12 h-12 mx-auto text-muted-foreground" />
        <div>
          <h3 className="text-lg font-semibold mb-2">3D View Unavailable</h3>
          <p className="text-sm text-muted-foreground">
            Your browser or environment doesn't support WebGL, which is required for 3D visualization.
            Please try using a modern browser like Chrome, Firefox, or Safari.
          </p>
        </div>
      </div>
    </div>
  );
}

function checkWebGLSupport(): boolean {
  try {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl');
    return !!gl;
  } catch (e) {
    return false;
  }
}

export function ToothViewer3D() {
  const [webGLStatus, setWebGLStatus] = useState<'checking' | 'supported' | 'unsupported'>('checking');

  useEffect(() => {
    // Check WebGL support on mount
    const supported = checkWebGLSupport();
    setWebGLStatus(supported ? 'supported' : 'unsupported');
  }, []);

  // Still checking
  if (webGLStatus === 'checking') {
    return (
      <div className="w-full h-full flex items-center justify-center bg-card rounded-md border border-card-border">
        <div className="text-sm text-muted-foreground">Loading 3D viewer...</div>
      </div>
    );
  }

  // WebGL not supported
  if (webGLStatus === 'unsupported') {
    return <WebGLFallback />;
  }

  // WebGL supported - render the 3D scene
  return (
    <div className="w-full h-full bg-card rounded-md border border-card-border">
      <Canvas 
        gl={{ 
          antialias: true,
          alpha: false,
          preserveDrawingBuffer: true 
        }}
        onError={(error) => {
          console.error("Canvas error:", error);
          setWebGLStatus('unsupported');
        }}
      >
        <PerspectiveCamera makeDefault position={[0, 0, 5]} />
        <ambientLight intensity={0.5} />
        <directionalLight position={[10, 10, 5]} intensity={1} />
        <directionalLight position={[-10, -10, -5]} intensity={0.5} />
        <Tooth />
        <OrbitControls 
          enablePan={false} 
          minDistance={3} 
          maxDistance={8}
          enableDamping
          dampingFactor={0.05}
        />
      </Canvas>
    </div>
  );
}
