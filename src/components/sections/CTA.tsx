'use client';

import React from 'react';
import { ArrowRight, Mail, User, Building2 } from 'lucide-react';
import { Section, Heading } from '@/components/ui';

/**
 * CTA - Dieter Rams style
 *
 * Clean, functional design:
 * - Generous whitespace
 * - No decorative tilts
 * - Forest green brand color
 */

export const CTA: React.FC = () => {
  return (
    <Section background="dark" padding="xl">
      <div className="px-8 md:px-16 lg:px-24 grid lg:grid-cols-2 gap-16 lg:gap-24 items-start">
        {/* Left - Copy */}
        <div>
          <span className="inline-block text-xs font-medium tracking-[0.2em] uppercase text-forest-400 mb-8">
            Get Started
          </span>

          <Heading level={2} dark className="mb-8">
            Ready to stop stitching?
          </Heading>

          <p className="text-xl text-forest-300 leading-relaxed max-w-md mb-12">
            Join the data teams that have already made the switch to conversational analytics.
          </p>

          {/* Benefits */}
          <div className="space-y-4">
            {['15-minute setup', 'No credit card required', 'Cancel anytime'].map((benefit) => (
              <div key={benefit} className="flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-emerald" />
                <span className="text-sm text-forest-300">{benefit}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Right - Form */}
        <div className="bg-forest-800 rounded-2xl p-8 lg:p-10 border border-forest-700">
          <Heading level={3} dark className="mb-8">
            Request a demo
          </Heading>

          <form className="space-y-5">
            {/* Name field */}
            <div className="relative">
              <User size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-forest-400" />
              <input
                type="text"
                placeholder="Full name"
                className="w-full pl-12 pr-4 py-4 bg-forest-900 text-white placeholder-forest-500 rounded-lg border border-forest-700 focus:border-emerald focus:outline-none transition-colors"
              />
            </div>

            {/* Email field */}
            <div className="relative">
              <Mail size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-forest-400" />
              <input
                type="email"
                placeholder="Work email"
                className="w-full pl-12 pr-4 py-4 bg-forest-900 text-white placeholder-forest-500 rounded-lg border border-forest-700 focus:border-emerald focus:outline-none transition-colors"
              />
            </div>

            {/* Company field */}
            <div className="relative">
              <Building2 size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-forest-400" />
              <input
                type="text"
                placeholder="Company"
                className="w-full pl-12 pr-4 py-4 bg-forest-900 text-white placeholder-forest-500 rounded-lg border border-forest-700 focus:border-emerald focus:outline-none transition-colors"
              />
            </div>

            {/* Submit button */}
            <button
              type="submit"
              className="w-full flex items-center justify-center gap-2 px-6 py-4 bg-emerald text-white font-semibold rounded-lg hover:bg-emerald-hover transition-colors"
            >
              Get a Demo
              <ArrowRight size={18} />
            </button>
          </form>

          <p className="mt-6 text-xs text-forest-500 text-center">
            By submitting, you agree to our{' '}
            <a href="#" className="text-forest-300 hover:text-white transition-colors">Privacy Policy</a>
          </p>
        </div>
      </div>
    </Section>
  );
};
