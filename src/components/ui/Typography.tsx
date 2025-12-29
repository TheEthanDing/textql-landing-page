'use client';

import React, { useEffect, useRef, useState, useCallback } from 'react';

/**
 * Typography - Dieter Rams style
 *
 * Principles:
 * - Clear hierarchy through size alone
 * - No decorative styling (gradients, shadows)
 * - Optimal line height for readability
 * - Neutral colors that don't compete with content
 * - Typewriter animation on viewport entry
 */

interface HeadingProps {
  level?: 1 | 2 | 3 | 4;
  children: React.ReactNode;
  className?: string;
  dark?: boolean;
  /** Disable typewriter animation */
  noAnimation?: boolean;
}

export const Heading: React.FC<HeadingProps> = ({
  level = 1,
  children,
  className = '',
  dark = false,
  noAnimation = false,
}) => {
  const styles = {
    1: 'text-4xl sm:text-5xl font-semibold tracking-tight leading-[1.1]',
    2: 'text-3xl sm:text-4xl font-semibold tracking-tight leading-[1.15]',
    3: 'text-2xl sm:text-3xl font-semibold tracking-tight leading-[1.2]',
    4: 'text-xl sm:text-2xl font-semibold tracking-tight leading-[1.25]',
  };

  const colorClass = dark ? 'text-white' : 'text-gray-900';
  const Tag = `h${level}` as 'h1' | 'h2' | 'h3' | 'h4';

  // Extract plain text from children
  const getPlainText = (node: React.ReactNode): string => {
    if (typeof node === 'string') return node;
    if (typeof node === 'number') return String(node);
    if (Array.isArray(node)) return node.map(getPlainText).join('');
    if (React.isValidElement(node)) {
      if (node.type === 'br') return '\n';
      const props = node.props as { children?: React.ReactNode };
      return getPlainText(props.children);
    }
    return '';
  };

  const plainText = getPlainText(children);

  // Animation state
  const [displayText, setDisplayText] = useState(noAnimation ? plainText : '');
  const [hasAnimated, setHasAnimated] = useState(noAnimation);
  const containerRef = useRef<HTMLElement>(null);
  const animationRef = useRef<number | null>(null);

  const duration = Math.min(1040, plainText.length * 32.5); // Scale with text length, max ~1s (30% longer)

  const animate = useCallback(() => {
    if (hasAnimated) return;

    const startTime = performance.now();

    const tick = (currentTime: number) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const revealedCount = Math.floor(progress * plainText.length);

      const result = plainText.slice(0, revealedCount);

      setDisplayText(result);

      if (progress < 1) {
        animationRef.current = requestAnimationFrame(tick);
      } else {
        setDisplayText(plainText);
        setHasAnimated(true);
      }
    };

    animationRef.current = requestAnimationFrame(tick);
  }, [plainText, duration, hasAnimated]);

  useEffect(() => {
    if (noAnimation) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !hasAnimated) {
            animate();
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
    );

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => {
      observer.disconnect();
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [animate, hasAnimated, noAnimation]);

  // For animated headings, render with typewriter effect
  // Use invisible text to reserve full width, overlay visible typing text
  // The inline-block wrapper gets centered, typing starts from its left edge
  if (!noAnimation) {
    return (
      <Tag
        ref={containerRef as React.RefObject<HTMLHeadingElement>}
        className={`${colorClass} ${styles[level]} ${className}`}
      >
        <span className="relative inline-block">
          {/* Invisible text to reserve space - this sets the size of the inline-block */}
          <span className="invisible whitespace-pre-wrap">{plainText}</span>
          {/* Visible typing text positioned at left edge of the inline-block */}
          <span className="absolute left-0 top-0 whitespace-pre-wrap">{displayText}</span>
        </span>
      </Tag>
    );
  }

  return (
    <Tag className={`${colorClass} ${styles[level]} ${className}`}>
      {children}
    </Tag>
  );
};

interface TextProps {
  variant?: 'body' | 'lead' | 'small' | 'caption';
  children: React.ReactNode;
  className?: string;
  dark?: boolean;
}

export const Text: React.FC<TextProps> = ({
  variant = 'body',
  children,
  className = '',
  dark = false,
}) => {
  const baseStyles = {
    body: 'text-base leading-relaxed',
    lead: 'text-lg leading-relaxed',
    small: 'text-sm leading-relaxed',
    caption: 'text-xs uppercase tracking-widest font-medium',
  };

  const colorStyles = dark
    ? {
        body: 'text-gray-300',
        lead: 'text-gray-200',
        small: 'text-gray-400',
        caption: 'text-gray-500',
      }
    : {
        body: 'text-gray-600',
        lead: 'text-gray-500',
        small: 'text-gray-500',
        caption: 'text-gray-400',
      };

  return (
    <p className={`${baseStyles[variant]} ${colorStyles[variant]} ${className}`}>
      {children}
    </p>
  );
};
