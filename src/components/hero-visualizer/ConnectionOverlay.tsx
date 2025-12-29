'use client';

import React, { useEffect, useState, useMemo } from 'react';

interface ConnectionOverlayProps {
  containerRef: React.RefObject<HTMLDivElement | null>;
  nodePositions: Map<string, DOMRect>;
  layers: string[];
}

export const ConnectionOverlay: React.FC<ConnectionOverlayProps> = ({
  containerRef,
  nodePositions,
  layers,
}) => {
  const [dimensions, setDimensions] = useState({ width: 0, height: 0 });

  useEffect(() => {
    if (containerRef.current) {
      const updateSize = () => {
        if (containerRef.current) {
          setDimensions({
            width: containerRef.current.clientWidth,
            height: containerRef.current.clientHeight,
          });
        }
      };
      const ro = new ResizeObserver(updateSize);
      ro.observe(containerRef.current);
      updateSize();
      return () => ro.disconnect();
    }
  }, [containerRef]);

  const getCoord = (id: string, type: 'source' | 'target'): { x: number; y: number } | null => {
    const key = `${id}-${type}`;
    const rect = nodePositions.get(key);
    const containerRect = containerRef.current?.getBoundingClientRect();

    if (!rect || !containerRect) return null;

    return {
      x: rect.left - containerRect.left + rect.width / 2,
      y: rect.top - containerRect.top + rect.height / 2,
    };
  };

  const anaCoord = useMemo(() => getCoord('ana', 'target'), [nodePositions]);

  // Muted forest color for all lines
  const lineColor = '#3D6B40';

  return (
    <div className="absolute inset-0 pointer-events-none z-0 overflow-visible">
      <svg
        width="100%"
        height="100%"
        className="overflow-visible"
        style={{ width: '100%', height: '100%' }}
      >
        {anaCoord &&
          layers.map((layerId, index) => {
            const sourcePos = getCoord(layerId, 'source');
            if (!sourcePos) return null;

            // Source at bottom (layer cards), Ana at top (chat)
            const deltaY = Math.abs(anaCoord.y - sourcePos.y);
            const curvePower = deltaY * 0.5;
            const pathD = `M ${sourcePos.x} ${sourcePos.y}
                      C ${sourcePos.x} ${sourcePos.y - curvePower},
                        ${anaCoord.x} ${anaCoord.y + curvePower},
                        ${anaCoord.x} ${anaCoord.y}`;

            return (
              <React.Fragment key={layerId}>
                {/* Dotted line path */}
                <path
                  d={pathD}
                  fill="none"
                  stroke={lineColor}
                  strokeWidth="1.5"
                  strokeOpacity="0.3"
                  strokeDasharray="4 8"
                  strokeLinecap="round"
                />

                {/* Hollow circle moving along the path */}
                <circle
                  r="4"
                  fill="none"
                  stroke={lineColor}
                  strokeWidth="1.5"
                  strokeOpacity="0.6"
                >
                  <animateMotion
                    dur={`${3 + index * 0.3}s`}
                    repeatCount="indefinite"
                    path={pathD}
                    calcMode="linear"
                  />
                </circle>

                {/* Second hollow circle with offset timing */}
                <circle
                  r="3"
                  fill="none"
                  stroke={lineColor}
                  strokeWidth="1"
                  strokeOpacity="0.4"
                >
                  <animateMotion
                    dur={`${3.5 + index * 0.25}s`}
                    begin={`${1.5 + index * 0.15}s`}
                    repeatCount="indefinite"
                    path={pathD}
                    calcMode="linear"
                  />
                </circle>
              </React.Fragment>
            );
          })}
      </svg>
    </div>
  );
};
