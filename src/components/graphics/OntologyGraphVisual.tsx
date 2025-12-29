'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, Plus, X, Database, Link2, BarChart3 } from 'lucide-react';

/**
 * OntologyGraphVisual - Data model graph visualization
 *
 * Mimics a data modeling tool with:
 * - Entity nodes with different types (dimension, fact, bridge)
 * - Bezier curve relationship lines
 * - Side panel showing entity details
 */

interface Entity {
  id: string;
  name: string;
  type: 'dimension' | 'fact' | 'bridge';
  x: number;
  y: number;
  attrs?: number;
  metrics?: number;
  links?: number;
}

interface Relationship {
  from: string;
  to: string;
  label?: string;
}

interface Attribute {
  name: string;
  description: string;
  type: string;
  mapping: string;
  tags: string[];
}

// Fewer entities, more spread out for cleaner look
const ENTITIES: Entity[] = [
  { id: 'medication', name: 'Medication', type: 'dimension', x: 22, y: 18, attrs: 17, metrics: 1, links: 1 },
  { id: 'encounter', name: 'Encounter', type: 'dimension', x: 50, y: 12, attrs: 12, metrics: 2, links: 3 },
  { id: 'lab_result', name: 'Lab Result', type: 'fact', x: 78, y: 22, attrs: 14, metrics: 3, links: 2 },
  { id: 'appointment', name: 'Appointment', type: 'bridge', x: 15, y: 50, attrs: 6, metrics: 1, links: 2 },
  { id: 'practitioner', name: 'Practitioner', type: 'dimension', x: 42, y: 45, attrs: 11, metrics: 0, links: 3 },
  { id: 'condition', name: 'Condition', type: 'fact', x: 72, y: 52, attrs: 10, metrics: 1, links: 2 },
  { id: 'medical_claim', name: 'Medical Claim', type: 'fact', x: 28, y: 80, attrs: 22, metrics: 4, links: 3 },
  { id: 'member_months', name: 'Member Months', type: 'bridge', x: 58, y: 82, attrs: 5, metrics: 2, links: 1 },
];

const RELATIONSHIPS: Relationship[] = [
  { from: 'encounter', to: 'medication', label: 'N:1' },
  { from: 'encounter', to: 'lab_result', label: '1:N' },
  { from: 'medication', to: 'appointment' },
  { from: 'practitioner', to: 'encounter' },
  { from: 'practitioner', to: 'condition', label: '1:N' },
  { from: 'condition', to: 'lab_result' },
  { from: 'medical_claim', to: 'practitioner' },
  { from: 'medical_claim', to: 'member_months' },
];

const MEDICATION_ATTRS: Attribute[] = [
  { name: 'atc_code', description: 'Anatomical Therapeutic Chemical classification code', type: 'Number', mapping: 'atc_code', tags: ['dim', 'meas', 'PK'] },
  { name: 'atc_description', description: 'ATC classification description', type: 'Number', mapping: 'atc_description', tags: ['dim', 'meas', 'PK'] },
  { name: 'data_source', description: 'Source system for the data', type: 'Number', mapping: 'data_source', tags: ['dim', 'meas', 'PK'] },
  { name: 'days_supply', description: 'Number of days supply', type: 'Number', mapping: 'days_supply', tags: ['dim', 'meas'] },
  { name: 'dispensing_date', description: 'Date the medication was dispensed', type: 'DateTime', mapping: 'dispensing_date', tags: ['dim', 'meas', 'PK'] },
  { name: 'encounter_id', description: 'Associated encounter identifier', type: 'Number', mapping: 'encounter_id', tags: ['dim', 'meas', 'PK'] },
];

