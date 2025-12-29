'use client';

import React from 'react';
import { Clock, Brain, Calendar } from 'lucide-react';
import { Section, Heading } from '@/components/ui';

/**
 * Problem - Dieter Rams style
 *
 * Clean, functional design:
 * - Generous whitespace
 * - Clear grid layout
 * - No decorative tilts
 * - Forest green brand color
 */

const STATS = [
  {
    icon: Clock,
    value: '3-5',
    unit: 'days',
    label: 'per query',
    sublabel: 'Every question needs a ticket',
  },
  {
    icon: Brain,
    value: '47',
    unit: '%',
    label: 'conflicting definitions',
    sublabel: 'Business logic is scattered',
  },
  {
    icon: Calendar,
    value: '6+',
    unit: 'weeks',
    label: 'for dashboards',
    sublabel: 'Ad-hoc analysis is a luxury',
  },
];

export const Problem: React.FC = () => {
  return (
    <Section background="light" padding="xl">
      <div className="px-8 md:px-16 lg:px-24">
        {/* Header */}
        <div className="max-w-3xl mb-20 lg:mb-24">
          <span className="inline-block text-xs font-medium tracking-[0.2em] uppercase text-gray-500 mb-6">
            The Problem
          </span>
          <Heading level={2}>
            Your data stack is a mess. That&apos;s not your fault.
          </Heading>
        </div>

        {/* Stats grid */}
        <div className="grid md:grid-cols-3 gap-8 lg:gap-12">
          {STATS.map((stat) => (
            <div key={stat.label} className="bg-white rounded-2xl p-8 lg:p-10 shadow-sm border border-gray-200">
              {/* Icon */}
              <div className="w-14 h-14 rounded-xl bg-forest-50 border border-forest-200 flex items-center justify-center mb-8">
                <stat.icon size={24} className="text-forest-600" />
              </div>

              {/* Stat value */}
              <div className="flex items-baseline gap-2 mb-4">
                <span className="text-stat font-bold text-forest-900">
                  {stat.value}
                </span>
                <span className="text-2xl font-medium text-gray-500">{stat.unit}</span>
              </div>

              {/* Label */}
              <div>
                <span className="block text-lg font-medium text-forest-800">{stat.label}</span>
                <span className="block text-sm text-gray-500 mt-1">{stat.sublabel}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
};
