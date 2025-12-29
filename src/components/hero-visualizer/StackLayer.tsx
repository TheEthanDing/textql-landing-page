'use client';

import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { LayerData, RegisterRef } from './types';
import { LogoMap } from './logos';
import { Play, FileSpreadsheet, PieChart, Presentation, Database, GitBranch, Zap, ArrowRight } from 'lucide-react';

/**
 * StackLayer - Game-style ability preview
 *
 * Features:
 * - Hover to show ability preview card
 * - Animated mini-previews showing agent capabilities
 * - Position-aware (left cards show preview on right, right cards on left)
 */

// Ability preview data for each layer
const ABILITY_PREVIEWS: Record<string, {
  title: string;
  tagline: string;
  abilities: { icon: React.ElementType; label: string; description: string }[];
  preview: React.ReactNode;
}> = {
  dashboards: {
    title: 'Presentation Agent',
    tagline: 'Auto-generate visualizations & decks',
    abilities: [
      { icon: PieChart, label: 'Smart Charts', description: 'Creates the right visualization for your data' },
      { icon: Presentation, label: 'Deck Builder', description: 'Generates PowerPoint with key insights' },
      { icon: FileSpreadsheet, label: 'Live Dashboards', description: 'Real-time metrics that update automatically' },
    ],
    preview: <DashboardPreview />,
  },
  warehouse: {
    title: 'Storage Agent',
    tagline: 'Query across all your data lakes',
    abilities: [
      { icon: Database, label: 'Multi-Source', description: 'Joins data across Snowflake, BigQuery, Redshift' },
      { icon: Zap, label: 'Optimized Queries', description: 'Automatically optimizes for performance' },
      { icon: GitBranch, label: 'Schema Aware', description: 'Understands relationships between tables' },
    ],
    preview: <StoragePreview />,
  },
  pipelines: {
    title: 'Transformation Agent',
    tagline: 'Orchestrate complex data flows',
    abilities: [
      { icon: GitBranch, label: 'Pipeline Builder', description: 'Creates dbt models from natural language' },
      { icon: Zap, label: 'Auto-Schedule', description: 'Sets up Airflow DAGs automatically' },
      { icon: Database, label: 'Data Lineage', description: 'Tracks data from source to dashboard' },
    ],
    preview: <PipelinePreview />,
  },
  sources: {
    title: 'Source Agent',
    tagline: 'Connect to any data source',
    abilities: [
      { icon: Zap, label: '100+ Connectors', description: 'Salesforce, Stripe, Postgres, and more' },
      { icon: GitBranch, label: 'Live Sync', description: 'Real-time data synchronization' },
      { icon: Database, label: 'Schema Detection', description: 'Auto-discovers tables and fields' },
    ],
    preview: <SourcePreview />,
  },
};

// Mini animated previews for each ability type
function DashboardPreview() {
  return (
    <div className="relative h-24 bg-forest-950 rounded-lg overflow-hidden">
      {/* Animated chart bars */}
      <div className="absolute inset-0 flex items-end justify-center gap-1 p-3">
        {[40, 65, 45, 80, 55, 70, 50].map((height, i) => (
          <motion.div
            key={i}
            className="w-3 bg-emerald rounded-t"
            initial={{ height: 0 }}
            animate={{ height: `${height}%` }}
            transition={{ delay: i * 0.1, duration: 0.5, ease: 'easeOut' }}
          />
        ))}
      </div>
      {/* Floating label */}
      <motion.div
        className="absolute top-2 right-2 px-2 py-1 bg-forest-800 rounded text-[10px] text-emerald font-mono"
        initial={{ opacity: 0, x: 10 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.8 }}
      >
        Building dashboard...
      </motion.div>
    </div>
  );
}

function StoragePreview() {
  return (
    <div className="relative h-24 bg-forest-950 rounded-lg overflow-hidden p-3">
      {/* Animated query lines */}
      <div className="space-y-1.5">
        {['SELECT * FROM users', 'JOIN orders ON...', 'WHERE created_at > ...'].map((text, i) => (
          <motion.div
            key={i}
            className="flex items-center gap-2"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.2 }}
          >
            <div className="w-1.5 h-1.5 rounded-full bg-emerald" />
            <span className="text-[10px] font-mono text-forest-300">{text}</span>
          </motion.div>
        ))}
      </div>
      <motion.div
        className="absolute bottom-2 right-2 px-2 py-1 bg-emerald/20 border border-emerald/30 rounded text-[10px] text-emerald font-mono"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8 }}
      >
        3 sources joined
      </motion.div>
    </div>
  );
}

