'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Database,
  ChevronDown,
  ChevronRight,
  FileText,
  X,
  Filter,
  Download,
  Globe,
  Code,
  Send,
} from 'lucide-react';

/**
 * AgentChatVisual - TextQL Agent chat interface mockup
 *
 * Shows the core agent UI with:
 * - Main chat area with user message and AI response
 * - Expandable tool calls (SQL, Python)
 * - Right panel with data table
 */

const TABLE_DATA = [
  { provider: 'Nguyen, Mykhanh', score: '114/150', level: 'CRITICAL', revenue: '$36,830' },
  { provider: 'Labsolutions LLC', score: '106/150', level: 'CRITICAL', revenue: '$4,619' },
  { provider: 'Inova Health Care', score: '46/150', level: 'MEDIUM', revenue: '$1,088' },
  { provider: 'Woolley, Steven', score: '32/150', level: 'LOW', revenue: '$29' },
  { provider: 'Chen, Margaret', score: '28/150', level: 'LOW', revenue: '$892' },
  { provider: 'Pacific Labs Inc', score: '24/150', level: 'LOW', revenue: '$445' },
  { provider: 'Smith, Robert', score: '18/150', level: 'LOW', revenue: '$234' },
];

const SQL_CODE_1 = `SELECT provider_name, risk_score, total_claims
FROM fraud_analysis WHERE risk_score > 100`;

const SQL_CODE_2 = `SELECT claim_id, billing_date, amount
FROM claims WHERE provider_id IN (...)`;

const PYTHON_CODE = `df = df.groupby('provider_id').agg({
    'duplicate_rate': 'mean',
    'claim_count': 'sum'
})`;

const ToolCall: React.FC<{
  type: 'sql' | 'python' | 'output';
  title: string;
  expanded?: boolean;
  selected?: boolean;
  results?: string;
  children?: React.ReactNode;
}> = ({ type, title, expanded = false, selected = false, results, children }) => {
  const [isExpanded, setIsExpanded] = useState(expanded);

  const bgColors = {
    sql: 'bg-sky-500',
    python: 'bg-amber-500',
    output: 'bg-emerald-500',
  };

  const icons = {
    sql: <Database size={10} className="text-white" />,
    python: <Globe size={10} className="text-white" />,
    output: <FileText size={10} className="text-white" />,
  };

  return (
    <div className={`border rounded-lg overflow-hidden bg-white ${selected ? 'border-emerald-400 ring-1 ring-emerald-400/30' : 'border-gray-200'}`}>
      <button
        onClick={() => type !== 'output' && setIsExpanded(!isExpanded)}
        className={`w-full px-3 py-2 flex items-center gap-2 text-left ${type !== 'output' ? 'hover:bg-gray-50' : ''}`}
      >
        {type !== 'output' ? (
          isExpanded ? (
            <ChevronDown size={12} className="text-gray-400" />
          ) : (
            <ChevronRight size={12} className="text-gray-400" />
          )
        ) : (
          <div className="w-3" />
        )}
        <div className={`w-4 h-4 rounded flex items-center justify-center flex-shrink-0 ${bgColors[type]}`}>
          {icons[type]}
        </div>
        <span className="text-[11px] font-medium text-gray-700 truncate">{title}</span>
        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 flex-shrink-0" />
        {results && (
          <>
            <span className="text-[10px] text-gray-400 ml-auto flex-shrink-0">Results</span>
            <span className="text-[10px] text-gray-600 font-medium flex-shrink-0">{results}</span>
          </>
        )}
      </button>
      {isExpanded && children && <div className="border-t border-gray-100">{children}</div>}
    </div>
  );
};

const CodeBlock: React.FC<{ code: string }> = ({ code }) => (
  <div className="bg-gray-50 p-3 font-mono text-[10px] text-gray-700 overflow-x-auto">
    {code.split('\n').map((line, i) => (
      <div key={i} className="flex">
        <span className="w-5 text-right pr-2 text-gray-400 select-none">{i + 1}</span>
        <span>
          {line.split(/(\b(?:SELECT|FROM|WHERE|ORDER BY|AND|DESC)\b)/g).map((part, j) =>
            /^(SELECT|FROM|WHERE|ORDER BY|AND|DESC)$/.test(part) ? (
              <span key={j} className="text-purple-600">
                {part}
              </span>
            ) : (
              <span key={j}>{part}</span>
            )
          )}
        </span>
      </div>
    ))}
  </div>
);

