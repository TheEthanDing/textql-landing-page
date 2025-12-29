'use client';

import React from 'react';
import { Shield, Lock, Server, CheckCircle2 } from 'lucide-react';
import { Section, Heading } from '@/components/ui';

/**
 * Enterprise - Dieter Rams style
 *
 * Clean, functional design:
 * - Generous whitespace
 * - Clear grid layout
 * - No decorative tilts
 * - Forest green brand color
 */

const TRUST_ITEMS = [
  {
    icon: Shield,
    title: 'Security',
    description: 'SOC 2 Type II compliant. Your data never leaves your environment.',
    stats: ['SOC 2 Type II', 'HIPAA Ready', 'GDPR Compliant'],
  },
  {
    icon: Lock,
    title: 'Governance',
    description: 'Role-based access control. Full audit logs for every query.',
    stats: ['RBAC', 'Audit Logs', 'SSO/SAML'],
  },
  {
    icon: Server,
    title: 'Scale',
    description: 'Queries billions of rows in seconds. On-prem or cloud.',
    stats: ['10B+ rows', '<2s latency', '99.9% uptime'],
  },
];

export const Enterprise: React.FC = () => {
  return (
    <Section background="dark" padding="xl">
      <div className="px-8 md:px-16 lg:px-24">
        {/* Header */}
        <div className="max-w-3xl mb-20 lg:mb-24">
          <span className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium tracking-[0.15em] uppercase text-forest-300 bg-forest-800 rounded-full border border-forest-700 mb-8">
            <div className="w-2 h-2 rounded-full bg-emerald" />
            Enterprise Ready
          </span>
          <Heading level={2} dark>
            Built for enterprise data teams.
          </Heading>
          <p className="mt-8 text-xl text-forest-300 leading-relaxed max-w-xl">
            Security, governance, and scale—without compromise.
          </p>
        </div>

        {/* Trust cards */}
        <div className="grid md:grid-cols-3 gap-8 lg:gap-12">
          {TRUST_ITEMS.map((item) => (
            <div
              key={item.title}
              className="bg-forest-800 rounded-2xl p-8 lg:p-10 border border-forest-700"
            >
              {/* Icon */}
              <div className="w-14 h-14 rounded-xl bg-forest-700 border border-forest-600 flex items-center justify-center mb-8">
                <item.icon size={24} className="text-emerald" />
              </div>

              <Heading level={3} dark className="mb-3">
                {item.title}
              </Heading>
              <p className="text-forest-300 leading-relaxed mb-8">{item.description}</p>

              {/* Stats badges */}
              <div className="flex flex-wrap gap-2">
                {item.stats.map((stat) => (
                  <div
                    key={stat}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-forest-900 border border-forest-700"
                  >
                    <CheckCircle2 size={12} className="text-emerald" />
                    <span className="text-xs font-medium text-forest-200">{stat}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Trust logos */}
        <div className="mt-20 pt-12 border-t border-forest-800">
          <p className="text-center text-xs font-medium tracking-[0.2em] uppercase text-forest-500 mb-8">
            Trusted by data teams at
          </p>
          <div className="flex justify-center items-center gap-12 opacity-50">
            {['Fortune 500', 'Enterprise', 'Scale-ups'].map((label) => (
              <div key={label} className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-forest-800 border border-forest-700" />
                <span className="text-sm text-forest-400 font-medium">{label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
};
