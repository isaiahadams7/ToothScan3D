import { Suspense, useState, useMemo, useRef, useEffect } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Environment, PerspectiveCamera, useGLTF } from "@react-three/drei";
import { AlertCircle, RefreshCw, Eye, EyeOff } from "lucide-react";
import { Button } from "@/components/ui/button";
import * as THREE from "three";

// Path to the tooth model in public directory
const toothModelPath = "/mandibular_first_molar.glb";

// Memoized materials to avoid recreation on every render
const createMaterials = () => {
  return {
    xray: {
      enamel: new THREE.MeshPhysicalMaterial({
        transmission: 0.92,
        thickness: 1.4,
        roughness: 0.08,
        clearcoat: 0.15,
        attenuationDistance: 0.6,
        attenuationColor: new THREE.Color('#3d8ba8'),
        color: '#5ab0cf',
        ior: 1.62,
        transparent: true,
      }),
      dentin: new THREE.MeshPhysicalMaterial({
        transmission: 0.82,
        thickness: 1.0,
        roughness: 0.15,
        attenuationDistance: 0.5,
        attenuationColor: new THREE.Color('#2d6b85'),
        color: '#4a93b0',
        ior: 1.54,
        transparent: true,
      }),
      pulp: new THREE.MeshPhysicalMaterial({
        color: '#c96860',
        emissive: '#8b3a35',
        emissiveIntensity: 0.7,
        transparent: true,
        opacity: 0.88,
        roughness: 0.5,
      }),
    },
    normal: {
      enamel: new THREE.MeshPhysicalMaterial({
        color: '#fffef9',
        roughness: 0.12,
        metalness: 0.0,
        clearcoat: 0.6,
        clearcoatRoughness: 0.08,
        reflectivity: 0.4,
      }),
      dentin: new THREE.MeshPhysicalMaterial({
        color: '#f2e5d0',
        roughness: 0.3,
        metalness: 0.0,
      }),
    },
  };
};

// Real tooth model component using University of Dundee GLTF
function RealToothModel({ xrayMode = false }: { xrayMode?: boolean }) {
  const groupRef = useRef<THREE.Group>(null);
  
  // Load the GLTF model
  const { scene } = useGLTF(toothModelPath);
  
  // Memoize materials
  const materials = useMemo(() => createMaterials(), []);
  
  // Auto-rotate in X-ray mode
  useFrame(() => {
    if (groupRef.current && xrayMode) {
      groupRef.current.rotation.y += 0.003;
    }
  });
  
  // Clone the scene to avoid mutating the cached GLTF
  const clonedScene = useMemo(() => scene.clone(), [scene]);
  
  // Inspect mesh structure and categorize meshes
  const meshInfo = useMemo(() => {
    const meshes: { mesh: THREE.Mesh; name: string; volume: number; centerY: number }[] = [];
    
    clonedScene.traverse((child: THREE.Object3D) => {
      if (child instanceof THREE.Mesh) {
        child.castShadow = true;
        child.receiveShadow = true;
        
        // Calculate bounding box for mesh classification
        child.geometry.computeBoundingBox();
        const bbox = child.geometry.boundingBox!;
        const centerY = (bbox.max.y + bbox.min.y) / 2;
        const volume = (bbox.max.x - bbox.min.x) * (bbox.max.y - bbox.min.y) * (bbox.max.z - bbox.min.z);
        
        meshes.push({ mesh: child, name: child.name, volume, centerY });
      }
    });
    
    // Log mesh names for debugging (only in dev)
    if (process.env.NODE_ENV === 'development') {
      console.log('Tooth model meshes:', meshes.map(m => ({ name: m.name, volume: m.volume.toFixed(2), centerY: m.centerY.toFixed(2) })));
    }
    
    return { meshes };
  }, [clonedScene]);
  
  // Cavity material
  const cavityMaterial = useMemo(() => new THREE.MeshStandardMaterial({
    color: '#2d1810',
    roughness: 0.9,
    metalness: 0.0,
    emissive: xrayMode ? '#1a0f08' : '#000000',
    emissiveIntensity: xrayMode ? 0.3 : 0,
  }), [xrayMode]);
  
  // Apply materials to meshes based on analysis
  useEffect(() => {
    meshInfo.meshes.forEach(({ mesh, name, centerY }) => {
      const nameLower = name.toLowerCase();
      
      if (xrayMode) {
        // X-ray mode materials
        if (nameLower.includes('pulp') || nameLower.includes('canal')) {
          mesh.material = materials.xray.pulp;
        } else if (nameLower.includes('dentin') || nameLower.includes('root') || centerY < 0) {
          // Dentin/roots (or meshes below centerline)
          mesh.material = materials.xray.dentin;
        } else {
          // Enamel (default, crown area)
          mesh.material = materials.xray.enamel;
        }
      } else {
        // Normal mode materials
        if (nameLower.includes('dentin') || nameLower.includes('root') || centerY < 0) {
          mesh.material = materials.normal.dentin;
        } else {
          mesh.material = materials.normal.enamel;
        }
      }
    });
  }, [meshInfo, xrayMode, materials]);
  
  // Cleanup materials on unmount
  useEffect(() => {
    return () => {
      Object.values(materials.xray).forEach(mat => mat.dispose());
      Object.values(materials.normal).forEach(mat => mat.dispose());
      cavityMaterial.dispose();
    };
  }, [materials, cavityMaterial]);
  
  return (
    <group ref={groupRef}>
      <primitive object={clonedScene} scale={2.5} />
      
      {/* Cavity indicators - simple dark spheres */}
      <mesh position={[-0.75, 2.0, 1.0]} scale={0.4}>
        <sphereGeometry args={[1, 16, 16]} />
        <primitive object={cavityMaterial} />
      </mesh>
      
      <mesh position={[0.9, 1.5, -0.75]} scale={0.35}>
        <sphereGeometry args={[1, 16, 16]} />
        <primitive object={cavityMaterial} />
      </mesh>
    </group>
  );
}

