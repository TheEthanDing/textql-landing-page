'use client';

import React from 'react';

/**
 * Button - Dieter Rams style
 *
 * Principles applied:
 * - No decorative animations (whileHover scale removed)
 * - Forest green as primary brand color
 * - Clear, honest feedback on interaction
 * - Minimal visual weight
 */

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  children: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  size = 'md',
  children,
  className = '',
  ...props
}) => {
  const baseStyles = `
    inline-flex items-center justify-center
    font-medium tracking-tight
    transition-colors duration-150
    focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest-500 focus-visible:ring-offset-2
    disabled:opacity-50 disabled:pointer-events-none
  `.trim().replace(/\s+/g, ' ');

  const variants = {
    // Primary: Forest green action button
    primary: 'bg-forest-700 text-white hover:bg-forest-800',
    // Secondary: Outlined, neutral
    secondary: 'bg-white text-forest-900 border border-gray-300 hover:border-forest-300 hover:bg-forest-50',
    // Ghost: Text only
    ghost: 'text-forest-700 hover:text-forest-900 hover:bg-forest-50',
  };

  const sizes = {
    sm: 'px-4 py-2 text-sm rounded',
    md: 'px-6 py-2.5 text-base rounded-md',
    lg: 'px-8 py-3 text-lg rounded-md',
  };

  return (
    <button
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};
