'use client';

import React from 'react';

/**
 * Footer - TextQL branded footer
 *
 * Dark theme with bordered sections:
 * - Top: Link columns + decorative graphic
 * - Bottom: Legal links, copyright, large logo
 */

const LINKS = {
  Product: ['Agents', 'Ontology', 'White Label', 'Enterprise', 'Compare'],
  Solutions: ['Healthcare', 'Banking and Finance', 'Manufacturing', 'Insurance', 'Retail & E-commerce'],
  Company: ['About', 'Careers', 'Blog', 'LinkedIn', 'X / Twitter'],
  Resources: ['Pricing', 'Partners', 'Whitepaper', 'Documentation', 'Log In'],
};

// Decorative curved lines SVG component
const DecorativeLines: React.FC = () => (
  <svg
    viewBox="0 0 200 150"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className="w-full h-full"
  >
    {[...Array(12)].map((_, i) => (
      <path
        key={i}
        d={`M ${10 + i * 8} 150 Q ${60 + i * 6} ${80 - i * 3}, ${180 - i * 2} ${10 + i * 8}`}
        stroke="currentColor"
        strokeWidth="1"
        fill="none"
        opacity={0.4 + i * 0.05}
      />
    ))}
  </svg>
);

// TextQL Logo SVG
const TextQLLogo: React.FC<{ className?: string }> = ({ className }) => (
  <svg
    viewBox="0 0 240 60"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
  >
    {/* X icon mark */}
    <g>
      {/* Outer X shape */}
      <path
        d="M5 5 L25 30 L5 55 L15 55 L30 35 L45 55 L55 55 L35 30 L55 5 L45 5 L30 25 L15 5 Z"
        fill="currentColor"
      />
      {/* Inner diamond cutout */}
      <path
        d="M30 20 L22 30 L30 40 L38 30 Z"
        className="fill-forest-900"
      />
    </g>
    {/* TextQL text */}
    <text
      x="65"
      y="43"
      fill="currentColor"
      fontSize="42"
      fontFamily="system-ui, -apple-system, sans-serif"
      fontWeight="500"
      letterSpacing="-1"
    >
      TextQL
    </text>
  </svg>
);

export const Footer: React.FC = () => {
  return (
    <footer className="bg-forest-900 text-gray-300">
      <div className="px-8 md:px-16 lg:px-24 py-12">
        {/* Top section - Links and graphic */}
        <div className="border border-forest-700 rounded-sm mb-4">
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_1fr_1fr_1fr_200px]">
            {/* Link columns */}
            {Object.entries(LINKS).map(([category, links], idx) => (
              <div
                key={category}
                className={`p-6 lg:p-8 ${idx < Object.keys(LINKS).length - 1 ? 'border-b lg:border-b-0 lg:border-r border-forest-700' : 'border-b lg:border-b-0 lg:border-r border-forest-700'}`}
              >
                <h4 className="text-xs font-medium tracking-[0.2em] uppercase text-forest-400 mb-6">
                  {category}
                </h4>
                <ul className="space-y-3">
                  {links.map((link) => (
                    <li key={link}>
                      <a
                        href="#"
                        className="text-sm text-forest-200 hover:text-white transition-colors"
                      >
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}

            {/* Decorative graphic */}
            <div className="hidden lg:flex items-center justify-center p-6 text-forest-500">
              <DecorativeLines />
            </div>
          </div>
        </div>

        {/* Bottom section - Legal and logo */}
        <div className="border border-forest-700 rounded-sm">
          <div className="grid grid-cols-1 lg:grid-cols-2">
            {/* Left - Legal links and copyright */}
            <div className="p-6 lg:p-8 border-b lg:border-b-0 lg:border-r border-forest-700 flex flex-col justify-between min-h-[180px]">
              {/* Legal links */}
              <div className="flex gap-8">
                <a
                  href="#"
                  className="text-xs font-medium tracking-[0.15em] uppercase text-forest-400 hover:text-white transition-colors"
                >
                  Terms of Service
                </a>
                <a
                  href="#"
                  className="text-xs font-medium tracking-[0.15em] uppercase text-forest-400 hover:text-white transition-colors"
                >
                  Privacy Policy
                </a>
              </div>

              {/* Copyright */}
              <p className="text-xs font-medium tracking-[0.1em] uppercase text-forest-500">
                @2025 TextQL, Inc. All rights reserved.
              </p>
            </div>

            {/* Right - Large logo */}
            <div className="p-6 lg:p-8 flex items-center justify-center lg:justify-end">
              <TextQLLogo className="w-64 lg:w-80 h-auto text-forest-200" />
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
