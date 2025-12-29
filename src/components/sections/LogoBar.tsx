'use client';

import React from 'react';
import { Section } from '@/components/ui';

/**
 * LogoBar - Dieter Rams style
 *
 * Clean, functional design:
 * - Minimal section
 * - No decorative elements
 * - Forest green brand color
 */

const LOGOS = [
  { name: 'NBA', width: 60 },
  { name: 'Dropbox', width: 100 },
  { name: 'Lumeris', width: 90 },
  { name: 'RxBenefits', width: 100 },
  { name: 'Tackle', width: 80 },
  { name: 'Quantivly', width: 90 },
];

export const LogoBar: React.FC = () => {
  return (
    <Section background="light" padding="lg" className="overflow-hidden">
      <div className="px-8 md:px-16 lg:px-24">
        <p className="text-center text-xs font-medium tracking-wider uppercase text-gray-500 mb-10">
          Trusted by data teams at
        </p>

        <div className="flex flex-wrap justify-center items-center gap-6 lg:gap-10">
          {LOGOS.map((logo) => (
            <div
              key={logo.name}
              className="flex items-center justify-center h-14 px-6 bg-white rounded-lg border border-gray-200 opacity-70 hover:opacity-100 transition-opacity"
              style={{ minWidth: logo.width + 40 }}
            >
              <span className="text-gray-600 font-semibold text-sm tracking-tight">{logo.name}</span>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
};
