import { Suspense, useState, useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Environment, PerspectiveCamera, MeshTransmissionMaterial, Decal } from "@react-three/drei";
import { AlertCircle, RefreshCw, Eye, EyeOff } from "lucide-react";
import { Button } from "@/components/ui/button";
import * as THREE from "three";

// Create anatomically accurate molar with proper cusps
function createMolarCrown() {
  const geo = new THREE.SphereGeometry(1.0, 128, 128);
  const positions = geo.attributes.position;
  
  for (let i = 0; i < positions.count; i++) {
    const x = positions.getX(i);
    const y = positions.getY(i);
    const z = positions.getZ(i);
    
    if (y > 0) {
      // Create 4 distinct cusps (mesiolingual, distolingual, mesiobuccal, distobuccal)
      const angle = Math.atan2(z, x);
      const radius = Math.sqrt(x * x + z * z);
      
      // 4 cusps at 45° intervals
      const cusp1 = Math.max(0, Math.cos(angle * 2) * 0.35);
      const cusp2 = Math.max(0, Math.sin(angle * 2) * 0.35);
      const cuspHeight = (cusp1 + cusp2) * (1 - radius * 0.3);
      
      // Add occlusal fissures (valleys between cusps)
      const fissureDepth = Math.sin(angle * 4) * 0.15 * (1 - radius);
      
      positions.setY(i, y * 0.9 + cuspHeight - Math.abs(fissureDepth));
    } else {
      // Taper to neck (CEJ - cementoenamel junction)
      const scale = 1 - (Math.abs(y) * 0.5);
      positions.setX(i, x * Math.max(scale, 0.65));
      positions.setZ(i, z * Math.max(scale, 0.65));
    }
  }
  
  geo.computeVertexNormals();
  return geo;
}

// Create bifurcated roots (2-3 roots typical for molars)
function createBifurcatedRoots() {
  const roots: THREE.BufferGeometry[] = [];
  
  // Root 1 - mesial (front)
  const root1 = new THREE.CylinderGeometry(0.32, 0.15, 2.2, 32);
  const pos1 = root1.attributes.position;
  for (let i = 0; i < pos1.count; i++) {
    const x = pos1.getX(i);
    const y = pos1.getY(i);
    const z = pos1.getZ(i);
    // Curve forward and slightly outward
    const curve = (y / 2.2) * (y / 2.2);
    pos1.setX(i, x + curve * 0.3);
    pos1.setZ(i, z + curve * 0.2);
  }
  root1.translate(0.35, -1.1, 0.2);
  root1.computeVertexNormals();
  roots.push(root1);
  
  // Root 2 - distal (back)
  const root2 = new THREE.CylinderGeometry(0.3, 0.14, 2.0, 32);
  const pos2 = root2.attributes.position;
  for (let i = 0; i < pos2.count; i++) {
    const x = pos2.getX(i);
    const y = pos2.getY(i);
    const z = pos2.getZ(i);
    // Curve backward
    const curve = (y / 2.0) * (y / 2.0);
    pos2.setX(i, x - curve * 0.25);
    pos2.setZ(i, z - curve * 0.25);
  }
  root2.translate(-0.3, -1.0, -0.2);
  root2.computeVertexNormals();
  roots.push(root2);
  
  return roots;
}

// Create pulp chamber and root canals
function createPulpSystem() {
  const pulps: THREE.BufferGeometry[] = [];
  
  // Main pulp chamber
  const chamber = new THREE.SphereGeometry(0.45, 32, 32);
  chamber.scale(1, 0.8, 1);
  chamber.translate(0, 0.1, 0);
  pulps.push(chamber);
  
  // Root canal 1
  const canal1 = new THREE.CylinderGeometry(0.12, 0.08, 1.8, 16);
  canal1.translate(0.35, -0.8, 0.2);
  pulps.push(canal1);
  
  // Root canal 2
  const canal2 = new THREE.CylinderGeometry(0.11, 0.08, 1.6, 16);
  canal2.translate(-0.3, -0.7, -0.2);
  pulps.push(canal2);
  
  return pulps;
}