function PipelinePreview() {
  return (
    <div className="relative h-24 bg-forest-950 rounded-lg overflow-hidden p-3">
      {/* Animated pipeline nodes */}
      <div className="flex items-center justify-between h-full">
        {['Extract', 'Transform', 'Load'].map((label, i) => (
          <React.Fragment key={label}>
            <motion.div
              className="flex flex-col items-center gap-1"
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.25 }}
            >
              <div className="w-8 h-8 rounded-lg bg-forest-800 border border-forest-600 flex items-center justify-center">
                <motion.div
                  className="w-2 h-2 rounded-full bg-emerald"
                  animate={{ scale: [1, 1.3, 1] }}
                  transition={{ delay: i * 0.25 + 0.5, duration: 0.5 }}
                />
              </div>
              <span className="text-[9px] text-forest-400">{label}</span>
            </motion.div>
            {i < 2 && (
              <motion.div
                className="flex-1 h-px bg-forest-600 mx-1"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ delay: i * 0.25 + 0.2, duration: 0.3 }}
                style={{ originX: 0 }}
              />
            )}
          </React.Fragment>
        ))}
      </div>
    </div>
  );
}

function SourcePreview() {
  return (
    <div className="relative h-24 bg-forest-950 rounded-lg overflow-hidden p-3">
      {/* Animated connection lines */}
      <div className="flex items-center justify-center h-full gap-3">
        <div className="flex flex-col gap-1">
          {['Salesforce', 'Postgres', 'Stripe'].map((source, i) => (
            <motion.div
              key={source}
              className="px-2 py-0.5 bg-forest-800 rounded text-[9px] text-forest-300 font-mono"
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.15 }}
            >
              {source}
            </motion.div>
          ))}
        </div>
        <motion.div
          className="flex flex-col items-center gap-0.5"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          {[0, 1, 2].map((i) => (
            <motion.div
              key={i}
              className="w-6 h-px bg-emerald"
              animate={{ opacity: [0.3, 1, 0.3] }}
              transition={{ delay: i * 0.1, duration: 1, repeat: Infinity }}
            />
          ))}
        </motion.div>
        <motion.div
          className="w-10 h-10 rounded-lg bg-emerald/20 border border-emerald/40 flex items-center justify-center"
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.6 }}
        >
          <Database size={16} className="text-emerald" />
        </motion.div>
      </div>
    </div>
  );
}

interface StackLayerProps {
  data: LayerData;
  registerRef: RegisterRef;
  index?: number;
  isSelected?: boolean;
  onSelect?: (id: string | null) => void;
}

export const StackLayer: React.FC<StackLayerProps> = ({ data, registerRef, index = 0, isSelected = false, onSelect }) => {
  const [isHovered, setIsHovered] = useState(false);
  const handleRef = useRef<HTMLDivElement>(null);

  const preview = ABILITY_PREVIEWS[data.id];

  useEffect(() => {
    if (handleRef.current) {
      registerRef(data.id, 'source', handleRef.current);
    }
    return () => registerRef(data.id, 'source', null);
  }, [data.id, registerRef]);

  const handleClick = () => {
    if (onSelect) {
      onSelect(isSelected ? null : data.id);
    }
  };

  return (
    <div
      className="relative flex flex-col items-center w-full group cursor-pointer"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={handleClick}
    >
      {/* Main Stack Card */}
      <div className={`relative w-full z-10 bg-white rounded-xl border shadow-sm overflow-hidden py-5 flex flex-col items-center text-center gap-3 transition-all duration-200 ${isSelected ? 'border-forest-500 shadow-lg ring-2 ring-forest-500/20' : isHovered ? 'border-forest-400 shadow-md' : 'border-gray-200'}`}>
          <div className="w-full px-4">
            <div className="flex flex-col items-center gap-3">
              {/* Icon */}
              <div className={`w-10 h-10 rounded-lg flex items-center justify-center transition-colors duration-200 ${isSelected ? 'bg-forest-600 text-white border-forest-600' : isHovered ? 'bg-forest-100 text-forest-700 border-forest-300' : 'bg-gray-100 text-gray-700 border-gray-200'} border`}>
                <data.icon size={20} />
              </div>

              <div>
                <h3 className="text-gray-900 font-bold text-sm leading-tight">{data.title}</h3>
                <p className="text-[10px] uppercase tracking-wider text-gray-500 font-medium mt-0.5">
                  {data.subtitle}
                </p>
              </div>
            </div>

            {/* Tools Logos */}
            <div className="flex items-center justify-center -space-x-2 mt-4">
              {data.tools.slice(0, 5).map((t, i) => {
                const LogoComponent = LogoMap[t];
                if (!LogoComponent) return null;

                return (
                  <div
                    key={t}
                    className="w-7 h-7 rounded-full bg-white border border-gray-200 flex items-center justify-center p-1.5 shadow-sm relative hover:z-50 hover:scale-110 transition-transform"
                    style={{ zIndex: 10 - i }}
                    title={t}
                  >
                    <LogoComponent />
                  </div>
                );
              })}
            </div>
          </div>

        {/* Connection Handle */}
        <div className="absolute -top-2 left-1/2 -translate-x-1/2 z-20">
          <div
            ref={handleRef}
            className={`w-3 h-3 rounded-full border-2 border-white shadow-sm transition-colors ${isSelected ? 'bg-forest-500' : isHovered ? 'bg-forest-600' : 'bg-gray-800'}`}
          />
        </div>
      </div>
    </div>
  );
};

// Export the preview data so it can be used by the parent component
export { ABILITY_PREVIEWS };
