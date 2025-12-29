'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Check, X, Minus } from 'lucide-react';
import { Container, Section, Heading, Text } from '@/components/ui';

interface ComparisonRow {
  feature: string;
  textql: boolean | string;
  competitors: (boolean | string)[];
}

interface ProductComparisonProps {
  title: string;
  subtitle: string;
  competitorNames: string[];
  rows: ComparisonRow[];
  highlight?: string;
}

const CellValue = ({ value }: { value: boolean | string }) => {
  if (typeof value === 'boolean') {
    return value ? (
      <div className="w-6 h-6 rounded-full bg-accent-emerald/20 flex items-center justify-center">
        <Check size={14} className="text-accent-emerald" />
      </div>
    ) : (
      <div className="w-6 h-6 rounded-full bg-forest-100 flex items-center justify-center">
        <X size={14} className="text-forest-400" />
      </div>
    );
  }
  return <span className="text-sm font-medium text-forest-700">{value}</span>;
};

export const ProductComparison: React.FC<ProductComparisonProps> = ({
  title,
  subtitle,
  competitorNames,
  rows,
  highlight,
}) => {
  return (
    <Section background="light" padding="xl">
      <Container>
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <Heading level={2} className="mb-4">
            {title}
          </Heading>
          <Text variant="lead" className="max-w-2xl mx-auto">
            {subtitle}
          </Text>
        </motion.div>

        {/* Comparison Table */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="relative overflow-hidden rounded-2xl border border-cream-200 bg-white shadow-lg"
        >
          {/* Highlight glow behind TextQL column */}
          <div className="absolute top-0 bottom-0 left-[25%] w-[25%] bg-gradient-to-b from-accent-emerald/5 via-accent-emerald/10 to-accent-emerald/5 pointer-events-none" />

          <div className="overflow-x-auto">
            <table className="w-full min-w-[600px]">
              {/* Header */}
              <thead>
                <tr className="border-b border-cream-200">
                  <th className="text-left p-4 w-1/4">
                    <span className="text-sm font-medium text-forest-500 uppercase tracking-wider">Feature</span>
                  </th>
                  <th className="p-4 w-1/4 relative">
                    <div className="flex flex-col items-center">
                      <span className="text-lg font-bold text-forest-900">TextQL</span>
                      {highlight && (
                        <span className="text-xs text-accent-emerald font-medium mt-1">{highlight}</span>
                      )}
                    </div>
                  </th>
                  {competitorNames.map((name) => (
                    <th key={name} className="p-4 w-1/4">
                      <span className="text-sm font-medium text-forest-600">{name}</span>
                    </th>
                  ))}
                </tr>
              </thead>

              {/* Body */}
              <tbody>
                {rows.map((row, index) => (
                  <motion.tr
                    key={row.feature}
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.05 }}
                    className={`border-b border-cream-100 last:border-0 ${
                      index % 2 === 0 ? 'bg-cream-50/30' : ''
                    }`}
                  >
                    <td className="p-4">
                      <span className="text-sm font-medium text-forest-800">{row.feature}</span>
                    </td>
                    <td className="p-4 relative">
                      <div className="flex justify-center">
                        <CellValue value={row.textql} />
                      </div>
                    </td>
                    {row.competitors.map((value, i) => (
                      <td key={i} className="p-4">
                        <div className="flex justify-center">
                          <CellValue value={value} />
                        </div>
                      </td>
                    ))}
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>
      </Container>
    </Section>
  );
};
