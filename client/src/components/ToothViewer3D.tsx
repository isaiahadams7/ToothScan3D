import { useState, useEffect, useRef } from "react";
import { AlertCircle, RefreshCw, Loader2, Info } from "lucide-react";
import { Button } from "@/components/ui/button";

// Extend window type for Sketchfab
declare global {
  interface Window {
    Sketchfab: any;
  }
}

export function ToothViewer3D() {
  const [status, setStatus] = useState<'loading' | 'ready' | 'error'>('loading');
  const [errorMessage, setErrorMessage] = useState('');
  const [showCavities, setShowCavities] = useState(true);
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const apiRef = useRef<any>(null);
  const annotationsRef = useRef<number[]>([]);

  useEffect(() => {
    // Load Sketchfab API script
    const script = document.createElement('script');
    script.src = 'https://static.sketchfab.com/api/sketchfab-viewer-1.12.1.js';
    script.async = true;
    script.onload = initializeViewer;
    script.onerror = () => {
      setStatus('error');
      setErrorMessage('Failed to load Sketchfab viewer library. Please check your internet connection.');
    };
    document.body.appendChild(script);

    return () => {
      document.body.removeChild(script);
    };
  }, []);

  const initializeViewer = () => {
    if (!iframeRef.current || !window.Sketchfab) return;

    const client = new window.Sketchfab(iframeRef.current);
    
    client.init('561bb06b3b084b84978163906de1c2b5', {
      autostart: 1,
      ui_theme: 'dark',
      ui_hint: 0,
      ui_infos: 0,
      ui_stop: 0,
      ui_inspector: 0,
      preload: 1,
      success: function(api: any) {
        apiRef.current = api;
        api.start();
        
        api.addEventListener('viewerready', function() {
          setStatus('ready');
          
          // Create cavity annotations after viewer is ready
          api.getCameraLookAt(function(err: any, camera: any) {
            if (!err) {
              createCavityAnnotations(api, camera);
            }
          });
        });
      },
      error: function() {
        setStatus('error');
        setErrorMessage('Failed to initialize the 3D tooth model.');
      }
    });
  };

  const createCavityAnnotations = (api: any, camera: any) => {
    // Clear existing annotations
    annotationsRef.current = [];

    // Cavity 1 - Upper left occlusal surface
    api.createAnnotationFromScenePosition(
      [-0.5, 1.2, 0.3],  // 3D position on tooth surface
      camera.position,
      camera.target,
      'Cavity - Early Stage',
      'Occlusal surface cavity detected. Early intervention recommended.',
      function(err: any, index: number) {
        if (!err) {
          annotationsRef.current.push(index);
          // Style the annotation
          customizeAnnotation(api, index);
        }
      }
    );

    // Cavity 2 - Upper right buccal surface
    api.createAnnotationFromScenePosition(
      [0.6, 1.0, 0.2],  // 3D position on tooth surface
      camera.position,
      camera.target,
      'Cavity - Moderate',
      'Buccal surface cavity. Treatment needed within 3-6 months.',
      function(err: any, index: number) {
        if (!err) {
          annotationsRef.current.push(index);
          // Style the annotation
          customizeAnnotation(api, index);
        }
      }
    );
  };

  const customizeAnnotation = (api: any, index: number) => {
    // Sketchfab annotations have limited styling, but we can hide/show them
    if (!showCavities) {
      api.hideAnnotation(index);
    }
  };

  const toggleCavities = () => {
    setShowCavities(!showCavities);
    
    if (apiRef.current && annotationsRef.current.length > 0) {
      annotationsRef.current.forEach((index) => {
        if (showCavities) {
          apiRef.current.hideAnnotation(index);
        } else {
          apiRef.current.showAnnotation(index);
        }
      });
    }
  };

  const handleRetry = () => {
    setStatus('loading');
    setErrorMessage('');
    initializeViewer();
  };

  if (status === 'error') {
    return (
      <div className="w-full h-full flex items-center justify-center bg-card rounded-md border border-card-border p-8">
        <div className="text-center space-y-4 max-w-md">
          <AlertCircle className="w-12 h-12 mx-auto text-destructive" />
          <div>
            <h3 className="text-lg font-semibold mb-2">Unable to Load 3D Model</h3>
            <p className="text-sm text-muted-foreground mb-4">
              {errorMessage}
            </p>
            <Button onClick={handleRetry} variant="outline" size="sm" data-testid="button-retry-3d">
              <RefreshCw className="w-4 h-4 mr-2" />
              Retry
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="relative w-full h-full" data-testid="container-3d-viewer">
      {/* Loading state */}
      {status === 'loading' && (
        <div className="absolute inset-0 flex items-center justify-center bg-card rounded-md border border-card-border z-10">
          <div className="text-center space-y-4">
            <Loader2 className="w-12 h-12 mx-auto animate-spin text-primary" />
            <p className="text-sm text-muted-foreground">Loading 3D tooth model...</p>
          </div>
        </div>
      )}
      
      {/* Cavity indicator toggle */}
      {status === 'ready' && (
        <div className="absolute top-3 right-3 z-20">
          <Button
            variant={showCavities ? "default" : "secondary"}
            size="sm"
            onClick={toggleCavities}
            data-testid="button-toggle-cavities"
            className="backdrop-blur-sm bg-opacity-90"
          >
            <Info className="w-4 h-4 mr-2" />
            {showCavities ? "Hide Cavities" : "Show Cavities"}
          </Button>
        </div>
      )}
      
      {/* Sketchfab embed with API */}
      <div className="w-full h-full rounded-md border border-card-border overflow-hidden bg-gradient-to-b from-slate-900 to-slate-950">
        <iframe
          ref={iframeRef}
          title="Mandibular Third Molar - Interactive 3D Model"
          className="w-full h-full"
          data-testid="iframe-sketchfab"
          allow="autoplay; fullscreen; xr-spatial-tracking"
        />
      </div>
      
      {/* Legend */}
      {status === 'ready' && showCavities && (
        <div className="absolute bottom-14 right-3 z-20">
          <div className="bg-card/95 backdrop-blur-sm border border-card-border rounded-md px-3 py-2 shadow-lg">
            <div className="flex items-center gap-2 mb-1">
              <div className="w-3 h-3 bg-destructive rounded-full" />
              <p className="text-xs font-medium">Cavity Markers</p>
            </div>
            <p className="text-xs text-muted-foreground">Click markers for details</p>
          </div>
        </div>
      )}
      
      {/* Attribution */}
      {status === 'ready' && (
        <div className="absolute bottom-3 left-3 z-20 text-xs bg-card/90 backdrop-blur-sm px-3 py-1.5 rounded-md border border-card-border shadow-lg">
          <p className="text-muted-foreground">
            3D Model by{' '}
            <a 
              href="https://sketchfab.com/DundeeDental"
              target="_blank"
              rel="nofollow noopener noreferrer"
              className="text-primary hover:underline font-medium"
            >
              University of Dundee, School of Dentistry
            </a>
          </p>
        </div>
      )}
    </div>
  );
}
