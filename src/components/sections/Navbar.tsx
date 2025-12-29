'use client';

import React, { useState, useEffect, useRef } from 'react';
import { Menu, X, ChevronDown, Bot, Layers, Shield, Plug, Box, ArrowRight, BookOpen } from 'lucide-react';

/**
 * Navbar - Dieter Rams style
 *
 * Clean, functional design:
 * - Clear navigation
 * - No decorative elements
 * - Forest green brand color
 */

const PRODUCT_LINKS = [
  {
    label: 'Ana - AI Analyst',
    href: '/product/agents',
    description: 'Your AI-powered data analyst',
    icon: Bot
  },
  {
    label: 'Ontology',
    href: '/product/ontology',
    description: 'Semantic layer for your data',
    icon: Layers
  },
  {
    label: 'Enterprise',
    href: '/product/enterprise',
    description: 'Security, compliance & scale',
    icon: Shield
  },
  {
    label: 'Integrations',
    href: '/product/integrations',
    description: '100+ data source connectors',
    icon: Plug
  },
  {
    label: 'Sandcastles',
    href: '/product/sandcastles',
    description: 'Execution infrastructure',
    icon: Box
  },
  {
    label: 'Playbooks',
    href: '/product/playbooks',
    description: 'Automated insight workflows',
    icon: BookOpen
  },
];

const NAV_LINKS = [
  { label: 'Solutions', href: '#' },
  { label: 'Pricing', href: '#' },
];

export const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isProductDropdownOpen, setIsProductDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsProductDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleMouseEnter = () => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
    setIsProductDropdownOpen(true);
  };

  const handleMouseLeave = () => {
    timeoutRef.current = setTimeout(() => {
      setIsProductDropdownOpen(false);
    }, 150);
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-cream-100/95 backdrop-blur-sm shadow-sm border-b border-gray-200'
          : 'bg-transparent'
      }`}
    >
      <div className="px-8 md:px-16 lg:px-24">
        <div className="flex items-center justify-between h-20 lg:h-24">
          {/* Logo */}
          <a href="/" className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-forest-700 flex items-center justify-center">
              <span className="text-white font-bold text-lg">T</span>
            </div>
            <span className="text-forest-900 font-semibold text-xl tracking-tight">TextQL</span>
          </a>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-10">
            {/* Product Dropdown */}
            <div
              ref={dropdownRef}
              className="relative"
              onMouseEnter={handleMouseEnter}
              onMouseLeave={handleMouseLeave}
            >
              <button
                className="flex items-center gap-1.5 text-sm font-medium text-gray-600 hover:text-forest-700 transition-colors"
                onClick={() => setIsProductDropdownOpen(!isProductDropdownOpen)}
              >
                Product
                <ChevronDown
                  className={`w-4 h-4 transition-transform duration-150 ${isProductDropdownOpen ? 'rotate-180' : ''}`}
                />
              </button>

              {isProductDropdownOpen && (
                <div className="absolute top-full left-1/2 -translate-x-1/2 mt-4 w-80 py-3 bg-white rounded-xl shadow-lg border border-gray-200">
                  {PRODUCT_LINKS.map((link) => (
                    <a
                      key={link.label}
                      href={link.href}
                      className="flex items-start gap-4 px-5 py-3 hover:bg-forest-50 transition-colors"
                    >
                      <div className="w-10 h-10 rounded-lg bg-forest-50 border border-forest-200 flex items-center justify-center flex-shrink-0">
                        <link.icon className="w-5 h-5 text-forest-600" />
                      </div>
                      <div>
                        <div className="text-sm font-medium text-forest-900">
                          {link.label}
                        </div>
                        <div className="text-xs text-gray-500 mt-0.5">
                          {link.description}
                        </div>
                      </div>
                    </a>
                  ))}
                </div>
              )}
            </div>

            {/* Other nav links */}
            {NAV_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-sm font-medium text-gray-600 hover:text-forest-700 transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Desktop CTAs */}
          <div className="hidden md:flex items-center gap-6">
            <a href="#" className="text-sm font-medium text-gray-600 hover:text-forest-700 transition-colors">
              Sign In
            </a>
            <button className="flex items-center gap-2 px-5 py-2.5 bg-forest-700 text-white font-medium text-sm rounded-lg hover:bg-forest-800 transition-colors">
              Get a Demo
              <ArrowRight size={16} />
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2 text-forest-900"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden border-t border-gray-200 bg-cream-100 py-6">
            <div className="flex flex-col gap-2">
              {/* Product section in mobile */}
              <div className="pb-4">
                <div className="text-xs font-medium tracking-[0.15em] uppercase text-gray-500 px-2 mb-3">
                  Product
                </div>
                {PRODUCT_LINKS.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    className="flex items-center gap-3 px-2 py-3 text-sm font-medium text-gray-600 hover:text-forest-700 hover:bg-forest-50 rounded-lg transition-colors"
                  >
                    <link.icon className="w-5 h-5" />
                    {link.label}
                  </a>
                ))}
              </div>

              <div className="border-t border-gray-200 pt-4">
                {NAV_LINKS.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    className="block px-2 py-3 text-sm font-medium text-gray-600 hover:text-forest-700 hover:bg-forest-50 rounded-lg transition-colors"
                  >
                    {link.label}
                  </a>
                ))}
              </div>

              <div className="pt-6 border-t border-gray-200 flex flex-col gap-4">
                <a href="#" className="text-sm font-medium text-gray-600 px-2">
                  Sign In
                </a>
                <button className="flex items-center justify-center gap-2 px-5 py-3 bg-forest-700 text-white font-medium text-sm rounded-lg">
                  Get a Demo
                  <ArrowRight size={16} />
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};
