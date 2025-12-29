'use client';

import React, { useState, useRef, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ConnectionOverlay } from './ConnectionOverlay';
import { StackLayer, ABILITY_PREVIEWS } from './StackLayer';
import { AnaChat } from './AnaChat';
import { LayerData, RegisterRef } from './types';
import { LayoutDashboard, Database, Network, HardDrive, Play, X } from 'lucide-react';

const LAYERS: LayerData[] = [
  {
    id: 'dashboards',
    title: 'Presentation',
    subtitle: 'Dashboards & Reports',
    description: 'The visual interface where stakeholders consume data through charts, dashboards, and BI reports.',
    tools: ['Tableau', 'PowerBI', 'Looker'],
    icon: LayoutDashboard,
  },
  {
    id: 'warehouse',
    title: 'Storage',
    subtitle: 'Tables & Lakes',
    description: 'Centralized repositories (Data Warehouses/Lakes) that store structured and unstructured data for analysis.',
    tools: ['Snowflake', 'BigQuery', 'Databricks', 'Redshift', 'S3'],
    icon: Database,
  },
  {
    id: 'pipelines',
    title: 'Transformation',
    subtitle: 'Pipelines & Jobs',
    description: 'The logic layer that cleans, aggregates, and models raw data into usable business concepts.',
    tools: ['dbt', 'Airflow'],
    icon: Network,
  },
  {
    id: 'sources',
    title: 'Sources',
    subtitle: 'Applications & Databases',
    description: 'Origin systems where raw business data is generated, such as CRMs, ERPs, and transactional databases.',
    tools: ['Salesforce', 'Stripe', 'Postgres'],
    icon: HardDrive,
  },
];

interface VisualizerProps {
  onSubmit?: () => void;
}

export const Visualizer: React.FC<VisualizerProps> = ({ onSubmit }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [nodePositions, setNodePositions] = useState<Map<string, DOMRect>>(new Map());
  const [selectedLayerId, setSelectedLayerId] = useState<string | null>(null);

  const observers = useRef(new Map<string, ResizeObserver>());
  const elements = useRef(new Map<string, HTMLElement>());

  const selectedPreview = selectedLayerId ? ABILITY_PREVIEWS[selectedLayerId] : null;

  const updatePositions = useCallback(() => {
    setNodePositions((prev) => {
      const newMap = new Map(prev);
      let changed = false;

      elements.current.forEach((el, key) => {
        const rect = el.getBoundingClientRect();
        const current = prev.get(key);

        if (
          !current ||
          Math.abs(current.x - rect.x) > 0.5 ||
          Math.abs(current.y - rect.y) > 0.5 ||
          Math.abs(current.width - rect.width) > 0.5
        ) {
          newMap.set(key, rect);
          changed = true;
        }
      });

      return changed ? newMap : prev;
    });
  }, []);

  const registerRef: RegisterRef = useCallback(
    (id, type, el) => {
      const key = `${id}-${type}`;

      if (!el) {
        observers.current.get(key)?.disconnect();
        observers.current.delete(key);
        elements.current.delete(key);
        return;
      }

      if (elements.current.get(key) === el) return;

      elements.current.set(key, el);

      observers.current.get(key)?.disconnect();
      const ro = new ResizeObserver(() => {
        requestAnimationFrame(updatePositions);
      });
      ro.observe(el);
      observers.current.set(key, ro);

      requestAnimationFrame(updatePositions);
    },
    [updatePositions]
  );

  useEffect(() => {
    const sync = () => updatePositions();
    const t = setTimeout(sync, 100);

    window.addEventListener('resize', sync);
    window.addEventListener('scroll', sync, true);

    return () => {
      clearTimeout(t);
      window.removeEventListener('resize', sync);
      window.removeEventListener('scroll', sync, true);
    };
  }, [updatePositions]);

  return (
    <div className="w-full max-w-5xl mx-auto p-2 lg:p-4 select-none relative">
      {/* Background Grid Pattern */}
      <div className="absolute inset-0 bg-grid-pattern pointer-events-none rounded-3xl" />

      <div className="relative flex flex-col justify-center gap-8 lg:gap-10" ref={containerRef}>
        <ConnectionOverlay
          containerRef={containerRef}
          nodePositions={nodePositions}
          layers={LAYERS.map((l) => l.id)}
        />

        {/* Top: Chat Input */}
        <div className="relative z-10 w-full flex justify-center">
          <AnaChat registerRef={registerRef} onSubmit={onSubmit} />
        </div>

        {/* Bottom: Stack Grid */}
        <div className="relative z-10 w-full grid grid-cols-2 md:grid-cols-4 gap-4 px-4">
          {LAYERS.map((layer, index) => (
            <StackLayer
              key={layer.id}
              data={layer}
              registerRef={registerRef}
              index={index}
              isSelected={selectedLayerId === layer.id}
              onSelect={setSelectedLayerId}
            />
          ))}
        </div>
      </div>

      {/* Ability Preview Panel - Fixed to right side */}
      <AnimatePresence>
        {selectedPreview && (
          <motion.div
            className="fixed right-6 top-1/2 -translate-y-1/2 z-50 w-80 bg-forest-900 rounded-2xl shadow-2xl overflow-hidden border border-forest-700"
            initial={{ opacity: 0, x: 50, scale: 0.95 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: 50, scale: 0.95 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
          >
            {/* Close button */}
            <button
              onClick={() => setSelectedLayerId(null)}
              className="absolute top-3 right-3 z-10 w-7 h-7 rounded-full bg-forest-800 hover:bg-forest-700 flex items-center justify-center text-forest-400 hover:text-white transition-colors"
            >
              <X size={14} />
            </button>

            {/* Header */}
            <div className="px-5 py-4 border-b border-forest-700 bg-forest-800 flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-emerald/20 flex items-center justify-center">
                <Play size={18} className="text-emerald ml-0.5" />
              </div>
              <div>
                <h4 className="text-white font-semibold">{selectedPreview.title}</h4>
                <p className="text-forest-400 text-sm">{selectedPreview.tagline}</p>
              </div>
            </div>

            {/* Preview Animation */}
            <div className="p-4">
              <div className="rounded-xl overflow-hidden">
                {selectedPreview.preview}
              </div>
            </div>

            {/* Abilities List */}
            <div className="px-4 pb-5 space-y-2">
              <p className="text-[10px] uppercase tracking-wider text-forest-500 font-medium mb-3">Capabilities</p>
              {selectedPreview.abilities.map((ability, i) => (
                <motion.div
                  key={ability.label}
                  className="flex items-start gap-3 p-3 rounded-xl bg-forest-800/50 hover:bg-forest-800 transition-colors"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 + i * 0.08 }}
                >
                  <div className="w-8 h-8 rounded-lg bg-forest-700 flex items-center justify-center flex-shrink-0">
                    <ability.icon size={14} className="text-emerald" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-white text-sm font-medium">{ability.label}</div>
                    <div className="text-forest-400 text-xs leading-relaxed mt-0.5">{ability.description}</div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Backdrop when preview is open */}
      <AnimatePresence>
        {selectedLayerId && (
          <motion.div
            className="fixed inset-0 bg-black/20 z-40"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedLayerId(null)}
          />
        )}
      </AnimatePresence>
    </div>
  );
};
