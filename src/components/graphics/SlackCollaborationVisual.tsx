'use client';

import React, { useState, useEffect } from 'react';
import { SlackHeader, SlackContainer } from './shared';

export const SlackCollaborationVisual: React.FC = () => {
  const [step, setStep] = useState(0);

  useEffect(() => {
    let mounted = true;
    const loop = async () => {
      while (mounted) {
        setStep(0);
        await new Promise((r) => setTimeout(r, 500));
        setStep(1); // User
        await new Promise((r) => setTimeout(r, 1500));
        setStep(2); // Analyst tags
        await new Promise((r) => setTimeout(r, 1500));
        setStep(3); // Agent reply
        await new Promise((r) => setTimeout(r, 5500));
      }
    };
    loop();
    return () => {
      mounted = false;
    };
  }, []);

  return (
    <SlackContainer>
      <SlackHeader channel="marketing-analytics" />
      <div className="p-6 bg-white space-y-6 flex-1 relative">
        {/* User */}
        <div
          className={`flex gap-3 transition-opacity duration-500 ${
            step >= 1 ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <div className="w-9 h-9 rounded bg-blue-100 flex-shrink-0 flex items-center justify-center text-blue-700 font-bold text-xs border border-blue-200">
            MJ
          </div>
          <div className="flex flex-col">
            <div className="flex items-baseline gap-2">
              <span className="font-bold text-forest-900 text-sm">Mike Johnson</span>
              <span className="text-xs text-gray-400">10:23 AM</span>
            </div>
            <div className="text-sm text-forest-800 mt-1">
              <span className="text-blue-600 bg-blue-50 px-1 rounded mr-1">@Sarah</span> Q3
              attribution numbers?
            </div>
          </div>
        </div>

        {/* Thread */}
        <div
          className={`flex gap-3 pl-8 relative transition-opacity duration-500 ${
            step >= 2 ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <div className="absolute left-4 top-[-20px] bottom-6 w-0.5 bg-gray-200 rounded-bl-lg border-b-0"></div>
          <div className="absolute left-4 top-6 w-3 h-3 border-l-2 border-b-2 border-gray-200 rounded-bl-lg"></div>

          <div className="w-9 h-9 rounded bg-purple-100 flex-shrink-0 flex items-center justify-center text-purple-700 font-bold text-xs border border-purple-200">
            SC
          </div>
          <div className="flex flex-col">
            <div className="flex items-baseline gap-2">
              <span className="font-bold text-forest-900 text-sm">Sarah Chen</span>
              <span className="text-xs text-gray-400">10:24 AM</span>
            </div>
            <div className="text-sm text-forest-800 mt-1">
              <span className="text-blue-600 bg-blue-50 px-1 rounded font-medium">@TextQL</span>{' '}
              pull by channel.
            </div>
          </div>
        </div>

        {/* Agent */}
        <div
          className={`flex gap-3 pl-8 relative transition-opacity duration-500 ${
            step >= 3 ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <div className="absolute left-4 top-[-30px] bottom-8 w-0.5 bg-gray-200"></div>
          <div className="absolute left-4 top-6 w-3 h-3 border-l-2 border-b-2 border-gray-200 rounded-bl-lg"></div>

          <div className="w-9 h-9 rounded bg-forest-900 flex-shrink-0 flex items-center justify-center text-white font-bold text-xs shadow-md">
            T
          </div>
          <div className="w-full">
            <div className="flex items-baseline gap-2">
              <span className="font-bold text-forest-900 text-sm">TextQL</span>
              <span className="text-[10px] bg-cream-100 px-1.5 py-0.5 rounded text-forest-500 uppercase tracking-wide font-bold">
                APP
              </span>
              <span className="text-xs text-gray-400">10:24 AM</span>
            </div>
            <div className="text-sm text-forest-700 mt-2 border-l-2 border-forest-200 pl-3">
              <span className="font-bold">Paid Search</span> drove 45% of conversions.
              <div className="mt-3 flex gap-1 h-12 items-end w-48">
                <div className="flex-1 bg-forest-200 rounded-t-sm h-[40%]"></div>
                <div className="flex-1 bg-accent-gold rounded-t-sm h-[80%]"></div>
                <div className="flex-1 bg-forest-200 rounded-t-sm h-[30%]"></div>
                <div className="flex-1 bg-forest-200 rounded-t-sm h-[50%]"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </SlackContainer>
  );
};