// Anatomically accurate molar tooth component
function AnatomicalMolar({ xrayMode = false }: { xrayMode?: boolean }) {
  const groupRef = useRef<THREE.Group>(null);
  const crownRef = useRef<THREE.Mesh>(null);
  
  // Auto-rotate in X-ray mode
  useFrame(() => {
    if (groupRef.current && xrayMode) {
      groupRef.current.rotation.y += 0.003;
    }
  });

  const crownGeometry = useMemo(() => createMolarCrown(), []);
  const rootGeometries = useMemo(() => createBifurcatedRoots(), []);
  const pulpGeometries = useMemo(() => createPulpSystem(), []);
  
  // Cavity decal texture (dark with rough edges)
  const cavityTexture = useMemo(() => {
    const canvas = document.createElement('canvas');
    canvas.width = 256;
    canvas.height = 256;
    const ctx = canvas.getContext('2d')!;
    
    // Create irregular cavity shape
    const gradient = ctx.createRadialGradient(128, 128, 0, 128, 128, 120);
    gradient.addColorStop(0, '#1a0f08');
    gradient.addColorStop(0.6, '#2d1810');
    gradient.addColorStop(0.85, '#3d281788');
    gradient.addColorStop(1, 'transparent');
    
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, 256, 256);
    
    // Add irregular edges
    for (let i = 0; i < 20; i++) {
      const angle = (i / 20) * Math.PI * 2;
      const radius = 80 + Math.random() * 30;
      const x = 128 + Math.cos(angle) * radius;
      const y = 128 + Math.sin(angle) * radius;
      ctx.fillStyle = 'rgba(0, 0, 0, 0.3)';
      ctx.beginPath();
      ctx.arc(x, y, Math.random() * 15 + 5, 0, Math.PI * 2);
      ctx.fill();
    }
    
    const texture = new THREE.CanvasTexture(canvas);
    texture.needsUpdate = true;
    return texture;
  }, []);

  return (
    <group ref={groupRef}>
      {/* Enamel Crown - translucent blue in X-ray mode */}
      <mesh 
        ref={crownRef}
        geometry={crownGeometry} 
        position={[0, 0.5, 0]} 
        castShadow 
        receiveShadow
      >
        {xrayMode ? (
          <MeshTransmissionMaterial
            transmission={0.92}
            thickness={1.4}
            roughness={0.08}
            chromaticAberration={0.04}
            anisotropy={0.4}
            distortion={0.0}
            distortionScale={0.0}
            temporalDistortion={0.0}
            clearcoat={0.15}
            attenuationDistance={0.6}
            attenuationColor="#3d8ba8"
            color="#5ab0cf"
            ior={1.62}
            transparent
            backside={false}
            samples={6}
          />
        ) : (
          <meshPhysicalMaterial
            color="#fffef9"
            roughness={0.12}
            metalness={0.0}
            clearcoat={0.6}
            clearcoatRoughness={0.08}
            reflectivity={0.4}
          />
        )}
        
        {/* Cavity Decals - conform to surface */}
        <Decal
          position={[-0.45, 0.35, 0.55]}
          rotation={[0.3, -0.5, 0]}
          scale={[0.5, 0.5, 0.5]}
          map={cavityTexture}
          polygonOffsetFactor={-1}
        />
        <Decal
          position={[0.5, 0.28, -0.4]}
          rotation={[-0.2, 0.8, 0]}
          scale={[0.35, 0.35, 0.35]}
          map={cavityTexture}
          polygonOffsetFactor={-1}
        />
      </mesh>
      
      {/* Dentin/Roots - slightly more opaque */}
      {rootGeometries.map((geo, idx) => (
        <mesh 
          key={`root-${idx}`}
          geometry={geo} 
          castShadow 
          receiveShadow
        >
          {xrayMode ? (
            <MeshTransmissionMaterial
              transmission={0.82}
              thickness={1.0}
              roughness={0.15}
              chromaticAberration={0.03}
              anisotropy={0.25}
              attenuationDistance={0.5}
              attenuationColor="#2d6b85"
              color="#4a93b0"
              ior={1.54}
              transparent
              backside={false}
              samples={4}
            />
          ) : (
            <meshPhysicalMaterial
              color="#f2e5d0"
              roughness={0.3}
              metalness={0.0}
            />
          )}
        </mesh>
      ))}
      
      {/* Pulp Chamber & Root Canals - visible glowing core in X-ray */}
      {xrayMode && pulpGeometries.map((geo, idx) => (
        <mesh 
          key={`pulp-${idx}`}
          geometry={geo}
        >
          <meshPhysicalMaterial
            color="#c96860"
            emissive="#8b3a35"
            emissiveIntensity={0.7}
            transparent
            opacity={0.88}
            roughness={0.5}
          />
        </mesh>
      ))}
    </group>
  );
}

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
      
      {/* The anatomical molar */}
      <Suspense fallback={null}>
        <AnatomicalMolar xrayMode={xrayMode} />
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