// Preload the GLTF model
useGLTF.preload(toothModelPath);

// Main 3D scene
function ToothScene({ xrayMode }: { xrayMode: boolean }) {
  return (
    <>
      {/* Camera */}
      <PerspectiveCamera makeDefault position={[0, 0, 6]} fov={50} />
      
      {/* Lighting setup optimized for X-ray transmission */}
      <ambientLight intensity={xrayMode ? 0.25 : 0.5} />
      <directionalLight 
        position={[8, 10, 8]} 
        intensity={xrayMode ? 1.0 : 1.8} 
        castShadow 
        shadow-mapSize={[2048, 2048]}
        shadow-camera-far={50}
        shadow-camera-left={-10}
        shadow-camera-right={10}
        shadow-camera-top={10}
        shadow-camera-bottom={-10}
      />
      <directionalLight position={[-8, -8, -8]} intensity={xrayMode ? 0.5 : 0.7} />
      
      {/* Key lights for X-ray rim effect */}
      {xrayMode && (
        <>
          <pointLight position={[0, 0, 8]} intensity={1.5} color="#5ab0cf" />
          <spotLight position={[6, 2, -6]} intensity={2.0} angle={0.5} penumbra={1} color="#3d8ba8" />
          <spotLight position={[-6, 2, -6]} intensity={2.0} angle={0.5} penumbra={1} color="#3d8ba8" />
          <pointLight position={[0, -3, 4]} intensity={0.8} color="#4a93b0" />
        </>
      )}
      
      {/* Environment for realistic reflections */}
      <Environment 
        preset={xrayMode ? "night" : "studio"} 
        background={false}
      />
      
      {/* The real tooth model */}
      <Suspense fallback={null}>
        <RealToothModel xrayMode={xrayMode} />
      </Suspense>
      
      {/* Controls */}
      <OrbitControls
        enablePan={false}
        minDistance={3.5}
        maxDistance={12}
        enableDamping
        dampingFactor={0.05}
        autoRotate={!xrayMode}
        autoRotateSpeed={1.0}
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
          className="backdrop-blur-sm bg-opacity-90"
        >
          {xrayMode ? <Eye className="w-4 h-4 mr-2" /> : <EyeOff className="w-4 h-4 mr-2" />}
          {xrayMode ? "Normal View" : "X-Ray View"}
        </Button>
      </div>

      <Canvas
        shadows
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: 'high-performance',
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.3,
        }}
        className={`rounded-md border border-card-border transition-all duration-700 ${
          xrayMode ? 'bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950' : 'bg-gradient-to-b from-slate-800 to-slate-900'
        }`}
        onCreated={({ gl }) => {
          gl.setClearColor(new THREE.Color(xrayMode ? '#0a1520' : '#1a1a1a'), 1);
        }}
        onError={handleError}
      >
        <ToothScene xrayMode={xrayMode} />
      </Canvas>
    </div>
  );
}
