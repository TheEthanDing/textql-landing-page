'use client';

import React, { useState, useEffect } from 'react';
import { SlackHeader, SlackContainer } from './shared';

export const RootCauseVisual: React.FC = () => {
  const [step, setStep] = useState(0);

  useEffect(() => {
    let mounted = true;
    const loop = async () => {
      while (mounted) {
        setStep(0);
        await new Promise((r) => setTimeout(r, 500));
        setStep(1); // Alert
        await new Promise((r) => setTimeout(r, 1500));
        setStep(2); // Insight
        await new Promise((r) => setTimeout(r, 7000));
      }
    };
    loop();
    return () => {
      mounted = false;
    };
  }, []);

  return (
    <SlackContainer>
      <SlackHeader channel="growth-alerts" />
      <div className="flex-1 bg-white p-6 space-y-6">
        {/* Alert */}
        <div
          className={`flex gap-3 transition-opacity duration-500 ${
            step >= 1 ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <div className="w-9 h-9 rounded bg-forest-900 flex-shrink-0 flex items-center justify-center text-white font-bold text-xs shadow-sm">
            T
          </div>
          <div className="w-full">
            <div className="flex items-baseline gap-2 mb-1">
              <span className="font-bold text-forest-900 text-sm">TextQL</span>
              <span className="bg-cream-200 text-forest-600 px-1.5 py-0.5 rounded text-[9px] font-mono tracking-wide uppercase">
                APP
              </span>
              <span className="text-xs text-gray-400">9:41 AM</span>
            </div>
            <div className="text-forest-800 leading-relaxed text-sm">
              <span className="text-red-600 font-bold">Alert:</span> Daily Churn Rate reached{' '}
              <span className="font-bold">5.2%</span>.
            </div>
          </div>
        </div>

        {/* Thread */}
        <div
          className={`ml-4 pl-4 border-l-2 border-cream-200 space-y-4 transition-opacity duration-500 ${
            step >= 2 ? 'opacity-100' : 'opacity-0'
          }`}
        >
          {/* Insight */}
          <div className="flex gap-3">
            <div className="w-6 h-6 rounded bg-forest-900 flex-shrink-0 flex items-center justify-center text-white font-bold text-[10px]">
              T
            </div>
            <div className="w-full">
              <div className="flex items-baseline gap-2 mb-1">
                <span className="font-bold text-forest-900 text-xs">TextQL</span>
                <span className="bg-cream-200 text-forest-600 px-1 py-px rounded text-[8px] font-mono uppercase">
                  APP
                </span>
                <span className="text-[10px] text-gray-400">9:42 AM</span>
              </div>
              <div className="text-forest-800 text-xs leading-relaxed mb-3">
                The spike is driven by{' '}
                <span className="font-bold bg-red-50 text-red-700 px-1 rounded border border-red-100">
                  Mobile v4.2
                </span>{' '}
                users.
              </div>

              {/* Mini Chart */}
              <div className="bg-white border border-cream-300 rounded p-3 shadow-sm w-full max-w-[220px] space-y-2">
                <div className="flex items-center gap-2 text-[10px]">
                  <span className="w-8 text-right text-gray-500">v4.1</span>
                  <div className="flex-1 h-2 bg-gray-100 rounded-full">
                    <div className="h-full bg-forest-300 w-[15%] rounded-full"></div>
                  </div>
                  <span className="w-8 font-mono text-gray-600">0.8%</span>
                </div>
                <div className="flex items-center gap-2 text-[10px]">
                  <span className="w-8 text-right text-gray-500">v4.2</span>
                  <div className="flex-1 h-2 bg-red-100 rounded-full">
                    <div className="h-full bg-red-500 w-[92%] rounded-full"></div>
                  </div>
                  <span className="w-8 font-mono text-red-600 font-bold">5.2%</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </SlackContainer>
  );
};
