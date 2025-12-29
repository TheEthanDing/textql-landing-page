'use client';

import React from 'react';
import { motion } from 'framer-motion';
import {
  BookOpen,
  Calendar,
  Clock,
  Repeat,
  Slack,
  Mail,
  Bell,
  Zap,
  CheckCircle,
  ArrowRight,
  Play,
  Users,
  BarChart3,
  FileText,
  Settings,
  Shield,
} from 'lucide-react';
import { Navbar } from '@/components/sections/Navbar';
import { Footer } from '@/components/sections/Footer';
import {
  ProductHero,
  ProductFeatureGrid,
  ProductStats,
  ProductCTA,
} from '@/components/product';
import { Container, Section, Heading, Text, Badge } from '@/components/ui';
import { PlaybookListVisual, PlaybookEditorVisual } from '@/components/graphics';

// Combined visual showing both graphics in stacked layout
const PlaybooksHeroVisual = () => (
  <div className="relative w-full min-h-[520px]">
    {/* List View - top left */}
    <div className="absolute top-0 left-0 w-[90%]">
      <PlaybookListVisual />
    </div>
    {/* Editor View - bottom right, overlapping */}
    <div className="absolute bottom-0 right-0 w-[75%]">
      <PlaybookEditorVisual />
    </div>
  </div>
);

// How It Works Section
const HowItWorks = () => {
  const steps = [
    {
      number: '01',
      icon: FileText,
      title: 'Define Your Analysis',
      description:
        'Write your analysis in plain English. "Generate a weekly summary of sales by region" or "Alert me when inventory drops below threshold."',
    },
    {
      number: '02',
      icon: Calendar,
      title: 'Set Your Schedule',
      description:
        'Choose when to run—daily, weekly, monthly, or custom cron expressions. Run at 9 AM every Monday or the first day of each quarter.',
    },
    {
      number: '03',
      icon: Bell,
      title: 'Configure Delivery',
      description:
        'Send results to Slack channels, email recipients, or both. Tag stakeholders and enable follow-up questions in threads.',
    },
    {
      number: '04',
      icon: Repeat,
      title: 'Automate & Iterate',
      description:
        'Your playbook runs automatically on schedule. Review results, refine the analysis, and let insights flow to your team.',
    },
  ];

  return (
    <Section background="light" padding="xl">
      <Container>
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <Badge variant="muted" className="mb-4">
            <Zap size={12} className="mr-1.5 text-orange" />
            How It Works
          </Badge>
          <Heading level={2} className="mb-4">
            From question to automated insight{' '}
            <span className="italic text-forest-600">in minutes</span>
          </Heading>
          <Text variant="lead" className="max-w-2xl mx-auto">
            No code, no complex configuration. Just describe what you want to know and when you want
            to know it.
          </Text>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <motion.div
              key={step.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="relative"
            >
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-8 left-[60%] w-full h-0.5 bg-gradient-to-r from-forest-200 to-transparent" />
              )}

              <div className="relative bg-cream-50 rounded-2xl p-6 border border-cream-200">
                <div className="absolute -top-3 -left-3 w-8 h-8 rounded-full bg-forest-900 flex items-center justify-center">
                  <span className="text-xs font-bold text-cream-50">{step.number}</span>
                </div>

                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-forest-100 to-forest-50 flex items-center justify-center mb-4">
                  <step.icon size={24} className="text-forest-700" />
                </div>

                <h3 className="text-lg font-semibold text-forest-900 mb-2">{step.title}</h3>
                <p className="text-sm text-forest-600">{step.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </Container>
    </Section>
  );
};

