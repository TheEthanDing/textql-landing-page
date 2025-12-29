'use client';

import React from 'react';
import { motion } from 'framer-motion';
import {
  Bot,
  MessageSquare,
  Database,
  BarChart3,
  Code2,
  Globe,
  Zap,
  Brain,
  FileText,
  Layers,
  Search,
  Sparkles,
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
import { AgentChatVisual } from '@/components/graphics';

// How It Works Section
const HowItWorks = () => {
  const steps = [
    {
      number: '01',
      icon: MessageSquare,
      title: 'Ask in Plain English',
      description: 'Type your question naturally. No SQL knowledge required. Ana understands business context.',
    },
    {
      number: '02',
      icon: Database,
      title: 'Ana Queries Your Data',
      description: 'Automatically connects to Snowflake, Databricks, Postgres, and 40+ sources. Joins data across warehouses.',
    },
    {
      number: '03',
      icon: Code2,
      title: 'Generates & Executes Code',
      description: 'Writes optimized SQL and Python. Runs analysis in secure Sandcastle environments with enterprise scale.',
    },
    {
      number: '04',
      icon: BarChart3,
      title: 'Delivers Insights',
      description: 'Returns visualizations, explanations, and actionable recommendations. All in seconds, not days.',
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
            <Sparkles size={12} className="mr-1.5 text-accent-gold" />
            How It Works
          </Badge>
          <Heading level={2} className="mb-4">
            From question to answer{' '}
            <span className="italic text-forest-600">in seconds</span>
          </Heading>
          <Text variant="lead" className="max-w-2xl mx-auto">
            Ana handles the entire analytical workflow automatically—no data engineering required.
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
              {/* Connector line */}
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-8 left-[60%] w-full h-0.5 bg-gradient-to-r from-forest-200 to-transparent" />
              )}

              <div className="relative bg-cream-50 rounded-2xl p-6 border border-cream-200">
                {/* Step number */}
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

// Tools Section
const ToolsSection = () => {
  const tools = [
    {
      icon: Search,
      name: 'Text to SQL',
      description: 'Converts natural language to optimized SQL queries across any dialect',
    },
    {
      icon: Code2,
      name: 'Python Analysis',
      description: 'Runs data transformations, statistical analysis, and ML models',
    },
    {
      icon: BarChart3,
      name: 'Visualization',
      description: 'Generates charts, dashboards, and interactive reports automatically',
    },
    {
      icon: Globe,
      name: 'Web Search',
      description: 'Enriches analysis with real-time market data and external context',
    },
    {
      icon: Layers,
      name: 'Ontology',
      description: 'Leverages your semantic layer for consistent business definitions',
    },
    {
      icon: FileText,
      name: 'Document Understanding',
      description: 'Reads Notion, Confluence, and docs to understand business context',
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
            Ana&apos;s Toolkit
          </Heading>
          <Text variant="lead" className="max-w-2xl mx-auto">
            A suite of specialized tools that work together to answer any data question.
          </Text>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {tools.map((tool, index) => (
            <motion.div
              key={tool.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-white rounded-xl p-6 border border-cream-200 hover:border-accent-emerald/30 hover:shadow-lg transition-all group"
            >
              <div className="w-10 h-10 rounded-lg bg-forest-50 border border-forest-100 flex items-center justify-center mb-4 group-hover:bg-accent-emerald/10 group-hover:border-accent-emerald/20 transition-colors">
                <tool.icon size={20} className="text-forest-700 group-hover:text-accent-emerald transition-colors" />
              </div>
              <h3 className="text-lg font-semibold text-forest-900 mb-2">{tool.name}</h3>
              <p className="text-sm text-forest-600">{tool.description}</p>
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
      title: 'Ad-Hoc Analysis',
      description: 'Get instant answers to one-off questions without filing a ticket or waiting for engineering.',
      example: '"What was our conversion rate by channel last month?"',
    },
    {
      title: 'Root Cause Analysis',
      description: 'Drill into anomalies automatically. Ana investigates the "why" behind metric changes.',
      example: '"Why did revenue drop 15% in the Northeast region?"',
    },
    {
      title: 'Cross-Source Joins',
      description: 'Combine data from Snowflake, Salesforce, and APIs in a single query. No ETL required.',
      example: '"Show me customer LTV correlated with support ticket volume"',
    },
    {
      title: 'Executive Reporting',
      description: 'Generate board-ready insights and visualizations with natural language requests.',
      example: '"Create a Q3 performance summary with YoY comparisons"',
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
            <Badge variant="accent" className="mb-4">Use Cases</Badge>
            <Heading level={2} className="mb-4">
              Built for how data teams{' '}
              <span className="italic text-forest-600">actually work</span>
            </Heading>
            <Text variant="lead" className="mb-8">
              From quick questions to deep investigations, Ana adapts to your workflow.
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

export default function AgentsPage() {
  const features = [
    {
      icon: Brain,
      title: 'Deep Research Capability',
      description: 'Ana doesn\'t just answer questions—she investigates. Multi-step reasoning across your entire data estate.',
      detail: 'Performs iterative analysis, following leads across multiple data sources until the root cause is found.',
    },
    {
      icon: Database,
      title: 'Universal Connectivity',
      description: 'Connect to 40+ data sources including warehouses, databases, BI tools, and SaaS applications.',
      detail: 'Snowflake, Databricks, BigQuery, Postgres, Tableau, Salesforce, and more—all in one place.',
    },
    {
      icon: Zap,
      title: 'Enterprise Performance',
      description: 'Query billions of rows in seconds. Powered by Sandcastle infrastructure built for scale.',
      detail: 'Apache Arrow streaming at 10GB/s. Up to 192 cores and 1.5TB RAM per analysis.',
    },
    {
      icon: Layers,
      title: 'Ontology-Aware',
      description: 'Leverages your semantic layer to ensure consistent business definitions across every query.',
      detail: 'Teach Ana "churn" once, and every future analysis uses your exact definition.',
    },
    {
      icon: Code2,
      title: 'Code Generation',
      description: 'Writes production-quality SQL and Python. Review, modify, or export for your pipelines.',
      detail: 'All generated code is deterministic and auditable—no black box magic.',
    },
    {
      icon: FileText,
      title: 'Context-Aware',
      description: 'Reads your documentation, learns your business context, and applies institutional knowledge.',
      detail: 'Integrates with Notion, Confluence, and custom knowledge bases.',
    },
  ];

  const stats = [
    { value: '10x', label: 'Faster than manual analysis', detail: 'Average time to insight' },
    { value: '40+', label: 'Data source connectors', detail: 'And growing' },
    { value: '99.9%', label: 'Query accuracy', detail: 'With ontology layer' },
    { value: '<2s', label: 'Average response time', detail: 'For complex queries' },
  ];

  return (
    <>
      <Navbar />
      <main>
        <ProductHero
          badge="AI Data Analyst"
          badgeIcon={Bot}
          title="Meet Ana."
          titleAccent="Your AI data scientist."
          description="Ask questions in plain English. Get answers from your entire data infrastructure in seconds. No SQL required, no tickets filed, no waiting."
          primaryCta="Start Analyzing"
          secondaryCta="Watch Demo"
          gradient="emerald"
          visual={<AgentChatVisual />}
        />

        <ProductStats stats={stats} />

        <HowItWorks />

        <ProductFeatureGrid
          title="Why teams choose"
          titleAccent="Ana"
          subtitle="Deep research capabilities that transform how your organization interacts with data."
          features={features}
          columns={3}
        />

        <ToolsSection />

        <UseCases />

        <ProductCTA
          title="Ready to transform your data workflow?"
          subtitle="Join the data teams that have already made the switch to conversational analytics."
          primaryCta="Get a Demo"
          secondaryCta="Read Documentation"
          variant="dark"
        />
      </main>
      <Footer />
    </>
  );
}
