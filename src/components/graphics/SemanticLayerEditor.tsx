'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FolderOpen, History, Plus, X, Search } from 'lucide-react';

/**
 * SemanticLayerEditor - YAML/Metrics layer IDE-style editor
 *
 * Light theme editor matching OntologyGraphVisual:
 * - Left sidebar with model list
 * - Tab bar for open files
 * - Main editor with line numbers and syntax highlighting
 */

interface Model {
  name: string;
  type: 'model' | 'metric' | 'analysis';
}

const MODELS: Model[] = [
  { name: 'Account Journeys', type: 'model' },
  { name: 'Accounts', type: 'metric' },
  { name: 'Customers', type: 'model' },
  { name: 'Orders', type: 'model' },
  { name: 'Organizations', type: 'metric' },
  { name: 'Revenue', type: 'analysis' },
  { name: 'Web Traffic', type: 'model' },
];

const YAML_CONTENT = [
  { num: 1, key: 'name', value: 'Orders', comment: null },
  { num: 2, key: 'description', value: 'Customer order transactions', comment: null },
  { num: 3, key: 'id', value: 'orders', comment: null },
  { num: 4, key: 'base_sql_table', value: 'ANALYTICS.PROD.ORDERS', comment: null },
  { num: 5, key: null, value: null, comment: null },
  { num: 6, key: 'dimensions', value: null, comment: null },
  { num: 7, key: '- id', value: 'order_id', comment: null, indent: 1 },
  { num: 8, key: 'name', value: 'Order ID', comment: null, indent: 2 },
  { num: 9, key: 'description', value: 'Unique order identifier', comment: null, indent: 2 },
  { num: 10, key: 'type', value: 'string', comment: null, indent: 2 },
  { num: 11, key: 'expr_sql', value: 'order_id', comment: null, indent: 2 },
  { num: 12, key: null, value: null, comment: null },
  { num: 13, key: 'metrics', value: null, comment: null },
  { num: 14, key: '- id', value: 'total_revenue', comment: null, indent: 1 },
  { num: 15, key: 'name', value: 'Total Revenue', comment: null, indent: 2 },
  { num: 16, key: 'type', value: 'sum', comment: null, indent: 2 },
  { num: 17, key: 'expr_sql', value: 'order_total', comment: null, indent: 2 },
];

const TypeBadge: React.FC<{ type: Model['type'] }> = ({ type }) => {
  const colors = {
    model: 'text-gray-400',
    metric: 'text-amber-600',
    analysis: 'text-emerald-600',
  };
  const labels = {
    model: '',
    metric: 'M',
    analysis: 'A',
  };
  if (type === 'model') return null;
  return <span className={`text-[10px] font-medium ${colors[type]}`}>{labels[type]}</span>;
};

const YamlLine: React.FC<{
  num: number;
  keyName: string | null;
  value: string | null;
  indent?: number;
}> = ({ num, keyName, value, indent = 0 }) => {
  const indentPx = indent * 16;

  if (!keyName && !value) {
    return (
      <div className="flex">
        <span className="w-8 text-right pr-3 text-gray-400 select-none text-[11px]">{num}</span>
        <span>&nbsp;</span>
      </div>
    );
  }

  const isArrayItem = keyName?.startsWith('- ');

  return (
    <div className="flex">
      <span className="w-8 text-right pr-3 text-gray-400 select-none text-[11px]">{num}</span>
      <span style={{ paddingLeft: indentPx }}>
        {isArrayItem && <span className="text-gray-400">- </span>}
        <span className="text-sky-600">{isArrayItem ? keyName?.slice(2) : keyName}</span>
        {keyName && <span className="text-gray-400">:</span>}
        {value && <span className="text-gray-700"> {value}</span>}
      </span>
    </div>
  );
};

export const SemanticLayerEditor: React.FC<{ className?: string }> = ({ className = '' }) => {
  const [selectedModel, setSelectedModel] = useState('Orders');
  const [openTabs] = useState(['Accounts', 'Orders', 'Account Journeys']);

  return (
    <motion.div
      className={`bg-white rounded-xl shadow-lg overflow-hidden ${className}`}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: 0.1 }}
    >
      {/* Top bar - matches OntologyGraphVisual header */}
      <div className="px-3 py-2 bg-gray-50 flex items-center justify-between border-b border-gray-200">
        <div className="flex items-center gap-2">
          <span className="font-semibold text-gray-900 text-sm">Semantic Layer</span>
        </div>
        <div className="flex items-center gap-3 text-[10px] text-gray-500">
          <span>7 models</span>
          <span>24 metrics</span>
        </div>
      </div>

      <div className="flex" style={{ height: 400 }}>
        {/* Left sidebar icons */}
        <div className="w-10 bg-gray-50 border-r border-gray-200 flex flex-col items-center py-2 gap-1.5">
          <button className="p-1.5 text-gray-400 hover:text-gray-600 rounded hover:bg-gray-200">
            <Search size={14} />
          </button>
          <button className="p-1.5 text-gray-400 hover:text-gray-600 rounded hover:bg-gray-200">
            <FolderOpen size={14} />
          </button>
          <button className="p-1.5 text-gray-400 hover:text-gray-600 rounded hover:bg-gray-200">
            <History size={14} />
          </button>
        </div>

        {/* Model list sidebar */}
        <div className="w-36 border-r border-gray-200 bg-white">
          <div className="px-3 py-2 flex items-center justify-between border-b border-gray-100">
            <span className="text-gray-700 font-medium text-[11px]">Models</span>
            <button className="text-gray-400 hover:text-gray-600">
              <Plus size={12} />
            </button>
          </div>
          <div className="py-1">
            {MODELS.map((model) => (
              <button
                key={model.name}
                onClick={() => setSelectedModel(model.name)}
                className={`w-full px-3 py-1.5 text-left text-[11px] flex items-center justify-between ${
                  selectedModel === model.name
                    ? 'bg-gray-100 text-gray-900'
                    : 'text-gray-600 hover:bg-gray-50 hover:text-gray-800'
                }`}
              >
                <span className="truncate">{model.name}</span>
                <TypeBadge type={model.type} />
              </button>
            ))}
          </div>
        </div>

        {/* Main editor area */}
        <div className="flex-1 flex flex-col min-w-0">
          {/* Tab bar */}
          <div className="flex bg-gray-50 border-b border-gray-200 overflow-x-auto">
            {openTabs.map((tab) => {
              const model = MODELS.find((m) => m.name === tab);
              return (
                <div
                  key={tab}
                  className={`flex items-center gap-1.5 px-3 py-1.5 border-r border-gray-200 text-[11px] whitespace-nowrap ${
                    selectedModel === tab
                      ? 'bg-white text-gray-900'
                      : 'bg-gray-50 text-gray-500'
                  }`}
                >
                  <span>{tab}</span>
                  {model && <TypeBadge type={model.type} />}
                  {selectedModel === tab && (
                    <button className="text-gray-400 hover:text-gray-600">
                      <X size={10} />
                    </button>
                  )}
                </div>
              );
            })}
          </div>

          {/* Code editor */}
          <div className="flex-1 overflow-auto p-3 bg-white font-mono text-[11px]">
            <div className="space-y-0.5">
              {YAML_CONTENT.map((line) => (
                <YamlLine
                  key={line.num}
                  num={line.num}
                  keyName={line.key}
                  value={line.value}
                  indent={line.indent}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default SemanticLayerEditor;
