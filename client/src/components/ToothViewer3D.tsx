import { useState } from "react";
import { AlertCircle, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";

export function ToothViewer3D() {
  const [status, setStatus] = useState<'loading' | 'ready' | 'error'>('ready');
  const [errorMessage, setErrorMessage] = useState('');

  const handleRetry = () => {
    setStatus('ready');
    setErrorMessage('');
  };

  if (status === 'error') {
    return (
      <div className="w-full h-full flex items-center justify-center bg-card rounded-md border border-card-border p-8">
        <div className="text-center space-y-4 max-w-md">
          <AlertCircle className="w-12 h-12 mx-auto text-destructive" />
          <div>
            <h3 className="text-lg font-semibold mb-2">3D Viewer Error</h3>
            <p className="text-sm text-muted-foreground mb-2">
              Unable to load the 3D tooth model.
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
      {/* Sketchfab embed wrapper */}
      <div className="w-full h-full rounded-md border border-card-border overflow-hidden bg-card">
        <iframe
          title="Mandibular Third Molar"
          frameBorder="0"
          allowFullScreen
          allow="autoplay; fullscreen; xr-spatial-tracking"
          src="https://sketchfab.com/models/561bb06b3b084b84978163906de1c2b5/embed?autostart=1&ui_theme=dark"
          className="w-full h-full"
          onError={() => {
            setStatus('error');
            setErrorMessage('Failed to load Sketchfab model');
          }}
          data-testid="iframe-sketchfab"
        />
      </div>
      
      {/* Attribution */}
      <div className="absolute bottom-2 left-2 text-xs text-muted-foreground bg-card/80 backdrop-blur-sm px-2 py-1 rounded">
        <a 
          href="https://sketchfab.com/3d-models/mandibular-third-molar-561bb06b3b084b84978163906de1c2b5"
          target="_blank"
          rel="nofollow noopener noreferrer"
          className="hover:text-primary transition-colors"
        >
          Model by University of Dundee, School of Dentistry
        </a>
      </div>
    </div>
  );
}
