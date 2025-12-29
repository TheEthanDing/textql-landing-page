'use client';

import React from 'react';
import { ArrowRight } from 'lucide-react';
import { Container, Section, Heading, Text, Button } from '@/components/ui';

/**
 * ProductCTA - Dieter Rams style
 *
 * Principles applied:
 * - No decorative particles or glows
 * - Clean, functional layout
 * - Clear call to action
 */

interface ProductCTAProps {
  title: string;
  subtitle: string;
  primaryCta?: string;
  secondaryCta?: string;
  variant?: 'dark' | 'light';
}

export const ProductCTA: React.FC<ProductCTAProps> = ({
  title,
  subtitle,
  primaryCta = 'Get Started',
  secondaryCta = 'Contact Sales',
  variant = 'dark',
}) => {
  const isDark = variant === 'dark';

  return (
    <Section background={isDark ? 'dark' : 'light'} padding="lg">
      <Container maxWidth="md">
        <div className="text-center">
          <Heading level={2} dark={isDark} className="mb-4">
            {title}
          </Heading>
          <Text variant="lead" dark={isDark} className="max-w-xl mx-auto mb-8">
            {subtitle}
          </Text>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              variant={isDark ? 'secondary' : 'primary'}
              size="lg"
              className={isDark ? 'bg-white text-gray-900 hover:bg-gray-100' : ''}
            >
              {primaryCta}
              <ArrowRight size={18} className="ml-2" />
            </Button>
            <Button
              variant="ghost"
              size="lg"
              className={isDark ? 'text-gray-300 hover:text-white hover:bg-gray-800' : ''}
            >
              {secondaryCta}
            </Button>
          </div>
        </div>
      </Container>
    </Section>
  );
};
