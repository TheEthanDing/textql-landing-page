'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Shield,
  Lock,
  Server,
  Building2,
  Key,
  FileCheck,
  Eye,
  Network,
  Cloud,
  HardDrive,
  Users,
  CheckCircle2,
  AlertTriangle,
  Activity,
  Globe,
  Cpu,
  Database,
  Zap,
} from 'lucide-react';
import { Navbar } from '@/components/sections/Navbar';
import { Footer } from '@/components/sections/Footer';
import {
  ProductHero,
  ProductFeatureGrid,
  ProductStats,
  ProductComparison,
  ProductCTA,
} from '@/components/product';
import { Container, Section, Heading, Text, Badge } from '@/components/ui';

// Security Dashboard Demo
const SecurityDemo = () => {
  const [activeTab, setActiveTab] = useState('compliance');
  const [auditLogs, setAuditLogs] = useState([
    { user: 'sarah.chen@acme.com', action: 'Query executed', resource: 'revenue_metrics', time: '2s ago', status: 'success' },
    { user: 'mike.johnson@acme.com', action: 'Ontology updated', resource: 'customer_ltv', time: '1m ago', status: 'success' },
  ]);

  useEffect(() => {
    const interval = setInterval(() => {
      setAuditLogs(prev => {
        const newLog = {
          user: ['alex.kim@acme.com', 'lisa.wong@acme.com', 'david.smith@acme.com'][Math.floor(Math.random() * 3)],
          action: ['Query executed', 'Report generated', 'Dashboard viewed'][Math.floor(Math.random() * 3)],
          resource: ['sales_data', 'churn_analysis', 'pipeline_metrics'][Math.floor(Math.random() * 3)],
          time: 'just now',
          status: 'success',
        };
        return [newLog, ...prev.slice(0, 3)];
      });
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="p-4 min-h-[400px]">
      {/* Header */}
      <div className="flex items-center justify-between mb-4 pb-3 border-b border-forest-100">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-accent-emerald to-forest-600 flex items-center justify-center">
            <Shield size={16} className="text-white" />
          </div>
          <div>
            <span className="text-sm font-semibold text-forest-900">Security Center</span>
            <div className="text-[10px] text-forest-500">Enterprise Admin</div>
          </div>
        </div>
        <div className="flex items-center gap-1 px-2 py-0.5 rounded-full bg-accent-emerald/10 border border-accent-emerald/20">
          <CheckCircle2 size={10} className="text-accent-emerald" />
          <span className="text-[10px] font-medium text-accent-emerald">All Systems Secure</span>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 mb-4">
        {['compliance', 'access', 'audit'].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
              activeTab === tab
                ? 'bg-forest-900 text-cream-50'
                : 'bg-cream-100 text-forest-600 hover:bg-cream-200'
            }`}
          >
            {tab.charAt(0).toUpperCase() + tab.slice(1)}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      <AnimatePresence mode="wait">
        {activeTab === 'compliance' && (
          <motion.div
            key="compliance"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="space-y-3"
          >
            {[
              { name: 'SOC 2 Type II', status: 'certified', date: 'Renewed Dec 2024' },
              { name: 'HIPAA', status: 'compliant', date: 'BAA Available' },
              { name: 'GDPR', status: 'compliant', date: 'DPA Available' },
              { name: 'ISO 27001', status: 'certified', date: 'Valid until 2026' },
            ].map((cert) => (
              <div key={cert.name} className="flex items-center justify-between p-3 bg-white rounded-lg border border-forest-100">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-accent-emerald/10 flex items-center justify-center">
                    <FileCheck size={16} className="text-accent-emerald" />
                  </div>
                  <div>
                    <div className="text-sm font-medium text-forest-900">{cert.name}</div>
                    <div className="text-[10px] text-forest-500">{cert.date}</div>
                  </div>
                </div>
                <span className="px-2 py-0.5 rounded-full bg-accent-emerald/10 text-[10px] font-medium text-accent-emerald uppercase">
                  {cert.status}
                </span>
              </div>
            ))}
          </motion.div>
        )}

        {activeTab === 'access' && (
          <motion.div
            key="access"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="space-y-3"
          >
            {[
              { role: 'Admin', users: 3, permissions: 'Full access' },
              { role: 'Analyst', users: 12, permissions: 'Read + Query' },
              { role: 'Viewer', users: 45, permissions: 'Dashboard only' },
            ].map((role) => (
              <div key={role.role} className="p-3 bg-white rounded-lg border border-forest-100">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <Users size={14} className="text-forest-500" />
                    <span className="text-sm font-medium text-forest-900">{role.role}</span>
                  </div>
                  <span className="text-xs text-forest-500">{role.users} users</span>
                </div>
                <div className="text-[10px] text-forest-500 bg-cream-50 rounded px-2 py-1">
                  {role.permissions}
                </div>
              </div>
            ))}
          </motion.div>
        )}

        {activeTab === 'audit' && (
          <motion.div
            key="audit"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="space-y-2"
          >
            {auditLogs.map((log, index) => (
              <motion.div
                key={`${log.user}-${log.time}-${index}`}
                initial={index === 0 ? { opacity: 0, x: -20 } : {}}
                animate={{ opacity: 1, x: 0 }}
                className="flex items-center gap-3 p-2 bg-white rounded-lg border border-forest-100 text-xs"
              >
                <div className={`w-1.5 h-1.5 rounded-full ${log.status === 'success' ? 'bg-accent-emerald' : 'bg-accent-rust'}`} />
                <div className="flex-1 min-w-0">
                  <div className="truncate text-forest-900">{log.user}</div>
                  <div className="text-forest-500">{log.action} • {log.resource}</div>
                </div>
                <span className="text-forest-400 flex-shrink-0">{log.time}</span>
              </motion.div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

// Deployment Options Section
const DeploymentSection = () => {
  const [selected, setSelected] = useState('cloud');

  const options = [
    {
      id: 'cloud',
      icon: Cloud,
      title: 'TextQL Cloud',
      description: 'Fully managed SaaS deployment',
      features: ['Zero infrastructure management', 'Automatic updates', 'Global edge network', '99.9% SLA'],
    },
    {
      id: 'vpc',
      icon: Network,
      title: 'VPC Deployment',
      description: 'Run in your own cloud environment',
      features: ['Your AWS/GCP/Azure account', 'Data never leaves your VPC', 'Full network control', 'Customer-managed keys'],
    },
    {
      id: 'onprem',
      icon: HardDrive,
      title: 'On-Premises',
      description: 'Air-gapped deployment options',
      features: ['Behind your firewall', 'No external connectivity required', 'Hardware security modules', 'Full data sovereignty'],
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
          <Badge variant="muted" className="mb-4">
            <Server size={12} className="mr-1.5 text-forest-500" />
            Deployment Options
          </Badge>
          <Heading level={2} className="mb-4">
            Deploy anywhere.{' '}
            <span className="italic text-forest-600">Your data, your rules.</span>
          </Heading>
          <Text variant="lead" className="max-w-2xl mx-auto">
            From fully managed cloud to air-gapped on-premises—choose the deployment that fits your security requirements.
          </Text>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-6">
          {options.map((option, index) => (
            <motion.div
              key={option.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              onClick={() => setSelected(option.id)}
              className={`relative cursor-pointer rounded-2xl p-6 border-2 transition-all ${
                selected === option.id
                  ? 'border-accent-emerald bg-accent-emerald/5 shadow-lg'
                  : 'border-cream-200 bg-white hover:border-forest-200'
              }`}
            >
              {selected === option.id && (
                <div className="absolute -top-3 -right-3 w-6 h-6 rounded-full bg-accent-emerald flex items-center justify-center">
                  <CheckCircle2 size={14} className="text-white" />
                </div>
              )}

              <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 ${
                selected === option.id
                  ? 'bg-accent-emerald/20'
                  : 'bg-forest-50'
              }`}>
                <option.icon size={24} className={selected === option.id ? 'text-accent-emerald' : 'text-forest-600'} />
              </div>

              <h3 className="text-xl font-semibold text-forest-900 mb-1">{option.title}</h3>
              <p className="text-sm text-forest-600 mb-4">{option.description}</p>

              <ul className="space-y-2">
                {option.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-2 text-sm text-forest-700">
                    <CheckCircle2 size={14} className={selected === option.id ? 'text-accent-emerald' : 'text-forest-400'} />
                    {feature}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="mt-8 text-center"
        >
          <Text variant="small" className="text-forest-500">
            50% of enterprise workloads run on-premises • All Fortune 25 clients deployed in their VPC
          </Text>
        </motion.div>
      </Container>
    </Section>
  );
};

// Scale Section
const ScaleSection = () => {
  const metrics = [
    { icon: Database, value: '500GB+', label: 'Dataset joins', description: 'Combine historical and live data' },
    { icon: Cpu, value: '192', label: 'CPU cores', description: 'Per analysis workload' },
    { icon: Activity, value: '10GB/s', label: 'Data streaming', description: 'Apache Arrow performance' },
    { icon: Zap, value: '<300ms', label: 'Sandbox spin-up', description: 'Near-instant compute' },
  ];

  return (
    <Section background="dark" padding="xl">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 rounded-full bg-accent-emerald/40"
            style={{ left: `${15 + i * 15}%`, top: `${20 + (i % 3) * 25}%` }}
            animate={{ y: [0, -30, 0], opacity: [0.2, 0.6, 0.2] }}
            transition={{ duration: 4 + i * 0.5, delay: i * 0.3, repeat: Infinity }}
          />
        ))}
      </div>

      <Container className="relative z-10">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <Badge variant="muted" className="mb-4 bg-forest-700/50 border-forest-600/30 text-cream-100">
            <Zap size={12} className="mr-1.5 text-accent-emerald" />
            Enterprise Scale
          </Badge>
          <Heading level={2} dark className="mb-4">
            Built for petabyte-scale{' '}
            <span className="italic text-accent-emerald">analytics</span>
          </Heading>
          <Text variant="lead" dark className="max-w-2xl mx-auto">
            Powered by Sandcastle infrastructure—purpose-built execution environments that handle enterprise data volumes.
          </Text>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {metrics.map((metric, index) => (
            <motion.div
              key={metric.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-forest-800/50 backdrop-blur-sm rounded-xl p-6 border border-forest-700/50"
            >
              <div className="w-10 h-10 rounded-lg bg-accent-emerald/20 flex items-center justify-center mb-4">
                <metric.icon size={20} className="text-accent-emerald" />
              </div>
              <div className="text-3xl font-bold text-accent-emerald font-mono mb-1">{metric.value}</div>
              <div className="text-sm font-medium text-cream-100 mb-1">{metric.label}</div>
              <div className="text-xs text-cream-300">{metric.description}</div>
            </motion.div>
          ))}
        </div>
      </Container>
    </Section>
  );
};

export default function EnterprisePage() {
  const features = [
    {
      icon: Shield,
      title: 'SOC 2 Type II Certified',
      description: 'Annual audits verify our security controls. Your data is protected by enterprise-grade infrastructure.',
      detail: 'Plus HIPAA BAA, GDPR DPA, and ISO 27001 certification.',
    },
    {
      icon: Lock,
      title: 'Role-Based Access Control',
      description: 'Fine-grained permissions at the attribute level. Control who sees what, down to individual columns.',
      detail: 'Integrates with Okta, Azure AD, and custom SAML/OIDC providers.',
    },
    {
      icon: Eye,
      title: 'Complete Audit Logging',
      description: 'Every query, every access, every change—logged and searchable. Built for compliance teams.',
      detail: 'Export to your SIEM. Real-time alerting for sensitive operations.',
    },
    {
      icon: Key,
      title: 'Customer-Managed Keys',
      description: 'Bring your own encryption keys. Data encrypted at rest and in transit with your keys.',
      detail: 'HSM support for the most sensitive environments.',
    },
    {
      icon: Network,
      title: 'Network Isolation',
      description: 'VPC peering, private endpoints, and IP allowlisting. Your data never touches public internet.',
      detail: 'Custom network policies for fine-grained traffic control.',
    },
    {
      icon: Globe,
      title: 'Data Residency',
      description: 'Choose where your data lives. Regional deployments for regulatory compliance.',
      detail: 'US, EU, and APAC regions available. More coming soon.',
    },
  ];

  const stats = [
    { value: '100%', label: 'Encrypted', detail: 'At rest and in transit' },
    { value: 'SOC 2', label: 'Type II', detail: 'Annually certified' },
    { value: '99.9%', label: 'Uptime SLA', detail: 'Enterprise tier' },
    { value: '24/7', label: 'Support', detail: 'Dedicated CSM' },
  ];

  const comparisonRows = [
    { feature: 'SOC 2 Type II Certified', textql: true, competitors: [true, false] },
    { feature: 'On-Premises Deployment', textql: true, competitors: [false, false] },
    { feature: 'VPC Deployment', textql: true, competitors: [true, false] },
    { feature: 'Customer-Managed Keys', textql: true, competitors: [false, false] },
    { feature: 'Attribute-Level RBAC', textql: true, competitors: [false, true] },
    { feature: 'Real-Time Audit Logs', textql: true, competitors: [true, false] },
    { feature: 'HIPAA Compliant', textql: true, competitors: [false, false] },
    { feature: 'Air-Gapped Support', textql: true, competitors: [false, false] },
  ];

  return (
    <>
      <Navbar />
      <main>
        <ProductHero
          badge="Enterprise Security"
          badgeIcon={Building2}
          title="Security without"
          titleAccent="compromise."
          description="Enterprise-grade security, compliance, and governance built into every layer. Deploy anywhere—cloud, VPC, or air-gapped on-premises. Your data never leaves your control."
          primaryCta="Talk to Sales"
          secondaryCta="Security Whitepaper"
          gradient="emerald"
          visual={<SecurityDemo />}
        />

        <ProductStats stats={stats} />

        <ProductFeatureGrid
          title="Security that"
          titleAccent="scales with you"
          subtitle="From startup to Fortune 500, our security infrastructure grows with your requirements."
          features={features}
          columns={3}
        />

        <DeploymentSection />

        <ScaleSection />

        <ProductComparison
          title="Enterprise features comparison"
          subtitle="See how TextQL's security capabilities compare to alternatives."
          competitorNames={['Competitor A', 'Competitor B']}
          rows={comparisonRows}
          highlight="Most Complete"
        />

        <ProductCTA
          title="Ready for enterprise-grade analytics?"
          subtitle="Talk to our team about security requirements, compliance needs, and deployment options."
          primaryCta="Schedule Security Review"
          secondaryCta="Download Whitepaper"
          variant="dark"
        />
      </main>
      <Footer />
    </>
  );
}
