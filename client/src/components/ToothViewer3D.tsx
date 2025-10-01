import { useState } from "react";
import { AlertCircle, RefreshCw, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";

export function ToothViewer3D() {
  const [status, setStatus] = useState<'loading' | 'ready' | 'error'>('loading');
  const [errorMessage, setErrorMessage] = useState('');

  const handleRetry = () => {
    setStatus('loading');
    setErrorMessage('');
  };

  const handleLoad = () => {
    setStatus('ready');
  };

  const handleError = () => {
    setStatus('error');
    setErrorMessage('Failed to load the 3D tooth model from Sketchfab. Please check your internet connection and try again.');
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
      
      {/* Sketchfab embed */}
      <div className="w-full h-full rounded-md border border-card-border overflow-hidden bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 shadow-xl">
        <iframe
          title="Mandibular Third Molar - Interactive 3D Model"
          frameBorder="0"
          allowFullScreen
          allow="autoplay; fullscreen; xr-spatial-tracking"
          src="https://sketchfab.com/models/561bb06b3b084b84978163906de1c2b5/embed?autostart=1&ui_theme=dark&ui_hint=0&ui_infos=0&ui_stop=0&ui_inspector=0&preload=1"
          className="w-full h-full"
          onLoad={handleLoad}
          onError={handleError}
          data-testid="iframe-sketchfab"
        />
      </div>
      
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
