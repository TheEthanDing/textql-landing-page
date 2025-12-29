'use client';

import React, { useState } from 'react';
import { Search, BookOpen, Bell, ArrowRight } from 'lucide-react';
import { Section, Heading } from '@/components/ui';

/**
 * Pillars - Dieter Rams style
 *
 * Clean, functional design:
 * - Simple toggle switches
 * - Clear hierarchy
 * - No decorative tilts
 * - Forest green brand color
 */

const PILLARS = [
  {
    id: 'analyze',
    icon: Search,
    title: 'Analyze',
    headline: 'Ask questions in English.',
    subheadline: 'Get answers in seconds.',
    description: 'TextQL writes the SQL, joins the tables across your warehouse, and explains the results.',
  },
  {
    id: 'learn',
    icon: BookOpen,
    title: 'Learn',
    headline: 'It remembers your definitions.',
    subheadline: 'Forever.',
    description: 'Teach it "churn" once, and every future query uses your exact business logic.',
  },
  {
    id: 'watch',
    icon: Bell,
    title: 'Watch',
    headline: 'It monitors your metrics.',
    subheadline: 'While you sleep.',
    description: 'Set thresholds in plain language. Get notified with the "why", not just alarms.',
  },
];

export const Pillars: React.FC = () => {
  const [activePillar, setActivePillar] = useState(0);

  return (
    <Section background="dark" padding="xl">
      <div className="px-8 md:px-16 lg:px-24">
        {/* Header */}
        <div className="max-w-2xl mb-20 lg:mb-24">
          <span className="inline-block text-xs font-medium tracking-[0.2em] uppercase text-forest-400 mb-6">
            Capabilities
          </span>
          <Heading level={2} dark>
            One agent. Three superpowers.
          </Heading>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-start">
          {/* Left - Toggle buttons */}
          <div>
            <div className="inline-flex flex-col gap-3 p-4 rounded-2xl bg-forest-800/50 border border-forest-700">
              {PILLARS.map((pillar, index) => (
                <button
                  key={pillar.id}
                  onClick={() => setActivePillar(index)}
                  className={`relative flex items-center gap-4 px-5 py-4 rounded-xl transition-all duration-200 ${
                    activePillar === index
                      ? 'bg-forest-700 shadow-sm'
                      : 'bg-transparent hover:bg-forest-800'
                  }`}
                >
                  {/* Icon */}
                  <div className={`w-12 h-12 rounded-lg flex items-center justify-center transition-colors ${
                    activePillar === index
                      ? 'bg-emerald text-white'
                      : 'bg-forest-700 text-forest-300'
                  }`}>
                    <pillar.icon size={20} />
                  </div>
                  <div className="text-left">
                    <span className={`block text-lg font-semibold transition-colors ${
                      activePillar === index ? 'text-white' : 'text-forest-200'
                    }`}>
                      {pillar.title}
                    </span>
                    <span className="block text-sm text-forest-400">
                      {pillar.headline.split('.')[0]}
                    </span>
                  </div>

                  {/* Active indicator */}
                  {activePillar === index && (
                    <div className="absolute right-4 w-2 h-2 rounded-full bg-emerald" />
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* Right - Content */}
          <div className="lg:pt-8 relative">
            {PILLARS.map((pillar, index) => (
              <div
                key={pillar.id}
                className={`transition-all duration-300 ${
                  activePillar === index
                    ? 'opacity-100 translate-y-0'
                    : 'opacity-0 translate-y-4 absolute inset-0 pointer-events-none'
                }`}
              >
                <Heading level={3} dark className="mb-4">
                  {pillar.headline} {pillar.subheadline}
                </Heading>
                <p className="text-xl text-forest-300 leading-relaxed mb-8 max-w-lg">
                  {pillar.description}
                </p>
                <button className="group flex items-center gap-2 text-white font-medium">
                  Learn more
                  <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
};
