'use client';

import React, { useState, useEffect } from 'react';
import { Map as MapIcon } from 'lucide-react';
import { ChatContainer, ChatHeader, UserMessage, AgentMessage, DEMO_HEIGHT } from './shared';

export const MapDashboardVisual: React.FC = () => {
  const [step, setStep] = useState(0);

  useEffect(() => {
    let mounted = true;
    const loop = async () => {
      while (mounted) {
        setStep(0);
        await new Promise((r) => setTimeout(r, 500));
        setStep(1); // User message
        await new Promise((r) => setTimeout(r, 1500));
        setStep(2); // Dashboard appears
        await new Promise((r) => setTimeout(r, 7000));
      }
    };
    loop();
    return () => {
      mounted = false;
    };
  }, []);

  return (
    <ChatContainer>
      <ChatHeader icon={MapIcon} title="VISUALIZATION" />
      <div className="flex-1 bg-cream-50/50 p-6 overflow-hidden flex flex-col gap-4 relative">
        {/* User Message */}
        <UserMessage visible={step >= 1}>
          Map out the anomalous patterns for me.
        </UserMessage>

        {/* Agent Response - Dashboard */}
        <AgentMessage visible={step >= 2}>
          <div className="bg-white border border-cream-200 rounded-lg shadow-sm overflow-hidden">
            {/* Dashboard Header */}
            <div className="bg-white border-b border-cream-200 p-2 flex justify-between items-center">
              <div className="flex items-center gap-2">
                <div className="p-1 bg-red-50 border border-red-100 rounded text-red-600">
                  <MapIcon size={12} />
                </div>
                <span className="font-bold text-forest-900 text-[10px]">Geospatial Anomalies</span>
              </div>
              <div className="px-1.5 py-0.5 bg-cream-100 rounded text-[8px] text-forest-600 font-mono font-bold">
                GLOBAL
              </div>
            </div>

            {/* Map Visualization */}
            <div className="relative bg-forest-50/50 p-3" style={{ height: 200 }}>
              <svg viewBox="0 0 800 400" className="w-full h-full">
                <path
                  d="M 60,100 L 140,60 L 280,70 L 320,40 L 380,80 L 360,200 L 250,320 L 100,260 Z"
                  className="fill-white stroke-forest-200"
                  strokeWidth="2"
                />
                <path
                  d="M 450,60 L 680,60 L 720,160 L 650,290 L 500,260 L 450,160 Z"
                  className="fill-white stroke-forest-200"
                  strokeWidth="2"
                />
                <path
                  d="M 250,160 Q 400,80 600,180"
                  className="fill-none stroke-forest-200"
                  strokeWidth="1"
                  strokeDasharray="4"
                />
                {[[200, 160], [250, 120], [300, 200], [500, 160], [600, 240], [150, 220], [550, 120]].map(
                  (pt, i) => (
                    <circle
                      key={i}
                      cx={pt[0]}
                      cy={pt[1]}
                      r="3"
                      className="fill-forest-300 animate-pulse"
                      style={{ animationDelay: `${i * 0.2}s` }}
                    />
                  )
                )}
                <g>
                  <circle cx="620" cy="140" r="12" className="fill-red-500/20 animate-ping" />
                  <circle cx="620" cy="140" r="5" className="fill-red-500 stroke-white" strokeWidth="2" />
                  <path d="M 620,130 L 620,105" className="stroke-forest-800" strokeWidth="1" />
                  <rect x="565" y="70" width="110" height="30" rx="4" className="fill-forest-900" />
                  <text x="578" y="90" className="fill-white text-[10px] font-bold" style={{ fontFamily: 'var(--font-sans)' }}>
                    Anomaly: +412%
                  </text>
                </g>
              </svg>
            </div>
          </div>
        </AgentMessage>
      </div>
    </ChatContainer>
  );
};
