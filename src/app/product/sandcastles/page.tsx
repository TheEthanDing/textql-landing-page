'use client';

import { motion } from 'framer-motion';
import {
  Box,
  Zap,
  Shield,
  Cpu,
  Database,
  ArrowRight,
  Check,
  X,
  Cloud,
  Building2,
  Layers,
  Activity,
  Clock,
  BarChart3,
  GitBranch,
  Lock,
  Gauge,
  Container,
  Network
} from 'lucide-react';
import { ProductHero, ProductFeatureGrid, ProductCTA } from '@/components/product';
import { Section } from '@/components/ui';
import { Navbar } from '@/components/sections/Navbar';
import { Footer } from '@/components/sections/Footer';
import { SandboxUtilizationVisual } from '@/components/graphics';

// Comparison Table Component
function ComparisonTable() {
  const features = [
    {
      name: 'CPU Cores',
      sandcastle: '192 cores',
      e2b: '8 cores',
      modal: '32 cores',
      highlight: true
    },
    {
      name: 'Memory',
      sandcastle: '1.5TB RAM',
      e2b: '8GB RAM',
      modal: '128GB RAM',
      highlight: true
    },
    {
      name: 'Data Interface',
      sandcastle: 'Apache Arrow',
      e2b: 'File I/O',
      modal: 'File I/O',
      highlight: true
    },
    {
      name: 'Streaming Speed',
      sandcastle: '10GB/s',
      e2b: '~100MB/s',
      modal: '~500MB/s',
      highlight: true
    },
    {
      name: 'On-Premises',
      sandcastle: true,
      e2b: false,
      modal: false,
      highlight: false
    },
    {
      name: 'VPC Deployment',
      sandcastle: true,
      e2b: false,
      modal: true,
      highlight: false
    },
    {
      name: 'Built for Analytics',
      sandcastle: true,
      e2b: false,
      modal: false,
      highlight: false
    },
  ];

  return (
    <div className="overflow-x-auto">
      <table className="w-full">
        <thead>
          <tr className="border-b border-white/[0.08]">
            <th className="text-left py-4 px-6 text-white/50 font-medium">Feature</th>
            <th className="text-center py-4 px-6">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-amber-500/10 rounded-lg border border-amber-500/30">
                <Box className="w-5 h-5 text-amber-400" />
                <span className="text-amber-400 font-semibold">Sandcastle</span>
              </div>
            </th>
            <th className="text-center py-4 px-6 text-white/50 font-medium">E2B</th>
            <th className="text-center py-4 px-6 text-white/50 font-medium">Modal</th>
          </tr>
        </thead>
        <tbody>
          {features.map((feature, index) => (
            <tr
              key={feature.name}
              className={`border-b border-white/[0.05] ${index % 2 === 0 ? 'bg-white/[0.01]' : ''}`}
            >
              <td className="py-4 px-6 text-white/70">{feature.name}</td>
              <td className="py-4 px-6 text-center">
                {typeof feature.sandcastle === 'boolean' ? (
                  feature.sandcastle ? (
                    <Check className="w-5 h-5 text-emerald-400 mx-auto" />
                  ) : (
                    <X className="w-5 h-5 text-red-400/50 mx-auto" />
                  )
                ) : (
                  <span className={feature.highlight ? 'text-amber-400 font-semibold' : 'text-white'}>
                    {feature.sandcastle}
                  </span>
                )}
              </td>
              <td className="py-4 px-6 text-center">
                {typeof feature.e2b === 'boolean' ? (
                  feature.e2b ? (
                    <Check className="w-5 h-5 text-emerald-400 mx-auto" />
                  ) : (
                    <X className="w-5 h-5 text-red-400/50 mx-auto" />
                  )
                ) : (
                  <span className="text-white/50">{feature.e2b}</span>
                )}
              </td>
              <td className="py-4 px-6 text-center">
                {typeof feature.modal === 'boolean' ? (
                  feature.modal ? (
                    <Check className="w-5 h-5 text-emerald-400 mx-auto" />
                  ) : (
                    <X className="w-5 h-5 text-red-400/50 mx-auto" />
                  )
                ) : (
                  <span className="text-white/50">{feature.modal}</span>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

// Architecture Diagram
function ArchitectureDiagram() {
  return (
    <div className="relative bg-dark-bg rounded-2xl border border-dark-border p-8 overflow-hidden">
      {/* Background grid */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `
            linear-gradient(to right, white 1px, transparent 1px),
            linear-gradient(to bottom, white 1px, transparent 1px)
          `,
          backgroundSize: '40px 40px'
        }}
      />

      <div className="relative grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Data Sources */}
        <div className="space-y-4">
          <div className="text-sm text-white/50 uppercase tracking-wider mb-4">Data Sources</div>
          {['Snowflake', 'BigQuery', 'PostgreSQL', 'S3'].map((source, i) => (
            <motion.div
              key={source}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.1 }}
              className="flex items-center gap-3 p-3 bg-white/[0.03] rounded-lg border border-white/[0.08]"
            >
              <Database className="w-5 h-5 text-blue-400" />
              <span className="text-white/70">{source}</span>
            </motion.div>
          ))}
        </div>

        {/* Sandcastle Core */}
        <div className="relative">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            className="relative z-10 p-6 bg-gradient-to-br from-amber-500/10 to-orange-500/10 rounded-2xl border border-amber-500/30"
          >
            {/* Glow effect */}
            <div className="absolute inset-0 -z-10 blur-xl bg-amber-500/10 rounded-2xl" />

            <div className="text-center mb-6">
              <div className="w-16 h-16 mx-auto mb-4 rounded-xl bg-amber-500/20 flex items-center justify-center">
                <Box className="w-8 h-8 text-amber-400" />
              </div>
              <h3 className="text-xl font-semibold text-white">Sandcastle</h3>
              <p className="text-sm text-white/50">Execution Engine</p>
            </div>

            <div className="space-y-3">
              <div className="flex items-center gap-2 text-sm">
                <Container className="w-4 h-4 text-amber-400" />
                <span className="text-white/70">Kubernetes Orchestration</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Zap className="w-4 h-4 text-amber-400" />
                <span className="text-white/70">Apache Arrow Streaming</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Cpu className="w-4 h-4 text-amber-400" />
                <span className="text-white/70">192 Core Workers</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Shield className="w-4 h-4 text-amber-400" />
                <span className="text-white/70">Isolated Sandboxes</span>
              </div>
            </div>
          </motion.div>

          {/* Connection lines */}
          <div className="hidden md:block absolute top-1/2 -left-4 w-4 h-px bg-gradient-to-r from-blue-400/50 to-amber-400/50" />
          <div className="hidden md:block absolute top-1/2 -right-4 w-4 h-px bg-gradient-to-r from-amber-400/50 to-emerald-400/50" />
        </div>

        {/* Output */}
        <div className="space-y-4">
          <div className="text-sm text-white/50 uppercase tracking-wider mb-4">Outputs</div>
          {[
            { name: 'Ana Agent', icon: Activity, color: 'emerald' },
            { name: 'Visualizations', icon: BarChart3, color: 'blue' },
            { name: 'Reports', icon: GitBranch, color: 'purple' },
            { name: 'APIs', icon: Network, color: 'cyan' },
          ].map((output, i) => (
            <motion.div
              key={output.name}
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.1 }}
              className="flex items-center gap-3 p-3 bg-white/[0.03] rounded-lg border border-white/[0.08]"
            >
              <output.icon className={`w-5 h-5 text-${output.color}-400`} />
              <span className="text-white/70">{output.name}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}

// Textables Section
function TextablesSection() {
  const dataSources = [
    { name: 'CSV Files', icon: '📄' },
    { name: 'Parquet', icon: '📦' },
    { name: 'SQL Tables', icon: '🗃️' },
    { name: 'APIs', icon: '🔌' },
    { name: 'Streams', icon: '🌊' },
  ];

  return (
    <Section background="dark" padding="xl">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-amber-500/10 border border-amber-500/30 rounded-full text-amber-400 text-sm font-medium mb-6">
            <Layers className="w-4 h-4" />
            Unified Data Interface
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Textables: One Interface,{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-orange-500">
              Any Data
            </span>
          </h2>
          <p className="text-xl text-white/60 max-w-3xl mx-auto">
            Heterogeneous data sources unified through a single, high-performance interface.
            No serialization overhead. No format conversion. Just data.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left: Data sources flowing in */}
          <div className="relative">
            <div className="grid grid-cols-2 gap-4">
              {dataSources.map((source, i) => (
                <motion.div
                  key={source.name}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="flex items-center gap-3 p-4 bg-white/[0.03] rounded-xl border border-white/[0.08] hover:border-amber-500/30 transition-colors"
                >
                  <span className="text-2xl">{source.icon}</span>
                  <span className="text-white/70">{source.name}</span>
                </motion.div>
              ))}
            </div>

            {/* Arrow pointing right */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              className="absolute -right-6 top-1/2 -translate-y-1/2 hidden md:block"
            >
              <ArrowRight className="w-8 h-8 text-amber-400" />
            </motion.div>
          </div>

          {/* Right: Unified Textable */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            className="relative p-8 bg-gradient-to-br from-amber-500/5 to-orange-500/5 rounded-2xl border border-amber-500/20"
          >
            {/* Glow */}
            <div className="absolute inset-0 -z-10 blur-2xl bg-amber-500/10 rounded-2xl" />

            <div className="text-center mb-6">
              <div className="text-sm text-amber-400 font-mono mb-2">Textable</div>
              <h3 className="text-2xl font-bold text-white">Unified Data Frame</h3>
            </div>

            {/* Mock table visualization */}
            <div className="bg-black/30 rounded-lg p-4 font-mono text-sm overflow-hidden">
              <div className="flex gap-4 text-amber-400/70 border-b border-white/10 pb-2 mb-2">
                <span className="w-20">id</span>
                <span className="w-32">timestamp</span>
                <span className="w-24">value</span>
                <span className="flex-1">source</span>
              </div>
              {[
                ['001', '2024-01-15', '12,450', 'snowflake'],
                ['002', '2024-01-15', '8,230', 'bigquery'],
                ['003', '2024-01-15', '15,890', 'postgres'],
              ].map((row, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  transition={{ delay: 0.5 + i * 0.1 }}
                  className="flex gap-4 text-white/60 py-1"
                >
                  <span className="w-20">{row[0]}</span>
                  <span className="w-32">{row[1]}</span>
                  <span className="w-24">{row[2]}</span>
                  <span className="flex-1 text-white/40">{row[3]}</span>
                </motion.div>
              ))}
            </div>

            <div className="mt-4 flex items-center justify-center gap-6 text-sm">
              <div className="flex items-center gap-2">
                <Zap className="w-4 h-4 text-amber-400" />
                <span className="text-white/50">Zero-copy</span>
              </div>
              <div className="flex items-center gap-2">
                <Activity className="w-4 h-4 text-emerald-400" />
                <span className="text-white/50">Streaming</span>
              </div>
              <div className="flex items-center gap-2">
                <Lock className="w-4 h-4 text-blue-400" />
                <span className="text-white/50">Type-safe</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </Section>
  );
}

// Deployment Section
function DeploymentSection() {
  const deploymentOptions = [
    {
      icon: Cloud,
      title: 'Cloud',
      description: 'Fully managed in our secure cloud infrastructure',
      features: ['Auto-scaling', 'Zero maintenance', 'Global edge'],
      color: 'blue'
    },
    {
      icon: Shield,
      title: 'VPC',
      description: 'Deploy within your own virtual private cloud',
      features: ['Your network', 'Data residency', 'Custom policies'],
      color: 'emerald'
    },
    {
      icon: Building2,
      title: 'On-Premises',
      description: '50% of enterprise workloads run on-prem',
      features: ['Air-gapped', 'Full control', 'Compliance ready'],
      color: 'amber',
      highlight: true
    },
  ];

  return (
    <Section background="dark" padding="xl">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Deploy{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-orange-500">
              Anywhere
            </span>
          </h2>
          <p className="text-xl text-white/60 max-w-3xl mx-auto">
            Unlike competitors locked to cloud-only, Sandcastle runs wherever your data lives.
            50% of our enterprise workloads run on-premises.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {deploymentOptions.map((option, index) => (
            <motion.div
              key={option.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className={`relative p-8 rounded-2xl border transition-all ${
                option.highlight
                  ? 'bg-gradient-to-br from-amber-500/10 to-orange-500/5 border-amber-500/30'
                  : 'bg-white/[0.02] border-white/[0.08] hover:border-white/20'
              }`}
            >
              {option.highlight && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 bg-amber-500 text-black text-xs font-semibold rounded-full">
                  Most Popular
                </div>
              )}

              <div className={`w-14 h-14 rounded-xl mb-6 flex items-center justify-center bg-${option.color}-500/10`}>
                <option.icon className={`w-7 h-7 text-${option.color}-400`} />
              </div>

              <h3 className="text-2xl font-semibold text-white mb-3">{option.title}</h3>
              <p className="text-white/60 mb-6">{option.description}</p>

              <ul className="space-y-3">
                {option.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-3 text-white/70">
                    <Check className={`w-4 h-4 text-${option.color}-400`} />
                    {feature}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </Section>
  );
}

// Roadmap Section
function RoadmapSection() {
  const roadmapItems = [
    {
      status: 'shipped',
      title: 'Kubernetes Orchestration',
      description: 'Production-grade scaling from 10 to 1000+ sandboxes',
    },
    {
      status: 'shipped',
      title: 'Apache Arrow Streaming',
      description: '10GB/s data transfer with zero serialization overhead',
    },
    {
      status: 'shipped',
      title: 'On-Premises Deployment',
      description: 'Run Sandcastle in air-gapped enterprise environments',
    },
    {
      status: 'building',
      title: 'Native Query Engine',
      description: 'Purpose-built engine optimized for analytical workloads',
    },
    {
      status: 'building',
      title: 'Persistent Applications',
      description: 'Long-running sandboxes for stateful workflows',
    },
    {
      status: 'planned',
      title: 'Networking Layer',
      description: 'Inter-sandbox communication for distributed computation',
    },
  ];

  return (
    <Section background="dark" padding="xl">
      <div className="max-w-4xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            What We&apos;re{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-orange-500">
              Building
            </span>
          </h2>
          <p className="text-xl text-white/60">
            The roadmap for Sandcastle infrastructure
          </p>
        </motion.div>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-[19px] top-0 bottom-0 w-px bg-gradient-to-b from-emerald-500/50 via-amber-500/50 to-white/10" />

          <div className="space-y-8">
            {roadmapItems.map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className="relative flex gap-6"
              >
                {/* Status indicator */}
                <div className={`relative z-10 w-10 h-10 rounded-full flex items-center justify-center ${
                  item.status === 'shipped'
                    ? 'bg-emerald-500/20 border-2 border-emerald-500'
                    : item.status === 'building'
                      ? 'bg-amber-500/20 border-2 border-amber-500'
                      : 'bg-white/5 border-2 border-white/20'
                }`}>
                  {item.status === 'shipped' && <Check className="w-5 h-5 text-emerald-400" />}
                  {item.status === 'building' && (
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
                    >
                      <Gauge className="w-5 h-5 text-amber-400" />
                    </motion.div>
                  )}
                  {item.status === 'planned' && <Clock className="w-5 h-5 text-white/30" />}
                </div>

                {/* Content */}
                <div className="flex-1 pb-8">
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="text-lg font-semibold text-white">{item.title}</h3>
                    <span className={`text-xs px-2 py-0.5 rounded-full ${
                      item.status === 'shipped'
                        ? 'bg-emerald-500/20 text-emerald-400'
                        : item.status === 'building'
                          ? 'bg-amber-500/20 text-amber-400'
                          : 'bg-white/10 text-white/40'
                    }`}>
                      {item.status === 'shipped' ? 'Shipped' : item.status === 'building' ? 'Building' : 'Planned'}
                    </span>
                  </div>
                  <p className="text-white/60">{item.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
}

export default function SandcastlesPage() {
  const features = [
    {
      icon: Cpu,
      title: '192 CPU Cores',
      description: 'Massive parallel processing power for complex analytical workloads. 24x more than standard solutions.',
    },
    {
      icon: Database,
      title: '1.5TB RAM',
      description: 'Handle datasets of any size in memory. No disk I/O bottlenecks for lightning-fast queries.',
    },
    {
      icon: Zap,
      title: '10GB/s Streaming',
      description: 'Apache Arrow zero-copy data transfer. No serialization overhead between agent and data.',
    },
    {
      icon: Shield,
      title: 'Isolated Execution',
      description: 'Each sandbox runs in complete isolation. Your code and data are protected by design.',
    },
    {
      icon: Layers,
      title: 'Kubernetes Native',
      description: 'Scale from 10 to 1000+ sandboxes in under 3 minutes. Auto-scaling based on demand.',
    },
    {
      icon: Building2,
      title: 'On-Premises Ready',
      description: '50% of enterprise workloads run on-prem. Deploy in air-gapped environments.',
    },
  ];

  return (
    <main className="min-h-screen bg-dark-bg">
      <Navbar />

      {/* Hero */}
      <ProductHero
        badge="Infrastructure"
        badgeIcon={Box}
        title="Purpose-Built Execution for"
        titleAccent="AI Data Analysis"
        description="Sandcastle is TextQL's execution infrastructure—isolated, high-performance sandboxes designed specifically for analytical workloads. Where others offer 8 cores and 8GB RAM, we give you 192 cores and 1.5TB."
        primaryCta="Get Started"
        secondaryCta="Read the Blog Post"
        gradient="rust"
        visual={<SandboxUtilizationVisual />}
      />

      {/* Why Sandcastle Section */}
      <Section background="dark" padding="xl">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Why Agents Need{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-orange-500">
                Sandboxes
              </span>
            </h2>
            <p className="text-xl text-white/60 max-w-3xl mx-auto">
              AI agents that write and execute code need isolated environments. But generic sandboxes
              weren&apos;t built for data analysis—so we built our own.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8 mb-16">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              className="p-8 bg-red-500/5 rounded-2xl border border-red-500/20"
            >
              <div className="flex items-center gap-3 mb-4">
                <X className="w-6 h-6 text-red-400" />
                <h3 className="text-xl font-semibold text-white">Generic Sandboxes</h3>
              </div>
              <ul className="space-y-3 text-white/60">
                <li className="flex items-start gap-3">
                  <X className="w-4 h-4 text-red-400/50 mt-1 flex-shrink-0" />
                  Built for code execution, not data analysis
                </li>
                <li className="flex items-start gap-3">
                  <X className="w-4 h-4 text-red-400/50 mt-1 flex-shrink-0" />
                  File I/O data transfer creates bottlenecks
                </li>
                <li className="flex items-start gap-3">
                  <X className="w-4 h-4 text-red-400/50 mt-1 flex-shrink-0" />
                  Limited compute resources (8 cores, 8GB RAM)
                </li>
                <li className="flex items-start gap-3">
                  <X className="w-4 h-4 text-red-400/50 mt-1 flex-shrink-0" />
                  Cloud-only deployment options
                </li>
              </ul>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              className="p-8 bg-emerald-500/5 rounded-2xl border border-emerald-500/20"
            >
              <div className="flex items-center gap-3 mb-4">
                <Check className="w-6 h-6 text-emerald-400" />
                <h3 className="text-xl font-semibold text-white">Sandcastle</h3>
              </div>
              <ul className="space-y-3 text-white/60">
                <li className="flex items-start gap-3">
                  <Check className="w-4 h-4 text-emerald-400 mt-1 flex-shrink-0" />
                  Purpose-built for analytical workloads
                </li>
                <li className="flex items-start gap-3">
                  <Check className="w-4 h-4 text-emerald-400 mt-1 flex-shrink-0" />
                  Apache Arrow streaming at 10GB/s
                </li>
                <li className="flex items-start gap-3">
                  <Check className="w-4 h-4 text-emerald-400 mt-1 flex-shrink-0" />
                  Enterprise compute (192 cores, 1.5TB RAM)
                </li>
                <li className="flex items-start gap-3">
                  <Check className="w-4 h-4 text-emerald-400 mt-1 flex-shrink-0" />
                  Cloud, VPC, or on-premises deployment
                </li>
              </ul>
            </motion.div>
          </div>
        </div>
      </Section>

      {/* Architecture */}
      <Section background="dark" padding="xl">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Architecture
            </h2>
            <p className="text-xl text-white/60 max-w-3xl mx-auto">
              From data sources to agent outputs, Sandcastle orchestrates the entire execution pipeline
            </p>
          </motion.div>

          <ArchitectureDiagram />
        </div>
      </Section>

      {/* Feature Grid */}
      <ProductFeatureGrid
        title="Built for"
        titleAccent="Performance"
        subtitle="Every component optimized for analytical workloads"
        features={features}
        columns={3}
      />

      {/* Textables Section */}
      <TextablesSection />

      {/* Comparison Table */}
      <Section background="dark" padding="xl">
        <div className="max-w-5xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              How We{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-orange-500">
                Compare
              </span>
            </h2>
            <p className="text-xl text-white/60 max-w-3xl mx-auto">
              Purpose-built infrastructure vs. generic sandbox solutions
            </p>
          </motion.div>

          <div className="bg-dark-bg rounded-2xl border border-white/[0.08] overflow-hidden">
            <ComparisonTable />
          </div>
        </div>
      </Section>

      {/* Deployment Options */}
      <DeploymentSection />

      {/* Roadmap */}
      <RoadmapSection />

      {/* CTA */}
      <ProductCTA
        title="Ready to See Sandcastle in Action?"
        subtitle="Experience the power of purpose-built execution infrastructure for your AI data workflows."
        primaryCta="Request Demo"
        secondaryCta="Read Documentation"
      />

      <Footer />
    </main>
  );
}