const EntityNode: React.FC<{ entity: Entity; isSelected: boolean; onClick: () => void }> = ({
  entity,
  isSelected,
  onClick,
}) => {
  const typeColors = {
    dimension: { bg: 'bg-emerald-600', icon: Database },
    fact: { bg: 'bg-rose-500', icon: BarChart3 },
    bridge: { bg: 'bg-sky-500', icon: Link2 },
  };

  const { bg, icon: Icon } = typeColors[entity.type];

  return (
    <button
      onClick={onClick}
      className={`absolute transform -translate-x-1/2 -translate-y-1/2 flex items-center gap-1.5 px-2.5 py-1.5 rounded-md border transition-all ${
        isSelected
          ? 'bg-white border-forest-500 shadow-lg ring-2 ring-forest-500/20'
          : 'bg-white border-gray-200 shadow-sm hover:border-gray-300 hover:shadow'
      }`}
      style={{ left: `${entity.x}%`, top: `${entity.y}%` }}
    >
      <div className={`w-5 h-5 rounded flex items-center justify-center ${bg}`}>
        <Icon size={11} className="text-white" />
      </div>
      <span className="text-[11px] font-medium text-gray-800 whitespace-nowrap">{entity.name}</span>
    </button>
  );
};

const ConnectionLines: React.FC<{ relationships: Relationship[]; entities: Entity[] }> = ({
  relationships,
  entities,
}) => {
  const getEntityPos = (id: string) => {
    const entity = entities.find((e) => e.id === id);
    return entity ? { x: entity.x, y: entity.y } : null;
  };

  // Collect label positions for HTML rendering
  const labels: { x: number; y: number; label: string }[] = [];

  const paths = relationships.map((rel, idx) => {
    const fromEntity = getEntityPos(rel.from);
    const toEntity = getEntityPos(rel.to);
    if (!fromEntity || !toEntity) return null;

    const from = { x: fromEntity.x, y: fromEntity.y };
    const to = { x: toEntity.x, y: toEntity.y };

    const midX = (from.x + to.x) / 2;
    const midY = (from.y + to.y) / 2;

    if (rel.label) {
      labels.push({ x: midX, y: midY, label: rel.label });
    }

    // S-curve: control points at (midX, from.y) and (midX, to.y)
    const pathD = `M ${from.x} ${from.y} C ${midX} ${from.y}, ${midX} ${to.y}, ${to.x} ${to.y}`;

    return (
      <path
        key={idx}
        d={pathD}
        fill="none"
        className="stroke-gray-300 animated-dash"
        strokeWidth="1.5"
        strokeDasharray="4 10"
        strokeLinecap="round"
        vectorEffect="non-scaling-stroke"
      />
    );
  });

  return (
    <>
      <svg
        className="absolute inset-0 w-full h-full pointer-events-none overflow-visible"
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        style={{ zIndex: 0 }}
      >
        <style>
          {`
            @keyframes dashMove {
              from { stroke-dashoffset: 14; }
              to { stroke-dashoffset: 0; }
            }
            .animated-dash {
              animation: dashMove 1s linear infinite;
            }
          `}
        </style>
        {paths}
      </svg>
      {/* Labels rendered as HTML to avoid SVG stretching */}
      {labels.map((lbl, idx) => (
        <div
          key={idx}
          className="absolute pointer-events-none text-[8px] text-gray-400 font-medium bg-white/80 px-1 rounded"
          style={{
            left: `${lbl.x}%`,
            top: `${lbl.y}%`,
            transform: 'translate(-50%, -50%)',
            zIndex: 1,
          }}
        >
          {lbl.label}
        </div>
      ))}
    </>
  );
};

