import { useState } from "react";
import { AlertCircle, RefreshCw, Loader2, Info } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export function ToothViewer3D() {
  const [status, setStatus] = useState<'loading' | 'ready' | 'error'>('loading');
  const [errorMessage, setErrorMessage] = useState('');
  const [showCavities, setShowCavities] = useState(true);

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
      
      {/* Cavity indicator toggle */}
      {status === 'ready' && (
        <div className="absolute top-3 right-3 z-20">
          <Button
            variant={showCavities ? "default" : "secondary"}
            size="sm"
            onClick={() => setShowCavities(!showCavities)}
            data-testid="button-toggle-cavities"
            className="backdrop-blur-sm bg-opacity-90"
          >
            <Info className="w-4 h-4 mr-2" />
            {showCavities ? "Hide Cavities" : "Show Cavities"}
          </Button>
        </div>
      )}
      
      {/* Sketchfab embed */}
      <div className="w-full h-full rounded-md border border-card-border overflow-hidden bg-gradient-to-b from-slate-900 to-slate-950">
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
      
      {/* Cavity indicators overlay */}
      {status === 'ready' && showCavities && (
        <>
          {/* Cavity 1 - Left upper surface (occlusal) */}
          <div 
            className="absolute z-10 group cursor-help"
            style={{ top: '38%', left: '44%' }}
            data-testid="cavity-indicator-1"
          >
            <div className="relative">
              {/* Brown cavity spot */}
              <div 
                className="w-5 h-5 rounded-full border-2 animate-pulse"
                style={{ 
                  backgroundColor: 'hsl(30, 45%, 25%)',
                  borderColor: 'hsl(30, 40%, 20%)',
                  boxShadow: '0 0 8px rgba(92, 64, 51, 0.6), inset 0 1px 2px rgba(0,0,0,0.4)'
                }}
              />
              <div 
                className="absolute inset-0 w-5 h-5 rounded-full opacity-40 animate-ping"
                style={{ backgroundColor: 'hsl(30, 45%, 25%)' }}
              />
              
              {/* Tooltip on hover */}
              <div className="absolute left-8 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                <div className="bg-card/95 backdrop-blur-sm border border-card-border rounded-md px-3 py-2 shadow-lg whitespace-nowrap">
                  <p className="text-xs font-semibold mb-1" style={{ color: 'hsl(30, 60%, 40%)' }}>Cavity Detected</p>
                  <p className="text-xs text-muted-foreground">Occlusal surface - Early stage</p>
                </div>
              </div>
            </div>
          </div>
          
          {/* Cavity 2 - Right upper surface */}
          <div 
            className="absolute z-10 group cursor-help"
            style={{ top: '36%', left: '56%' }}
            data-testid="cavity-indicator-2"
          >
            <div className="relative">
              {/* Brown cavity spot */}
              <div 
                className="w-6 h-6 rounded-full border-2 animate-pulse"
                style={{ 
                  backgroundColor: 'hsl(25, 50%, 22%)',
                  borderColor: 'hsl(25, 45%, 18%)',
                  boxShadow: '0 0 10px rgba(92, 64, 51, 0.7), inset 0 1px 3px rgba(0,0,0,0.5)'
                }}
              />
              <div 
                className="absolute inset-0 w-6 h-6 rounded-full opacity-40 animate-ping"
                style={{ backgroundColor: 'hsl(25, 50%, 22%)' }}
              />
              
              {/* Tooltip on hover */}
              <div className="absolute left-8 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                <div className="bg-card/95 backdrop-blur-sm border border-card-border rounded-md px-3 py-2 shadow-lg whitespace-nowrap">
                  <p className="text-xs font-semibold mb-1" style={{ color: 'hsl(25, 60%, 40%)' }}>Cavity Detected</p>
                  <p className="text-xs text-muted-foreground">Buccal surface - Moderate</p>
                </div>
              </div>
            </div>
          </div>
          
          {/* Legend */}
          <div className="absolute bottom-14 right-3 z-20">
            <div className="bg-card/95 backdrop-blur-sm border border-card-border rounded-md px-3 py-2 shadow-lg">
              <div className="flex items-center gap-2 mb-1">
                <div 
                  className="w-4 h-4 rounded-full animate-pulse border"
                  style={{ 
                    backgroundColor: 'hsl(30, 45%, 25%)',
                    borderColor: 'hsl(30, 40%, 20%)'
                  }}
                />
                <p className="text-xs font-medium">Cavity Location</p>
              </div>
              <p className="text-xs text-muted-foreground">Hover for details</p>
            </div>
          </div>
        </>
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
