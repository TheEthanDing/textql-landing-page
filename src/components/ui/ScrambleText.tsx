'use client';

import React, { useEffect, useRef, useState, useCallback } from 'react';

/**
 * TypewriterText - Simple left-to-right text reveal
 *
 * Text appears character by character from left to right
 * as it enters the viewport.
 */

interface TypewriterTextProps {
  children: string;
  className?: string;
  /** Duration of the entire animation in ms */
  duration?: number;
  /** Delay before animation starts in ms */
  delay?: number;
  /** Whether to trigger on viewport entry */
  triggerOnView?: boolean;
  /** Callback when animation completes */
  onComplete?: () => void;
}

export const TypewriterText: React.FC<TypewriterTextProps> = ({
  children,
  className = '',
  duration = 600,
  delay = 0,
  triggerOnView = true,
  onComplete,
}) => {
  const [displayText, setDisplayText] = useState('');
  const [hasAnimated, setHasAnimated] = useState(false);
  const containerRef = useRef<HTMLSpanElement>(null);
  const animationRef = useRef<number | null>(null);

  const text = children;

  const animate = useCallback(() => {
    if (hasAnimated) return;

    const startTime = performance.now();

    const tick = (currentTime: number) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);

      // Calculate how many characters should be revealed
      const revealedCount = Math.floor(progress * text.length);

      // Show revealed characters, rest as invisible spaces
      let result = text.slice(0, revealedCount);

      // Add cursor effect on the current character
      if (revealedCount < text.length) {
        result += '▌'; // Cursor
      }

      setDisplayText(result);

      if (progress < 1) {
        animationRef.current = requestAnimationFrame(tick);
      } else {
        setDisplayText(text);
        setHasAnimated(true);
        onComplete?.();
      }
    };

    // Start after delay
    setTimeout(() => {
      animationRef.current = requestAnimationFrame(tick);
    }, delay);
  }, [text, duration, delay, hasAnimated, onComplete]);

  useEffect(() => {
    if (!triggerOnView) {
      animate();
      return;
    }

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
  }, [triggerOnView, animate, hasAnimated]);

  // Initialize empty if waiting for viewport
  useEffect(() => {
    if (!hasAnimated && triggerOnView) {
      setDisplayText('');
    }
  }, [text, hasAnimated, triggerOnView]);

  return (
    <span ref={containerRef} className={className}>
      {displayText || '\u00A0'}
    </span>
  );
};

// Keep ScrambleText as alias for backwards compatibility
export const ScrambleText = TypewriterText;

export const useScrambleText = (
  text: string,
  options: { duration?: number } = {}
) => {
  const { duration = 600 } = options;
  const [displayText, setDisplayText] = useState('');
  const [isAnimating, setIsAnimating] = useState(false);
  const [hasAnimated, setHasAnimated] = useState(false);
  const animationRef = useRef<number | null>(null);

  const trigger = useCallback(() => {
    if (hasAnimated || isAnimating) return;

    setIsAnimating(true);
    const startTime = performance.now();

    const tick = (currentTime: number) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const revealedCount = Math.floor(progress * text.length);

      setDisplayText(text.slice(0, revealedCount));

      if (progress < 1) {
        animationRef.current = requestAnimationFrame(tick);
      } else {
        setDisplayText(text);
        setIsAnimating(false);
        setHasAnimated(true);
      }
    };

    animationRef.current = requestAnimationFrame(tick);
  }, [text, duration, hasAnimated, isAnimating]);

  const reset = useCallback(() => {
    if (animationRef.current) {
      cancelAnimationFrame(animationRef.current);
    }
    setDisplayText('');
    setIsAnimating(false);
    setHasAnimated(false);
  }, []);

  useEffect(() => {
    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, []);

  return { displayText, trigger, reset, isAnimating, hasAnimated };
};
