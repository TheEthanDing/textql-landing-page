'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Container, Section } from '@/components/ui';

interface Stat {
  value: string;
  label: string;
  detail?: string;
}

interface ProductStatsProps {
  stats: Stat[];
  variant?: 'light' | 'dark';
}

export const ProductStats: React.FC<ProductStatsProps> = ({ stats, variant = 'light' }) => {
  const isDark = variant === 'dark';

  return (
    <Section background={isDark ? 'dark' : 'light'} padding="md">
      <Container>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="text-center"
            >
              <motion.div
                className={`text-4xl md:text-5xl font-bold font-mono mb-2 ${
                  isDark ? 'text-accent-emerald' : 'text-forest-900'
                }`}
                initial={{ scale: 0.5 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 + 0.2, type: 'spring', stiffness: 200 }}
              >
                {stat.value}
              </motion.div>
              <div className={`text-sm font-medium ${isDark ? 'text-cream-100' : 'text-forest-700'}`}>
                {stat.label}
              </div>
              {stat.detail && (
                <div className={`text-xs mt-1 ${isDark ? 'text-cream-300' : 'text-forest-500'}`}>
                  {stat.detail}
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </Container>
    </Section>
  );
};
