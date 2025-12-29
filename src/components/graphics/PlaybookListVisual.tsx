'use client';

import React from 'react';
import { motion } from 'framer-motion';
import {
  Search,
  Filter,
  ChevronDown,
  Play,
  Pause,
  Power,
  Bell,
  MoreVertical,
  Copy,
  Grid3X3,
  List,
} from 'lucide-react';

/**
 * PlaybookListVisual - Playbooks management dashboard
 *
 * Shows:
 * - Search and filter bar
 * - Grid of playbook cards
 * - Status badges, schedules, metadata
 */

interface Playbook {
  title: string;
  description: string;
  status: 'active' | 'inactive';
  schedule: string;
  creator: string;
  updated: string;
}

const PLAYBOOKS: Playbook[] = [
  {
    title: 'Weekly Revenue Summary',
    description: 'Generate executive summary of revenue metrics across all regions...',
    status: 'active',
    schedule: 'Every Monday at 9:00 AM',
    creator: 'sarah@company.com',
    updated: '2 days ago',
  },
  {
    title: 'Daily Inventory Alert',
    description: 'Monitor stock levels and alert when items fall below threshold...',
    status: 'active',
    schedule: 'Every day at 7:00 AM',
    creator: 'ops@company.com',
    updated: '1 day ago',
  },
  {
    title: 'Customer Churn Analysis',
    description: 'Identify customers at risk of churning based on engagement...',
    status: 'inactive',
    schedule: 'Every Friday at 3:00 PM',
    creator: 'analytics@company.com',
    updated: '5 days ago',
  },
  {
    title: 'Monthly KPI Dashboard',
    description: 'Compile key performance indicators for board reporting...',
    status: 'inactive',
    schedule: 'First Monday of month',
    creator: 'cfo@company.com',
    updated: '12 days ago',
  },
];

const StatusBadge: React.FC<{ status: Playbook['status'] }> = ({ status }) => (
  <span
    className={`px-1.5 py-0.5 rounded text-[9px] font-medium ${
      status === 'active' ? 'bg-emerald-100 text-emerald-700' : 'bg-gray-100 text-gray-500'
    }`}
  >
    {status === 'active' ? 'Active' : 'Inactive'}
  </span>
);

const PlaybookCard: React.FC<{ playbook: Playbook }> = ({ playbook }) => (
  <div className="bg-white border border-gray-200 rounded-lg p-3 hover:border-gray-300 hover:shadow-sm transition-all">
    {/* Header */}
    <div className="flex items-start justify-between gap-2 mb-2">
      <h3 className="text-[11px] font-semibold text-gray-900 leading-tight line-clamp-2">
        {playbook.title}
      </h3>
      <div className="flex items-center gap-1 flex-shrink-0">
        <StatusBadge status={playbook.status} />
        <button className="p-0.5 text-gray-400 hover:text-gray-600">
          <Copy size={10} />
        </button>
      </div>
    </div>

    {/* Description */}
    <p className="text-[10px] text-gray-500 line-clamp-2 mb-3">{playbook.description}</p>

    {/* Metadata */}
    <div className="space-y-1.5 text-[9px] mb-3">
      <div className="flex justify-between">
        <span className="text-gray-400">Schedule:</span>
        <span className="text-gray-600">{playbook.schedule}</span>
      </div>
      <div className="flex justify-between">
        <span className="text-gray-400">Created by:</span>
        <span className="text-gray-600">{playbook.creator}</span>
      </div>
      <div className="flex justify-between">
        <span className="text-gray-400">Updated:</span>
        <span className="text-gray-600">{playbook.updated}</span>
      </div>
    </div>

    {/* Actions */}
    <div className="flex items-center justify-between pt-2 border-t border-gray-100">
      <div className="flex items-center gap-2">
        <button className="p-1 text-gray-400 hover:text-gray-600">
          <Bell size={12} />
        </button>
        <button className="flex items-center gap-1 px-1.5 py-0.5 text-[9px] font-medium text-emerald-600 hover:bg-emerald-50 rounded">
          <Play size={10} />
          Run
        </button>
        {playbook.status === 'active' ? (
          <button className="flex items-center gap-1 px-1.5 py-0.5 text-[9px] font-medium text-amber-600 hover:bg-amber-50 rounded">
            <Pause size={10} />
            Deactivate
          </button>
        ) : (
          <button className="flex items-center gap-1 px-1.5 py-0.5 text-[9px] font-medium text-sky-600 hover:bg-sky-50 rounded">
            <Power size={10} />
            Activate
          </button>
        )}
      </div>
      <button className="p-1 text-gray-400 hover:text-gray-600">
        <MoreVertical size={12} />
      </button>
    </div>
  </div>
);

export const PlaybookListVisual: React.FC<{ className?: string }> = ({ className = '' }) => {
  return (
    <motion.div
      className={`bg-gray-50 rounded-xl shadow-lg overflow-hidden flex flex-col ${className}`}
      style={{ height: 400 }}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
    >
      {/* Header */}
      <div className="bg-white px-4 py-3 border-b border-gray-200 flex-shrink-0">
        <div className="flex items-center justify-between mb-3">
          <div>
            <h2 className="text-sm font-semibold text-gray-900">Playbooks</h2>
            <p className="text-[10px] text-gray-500">Automate insights on your schedule</p>
          </div>
          <div className="flex items-center gap-2">
            <button className="px-2 py-1 text-[10px] text-gray-600 border border-gray-200 rounded hover:bg-gray-50">
              View Templates
            </button>
            <button className="px-2 py-1 text-[10px] text-white bg-emerald-600 rounded hover:bg-emerald-700">
              + Create Playbook
            </button>
          </div>
        </div>

        {/* Search and Filters */}
        <div className="flex items-center gap-2">
          <div className="flex-1 relative">
            <Search size={12} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Search playbooks..."
              className="w-full pl-7 pr-3 py-1.5 text-[10px] bg-gray-50 border border-gray-200 rounded focus:outline-none focus:border-gray-300"
            />
          </div>
          <div className="flex items-center gap-1.5">
            <button className="flex items-center gap-1 px-2 py-1.5 text-[10px] text-gray-600 border border-gray-200 rounded hover:bg-gray-50">
              <Filter size={10} />
              All Status
              <ChevronDown size={10} />
            </button>
            <button className="flex items-center gap-1 px-2 py-1.5 text-[10px] text-gray-600 border border-gray-200 rounded hover:bg-gray-50">
              Sort: Recent
              <ChevronDown size={10} />
            </button>
            <div className="flex border border-gray-200 rounded overflow-hidden">
              <button className="p-1.5 text-gray-400 hover:bg-gray-50">
                <List size={12} />
              </button>
              <button className="p-1.5 bg-gray-100 text-gray-700">
                <Grid3X3 size={12} />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Grid */}
      <div className="p-3 grid grid-cols-2 gap-3 flex-1 overflow-auto">
        {PLAYBOOKS.map((playbook, i) => (
          <PlaybookCard key={i} playbook={playbook} />
        ))}
      </div>
    </motion.div>
  );
};

export default PlaybookListVisual;