// Use Cases Section
const UseCases = () => {
  const cases = [
    {
      title: 'Executive Reporting',
      description:
        'Automatically generate weekly or monthly executive summaries with KPIs, trends, and insights delivered before your Monday meeting.',
      example: '"Send me a revenue summary every Monday at 8 AM"',
    },
    {
      title: 'Anomaly Detection',
      description:
        'Monitor critical metrics and get alerted when something unusual happens—before it becomes a problem.',
      example: '"Alert me if daily signups drop more than 20%"',
    },
    {
      title: 'Operational Alerts',
      description:
        'Track inventory levels, support queue depth, or system health metrics and notify the right team instantly.',
      example: '"Notify #ops-alerts when inventory falls below 100 units"',
    },
    {
      title: 'Customer Intelligence',
      description:
        'Identify at-risk customers, track engagement patterns, or surface expansion opportunities on a schedule.',
      example: '"Weekly report on customers showing churn signals"',
    },
  ];

  return (
    <Section background="light" padding="xl">
      <Container>
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <Badge variant="accent" className="mb-4">
              Use Cases
            </Badge>
            <Heading level={2} className="mb-4">
              Insights that find you,{' '}
              <span className="italic text-forest-600">not the other way around</span>
            </Heading>
            <Text variant="lead" className="mb-8">
              Stop manually running the same analyses. Let playbooks deliver insights to your team
              automatically.
            </Text>
          </motion.div>

          <div className="space-y-4">
            {cases.map((useCase, index) => (
              <motion.div
                key={useCase.title}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-cream-50 rounded-xl p-5 border border-cream-200 hover:border-accent-emerald/30 transition-colors"
              >
                <h3 className="font-semibold text-forest-900 mb-1">{useCase.title}</h3>
                <p className="text-sm text-forest-600 mb-3">{useCase.description}</p>
                <div className="flex items-center gap-2 text-xs">
                  <span className="text-forest-400">Example:</span>
                  <code className="bg-white px-2 py-1 rounded border border-cream-200 text-forest-700 italic">
                    {useCase.example}
                  </code>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </Container>
    </Section>
  );
};

// Delivery Channels Section
const DeliverySection = () => {
  const channels = [
    {
      icon: Slack,
      name: 'Slack',
      description: 'Deliver to any channel with rich formatting',
      features: ['Thread follow-ups', 'User mentions', 'Interactive charts'],
    },
    {
      icon: Mail,
      name: 'Email',
      description: 'Send formatted reports to any recipient',
      features: ['Multiple recipients', 'Attached files', 'Scheduled digests'],
    },
  ];

  return (
    <Section background="light" padding="lg">
      <Container>
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <Heading level={3} className="mb-2">
            Deliver insights where your team works
          </Heading>
          <Text variant="body" className="text-forest-600">
            Results go directly to Slack or email—no login required.
          </Text>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 max-w-3xl mx-auto">
          {channels.map((channel, index) => (
            <motion.div
              key={channel.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-white rounded-xl p-6 border border-cream-200 hover:shadow-lg transition-all"
            >
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-forest-100 to-forest-50 flex items-center justify-center mb-4">
                <channel.icon size={24} className="text-forest-700" />
              </div>
              <h3 className="text-lg font-semibold text-forest-900 mb-2">{channel.name}</h3>
              <p className="text-sm text-forest-600 mb-4">{channel.description}</p>
              <ul className="space-y-2">
                {channel.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-2 text-sm text-forest-600">
                    <CheckCircle size={14} className="text-accent-emerald" />
                    {feature}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </Container>
    </Section>
  );
};

export default function PlaybooksPage() {
  const features = [
    {
      icon: Calendar,
      title: 'Flexible Scheduling',
      description:
        'Run daily, weekly, monthly, or use custom cron expressions for complex schedules.',
      detail: 'First Monday of month, every weekday at 9 AM, or any pattern you need.',
    },
    {
      icon: Slack,
      title: 'Slack Integration',
      description:
        'Deliver results directly to channels with rich formatting. Recipients can ask follow-up questions.',
      detail: 'Tag users, post to private channels, and enable threaded discussions.',
    },
    {
      icon: Mail,
      title: 'Email Delivery',
      description:
        'Send formatted reports with charts and tables to any email recipients.',
      detail: 'Perfect for stakeholders who prefer email over Slack.',
    },
    {
      icon: Users,
      title: 'Team Collaboration',
      description: 'Share playbooks across your organization. Control who can view, edit, or run.',
      detail: 'Role-based permissions keep sensitive analyses secure.',
    },
    {
      icon: BarChart3,
      title: 'Rich Outputs',
      description:
        'Results include visualizations, data tables, and natural language explanations.',
      detail: 'Not just raw data—actual insights your team can act on.',
    },
    {
      icon: Settings,
      title: 'Version Control',
      description: 'Track changes to your playbooks over time. Roll back if needed.',
      detail: 'Full audit trail of who changed what and when.',
    },
  ];

  const stats = [
    { value: '10x', label: 'Hours saved weekly', detail: 'Per analyst on reporting' },
    { value: '100%', label: 'On-time delivery', detail: 'Never miss a scheduled report' },
    { value: '24/7', label: 'Always running', detail: 'Even when you sleep' },
    { value: '0', label: 'Manual work', detail: 'Fully automated' },
  ];

  return (
    <>
      <Navbar />
      <main>
        <ProductHero
          badge="Automation"
          badgeIcon={BookOpen}
          title="Automate your"
          titleAccent="recurring insights."
          description="Playbooks turn your best analyses into automated workflows. Schedule reports, alerts, and dashboards to run on your timeline—delivered to Slack or email."
          primaryCta="Create Your First Playbook"
          secondaryCta="See Documentation"
          gradient="emerald"
          visual={<PlaybooksHeroVisual />}
        />

        <ProductStats stats={stats} />

        <HowItWorks />

        <ProductFeatureGrid
          title="Everything you need to"
          titleAccent="automate insights"
          subtitle="Build, schedule, and deliver recurring analyses without writing code."
          features={features}
          columns={3}
        />

        <UseCases />

        <DeliverySection />

        <ProductCTA
          title="Ready to automate your reporting?"
          subtitle="Create your first playbook in minutes. No engineering required."
          primaryCta="Get Started"
          secondaryCta="Talk to Sales"
          variant="dark"
        />
      </main>
      <Footer />
    </>
  );
}
