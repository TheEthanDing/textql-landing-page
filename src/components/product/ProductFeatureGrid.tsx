'use client';

import React from 'react';
import { LucideIcon } from 'lucide-react';
import { Container, Section, Heading, Text } from '@/components/ui';

/**
 * ProductFeatureGrid - Dieter Rams style
 *
 * Principles applied:
 * - No hover animations or glows
 * - Clean cards with clear hierarchy
 * - Content-focused design
 */

interface Feature {
  icon: LucideIcon;
  title: string;
  description: string;
  detail?: string;
}

interface ProductFeatureGridProps {
  title: string;
  titleAccent?: string;
  subtitle: string;
  features: Feature[];
  columns?: 2 | 3 | 4;
}

const FeatureCard = ({ feature }: { feature: Feature }) => {
  return (
    <div className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm h-full">
      {/* Icon */}
      <div className="w-10 h-10 rounded-lg bg-gray-100 flex items-center justify-center mb-4">
        <feature.icon size={20} className="text-gray-700" />
      </div>

      <h3 className="text-lg font-semibold text-gray-900 mb-2">{feature.title}</h3>
      <Text variant="body" className="text-gray-600">
        {feature.description}
      </Text>

      {feature.detail && (
        <p className="text-sm text-gray-500 mt-3 pt-3 border-t border-gray-200">
          {feature.detail}
        </p>
      )}
    </div>
  );
};

export const ProductFeatureGrid: React.FC<ProductFeatureGridProps> = ({
  title,
  titleAccent,
  subtitle,
  features,
  columns = 3,
}) => {
  const gridCols = {
    2: 'md:grid-cols-2',
    3: 'md:grid-cols-2 lg:grid-cols-3',
    4: 'md:grid-cols-2 lg:grid-cols-4',
  };

  return (
    <Section background="light" padding="xl">
      <Container>
        <div className="text-center mb-16">
          <Heading level={2} className="mb-4">
            {title}
            {titleAccent && <span className="text-gray-500"> {titleAccent}</span>}
          </Heading>
          <Text variant="lead" className="max-w-2xl mx-auto">
            {subtitle}
          </Text>
        </div>

        <div className={`grid ${gridCols[columns]} gap-6`}>
          {features.map((feature) => (
            <FeatureCard key={feature.title} feature={feature} />
          ))}
        </div>
      </Container>
    </Section>
  );
};
