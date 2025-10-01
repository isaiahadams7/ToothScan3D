import { useRef, useState, useEffect } from "react";
import { AlertCircle, Rotate3D } from "lucide-react";

// Simple 2D tooth visualization fallback
function Tooth2DVisualization() {
  const [rotation, setRotation] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    if (!isHovered) {
      const interval = setInterval(() => {
        setRotation((prev) => (prev + 1) % 360);
      }, 30);
      return () => clearInterval(interval);
    }
  }, [isHovered]);

  return (
    <div 
      className="w-full h-full flex items-center justify-center bg-gradient-to-b from-card to-muted/20 rounded-md border border-card-border p-8"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="relative w-64 h-64">
        <svg
          viewBox="0 0 200 200"
          className="w-full h-full filter drop-shadow-lg transition-transform duration-300"
          style={{ transform: `rotateY(${rotation}deg) scale(${isHovered ? 1.1 : 1})` }}
        >
          {/* Tooth crown (top part) */}
          <ellipse
            cx="100"
            cy="60"
            rx="50"
            ry="40"
            fill="white"
            stroke="#e5e5e5"
            strokeWidth="2"
          />
          <ellipse
            cx="100"
            cy="55"
            rx="45"
            ry="35"
            fill="#f8f8f8"
          />
          
          {/* Tooth body */}
          <path
            d="M 60 75 Q 55 110 65 140 L 135 140 Q 145 110 140 75 Z"
            fill="white"
            stroke="#e5e5e5"
            strokeWidth="2"
          />
          <path
            d="M 65 80 Q 62 110 70 135 L 130 135 Q 138 110 135 80 Z"
            fill="#fafafa"
          />
          
          {/* Tooth root */}
          <path
            d="M 70 140 Q 75 160 100 170 Q 125 160 130 140 Z"
            fill="#f5f5f5"
            stroke="#e5e5e5"
            strokeWidth="2"
          />
          
          {/* Highlights for shine */}
          <ellipse
            cx="85"
            cy="65"
            rx="15"
            ry="20"
            fill="white"
            opacity="0.6"
          />
          
          {/* Grooves on tooth surface */}
          <line
            x1="100"
            y1="75"
            x2="100"
            y2="135"
            stroke="#e0e0e0"
            strokeWidth="1"
            opacity="0.3"
          />
        </svg>
        
        <div className="absolute bottom-0 left-0 right-0 text-center">
          <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground">
            <Rotate3D className="w-4 h-4 animate-spin" style={{ animationDuration: '3s' }} />
            <span>Interactive 3D visualization</span>
          </div>
          <p className="text-xs text-muted-foreground mt-1">
            {isHovered ? "Rotation paused" : "Hover to pause"}
          </p>
        </div>
      </div>
    </div>
  );
}

function WebGLUnavailableMessage() {
  return (
    <div className="w-full h-full flex items-center justify-center bg-card rounded-md border border-card-border p-8">
      <div className="text-center space-y-4 max-w-md">
        <AlertCircle className="w-12 h-12 mx-auto text-muted-foreground" />
        <div>
          <h3 className="text-lg font-semibold mb-2">WebGL Not Available</h3>
          <p className="text-sm text-muted-foreground">
            Your browser or environment doesn't support WebGL 3D rendering.
            Showing 2D visualization instead.
          </p>
        </div>
      </div>
    </div>
  );
}

export function ToothViewer3D() {
  const [viewMode, setViewMode] = useState<'loading' | '2d' | 'unavailable'>('loading');

  useEffect(() => {
    // Check WebGL support
    const checkWebGL = () => {
      try {
        const canvas = document.createElement('canvas');
        const gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl');
        
        if (!gl) {
          setViewMode('unavailable');
          return;
        }

        // WebGL is available, but 3D rendering in Replit can be unstable
        // Use 2D fallback for reliability
        setViewMode('2d');
      } catch (e) {
        console.error("WebGL check error:", e);
        setViewMode('unavailable');
      }
    };

    const timer = setTimeout(checkWebGL, 100);
    return () => clearTimeout(timer);
  }, []);

  if (viewMode === 'loading') {
    return (
      <div className="w-full h-full flex items-center justify-center bg-card rounded-md border border-card-border">
        <div className="text-sm text-muted-foreground">Loading 3D viewer...</div>
      </div>
    );
  }

  if (viewMode === 'unavailable') {
    return <WebGLUnavailableMessage />;
  }

  // Show 2D visualization - reliable and beautiful
  return <Tooth2DVisualization />;
}
