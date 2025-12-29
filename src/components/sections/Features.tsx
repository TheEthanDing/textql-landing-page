'use client';

import React from 'react';
import { ArrowRight } from 'lucide-react';
import {
  MultiDatabaseVisual,
  MapDashboardVisual,
  OntologyVisual,
  SlackCollaborationVisual,
  MessyDataVisual,
  RootCauseVisual,
  DocumentationVisual,
  SecurityVisual,
} from '@/components/graphics';
import { Section, Heading } from '@/components/ui';

/**
 * Features - Dieter Rams style
 *
 * Clean, functional design:
 * - Generous whitespace
 * - Clear grid layout
 * - No decorative tilts
 * - Forest green brand color
 */

const FEATURES = [
  {
    index: 1,
    badge: 'Analysis',
    title: 'Query any database',
    description:
      'Connect to Snowflake, Databricks, Postgres, and more. Our agent understands the dialects of every major data warehouse and joins them instantly in one session.',
    Visual: MultiDatabaseVisual,
  },
  {
    index: 2,
    badge: 'Visualization',
    title: 'Generate instant dashboards',
    description:
      'Spin up live dashboards from a single conversation. Visualize trends or map anomalies in seconds and export them to your favorite BI tool.',
    Visual: MapDashboardVisual,
  },
  {
    index: 3,
    badge: 'Memory',
    title: 'Get smarter as you use it',
    description:
      'TextQL builds a permanent memory of your business logic. It learns your specific definitions and metrics over time, ensuring consistency across Tableau, Looker, and dbt.',
    Visual: OntologyVisual,
  },
  {
    index: 4,
    badge: 'Collaboration',
    title: 'Work inside your tools',
    description:
      "Don't force your team to learn a new tool. Tag TextQL in Slack threads to answer questions instantly, or let analysts delegate simple requests while staying in the loop.",
    Visual: SlackCollaborationVisual,
  },
  {
    index: 5,
    badge: 'Discovery',
    title: 'Make sense of messy data',
    description:
      "The agent cuts through 'customer_v1_final_backup' tables. It scans schema, usage logs, and freshness to identify, clean, and govern your canonical datasets.",
    Visual: MessyDataVisual,
  },
  {
    index: 6,
    badge: 'Monitoring',
    title: 'Monitor your business 24/7',
    description:
      'Set thresholds in plain English. When metrics dip, TextQL investigates the root cause and notifies you with the "why"—so you wake up to answers, not just alarms.',
    Visual: RootCauseVisual,
  },
  {
    index: 7,
    badge: 'Knowledge',
    title: 'Learn from your documentation',
    description:
      'We read your Notion, Confluence, and Google Docs to understand your business context. TextQL gets smarter as you write documentation.',
    Visual: DocumentationVisual,
  },
  {
    index: 8,
    badge: 'Security',
    title: 'Enforce enterprise governance',
    description:
      'Role-based access control and audit logs for every query. Enterprise-grade security built-in, ensuring your data remains safe and compliant.',
    Visual: SecurityVisual,
  },
];

export const Features: React.FC = () => {
  return (
    <Section background="light" padding="xl">
      <div className="px-8 md:px-16 lg:px-24">
        {/* Header */}
        <div className="max-w-3xl mb-20 lg:mb-24">
          <span className="inline-block text-xs font-medium tracking-[0.2em] uppercase text-gray-500 mb-6">
            Capabilities
          </span>
          <Heading level={2}>
            Work with an agent that can...
          </Heading>
          <p className="mt-8 text-xl text-gray-600 leading-relaxed max-w-xl">
            From simple ad-hoc questions to complex governance, see how TextQL handles the entire
            lifecycle of data analysis.
          </p>
        </div>

        {/* Features list */}
        <div className="space-y-20 lg:space-y-24">
          {FEATURES.map((feature, idx) => (
            <div
              key={feature.title}
              className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center"
            >
              {/* Copy Section */}
              <div className={`lg:col-span-4 ${idx % 2 === 1 ? 'lg:order-2 lg:col-start-9' : ''}`}>
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 rounded-lg bg-forest-50 border border-forest-200 flex items-center justify-center font-mono text-sm font-bold text-forest-600">
                    0{feature.index}
                  </div>
                  <span className="px-3 py-1 text-xs font-medium tracking-[0.1em] uppercase text-forest-700 bg-forest-50 rounded-full border border-forest-200">
                    {feature.badge}
                  </span>
                </div>

                <Heading level={3} className="mb-4">
                  {feature.title}
                </Heading>
                <p className="text-lg text-gray-600 leading-relaxed mb-6">
                  {feature.description}
                </p>

                <button className="group flex items-center gap-2 text-forest-700 font-medium hover:text-forest-900 transition-colors">
                  Learn more
                  <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
                </button>
              </div>

              {/* Visual Section */}
              <div className={`lg:col-span-7 ${idx % 2 === 1 ? 'lg:order-1' : 'lg:col-start-6'}`}>
                <feature.Visual />
              </div>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
};