export const AgentChatVisual: React.FC<{ className?: string }> = ({ className = '' }) => {
  return (
    <motion.div
      className={`bg-white rounded-xl shadow-lg overflow-hidden ${className}`}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
    >
      <div className="flex" style={{ height: 400 }}>
        {/* Main Chat Area */}
        <div className="flex-1 flex flex-col min-w-0">
          {/* Header */}
          <div className="px-4 py-2 border-b border-gray-200 flex items-center bg-white">
            <span className="font-medium text-gray-900 text-sm truncate">
              Medicare Provider Fraud Analysis
            </span>
            <ChevronDown size={14} className="text-gray-400 ml-2" />
          </div>

          {/* Chat Content */}
          <div className="flex-1 overflow-auto p-4 space-y-4 bg-gray-50">
            {/* User Message */}
            <div className="flex gap-3">
              <div className="w-7 h-7 rounded-full bg-gray-300 flex items-center justify-center text-[10px] font-medium text-gray-600 flex-shrink-0">
                E
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-[11px] font-medium text-gray-700 mb-1">Ethan</div>
                <div className="bg-white rounded-lg p-3 border border-gray-200 text-[11px] text-gray-700">
                  Analyze the top fraud risk providers in our Medicare claims data.
                </div>
              </div>
            </div>

            {/* AI Response */}
            <div className="flex gap-3">
              <div className="w-7 h-7 rounded-full bg-emerald-600 flex items-center justify-center flex-shrink-0">
                <span className="text-white text-[10px] font-bold">A</span>
              </div>
              <div className="flex-1 min-w-0 space-y-2">
                <div className="flex items-center gap-2">
                  <span className="text-[11px] font-medium text-gray-700">Ana</span>
                  <div className="flex items-center gap-1 px-1.5 py-0.5 bg-gray-100 rounded text-[9px] text-gray-500">
                    <Code size={9} />
                    <span>4 tools</span>
                  </div>
                </div>

                {/* Tool Calls */}
                <div className="space-y-2">
                  <ToolCall type="sql" title="SQL Query • Fraud Analysis" expanded results="164">
                    <CodeBlock code={SQL_CODE_1} />
                  </ToolCall>

                  <ToolCall type="python" title="Python • Risk Scoring" expanded results="4 rows">
                    <CodeBlock code={PYTHON_CODE} />
                  </ToolCall>

                  <ToolCall type="sql" title="SQL Query • Claims Detail" expanded results="431">
                    <CodeBlock code={SQL_CODE_2} />
                  </ToolCall>

                  <ToolCall type="output" title="Output • risk_analysis.csv" selected results="4 rows" />
                </div>
              </div>
            </div>
          </div>

          {/* Input Area */}
          <div className="p-3 border-t border-gray-200 bg-white">
            <div className="flex items-center gap-2">
              <div className="flex-1 relative">
                <input
                  type="text"
                  placeholder="Message Ana..."
                  className="w-full px-3 py-2 text-[11px] bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:border-emerald-400"
                />
              </div>
              <button className="px-2 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700">
                <Send size={14} />
              </button>
            </div>
          </div>
        </div>

        {/* Right Panel - Data Table */}
        <div className="w-1/2 border-l border-gray-200 flex flex-col bg-white">
          {/* Panel Header */}
          <div className="px-3 py-2 border-b border-gray-200 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <FileText size={12} className="text-gray-400" />
              <span className="text-[11px] font-medium text-gray-700 truncate">
                risk_analysis.csv
              </span>
            </div>
            <div className="flex items-center gap-1">
              <button className="p-1 hover:bg-gray-100 rounded">
                <Download size={12} className="text-gray-400" />
              </button>
              <button className="p-1 hover:bg-gray-100 rounded">
                <X size={12} className="text-gray-400" />
              </button>
            </div>
          </div>

          {/* Table Info */}
          <div className="px-3 py-1.5 border-b border-gray-100 flex items-center justify-between">
            <span className="text-[10px] text-gray-500">7 rows • 4 columns</span>
            <button className="flex items-center gap-1 text-[10px] text-gray-500 hover:text-gray-700">
              <Filter size={10} />
              Filter
            </button>
          </div>

          {/* Table */}
          <div className="flex-1 overflow-auto">
            <table className="w-full text-[9px]">
              <thead className="bg-gray-50 sticky top-0">
                <tr>
                  <th className="px-2 py-1.5 text-left font-medium text-gray-600">PROVIDER</th>
                  <th className="px-2 py-1.5 text-left font-medium text-gray-600">RISK</th>
                  <th className="px-2 py-1.5 text-right font-medium text-gray-600">REVENUE</th>
                </tr>
              </thead>
              <tbody>
                {TABLE_DATA.map((row, i) => (
                  <tr key={i} className="border-b border-gray-50 hover:bg-gray-50">
                    <td className="px-2 py-1.5 text-gray-700 truncate max-w-[80px]">
                      {row.provider}
                    </td>
                    <td className="px-2 py-1.5">
                      <span
                        className={`px-1 py-0.5 rounded text-[8px] font-medium ${
                          row.level === 'CRITICAL'
                            ? 'bg-red-100 text-red-700'
                            : row.level === 'MEDIUM'
                            ? 'bg-amber-100 text-amber-700'
                            : 'bg-gray-100 text-gray-600'
                        }`}
                      >
                        {row.level}
                      </span>
                    </td>
                    <td className="px-2 py-1.5 text-right text-gray-700">{row.revenue}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

        </div>
      </div>
    </motion.div>
  );
};

export default AgentChatVisual;
