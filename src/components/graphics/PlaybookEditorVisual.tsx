'use client';

import React from 'react';
import { motion } from 'framer-motion';
import {
  Calendar,
  Mail,
  Copy,
  History,
  Share2,
  FileText,
  CheckCircle,
  Play,
  Database,
  Upload,
  ChevronUp,
  Download,
  ExternalLink,
  Settings,
} from 'lucide-react';

/**
 * PlaybookEditorVisual - Playbook builder/editor interface
 *
 * Shows:
 * - Left: Playbook config (name, prompt, tools, datasets)
 * - Right: Execution status and report preview
 */

const EXECUTION_STEPS = [
  'Generating analysis summary and recommendations',
  'Calculating metrics and building visualizations',
  'Querying database for relevant records',
  'Checking data schema and availability',
];

export const PlaybookEditorVisual: React.FC<{ className?: string }> = ({ className = '' }) => {
  return (
    <motion.div
      className={`bg-white rounded-xl shadow-lg overflow-hidden ${className}`}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
    >
      {/* Header */}
      <div className="px-4 py-2.5 bg-gray-50 border-b border-gray-200 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-7 h-7 bg-emerald-600 rounded-lg flex items-center justify-center">
            <Settings size={14} className="text-white" />
          </div>
          <span className="font-semibold text-gray-900 text-sm">Playbook Builder</span>
        </div>
        <div className="flex items-center gap-2 text-[10px] text-gray-500">
          <span className="flex items-center gap-1">
            <Calendar size={10} />
            At 9:00 AM daily
          </span>
          <span className="flex items-center gap-1">
            <Mail size={10} />
            Emails: 3
          </span>
          <button className="flex items-center gap-1 px-2 py-1 border border-gray-200 rounded hover:bg-gray-50">
            <Copy size={10} />
            Duplicate
          </button>
          <button className="flex items-center gap-1 px-2 py-1 border border-gray-200 rounded hover:bg-gray-50">
            <History size={10} />
            History
          </button>
          <button className="px-2 py-1 text-red-600 border border-red-200 rounded hover:bg-red-50">
            Deactivate
          </button>
        </div>
      </div>

      <div className="flex" style={{ height: 400 }}>
        {/* Left Panel - Editor */}
        <div className="w-1/2 border-r border-gray-200 flex flex-col">
          <div className="flex-1 overflow-auto p-4 space-y-4">
            {/* Playbook Name */}
            <div>
              <label className="text-[10px] text-gray-500 block mb-1">Playbook Name *</label>
              <div className="text-sm font-medium text-gray-900">Weekly Revenue Summary</div>
            </div>

            {/* Prompt */}
            <div>
              <div className="flex items-center justify-between mb-1">
                <label className="text-[10px] text-gray-500 flex items-center gap-1">
                  <FileText size={10} />
                  Prompt
                </label>
                <span className="text-[9px] text-gray-400">Created by: analytics@company.com</span>
              </div>
              <div className="bg-gray-50 rounded-lg p-3 text-[11px] text-gray-700 border border-gray-200">
                <p className="mb-2">
                  Generate a comprehensive weekly revenue summary for the executive team.
                </p>
                <p className="font-medium mb-1">ANALYSIS REQUIREMENTS:</p>
                <p className="mb-1">1. Total revenue by region (North, South, East, West)</p>
                <p className="mb-1">2. Week-over-week growth percentage</p>
                <p className="mb-1">3. Top 5 performing products by revenue</p>
                <p className="mb-1">4. Any significant anomalies or trends to highlight</p>
                <p className="mt-2">Include visualizations for each metric.</p>
              </div>
            </div>

            {/* Tools & Datasets */}
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <span className="text-[10px] text-gray-500">Tools</span>
                <span className="px-2 py-0.5 bg-emerald-100 text-emerald-700 rounded text-[9px] font-medium flex items-center gap-1">
                  <Database size={9} />
                  Sales Database
                </span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-[10px] text-gray-500">Datasets (0)</span>
                <button className="px-2 py-0.5 border border-emerald-300 text-emerald-600 rounded text-[9px] font-medium flex items-center gap-1 hover:bg-emerald-50">
                  <Upload size={9} />
                  Upload Files
                </button>
              </div>
            </div>
          </div>

          {/* Bottom Actions */}
          <div className="p-3 border-t border-gray-200 flex items-center gap-3">
            <button className="px-3 py-2 text-[11px] text-gray-600 border border-gray-200 rounded-lg hover:bg-gray-50 flex items-center gap-1.5">
              <Play size={12} />
              Dry Run
            </button>
            <button className="flex-1 px-3 py-2 text-[11px] text-white bg-emerald-600 rounded-lg hover:bg-emerald-700 flex items-center justify-center gap-1.5 font-medium">
              <Play size={12} />
              Run Playbook (⌘ + Enter)
            </button>
          </div>
        </div>

        {/* Right Panel - Status & Preview */}
        <div className="w-1/2 flex flex-col bg-gray-50">
          {/* Status Header */}
          <div className="px-4 py-2 border-b border-gray-200 flex items-center justify-between bg-white">
            <div className="flex items-center gap-2">
              <ChevronUp size={12} className="text-gray-400" />
              <span className="text-[11px] font-medium text-gray-700">Current Status</span>
            </div>
            <div className="flex items-center gap-2 text-[10px]">
              <button className="flex items-center gap-1 text-gray-500 hover:text-gray-700">
                <History size={10} />
                Previous Reports
              </button>
              <button className="flex items-center gap-1 text-gray-500 hover:text-gray-700">
                <ExternalLink size={10} />
                Open Thread
              </button>
            </div>
          </div>

          {/* Execution Steps */}
          <div className="p-3 space-y-2 border-b border-gray-200 bg-white">
            {EXECUTION_STEPS.map((step, i) => (
              <div key={i} className="flex items-center gap-2 text-[10px]">
                <CheckCircle size={12} className="text-emerald-500" />
                <span className="text-gray-600">Step {EXECUTION_STEPS.length - i}: {step}</span>
              </div>
            ))}
          </div>

          {/* Report Preview */}
          <div className="flex-1 overflow-auto p-3">
            <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
              {/* Report Header */}
              <div className="px-3 py-2 border-b border-gray-100 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <FileText size={12} className="text-gray-400" />
                  <span className="text-[10px] font-medium text-gray-700 truncate">
                    Weekly Revenue Summary Report
                  </span>
                </div>
                <div className="flex items-center gap-1">
                  <button className="px-2 py-1 text-[9px] text-gray-500 border border-gray-200 rounded hover:bg-gray-50 flex items-center gap-1">
                    <Download size={9} />
                    HTML
                  </button>
                  <button className="px-2 py-1 text-[9px] text-gray-500 border border-gray-200 rounded hover:bg-gray-50 flex items-center gap-1">
                    <Download size={9} />
                    PDF
                  </button>
                  <button className="px-2 py-1 text-[9px] text-gray-500 border border-gray-200 rounded hover:bg-gray-50">
                    <Mail size={9} />
                  </button>
                </div>
              </div>

              {/* Report Content Preview */}
              <div className="p-3">
                {/* Mock Charts */}
                <div className="bg-gradient-to-br from-emerald-50 to-sky-50 rounded-lg p-3 mb-3">
                  <div className="text-center mb-2">
                    <span className="text-[10px] font-bold text-gray-700">Weekly Revenue by Region</span>
                  </div>
                  <div className="flex items-end justify-center gap-2 h-16">
                    {[
                      { label: 'North', value: 85, color: 'bg-emerald-500' },
                      { label: 'South', value: 62, color: 'bg-sky-500' },
                      { label: 'East', value: 78, color: 'bg-amber-500' },
                      { label: 'West', value: 45, color: 'bg-rose-500' },
                    ].map((bar) => (
                      <div key={bar.label} className="flex flex-col items-center gap-1">
                        <div
                          className={`w-8 ${bar.color} rounded-t`}
                          style={{ height: `${bar.value}%` }}
                        />
                        <span className="text-[8px] text-gray-500">{bar.label}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Summary Stats */}
                <div className="grid grid-cols-3 gap-2">
                  <div className="bg-gray-50 rounded p-2 text-center">
                    <div className="text-sm font-bold text-emerald-600">$2.4M</div>
                    <div className="text-[8px] text-gray-500">Total Revenue</div>
                  </div>
                  <div className="bg-gray-50 rounded p-2 text-center">
                    <div className="text-sm font-bold text-sky-600">+12%</div>
                    <div className="text-[8px] text-gray-500">WoW Growth</div>
                  </div>
                  <div className="bg-gray-50 rounded p-2 text-center">
                    <div className="text-sm font-bold text-amber-600">847</div>
                    <div className="text-[8px] text-gray-500">Orders</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default PlaybookEditorVisual;
