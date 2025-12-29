import React from 'react';

/**
 * Container - Consistent section padding
 *
 * Matches root page section padding: px-8 md:px-16 lg:px-24
 * No max-width by default to match root sections.
 * Use maxWidth prop only when content should be constrained.
 */

interface ContainerProps {
  children: React.ReactNode;
  className?: string;
  /** Optional max-width constraint. Default is none (full width). */
  maxWidth?: 'sm' | 'md' | 'lg' | 'xl';
}

export const Container: React.FC<ContainerProps> = ({
  children,
  className = '',
  maxWidth,
}) => {
  const maxWidths = {
    sm: 'max-w-3xl',
    md: 'max-w-5xl',
    lg: 'max-w-6xl',
    xl: 'max-w-7xl',
  };

  const maxWidthClass = maxWidth ? maxWidths[maxWidth] : '';

  return (
    <div className={`px-8 md:px-16 lg:px-24 ${maxWidthClass} ${maxWidthClass ? 'mx-auto' : ''} ${className}`}>
      {children}
    </div>
  );
};
