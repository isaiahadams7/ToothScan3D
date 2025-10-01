import { useRef, useEffect, useState } from "react";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { AlertCircle, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";

export function ToothViewer3D() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [status, setStatus] = useState<'loading' | 'ready' | 'error'>('loading');
  const [errorMessage, setErrorMessage] = useState('');
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const sceneRef = useRef<THREE.Scene | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const controlsRef = useRef<OrbitControls | null>(null);
  const toothGroupRef = useRef<THREE.Group | null>(null);
  const animationIdRef = useRef<number | null>(null);
  const [retryKey, setRetryKey] = useState(0);

  useEffect(() => {
    console.log('ToothViewer3D: useEffect started', { containerRef: !!containerRef.current });
    
    if (!containerRef.current) {
      console.error('ToothViewer3D: Container ref is null');
      setStatus('error');
      setErrorMessage('Container element not available');
      return;
    }

    let mounted = true;
    const container = containerRef.current;

    console.log('ToothViewer3D: Starting initialization');

    try {
      // Create scene
      const scene = new THREE.Scene();
      scene.background = new THREE.Color(0x1a1a1a);
      sceneRef.current = scene;
      console.log('ToothViewer3D: Scene created');

      // Create camera
      const camera = new THREE.PerspectiveCamera(
        50,
        container.clientWidth / container.clientHeight,
        0.1,
        1000
      );
      camera.position.set(0, 0, 5);
      cameraRef.current = camera;

      // Create renderer
      console.log('ToothViewer3D: Creating WebGL renderer');
      const renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: false,
        powerPreference: 'high-performance',
      });
      console.log('ToothViewer3D: Renderer created successfully');
      
      renderer.setSize(container.clientWidth, container.clientHeight);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      console.log('ToothViewer3D: Renderer size set', { width: container.clientWidth, height: container.clientHeight });
      
      // Handle context loss
      renderer.domElement.addEventListener('webglcontextlost', (event) => {
        event.preventDefault();
        console.warn('WebGL context lost');
        if (mounted) {
          setStatus('error');
          setErrorMessage('WebGL context was lost');
        }
      });

      renderer.domElement.addEventListener('webglcontextrestored', () => {
        console.log('WebGL context restored');
      });

      container.appendChild(renderer.domElement);
      rendererRef.current = renderer;

      // Add lights
      const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
      scene.add(ambientLight);

      const directionalLight1 = new THREE.DirectionalLight(0xffffff, 1);
      directionalLight1.position.set(10, 10, 5);
      scene.add(directionalLight1);

      const directionalLight2 = new THREE.DirectionalLight(0xffffff, 0.5);
      directionalLight2.position.set(-10, -10, -5);
      scene.add(directionalLight2);

      // Create tooth
      const toothGroup = new THREE.Group();
      toothGroupRef.current = toothGroup;

      // Tooth root (cylinder)
      const rootGeometry = new THREE.CylinderGeometry(0.6, 0.5, 2, 32);
      const toothMaterial = new THREE.MeshStandardMaterial({
        color: 0xffffff,
        roughness: 0.3,
        metalness: 0.1,
      });
      const rootMesh = new THREE.Mesh(rootGeometry, toothMaterial);
      rootMesh.position.y = -0.5;
      toothGroup.add(rootMesh);

      // Tooth crown (sphere)
      const crownGeometry = new THREE.SphereGeometry(0.65, 32, 32);
      const crownMesh = new THREE.Mesh(crownGeometry, toothMaterial.clone());
      crownMesh.position.y = 0.8;
      toothGroup.add(crownMesh);

      scene.add(toothGroup);

      // Add controls
      const controls = new OrbitControls(camera, renderer.domElement);
      controls.enablePan = false;
      controls.minDistance = 3;
      controls.maxDistance = 8;
      controls.enableDamping = true;
      controls.dampingFactor = 0.05;
      controlsRef.current = controls;

      // Handle resize
      const handleResize = () => {
        if (!container || !camera || !renderer) return;
        
        const width = container.clientWidth;
        const height = container.clientHeight;

        camera.aspect = width / height;
        camera.updateProjectionMatrix();
        renderer.setSize(width, height);
      };

      window.addEventListener('resize', handleResize);

      // Animation loop
      const animate = () => {
        if (!mounted) return;

        animationIdRef.current = requestAnimationFrame(animate);

        // Slow auto-rotation
        if (toothGroup) {
          toothGroup.rotation.y += 0.002;
        }

        controls.update();
        renderer.render(scene, camera);
      };

      // Start animation
      console.log('ToothViewer3D: Starting animation loop');
      animate();

      if (mounted) {
        console.log('ToothViewer3D: Setting status to ready');
        setStatus('ready');
      }

      // Cleanup
      return () => {
        mounted = false;

        if (animationIdRef.current) {
          cancelAnimationFrame(animationIdRef.current);
        }

        window.removeEventListener('resize', handleResize);

        if (controlsRef.current) {
          controlsRef.current.dispose();
        }

        if (rendererRef.current) {
          rendererRef.current.dispose();
          if (container && rendererRef.current.domElement.parentNode === container) {
            container.removeChild(rendererRef.current.domElement);
          }
        }

        // Dispose geometries and materials
        scene.traverse((object) => {
          if (object instanceof THREE.Mesh) {
            object.geometry.dispose();
            if (object.material instanceof THREE.Material) {
              object.material.dispose();
            }
          }
        });
      };
    } catch (error) {
      console.error('ToothViewer3D: Error during initialization:', error);
      if (mounted) {
        setStatus('error');
        setErrorMessage(error instanceof Error ? error.message : 'Failed to initialize 3D viewer');
      }
    }
  }, [retryKey]);

  console.log('ToothViewer3D: Render', { status, errorMessage });

  const handleRetry = () => {
    setStatus('loading');
    setErrorMessage('');
    setRetryKey(prev => prev + 1);
  };

  if (status === 'loading') {
    return (
      <div className="w-full h-full flex items-center justify-center bg-card rounded-md border border-card-border">
        <div className="text-sm text-muted-foreground">Initializing 3D viewer...</div>
      </div>
    );
  }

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
            <Button onClick={handleRetry} variant="outline" size="sm">
              <RefreshCw className="w-4 h-4 mr-2" />
              Try Again
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div 
      ref={containerRef} 
      className="w-full h-full bg-card rounded-md border border-card-border"
      style={{ minHeight: '400px' }}
    />
  );
}
