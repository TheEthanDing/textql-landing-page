'use client';

import React from 'react';
import { PaperDotsBackground, PaperDotsBackgroundDark } from './PaperDotsBackground';

/**
 * Section - Dieter Rams style
 *
 * Two backgrounds only: light (off-white) and dark (forest-900).
 * Paper dots texture applied by default for analog feel.
 */

type SectionBackground = 'light' | 'dark';

interface SectionProps {
  children: React.ReactNode;
  className?: string;
  background?: SectionBackground;
  padding?: 'none' | 'sm' | 'md' | 'lg' | 'xl';
  noTexture?: boolean;
  bordered?: boolean;
}

export const Section: React.FC<SectionProps> = ({
  children,
  className = '',
  background = 'light',
  padding = 'lg',
  noTexture = false,
  bordered = false,
}) => {
  const paddings = {
    none: '',
    sm: 'py-12',
    md: 'py-16',
    lg: 'py-24',
    xl: 'py-32',
  };

  const borderClass = bordered && background === 'light' ? 'border-y border-gray-200' : '';
  const paddingClass = paddings[padding];
  const textClass = background === 'dark' ? 'text-white' : '';

  // If no texture requested, render plain section
  if (noTexture) {
    const bgClass = background === 'dark' ? 'bg-forest-900' : 'bg-off-white';
    return (
      <section className={`relative ${bgClass} ${paddingClass} ${borderClass} ${textClass} ${className}`}>
        {children}
      </section>
    );
  }

  // With texture - use PaperDotsBackground components
  const Wrapper = background === 'dark' ? PaperDotsBackgroundDark : PaperDotsBackground;

  return (
    <Wrapper className={`${paddingClass} ${borderClass} ${textClass} ${className}`}>
      {children}
    </Wrapper>
  );
};
