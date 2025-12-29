'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Plug,
  Database,
  BarChart3,
  Cloud,
  MessageSquare,
  FileSpreadsheet,
  CheckCircle,
  ArrowRight,
  Search,
  Zap,
  Link2,
  Settings,
  RefreshCw,
} from 'lucide-react';
import { Navbar } from '@/components/sections/Navbar';
import { Footer } from '@/components/sections/Footer';
import {
  ProductHero,
  ProductStats,
  ProductCTA,
} from '@/components/product';
import { Container, Section, Heading, Text, Badge, Button } from '@/components/ui';

// Connector categories and items
const CONNECTOR_CATEGORIES = [
  {
    id: 'warehouses',
    name: 'Data Warehouses',
    icon: Database,
    connectors: [
      { name: 'Snowflake', status: 'native', featured: true },
      { name: 'Databricks', status: 'native', featured: true },
      { name: 'BigQuery', status: 'native', featured: true },
      { name: 'Redshift', status: 'native' },
      { name: 'Azure Synapse', status: 'available' },
      { name: 'Teradata', status: 'available' },
    ],
  },
  {
    id: 'databases',
    name: 'Databases',
    icon: Database,
    connectors: [
      { name: 'PostgreSQL', status: 'native', featured: true },
      { name: 'MySQL', status: 'native' },
      { name: 'SQL Server', status: 'native' },
      { name: 'ClickHouse', status: 'native' },
      { name: 'MongoDB', status: 'available' },
      { name: 'DynamoDB', status: 'available' },
    ],
  },
  {
    id: 'bi',
    name: 'BI & Visualization',
    icon: BarChart3,
    connectors: [
      { name: 'Tableau', status: 'native', featured: true },
      { name: 'Power BI', status: 'native' },
      { name: 'Looker', status: 'native' },
      { name: 'Metabase', status: 'available' },
      { name: 'Mode', status: 'available' },
      { name: 'Sigma', status: 'coming' },
    ],
  },
  {
    id: 'saas',
    name: 'SaaS & APIs',
    icon: Cloud,
    connectors: [
      { name: 'Salesforce', status: 'native', featured: true },
      { name: 'HubSpot', status: 'native' },
      { name: 'Stripe', status: 'native' },
      { name: 'Amplitude', status: 'available' },
      { name: 'Mixpanel', status: 'available' },
      { name: 'Zendesk', status: 'available' },
    ],
  },
  {
    id: 'collaboration',
    name: 'Collaboration',
    icon: MessageSquare,
    connectors: [
      { name: 'Slack', status: 'native', featured: true },
      { name: 'Microsoft Teams', status: 'native' },
      { name: 'Email', status: 'native' },
      { name: 'Notion', status: 'available' },
      { name: 'Confluence', status: 'available' },
      { name: 'Google Docs', status: 'available' },
    ],
  },
  {
    id: 'files',
    name: 'Files & Storage',
    icon: FileSpreadsheet,
    connectors: [
      { name: 'CSV/Excel', status: 'native', featured: true },
      { name: 'Google Sheets', status: 'native' },
      { name: 'S3', status: 'native' },
      { name: 'Azure Blob', status: 'available' },
      { name: 'GCS', status: 'available' },
      { name: 'SFTP', status: 'available' },
    ],
  },
];

