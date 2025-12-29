'use client';

import { useEffect, useRef } from 'react';

interface PaperDotsBackgroundProps {
  backgroundColor?: string;
  dotColor?: string;
  dotOpacity?: number;
  dotSize?: number;
  dotSpacing?: number;
  noiseOpacity?: number;
  children?: React.ReactNode;
  className?: string;
}

export function PaperDotsBackground({
  backgroundColor = '#FAF8F3', // cream-100
  dotColor = 'rgba(31, 61, 34, 0.12)', // forest-700 with opacity
  dotSize = 1,
  dotSpacing = 10,
  noiseOpacity = 0.7,
  children,
  className = ''
}: PaperDotsBackgroundProps) {
  const noiseRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const noiseCanvas = document.createElement('canvas');
    noiseCanvas.width = 128;
    noiseCanvas.height = 128;
    const noiseCtx = noiseCanvas.getContext('2d');
    if (!noiseCtx) return;

    const noiseData = noiseCtx.createImageData(128, 128);
    for (let i = 0; i < noiseData.data.length; i += 4) {
      const v = Math.random() * 255;
      noiseData.data[i] = v;
      noiseData.data[i + 1] = v;
      noiseData.data[i + 2] = v;
      noiseData.data[i + 3] = 25;
    }
    noiseCtx.putImageData(noiseData, 0, 0);

    if (noiseRef.current) {
      noiseRef.current.style.backgroundImage = `url(${noiseCanvas.toDataURL()})`;
    }
  }, []);

  const dotGridStyle = {
    backgroundImage: `radial-gradient(circle, ${dotColor} ${dotSize}px, transparent ${dotSize}px)`,
    backgroundSize: `${dotSpacing}px ${dotSpacing}px`
  };

  // Fade splotches - soft gradients that add depth
  const splotches = `
    radial-gradient(ellipse 600px 480px at 0% 20%, ${backgroundColor} 0%, transparent 70%),
    radial-gradient(ellipse 540px 660px at 100% 60%, ${backgroundColor} 0%, transparent 70%),
    radial-gradient(ellipse 420px 600px at 50% 100%, ${backgroundColor} 0%, transparent 70%),
    radial-gradient(ellipse 660px 420px at 80% 10%, ${backgroundColor} 0%, transparent 70%),
    radial-gradient(ellipse 480px 540px at 20% 80%, ${backgroundColor} 0%, transparent 70%)
  `;

  return (
    <div
      className={className}
      style={{
        position: 'relative',
        overflow: 'hidden',
        backgroundColor
      }}
    >
      {/* Dot grid layer */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          pointerEvents: 'none',
          ...dotGridStyle
        }}
      />

      {/* Fade splotches layer */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          pointerEvents: 'none',
          backgroundImage: splotches
        }}
      />

      {/* Noise texture layer */}
      <div
        ref={noiseRef}
        style={{
          position: 'absolute',
          inset: 0,
          pointerEvents: 'none',
          opacity: noiseOpacity,
          mixBlendMode: 'multiply'
        }}
      />

      {/* Content */}
      <div style={{ position: 'relative', zIndex: 10 }}>
        {children}
      </div>
    </div>
  );
}

// Dark variant for forest-900 sections
export function PaperDotsBackgroundDark({
  backgroundColor = '#0F1F11', // forest-900
  dotColor = 'rgba(92, 138, 95, 0.15)', // forest-400 with opacity
  dotSize = 1,
  dotSpacing = 10,
  noiseOpacity = 0.5,
  children,
  className = ''
}: PaperDotsBackgroundProps) {
  const noiseRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const noiseCanvas = document.createElement('canvas');
    noiseCanvas.width = 128;
    noiseCanvas.height = 128;
    const noiseCtx = noiseCanvas.getContext('2d');
    if (!noiseCtx) return;

    const noiseData = noiseCtx.createImageData(128, 128);
    for (let i = 0; i < noiseData.data.length; i += 4) {
      const v = Math.random() * 255;
      noiseData.data[i] = v;
      noiseData.data[i + 1] = v;
      noiseData.data[i + 2] = v;
      noiseData.data[i + 3] = 20;
    }
    noiseCtx.putImageData(noiseData, 0, 0);

    if (noiseRef.current) {
      noiseRef.current.style.backgroundImage = `url(${noiseCanvas.toDataURL()})`;
    }
  }, []);

  const dotGridStyle = {
    backgroundImage: `radial-gradient(circle, ${dotColor} ${dotSize}px, transparent ${dotSize}px)`,
    backgroundSize: `${dotSpacing}px ${dotSpacing}px`
  };

  const splotches = `
    radial-gradient(ellipse 600px 480px at 0% 20%, ${backgroundColor} 0%, transparent 70%),
    radial-gradient(ellipse 540px 660px at 100% 60%, ${backgroundColor} 0%, transparent 70%),
    radial-gradient(ellipse 420px 600px at 50% 100%, ${backgroundColor} 0%, transparent 70%),
    radial-gradient(ellipse 660px 420px at 80% 10%, ${backgroundColor} 0%, transparent 70%),
    radial-gradient(ellipse 480px 540px at 20% 80%, ${backgroundColor} 0%, transparent 70%)
  `;

  return (
    <div
      className={className}
      style={{
        position: 'relative',
        overflow: 'hidden',
        backgroundColor
      }}
    >
      {/* Dot grid layer */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          pointerEvents: 'none',
          ...dotGridStyle
        }}
      />

      {/* Fade splotches layer */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          pointerEvents: 'none',
          backgroundImage: splotches
        }}
      />

      {/* Noise texture layer */}
      <div
        ref={noiseRef}
        style={{
          position: 'absolute',
          inset: 0,
          pointerEvents: 'none',
          opacity: noiseOpacity,
          mixBlendMode: 'overlay'
        }}
      />

      {/* Content */}
      <div style={{ position: 'relative', zIndex: 10 }}>
        {children}
      </div>
    </div>
  );
}

export default PaperDotsBackground;
