import { Suspense, useState, useMemo } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, Environment, PerspectiveCamera } from "@react-three/drei";
import { AlertCircle, RefreshCw, Eye, EyeOff } from "lucide-react";
import { Button } from "@/components/ui/button";
import * as THREE from "three";

// Realistic tooth component with proper anatomy
function RealisticTooth({ xrayMode = false }: { xrayMode?: boolean }) {
  // Create geometries
  const crownGeometry = useMemo(() => {
    const geo = new THREE.SphereGeometry(0.8, 64, 64);
    geo.scale(1, 1.1, 0.9);
    return geo;
  }, []);
  
  const rootGeometry = useMemo(() => {
    const geo = new THREE.CylinderGeometry(0.35, 0.25, 2.2, 64);
    geo.scale(1, 1, 0.9);
    return geo;
  }, []);
  
  const pulpGeometry = useMemo(() => {
    const geo = new THREE.SphereGeometry(0.3, 32, 32);
    geo.scale(1, 2, 1);
    return geo;
  }, []);

  return (
    <group>
      {/* Crown (visible top part) */}
      <mesh geometry={crownGeometry} position={[0, 0.9, 0]} castShadow>
        <meshPhysicalMaterial
          color={xrayMode ? "#88ccee" : "#fff8f0"}
          transparent={true}
          opacity={xrayMode ? 0.3 : 1}
          transmission={xrayMode ? 0.8 : 0.1}
          thickness={0.5}
          roughness={xrayMode ? 0.1 : 0.2}
          metalness={0}
          clearcoat={xrayMode ? 0 : 0.3}
          clearcoatRoughness={0.1}
          ior={1.5}
        />
      </mesh>
      
      {/* Root (bottom part) */}
      <mesh geometry={rootGeometry} position={[0, -0.4, 0]} castShadow>
        <meshPhysicalMaterial
          color={xrayMode ? "#6699bb" : "#f5e6d3"}
          transparent={true}
          opacity={xrayMode ? 0.4 : 1}
          transmission={xrayMode ? 0.7 : 0}
          thickness={0.3}
          roughness={0.3}
          metalness={0}
          ior={1.45}
        />
      </mesh>
      
      {/* Pulp (nerve) - visible in X-ray mode */}
      {xrayMode && (
        <mesh geometry={pulpGeometry} position={[0, 0, 0]}>
          <meshPhysicalMaterial
            color="#ff6b6b"
            emissive="#ff3333"
            emissiveIntensity={0.5}
            transparent={true}
            opacity={0.8}
            roughness={0.5}
          />
        </mesh>
      )}
      
      {/* Cavity on crown */}
      <mesh position={[0.5, 1.2, 0.3]} castShadow>
        <sphereGeometry args={[0.15, 32, 32]} />
        <meshStandardMaterial color="#4a3728" roughness={0.8} />
      </mesh>
    </group>
  );
}

// Main 3D scene
function ToothScene({ xrayMode }: { xrayMode: boolean }) {
  return (
    <>
      {/* Camera */}
      <PerspectiveCamera makeDefault position={[0, 0, 6]} fov={50} />
      
      {/* Lights */}
      <ambientLight intensity={0.4} />
      <directionalLight position={[10, 10, 5]} intensity={1.2} castShadow />
      <directionalLight position={[-10, -10, -5]} intensity={0.5} />
      <pointLight position={[0, 5, 0]} intensity={0.5} />
      
      {/* Environment for reflections */}
      <Environment preset="studio" />
      
      {/* The tooth */}
      <Suspense fallback={null}>
        <RealisticTooth xrayMode={xrayMode} />
      </Suspense>
      
      {/* Controls */}
      <OrbitControls
        enablePan={false}
        minDistance={3}
        maxDistance={10}
        enableDamping
        dampingFactor={0.05}
        autoRotate
        autoRotateSpeed={0.5}
      />
    </>
  );
}

export function ToothViewer3D() {
  const [status, setStatus] = useState<'loading' | 'ready' | 'error'>('ready');
  const [errorMessage, setErrorMessage] = useState('');
  const [xrayMode, setXrayMode] = useState(false);

  const handleError = (error: any) => {
    console.error('3D viewer error:', error);
    setStatus('error');
    setErrorMessage(error.message || 'Failed to initialize 3D viewer');
  };

  const handleRetry = () => {
    setStatus('ready');
    setErrorMessage('');
    setXrayMode(false);
  };

  if (status === 'error') {
    return (
      <div className="w-full h-full flex items-center justify-center bg-card rounded-md border border-card-border p-8">
        <div className="text-center space-y-4 max-w-md">
          <AlertCircle className="w-12 h-12 mx-auto text-destructive" />
          <div>
            <h3 className="text-lg font-semibold mb-2">3D Viewer Error</h3>
            <p className="text-sm text-muted-foreground mb-2">
              Unable to initialize the 3D viewer.
            </p>
            {errorMessage && (
              <p className="text-xs text-muted-foreground font-mono bg-muted p-2 rounded mb-4">
                {errorMessage}
              </p>
            )}
            <Button onClick={handleRetry} variant="outline" size="sm" data-testid="button-retry-3d">
              <RefreshCw className="w-4 h-4 mr-2" />
              Try Again
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="relative w-full h-full" data-testid="container-3d-viewer">
      {/* X-ray mode toggle */}
      <div className="absolute top-4 right-4 z-10">
        <Button
          variant={xrayMode ? "default" : "secondary"}
          size="sm"
          onClick={() => setXrayMode(!xrayMode)}
          data-testid="button-xray-toggle"
        >
          {xrayMode ? <Eye className="w-4 h-4 mr-2" /> : <EyeOff className="w-4 h-4 mr-2" />}
          {xrayMode ? "Normal View" : "X-Ray View"}
        </Button>
      </div>

      <Canvas
        shadows
        gl={{
          antialias: true,
          alpha: false,
          powerPreference: 'high-performance',
        }}
        className="bg-gradient-to-b from-slate-900 to-slate-800 rounded-md border border-card-border"
        onCreated={({ gl }) => {
          gl.toneMapping = THREE.ACESFilmicToneMapping;
          gl.toneMappingExposure = 1.0;
          gl.setClearColor(new THREE.Color('#1a1a1a'));
        }}
        onError={handleError}
      >
        <ToothScene xrayMode={xrayMode} />
      </Canvas>
    </div>
  );
}