// Integration Grid Demo
const IntegrationsDemo = () => {
  const [activeConnector, setActiveConnector] = useState('Snowflake');

  const featuredConnectors = [
    { name: 'Snowflake', color: 'bg-blue-500' },
    { name: 'Databricks', color: 'bg-orange-500' },
    { name: 'Salesforce', color: 'bg-sky-500' },
    { name: 'Tableau', color: 'bg-blue-600' },
    { name: 'Slack', color: 'bg-purple-500' },
    { name: 'PostgreSQL', color: 'bg-blue-700' },
  ];

  return (
    <div className="p-6 min-h-[400px]">
      {/* Header */}
      <div className="flex items-center justify-between mb-6 pb-3 border-b border-forest-100">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-accent-cyan to-accent-emerald flex items-center justify-center">
            <Plug size={16} className="text-white" />
          </div>
          <div>
            <span className="text-sm font-semibold text-forest-900">Connected Sources</span>
            <div className="text-[10px] text-forest-500">6 active integrations</div>
          </div>
        </div>
        <Button variant="ghost" size="sm" className="text-xs">
          <Settings size={12} className="mr-1" />
          Manage
        </Button>
      </div>

      {/* Connection Grid */}
      <div className="grid grid-cols-3 gap-3 mb-6">
        {featuredConnectors.map((conn) => (
          <motion.div
            key={conn.name}
            onClick={() => setActiveConnector(conn.name)}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className={`relative p-3 rounded-lg border cursor-pointer transition-all ${
              activeConnector === conn.name
                ? 'border-accent-emerald bg-accent-emerald/5 shadow-md'
                : 'border-forest-100 bg-white hover:border-forest-200'
            }`}
          >
            {activeConnector === conn.name && (
              <div className="absolute -top-1.5 -right-1.5 w-4 h-4 rounded-full bg-accent-emerald flex items-center justify-center">
                <CheckCircle size={10} className="text-white" />
              </div>
            )}
            <div className={`w-8 h-8 rounded-lg ${conn.color} flex items-center justify-center mb-2`}>
              <Database size={14} className="text-white" />
            </div>
            <div className="text-xs font-medium text-forest-900">{conn.name}</div>
            <div className="flex items-center gap-1 mt-1">
              <div className="w-1.5 h-1.5 rounded-full bg-accent-emerald" />
              <span className="text-[10px] text-forest-500">Connected</span>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Connection Details */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeConnector}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          className="bg-forest-50 rounded-xl p-4"
        >
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <Zap size={14} className="text-accent-emerald" />
              <span className="text-sm font-medium text-forest-900">{activeConnector}</span>
            </div>
            <span className="text-[10px] text-forest-500">Last sync: 2 min ago</span>
          </div>
          <div className="grid grid-cols-3 gap-2 text-center">
            <div className="bg-white rounded-lg p-2">
              <div className="text-lg font-bold text-forest-900">127</div>
              <div className="text-[10px] text-forest-500">Tables</div>
            </div>
            <div className="bg-white rounded-lg p-2">
              <div className="text-lg font-bold text-forest-900">2.4TB</div>
              <div className="text-[10px] text-forest-500">Data</div>
            </div>
            <div className="bg-white rounded-lg p-2">
              <div className="text-lg font-bold text-forest-900">847</div>
              <div className="text-[10px] text-forest-500">Queries/day</div>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
};

// Connector Grid Section
const ConnectorGrid = () => {
  const [activeCategory, setActiveCategory] = useState('warehouses');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredConnectors = CONNECTOR_CATEGORIES.find(c => c.id === activeCategory)?.connectors.filter(
    conn => conn.name.toLowerCase().includes(searchQuery.toLowerCase())
  ) || [];

  const statusColors = {
    native: 'bg-accent-emerald text-white',
    available: 'bg-accent-gold/20 text-accent-gold',
    coming: 'bg-forest-100 text-forest-500',
  };

  const statusLabels = {
    native: 'Native MCP',
    available: 'Available',
    coming: 'Coming Soon',
  };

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
            <Plug size={12} className="mr-1.5 text-accent-cyan" />
            40+ Integrations
          </Badge>
          <Heading level={2} className="mb-4">
            Connect to{' '}
            <span className="italic text-forest-600">everything</span>
          </Heading>
          <Text variant="lead" className="max-w-2xl mx-auto">
            Native integrations with the tools you already use. No complex ETL pipelines required.
          </Text>
        </motion.div>

        {/* Search and Filter */}
        <div className="flex flex-col md:flex-row gap-4 mb-8">
          <div className="relative flex-1 max-w-md">
            <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-forest-400" />
            <input
              type="text"
              placeholder="Search integrations..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-cream-300 focus:border-accent-emerald focus:ring-2 focus:ring-accent-emerald/20 outline-none"
            />
          </div>
          <div className="flex flex-wrap gap-2">
            {CONNECTOR_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                  activeCategory === cat.id
                    ? 'bg-forest-900 text-cream-50'
                    : 'bg-white text-forest-700 border border-cream-200 hover:border-forest-300'
                }`}
              >
                <cat.icon size={16} />
                {cat.name}
              </button>
            ))}
          </div>
        </div>

        {/* Connector Grid */}
        <motion.div
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-4"
          layout
        >
          <AnimatePresence mode="popLayout">
            {filteredConnectors.map((connector, index) => (
              <motion.div
                key={connector.name}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ delay: index * 0.05 }}
                className={`bg-white rounded-xl p-5 border ${
                  connector.featured
                    ? 'border-accent-emerald/30 shadow-md'
                    : 'border-cream-200'
                } hover:shadow-lg transition-shadow`}
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-forest-50 flex items-center justify-center">
                      <Database size={20} className="text-forest-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-forest-900">{connector.name}</h3>
                      <span className={`inline-block px-2 py-0.5 rounded-full text-[10px] font-medium ${statusColors[connector.status as keyof typeof statusColors]}`}>
                        {statusLabels[connector.status as keyof typeof statusLabels]}
                      </span>
                    </div>
                  </div>
                  {connector.featured && (
                    <span className="text-[10px] font-medium text-accent-emerald bg-accent-emerald/10 px-2 py-0.5 rounded-full">
                      Featured
                    </span>
                  )}
                </div>
                <div className="flex items-center gap-4 text-xs text-forest-500">
                  <div className="flex items-center gap-1">
                    <CheckCircle size={12} className="text-accent-emerald" />
                    <span>Auto-sync</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Link2 size={12} />
                    <span>MCP Protocol</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </Container>
    </Section>
  );
};

// MCP Protocol Section
const MCPSection = () => {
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
              <Zap size={12} className="mr-1.5" />
              MCP Protocol
            </Badge>
            <Heading level={2} className="mb-4">
              Native integrations via{' '}
              <span className="italic text-forest-600">Model Context Protocol</span>
            </Heading>
            <Text variant="lead" className="mb-6">
              Our connectors use the Model Context Protocol (MCP) for deep, native integrations.
              This means Ana can understand your tools at a semantic level—not just pull data.
            </Text>
            <ul className="space-y-4">
              {[
                'Query data without moving it',
                'Understand schema and relationships automatically',
                'Real-time sync with source systems',
                'Secure credential management',
              ].map((item) => (
                <li key={item} className="flex items-center gap-3">
                  <CheckCircle size={18} className="text-accent-emerald flex-shrink-0" />
                  <span className="text-forest-700">{item}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-forest-900 rounded-2xl p-6 text-cream-50"
          >
            <div className="flex items-center gap-2 mb-4">
              <div className="flex gap-1.5">
                <div className="w-3 h-3 rounded-full bg-accent-rust" />
                <div className="w-3 h-3 rounded-full bg-accent-gold" />
                <div className="w-3 h-3 rounded-full bg-accent-emerald" />
              </div>
              <span className="text-xs text-forest-400 font-mono">mcp-connector.ts</span>
            </div>
            <pre className="text-sm font-mono overflow-x-auto">
              <code className="text-cream-200">
{`// Connect to Snowflake via MCP
const connector = await mcp.connect({
  type: 'snowflake',
  account: process.env.SF_ACCOUNT,
  warehouse: 'ANALYTICS_WH',
  role: 'DATA_ANALYST'
});

// Ana can now query directly
const result = await ana.query(
  "Show me revenue by region",
  { connector }
);`}
              </code>
            </pre>
          </motion.div>
        </div>
      </Container>
    </Section>
  );
};

// Slack Integration Deep Dive
const SlackSection = () => {
  return (
    <Section background="light" padding="xl">
      <Container>
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="order-2 lg:order-1"
          >
            <div className="bg-white rounded-2xl shadow-xl border border-cream-200 overflow-hidden">
              {/* Slack-style header */}
              <div className="bg-brand-slack px-4 py-3 flex items-center gap-2">
                <div className="w-6 h-6 rounded bg-white/20 flex items-center justify-center">
                  <MessageSquare size={14} className="text-white" />
                </div>
                <span className="text-white text-sm font-medium">#data-questions</span>
              </div>

              <div className="p-4 space-y-4">
                {/* User message */}
                <div className="flex gap-3">
                  <div className="w-8 h-8 rounded bg-blue-500 flex-shrink-0" />
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-semibold text-forest-900">Sarah Chen</span>
                      <span className="text-xs text-forest-400">10:23 AM</span>
                    </div>
                    <p className="text-sm text-forest-700">
                      <span className="text-brand-slack-link font-medium">@Ana</span> what's our MRR growth this quarter?
                    </p>
                  </div>
                </div>

                {/* Ana response */}
                <div className="flex gap-3">
                  <div className="w-8 h-8 rounded bg-gradient-to-br from-accent-emerald to-forest-500 flex-shrink-0 flex items-center justify-center">
                    <Zap size={14} className="text-white" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-semibold text-forest-900">Ana</span>
                      <span className="px-1.5 py-0.5 rounded text-[10px] font-medium bg-accent-emerald/10 text-accent-emerald">APP</span>
                      <span className="text-xs text-forest-400">10:23 AM</span>
                    </div>
                    <div className="mt-2 bg-forest-50 rounded-lg p-3">
                      <p className="text-sm text-forest-700 mb-2">
                        Q4 MRR growth is <strong>+23.4%</strong> ($2.1M → $2.6M).
                      </p>
                      <div className="flex items-center gap-4 text-xs text-forest-500">
                        <span>📈 Best quarter this year</span>
                        <span>🎯 Above target (+18%)</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Thread reply hint */}
                <div className="flex items-center gap-2 text-xs text-forest-400 pl-11">
                  <RefreshCw size={12} />
                  <span>Reply in thread for follow-up questions</span>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="order-1 lg:order-2"
          >
            <Badge variant="accent" className="mb-4">
              <MessageSquare size={12} className="mr-1.5" />
              Slack Integration
            </Badge>
            <Heading level={2} className="mb-4">
              Data answers where{' '}
              <span className="italic text-forest-600">work happens</span>
            </Heading>
            <Text variant="lead" className="mb-6">
              Tag @Ana in any Slack channel. Get instant answers without leaving your conversation.
              No context switching, no waiting for analysts.
            </Text>
            <ul className="space-y-3">
              {[
                'Works in channels and DMs',
                'Thread-based follow-up questions',
                'Channel-specific context via Playbooks',
                'Rich visualizations inline',
              ].map((item) => (
                <li key={item} className="flex items-center gap-3">
                  <CheckCircle size={18} className="text-accent-emerald flex-shrink-0" />
                  <span className="text-forest-700">{item}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </Container>
    </Section>
  );
};

export default function IntegrationsPage() {
  const stats = [
    { value: '40+', label: 'Native integrations', detail: 'And growing weekly' },
    { value: '<5min', label: 'Setup time', detail: 'Avg. time to connect' },
    { value: '100%', label: 'No-code', detail: 'Point and click setup' },
    { value: 'Real-time', label: 'Sync', detail: 'Always current data' },
  ];

  return (
    <>
      <Navbar />
      <main>
        <ProductHero
          badge="Integrations"
          badgeIcon={Plug}
          title="Connect your entire"
          titleAccent="data stack."
          description="Native integrations with 40+ data sources, BI tools, and collaboration platforms. Set up in minutes, query in seconds. No complex ETL pipelines required."
          primaryCta="View All Integrations"
          secondaryCta="Request Integration"
          gradient="cyan"
          visual={<IntegrationsDemo />}
        />

        <ProductStats stats={stats} />

        <ConnectorGrid />

        <MCPSection />

        <SlackSection />

        <ProductCTA
          title="Don't see your integration?"
          subtitle="We're adding new connectors every week. Request a specific integration or build your own with our MCP SDK."
          primaryCta="Request Integration"
          secondaryCta="View MCP Docs"
          variant="dark"
        />
      </main>
      <Footer />
    </>
  );
}
