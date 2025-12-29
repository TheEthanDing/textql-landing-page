'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Cpu, Activity, Clock, Box, ChevronDown, Filter } from 'lucide-react';

/**
 * SandboxUtilizationVisual - Sandbox execution environment dashboard
 *
 * Shows:
 * - List of sandboxes with utilization
 * - Status indicators (running, idle, scaling)
 * - Resource usage bars
 */

interface Sandbox {
  id: string;
  name: string;
  status: 'running' | 'idle' | 'scaling';
  cpu: number;
  memory: number;
  tasks: number;
  uptime: string;
}

const SANDBOXES: Sandbox[] = [
  { id: 'sb-001', name: 'fraud-analysis-prod', status: 'running', cpu: 87, memory: 72, tasks: 12, uptime: '4h 23m' },
  { id: 'sb-002', name: 'revenue-forecast', status: 'running', cpu: 64, memory: 58, tasks: 8, uptime: '2h 15m' },
  { id: 'sb-003', name: 'customer-churn-ml', status: 'running', cpu: 92, memory: 84, tasks: 15, uptime: '6h 41m' },
  { id: 'sb-004', name: 'inventory-optim', status: 'idle', cpu: 3, memory: 12, tasks: 0, uptime: '1h 02m' },
  { id: 'sb-005', name: 'etl-pipeline-daily', status: 'scaling', cpu: 45, memory: 38, tasks: 4, uptime: '0h 12m' },
  { id: 'sb-006', name: 'adhoc-query-pool', status: 'running', cpu: 31, memory: 28, tasks: 3, uptime: '8h 55m' },
];

const StatusBadge: React.FC<{ status: Sandbox['status'] }> = ({ status }) => {
  const styles = {
    running: 'bg-emerald-100 text-emerald-700',
    idle: 'bg-gray-100 text-gray-600',
    scaling: 'bg-amber-100 text-amber-700',
  };

  return (
    <span className={`px-1.5 py-0.5 rounded text-[9px] font-medium ${styles[status]}`}>
      {status === 'scaling' ? 'SCALING' : status === 'running' ? 'RUNNING' : 'IDLE'}
    </span>
  );
};

const UtilizationBar: React.FC<{ value: number; color: 'emerald' | 'sky' }> = ({ value, color }) => {
  const bgColor = color === 'emerald' ? 'bg-emerald-500' : 'bg-sky-500';
  const trackColor = color === 'emerald' ? 'bg-emerald-100' : 'bg-sky-100';

  return (
    <div className={`h-1.5 rounded-full ${trackColor} overflow-hidden`}>
      <div className={`h-full ${bgColor} rounded-full`} style={{ width: `${value}%` }} />
    </div>
  );
};

export const SandboxUtilizationVisual: React.FC<{ className?: string }> = ({ className = '' }) => {
  const totalCpu = Math.round(SANDBOXES.reduce((acc, s) => acc + s.cpu, 0) / SANDBOXES.length);
  const totalMemory = Math.round(SANDBOXES.reduce((acc, s) => acc + s.memory, 0) / SANDBOXES.length);
  const activeSandboxes = SANDBOXES.filter((s) => s.status === 'running').length;

  return (
    <motion.div
      className={`bg-white rounded-xl shadow-lg overflow-hidden flex flex-col ${className}`}
      style={{ height: 400 }}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
    >
      {/* Header */}
      <div className="px-4 py-2.5 bg-gray-50 border-b border-gray-200 flex items-center justify-between flex-shrink-0">
        <div className="flex items-center gap-2">
          <Box size={14} className="text-amber-500" />
          <span className="font-semibold text-gray-900 text-sm">Sandbox Fleet</span>
          <ChevronDown size={14} className="text-gray-400" />
        </div>
        <div className="flex items-center gap-2">
          <button className="flex items-center gap-1 px-2 py-1 text-[10px] text-gray-500 hover:bg-gray-100 rounded">
            <Filter size={10} />
            Filter
          </button>
        </div>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-4 gap-px bg-gray-100 flex-shrink-0">
        <div className="bg-white px-3 py-2.5">
          <div className="text-[10px] text-gray-500 mb-0.5">Active</div>
          <div className="text-lg font-semibold text-gray-900">
            {activeSandboxes}
            <span className="text-[10px] text-gray-400 font-normal">/{SANDBOXES.length}</span>
          </div>
        </div>
        <div className="bg-white px-3 py-2.5">
          <div className="text-[10px] text-gray-500 mb-0.5">Avg CPU</div>
          <div className="text-lg font-semibold text-emerald-600">{totalCpu}%</div>
        </div>
        <div className="bg-white px-3 py-2.5">
          <div className="text-[10px] text-gray-500 mb-0.5">Avg Memory</div>
          <div className="text-lg font-semibold text-sky-600">{totalMemory}%</div>
        </div>
        <div className="bg-white px-3 py-2.5">
          <div className="text-[10px] text-gray-500 mb-0.5">Total Tasks</div>
          <div className="text-lg font-semibold text-gray-900">
            {SANDBOXES.reduce((acc, s) => acc + s.tasks, 0)}
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="overflow-auto flex-1">
        <table className="w-full text-[10px]">
          <thead className="bg-gray-50 sticky top-0">
            <tr className="border-b border-gray-100">
              <th className="px-3 py-2 text-left font-medium text-gray-500">SANDBOX</th>
              <th className="px-3 py-2 text-left font-medium text-gray-500">STATUS</th>
              <th className="px-3 py-2 text-left font-medium text-gray-500 w-24">CPU</th>
              <th className="px-3 py-2 text-left font-medium text-gray-500 w-24">MEMORY</th>
              <th className="px-3 py-2 text-right font-medium text-gray-500">TASKS</th>
              <th className="px-3 py-2 text-right font-medium text-gray-500">UPTIME</th>
            </tr>
          </thead>
          <tbody>
            {SANDBOXES.map((sandbox, i) => (
              <tr
                key={sandbox.id}
                className={`border-b border-gray-50 hover:bg-gray-50 ${
                  sandbox.status === 'running' ? '' : 'opacity-60'
                }`}
              >
                <td className="px-3 py-2">
                  <div className="flex items-center gap-2">
                    <div
                      className={`w-1.5 h-1.5 rounded-full ${
                        sandbox.status === 'running'
                          ? 'bg-emerald-500'
                          : sandbox.status === 'scaling'
                          ? 'bg-amber-500 animate-pulse'
                          : 'bg-gray-300'
                      }`}
                    />
                    <span className="font-medium text-gray-800 truncate max-w-[120px]">
                      {sandbox.name}
                    </span>
                  </div>
                </td>
                <td className="px-3 py-2">
                  <StatusBadge status={sandbox.status} />
                </td>
                <td className="px-3 py-2">
                  <div className="space-y-1">
                    <UtilizationBar value={sandbox.cpu} color="emerald" />
                    <span className="text-[9px] text-gray-500">{sandbox.cpu}%</span>
                  </div>
                </td>
                <td className="px-3 py-2">
                  <div className="space-y-1">
                    <UtilizationBar value={sandbox.memory} color="sky" />
                    <span className="text-[9px] text-gray-500">{sandbox.memory}%</span>
                  </div>
                </td>
                <td className="px-3 py-2 text-right text-gray-700">{sandbox.tasks}</td>
                <td className="px-3 py-2 text-right text-gray-500">{sandbox.uptime}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </motion.div>
  );
};

export default SandboxUtilizationVisual;
