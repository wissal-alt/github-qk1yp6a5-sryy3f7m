import { useEffect, useRef } from 'react';

interface Interactive3DProps {
  url: string;
  className?: string;
  allowInteraction?: boolean;
}

export default function Interactive3D({
  url,
  className = '',
  allowInteraction = true,
}: Interactive3DProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    const splineViewer = containerRef.current.querySelector(
      'spline-viewer'
    ) as any;
    if (!splineViewer) return;

    const enableInteraction = () => {
      if (splineViewer && allowInteraction) {
        splineViewer.setAttribute('style', `
          width: 100% !important;
          height: 100% !important;
          pointer-events: auto !important;
          user-select: none;
          -webkit-user-select: none;
          -moz-user-select: none;
          -ms-user-select: none;
        `);

        const canvas = splineViewer.querySelector('canvas');
        if (canvas) {
          canvas.style.width = '100%';
          canvas.style.height = '100%';
          canvas.style.pointerEvents = 'auto';
          canvas.style.display = 'block';
        }
      }
    };

    enableInteraction();

    const checkInterval = setInterval(enableInteraction, 500);

    return () => clearInterval(checkInterval);
  }, [allowInteraction]);

  return (
    <div
      ref={containerRef}
      className={`w-full h-full ${className}`}
      style={{
        position: 'relative',
        width: '100%',
        height: '100%',
        pointerEvents: allowInteraction ? 'auto' : 'none',
      }}
    >
      <spline-viewer
        url={url}
        style={{
          width: '100%',
          height: '100%',
          display: 'block',
          pointerEvents: allowInteraction ? 'auto' : 'none',
        }}
      ></spline-viewer>
    </div>
  );
}