const SidePanel: React.FC<{ entity: Entity | null; onClose: () => void }> = ({ entity, onClose }) => {
  const typeColors = {
    dimension: 'bg-emerald-600',
    fact: 'bg-rose-500',
    bridge: 'bg-sky-500',
  };

  return (
    <div
      className={`absolute right-0 top-0 bottom-0 w-[280px] bg-white border-l border-gray-200 flex flex-col overflow-hidden transition-transform duration-300 ease-out ${
        entity ? 'translate-x-0' : 'translate-x-full'
      }`}
    >
      {entity && (
        <>
          {/* Header */}
          <div className="p-3 border-b border-gray-100 flex items-start justify-between">
            <div className="flex items-center gap-2">
              <div className={`w-7 h-7 rounded-lg ${typeColors[entity.type]} flex items-center justify-center`}>
                <Database size={14} className="text-white" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 text-sm">{entity.name}</h3>
                <p className="text-[10px] text-gray-500">{entity.attrs} attributes</p>
              </div>
            </div>
            <button onClick={onClose} className="p-1 hover:bg-gray-100 rounded">
              <X size={14} className="text-gray-400" />
            </button>
          </div>

          {/* Search */}
          <div className="p-2 border-b border-gray-100">
            <div className="relative">
              <Search size={12} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="Search attributes..."
                className="w-full pl-7 pr-2 py-1.5 text-[10px] bg-gray-50 border border-gray-200 rounded-md focus:outline-none focus:border-forest-400"
              />
            </div>
          </div>

          {/* Attributes list */}
          <div className="flex-1 overflow-auto">
            {MEDICATION_ATTRS.map((attr) => (
              <div key={attr.name} className="px-3 py-2 border-b border-gray-50 hover:bg-gray-50">
                <div className="flex items-start justify-between mb-0.5">
                  <span className="font-medium text-xs text-gray-900">{attr.name}</span>
                  <div className="flex items-center gap-0.5">
                    <span className="text-[9px] text-gray-400">{attr.type}</span>
                    {attr.tags.map((tag) => (
                      <span
                        key={tag}
                        className={`px-1 py-0.5 text-[8px] font-medium rounded ${
                          tag === 'PK'
                            ? 'bg-amber-100 text-amber-700'
                            : tag === 'meas'
                            ? 'bg-gray-100 text-gray-600'
                            : 'bg-emerald-100 text-emerald-700'
                        }`}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
                <p className="text-[9px] text-gray-500 line-clamp-1">{attr.description}</p>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
};

export const OntologyGraphVisual: React.FC<{ className?: string }> = ({ className = '' }) => {
  const [selectedEntity, setSelectedEntity] = useState<Entity | null>(ENTITIES.find(e => e.id === 'medication') || null);

  return (
    <motion.div
      className={`bg-white rounded-xl shadow-lg overflow-hidden ${className}`}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
    >
      {/* Top header bar */}
      <div className="px-3 py-2 border-b border-gray-200 flex items-center justify-between bg-gray-50">
        <div className="flex items-center gap-2">
          <span className="font-semibold text-gray-900 text-sm">Sample Hospital Ontology</span>
        </div>
        <div className="flex items-center gap-3 text-[10px] text-gray-500">
          <span className="flex items-center gap-1">
            <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
            Loading...
          </span>
          <span>8 objects</span>
          <span>97 attributes</span>
          <span>8 links</span>
        </div>
      </div>

      {/* Main content */}
      <div className="flex relative" style={{ height: 400 }}>
        {/* Left toolbar */}
        <div className="w-10 border-r border-gray-200 bg-gray-50 flex flex-col items-center py-2 gap-1.5">
          <button className="p-1.5 hover:bg-gray-200 rounded text-gray-400">
            <Search size={14} />
          </button>
        </div>

        {/* Graph canvas */}
        <div className="flex-1 relative overflow-hidden bg-gradient-to-br from-gray-50 to-white">
          {/* Search bar overlay */}
          <div className="absolute top-2 left-2 z-10">
            <div className="relative">
              <Search size={12} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="Search objects, attributes..."
                className="w-48 pl-7 pr-2 py-1.5 text-[10px] bg-white border border-gray-200 rounded-md shadow-sm focus:outline-none focus:border-forest-400"
              />
            </div>
          </div>


          {/* Connection lines */}
          <ConnectionLines relationships={RELATIONSHIPS} entities={ENTITIES} />

          {/* Entity nodes */}
          {ENTITIES.map((entity) => (
            <EntityNode
              key={entity.id}
              entity={entity}
              isSelected={selectedEntity?.id === entity.id}
              onClick={() => setSelectedEntity(entity)}
            />
          ))}

          {/* Zoom controls */}
          <div className="absolute bottom-2 left-2 flex flex-col gap-0.5">
            <button className="w-6 h-6 bg-white border border-gray-200 rounded shadow-sm flex items-center justify-center text-gray-500 hover:bg-gray-50">
              <Plus size={12} />
            </button>
            <button className="w-6 h-6 bg-white border border-gray-200 rounded shadow-sm flex items-center justify-center text-gray-500 hover:bg-gray-50 text-sm font-light">
              −
            </button>
          </div>
        </div>

        {/* Side panel */}
        <SidePanel entity={selectedEntity} onClose={() => setSelectedEntity(null)} />
      </div>
    </motion.div>
  );
};

export default OntologyGraphVisual;
