'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Layers,
  GitBranch,
  Box,
  Link2,
  Calculator,
  Database,
  CheckCircle,
  ArrowRight,
  Sparkles,
  RefreshCw,
  Shield,
  Users,
  BookOpen,
  Target,
  Zap,
  Lock,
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
import { OntologyGraphVisual, SemanticLayerEditor } from '@/components/graphics';

// Combined visual showing both graphics in stacked layout
const OntologyHeroVisual = () => (
  <div className="relative w-full min-h-[520px]">
    {/* Ontology Graph - top left */}
    <div className="absolute top-0 left-0 w-[90%]">
      <OntologyGraphVisual />
    </div>
    {/* YAML Editor - bottom right, overlapping */}
    <div className="absolute bottom-0 right-0 w-[75%]">
      <SemanticLayerEditor />
    </div>
  </div>
);

// Why Ontology Section
const WhyOntology = () => {
  const reasons = [
    {
      icon: Target,
      title: 'Deterministic Accuracy',
      description: 'Every AI-generated query maps exactly to ontology components. No hallucinations, no guessing.',
      highlight: 'Non-technical users can verify queries by reading the ontology output.',
    },
    {
      icon: RefreshCw,
      title: 'Progressive Improvement',
      description: 'Modify your ontology without changing underlying infrastructure. Changes compound over time.',
      highlight: 'Update a KPI definition once, and every historical query recalculates.',
    },
    {
      icon: Users,
      title: 'Shared Understanding',
      description: 'One source of truth for business definitions. No more "which churn definition are we using?"',
      highlight: 'Syncs with Tableau, Looker, dbt, and existing semantic layers.',
    },
    {
      icon: Lock,
      title: 'Governed by Design',
      description: 'Role-based access at the attribute level. Audit logs for every query against your ontology.',
      highlight: 'Compliance teams love it. Security is built-in, not bolted on.',
    },
  ];

  return (
    <Section background="light" padding="xl">
      <Container>
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:sticky lg:top-32"
          >
            <Badge variant="accent" className="mb-4">
              <BookOpen size={12} className="mr-1.5" />
              Why Ontology?
            </Badge>
            <Heading level={2} className="mb-4">
              The semantic layer that{' '}
              <span className="italic text-forest-600">actually works</span>
            </Heading>
            <Text variant="lead" className="mb-6">
              Most AI tools guess at your schema. TextQL's ontology provides structured, deterministic
              interpretation of your data—so you can trust every answer.
            </Text>
            <div className="bg-cream-50 rounded-xl p-4 border border-cream-200">
              <Text variant="small" className="italic text-forest-600">
                "The ontology is structured. It is fully known what parts of an AI-generated query
                map onto which parts of the ontology. This makes interpretation much easier than raw SQL."
              </Text>
            </div>
          </motion.div>

          <div className="space-y-6">
            {reasons.map((reason, index) => (
              <motion.div
                key={reason.title}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="flex items-start gap-4 bg-cream-50 rounded-xl p-6 border border-cream-200 hover:border-accent-gold/30 hover:shadow-md transition-all"
              >
                <div className="w-10 h-10 rounded-lg bg-accent-gold/10 border border-accent-gold/20 flex items-center justify-center flex-shrink-0">
                  <reason.icon size={20} className="text-accent-gold" />
                </div>
                <div>
                  <h3 className="font-semibold text-forest-900 mb-1">{reason.title}</h3>
                  <p className="text-sm text-forest-600 mb-2">{reason.description}</p>
                  <p className="text-xs text-accent-gold font-medium">{reason.highlight}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </Container>
    </Section>
  );
};

// Components Section
const ComponentsSection = () => {
  const components = [
    {
      icon: Box,
      name: 'Objects',
      description: 'Business entities like Customers, Orders, Products',
      details: 'Map to tables or custom SQL queries. Attributes auto-inferred from schema.',
    },
    {
      icon: Link2,
      name: 'Links',
      description: 'Relationships between objects',
      details: 'Define joins once, reuse everywhere. "Customers place Orders"',
    },
    {
      icon: Calculator,
      name: 'Metrics',
      description: 'Calculated measures and KPIs',
      details: 'SUM, COUNT, AVG with business logic. "Revenue = SUM(order_total)"',
    },
    {
      icon: GitBranch,
      name: 'Attributes',
      description: 'Properties of objects (dimensions & measures)',
      details: 'Auto-inferred from columns. Mark as dimension, measure, or derived.',
    },
  ];

  return (
    <Section background="light" padding="xl">
      <Container>
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <Heading level={2} className="mb-4">
            Building blocks of your{' '}
            <span className="italic text-forest-600">semantic layer</span>
          </Heading>
          <Text variant="lead" className="max-w-2xl mx-auto">
            Four simple primitives that model your entire business domain.
          </Text>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {components.map((comp, index) => (
            <motion.div
              key={comp.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-white rounded-xl p-6 border border-cream-200 hover:shadow-lg transition-all group"
            >
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-accent-gold/20 to-accent-rust/10 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <comp.icon size={24} className="text-accent-gold" />
              </div>
              <h3 className="text-lg font-semibold text-forest-900 mb-2">{comp.name}</h3>
              <p className="text-sm text-forest-600 mb-3">{comp.description}</p>
              <p className="text-xs text-forest-500 bg-cream-50 rounded-lg p-2">{comp.details}</p>
            </motion.div>
          ))}
        </div>
      </Container>
    </Section>
  );
};

// Integration Section
const IntegrationSection = () => {
  const integrations = [
    { name: 'Alation', description: 'Import complete ontologies' },
    { name: 'dbt', description: 'Sync models and metrics' },
    { name: 'Tableau', description: 'Publish calculated fields' },
    { name: 'Looker', description: 'Share dimensions & measures' },
    { name: 'Power BI', description: 'Export semantic models' },
    { name: 'Snowflake', description: 'Native schema reflection' },
  ];

  return (
    <Section background="light" padding="lg">
      <Container>
        <motion.div
          className="text-center mb-8"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <Heading level={3} className="mb-2">
            Works with your existing tools
          </Heading>
          <Text variant="body" className="text-forest-600">
            Import from data catalogs or sync with BI platforms.
          </Text>
        </motion.div>

        <div className="flex flex-wrap justify-center gap-4">
          {integrations.map((int, index) => (
            <motion.div
              key={int.name}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              className="px-4 py-3 bg-cream-50 rounded-lg border border-cream-200 hover:border-accent-gold/30 transition-colors"
            >
              <div className="font-medium text-forest-800 text-sm">{int.name}</div>
              <div className="text-xs text-forest-500">{int.description}</div>
            </motion.div>
          ))}
        </div>
      </Container>
    </Section>
  );
};

export default function OntologyPage() {
  const features = [
    {
      icon: Box,
      title: 'Visual Canvas Builder',
      description: 'Drag tables onto a canvas, define relationships visually. No YAML files to manage.',
      detail: 'Import schemas automatically from connected data sources.',
    },
    {
      icon: Calculator,
      title: 'Business Metrics Library',
      description: 'Define KPIs with SQL or natural language. Version controlled and auditable.',
      detail: 'Metrics compound—build complex measures from simpler ones.',
    },
    {
      icon: RefreshCw,
      title: 'Auto-Sync & Inference',
      description: 'Automatically infer attributes from schemas. Stay in sync as your data evolves.',
      detail: 'Change detection alerts you when source schemas drift.',
    },
    {
      icon: Shield,
      title: 'Attribute-Level RBAC',
      description: 'Control who sees what at the column level. Audit every access.',
      detail: 'Integrates with existing IAM (Okta, Azure AD, SAML).',
    },
    {
      icon: Zap,
      title: 'Real-Time Validation',
      description: 'Validate queries against your ontology before execution. Catch errors early.',
      detail: 'Type-safe query generation—no runtime surprises.',
    },
    {
      icon: Database,
      title: 'Multi-Source Joins',
      description: 'Define relationships across different data sources. Join Snowflake to Postgres.',
      detail: 'TextQL handles the cross-database complexity.',
    },
  ];

  const stats = [
    { value: '99.9%', label: 'Query accuracy', detail: 'vs. 75% without ontology' },
    { value: '3x', label: 'Faster onboarding', detail: 'For new team members' },
    { value: '100%', label: 'Auditable', detail: 'Every definition versioned' },
    { value: '0', label: 'Definition conflicts', detail: 'Single source of truth' },
  ];

  return (
    <>
      <Navbar />
      <main>
        <ProductHero
          badge="Semantic Layer"
          badgeIcon={Layers}
          title="Your business logic,"
          titleAccent="structured for AI."
          description="Build a semantic layer that AI can actually understand. Define objects, relationships, and metrics once—use them everywhere. No more conflicting definitions or guesswork."
          primaryCta="Build Your Ontology"
          secondaryCta="See Documentation"
          gradient="gold"
          visual={<OntologyHeroVisual />}
        />

        <ProductStats stats={stats} />

        <WhyOntology />

        <ComponentsSection />

        <ProductFeatureGrid
          title="Everything you need to"
          titleAccent="model your domain"
          subtitle="A complete toolkit for building and maintaining your semantic layer."
          features={features}
          columns={3}
        />

        <IntegrationSection />

        <ProductCTA
          title="Ready to build your semantic layer?"
          subtitle="Start with automatic schema inference, then refine with your business expertise."
          primaryCta="Get Started"
          secondaryCta="Talk to an Expert"
          variant="dark"
        />
      </main>
      <Footer />
    </>
  );
}
