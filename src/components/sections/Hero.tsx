'use client';

import React, { useState } from 'react';
import { Visualizer } from '@/components/hero-visualizer';
import { LoginModal, Heading, WaveBackground } from '@/components/ui';

/**
 * Hero - Dieter Rams style
 *
 * Clean, functional design:
 * - Centered visualizer as focal point
 * - Fits within viewport height
 * - Logos carousel at bottom
 * - Forest green brand color
 */

const LOGOS = [
  { name: 'NBA' },
  { name: 'Dropbox' },
  { name: 'Lumeris' },
  { name: 'RxBenefits' },
  { name: 'Tackle' },
  { name: 'Quantivly' },
];

export const Hero: React.FC = () => {
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);

  return (
    <section className="relative h-screen overflow-hidden">
      {/* Animated wave background */}
      <WaveBackground theme="light" scale={1.2} coverage={1.5} cameraDistance={60} />

      <div className="relative z-10 h-full flex flex-col">
        {/* Spacer for navbar */}
        <div className="h-20 lg:h-24 flex-shrink-0" />

        {/* Hero content - centered layout */}
        <div className="flex-1 flex flex-col px-6 md:px-12 lg:px-16 py-4 min-h-0">
          {/* Top - Headline centered */}
          <div className="text-center mb-4 lg:mb-6 flex-shrink-0">
            <div className="mb-3">
              <span className="inline-block px-3 py-1.5 text-xs font-medium tracking-[0.15em] uppercase text-forest-600 bg-forest-50 rounded-full border border-forest-200">
                The Unified Data Stack
              </span>
            </div>

            <Heading level={1} className="mb-3">
              Stop querying. Start asking.
            </Heading>

            <p className="text-base lg:text-lg text-gray-600 leading-relaxed max-w-2xl mx-auto">
              TextQL connects to your entire data infrastructure and answers questions in plain English.{' '}
              <span className="text-forest-800 font-medium">No SQL required.</span>
            </p>
          </div>

          {/* Center - Visualizer as main focal point */}
          <div className="flex-1 flex flex-col items-center justify-center max-w-5xl mx-auto w-full min-h-0">
            <div className="relative w-full">
              <Visualizer onSubmit={() => setIsLoginModalOpen(true)} />
            </div>
          </div>

        </div>

        {/* Bottom - Logo carousel */}
        <div className="flex-shrink-0 py-4 lg:py-6 border-t border-gray-200/50 bg-cream-100/80 backdrop-blur-sm">
          <p className="text-center text-[10px] font-medium tracking-[0.2em] uppercase text-gray-400 mb-3">
            Trusted by data teams at
          </p>
          <div className="flex justify-center items-center gap-4 lg:gap-8 px-6 overflow-x-auto">
            {LOGOS.map((logo) => (
              <div
                key={logo.name}
                className="flex items-center justify-center h-8 px-4 text-gray-500 font-medium text-sm whitespace-nowrap opacity-60 hover:opacity-100 transition-opacity"
              >
                {logo.name}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Login Modal */}
      <LoginModal isOpen={isLoginModalOpen} onClose={() => setIsLoginModalOpen(false)} />
    </section>
  );
};
