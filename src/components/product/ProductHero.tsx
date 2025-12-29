'use client';

import React from 'react';
import { LucideIcon, ArrowRight } from 'lucide-react';
import { Container, Heading, Text, Badge, Button, Section } from '@/components/ui';

/**
 * ProductHero - Dieter Rams style
 *
 * Principles applied:
 * - No decorative particles or gradient orbs
 * - Clean, functional layout
 * - Clear visual hierarchy
 */

interface ProductHeroProps {
  badge: string;
  badgeIcon?: LucideIcon;
  title: string;
  titleAccent?: string;
  description: string;
  primaryCta?: string;
  secondaryCta?: string;
  visual?: React.ReactNode;
  gradient?: 'emerald' | 'gold' | 'cyan' | 'rust';
}

export const ProductHero: React.FC<ProductHeroProps> = ({
  badge,
  badgeIcon: BadgeIcon,
  title,
  titleAccent,
  description,
  primaryCta = 'Get a Demo',
  secondaryCta = 'See Documentation',
  visual,
}) => {
  return (
    <Section background="light" padding="none" className="min-h-[85vh]">
      <Container className="pt-32 pb-20">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Content */}
          <div>
            {/* Badge */}
            <div className="mb-6">
              <Badge variant="muted">
                {BadgeIcon && <BadgeIcon size={14} className="mr-2 text-orange" />}
                {badge}
              </Badge>
            </div>

            {/* Title */}
            <Heading level={1} className="mb-6">
              {title}
              {titleAccent && (
                <>
                  <br />
                  <span className="text-orange">{titleAccent}</span>
                </>
              )}
            </Heading>

            {/* Description */}
            <Text variant="lead" className="mb-8 max-w-lg">
              {description}
            </Text>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Button variant="primary" size="lg">
                {primaryCta}
              </Button>
              <Button variant="secondary" size="lg" className="group">
                {secondaryCta}
                <ArrowRight size={18} className="ml-2 transition-transform group-hover:translate-x-1" />
              </Button>
            </div>
          </div>

          {/* Visual */}
          <div className="relative">
            {visual}
          </div>
        </div>
      </Container>
    </Section>
  );
};
