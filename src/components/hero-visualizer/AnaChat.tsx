'use client';

import React, { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Send, Plus, Wrench, FileText, ChevronDown, Zap } from 'lucide-react';
import { RegisterRef } from './types';
import {
  SnowflakeLogo,
  DbtLogo,
  TableauLogo,
  SalesforceLogo,
  PostgresLogo,
  AirflowLogo,
} from './logos';

interface AnaChatProps {
  registerRef: RegisterRef;
  onSubmit?: () => void;
}

export const AnaChat: React.FC<AnaChatProps> = ({ registerRef, onSubmit }) => {
  const [inputValue, setInputValue] = useState('');
  const [displayText, setDisplayText] = useState('');
  const [isFocused, setIsFocused] = useState(false);
  const handleRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const placeholderQueries = [
    'Build me a dashboard showing customer usage patterns that are alarming or trending down',
    'Create a PowerPoint presentation analyzing margin compression across the entire portfolio',
    'Show me which enterprise accounts have declining engagement and what triggered it',
    'Generate a weekly report comparing sales velocity by region with last quarter\'s benchmarks',
    'Find all customers whose usage dropped more than 30% after their last renewal date',
  ];
  const [queryIndex, setQueryIndex] = useState(0);

  useEffect(() => {
    if (handleRef.current) {
      registerRef('ana', 'target', handleRef.current);
    }
    return () => registerRef('ana', 'target', null);
  }, [registerRef]);

  // Typewriter animation - faster, more mechanical (military style)
  useEffect(() => {
    const currentQuery = placeholderQueries[queryIndex];
    let charIndex = 0;
    let isDeleting = false;
    let timeout: NodeJS.Timeout;

    const type = () => {
      if (!isDeleting) {
        if (charIndex <= currentQuery.length) {
          setDisplayText(currentQuery.slice(0, charIndex));
          charIndex++;
          // Faster, choppier typing with occasional pauses
          const delay = Math.random() < 0.1 ? 100 : 30 + Math.random() * 20;
          timeout = setTimeout(type, delay);
        } else {
          timeout = setTimeout(() => {
            isDeleting = true;
            type();
          }, 2500);
        }
      } else {
        if (charIndex > 0) {
          charIndex--;
          setDisplayText(currentQuery.slice(0, charIndex));
          timeout = setTimeout(type, 15); // Fast delete
        } else {
          isDeleting = false;
          setQueryIndex((prev) => (prev + 1) % placeholderQueries.length);
        }
      }
    };

    timeout = setTimeout(type, 800);
    return () => clearTimeout(timeout);
  }, [queryIndex]);

  return (
    <div className="relative w-full mx-auto flex flex-col items-center">
      {/* Outer glow effect */}
      <div className="absolute -inset-4 bg-gradient-to-b from-accent-emerald/10 via-transparent to-transparent blur-2xl pointer-events-none" />

      <motion.div
        className="w-full relative z-20"
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.3 }}
      >
        {/* Main card with sophisticated styling */}
        <div className="relative">
          {/* Animated gradient border - more visible when focused */}
          <div className={`absolute -inset-[1px] rounded-2xl bg-gradient-to-br from-forest-400 via-forest-300 to-forest-400 transition-opacity duration-200 ${isFocused ? 'opacity-80' : 'opacity-20'}`} />

          <div
            className={`relative bg-white rounded-2xl shadow-xl p-2 overflow-hidden transition-shadow duration-200 ${isFocused ? 'shadow-forest-900/15 ring-2 ring-forest-500/20' : 'shadow-forest-900/8'}`}
            onClick={() => inputRef.current?.focus()}
          >
            {/* Scan line effect */}
            <div className="absolute inset-0 scan-line pointer-events-none opacity-30" />

            {/* Top Status Bar */}
            <div className="flex justify-between items-center px-4 py-2.5 border-b border-forest-100 mb-2">
              <div className="flex items-center gap-2">
                <div className="relative">
                  <div className="w-2 h-2 rounded-full bg-accent-emerald status-active" />
                  <div className="absolute inset-0 w-2 h-2 rounded-full bg-accent-emerald animate-ping opacity-40" />
                </div>
                <span className="text-xs font-medium text-forest-600">Ana is ready</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="flex items-center gap-1 px-2 py-0.5 rounded-full bg-forest-50 border border-forest-100">
                  <Zap size={10} className="text-accent-gold" />
                  <span className="text-[10px] font-mono text-forest-500">LIVE</span>
                </div>
              </div>
            </div>

            {/* Input Area with enhanced styling */}
            <div className="min-h-[64px] px-4 flex items-center relative">
              <div className="w-full text-lg text-forest-900 relative">
                {inputValue === '' && (
                  <span className="text-forest-400 absolute pointer-events-none flex items-center">
                    {displayText}
                    <span className="inline-block w-0.5 h-5 bg-accent-emerald ml-0.5 animate-pulse" />
                  </span>
                )}
                <input
                  ref={inputRef}
                  type="text"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  onFocus={() => setIsFocused(true)}
                  onBlur={() => setIsFocused(false)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      e.preventDefault();
                      onSubmit?.();
                    }
                  }}
                  className="w-full text-lg text-forest-900 focus:outline-none bg-transparent relative z-10 placeholder:text-forest-300"
                />
              </div>
            </div>

            {/* Bottom Toolbar with richer details */}
            <div className="flex items-center justify-between px-2 pt-2 mt-2 border-t border-forest-50">
              <div className="flex items-center gap-1.5">
                {/* Action buttons with hover states */}
                <button className="w-9 h-9 flex items-center justify-center rounded-lg border border-forest-100 text-forest-500 hover:bg-forest-50 hover:text-forest-700 hover:border-forest-200 transition-all hover-lift">
                  <Plus size={18} />
                </button>
                <button className="w-9 h-9 flex items-center justify-center rounded-lg border border-forest-100 text-forest-500 hover:bg-forest-50 hover:text-forest-700 hover:border-forest-200 transition-all hover-lift">
                  <Wrench size={18} />
                </button>
                <button className="hidden sm:flex items-center gap-2 px-3 h-9 rounded-lg border border-forest-100 text-forest-500 hover:bg-forest-50 hover:text-forest-700 hover:border-forest-200 transition-all text-sm font-medium hover-lift">
                  <FileText size={16} />
                  Reports
                </button>

                {/* Connector Logos Chip - enhanced */}
                <div className="flex items-center pl-2 pr-3 h-9 rounded-full bg-gradient-to-r from-forest-50 to-cream-100 border border-forest-200/50 cursor-pointer hover:from-forest-100 hover:to-cream-50 transition-all group shadow-sm">
                  <div className="flex -space-x-2 mr-2">
                    {[SalesforceLogo, PostgresLogo, AirflowLogo, SnowflakeLogo, DbtLogo, TableauLogo].map(
                      (Logo, i) => (
                        <motion.div
                          key={i}
                          className="w-6 h-6 rounded-full bg-white border border-forest-100 flex items-center justify-center p-1.5 shadow-sm"
                          style={{ zIndex: 50 - i * 10 }}
                          whileHover={{ scale: 1.2, zIndex: 100 }}
                          transition={{ type: "spring", stiffness: 400, damping: 17 }}
                        >
                          <Logo />
                        </motion.div>
                      )
                    )}
                  </div>
                  <ChevronDown size={14} className="text-forest-400 group-hover:text-forest-600 transition-colors" />
                </div>
              </div>

              {/* Send button with glow when active */}
              <motion.button
                className={`w-9 h-9 flex items-center justify-center rounded-lg transition-all ${
                  inputValue
                    ? 'bg-forest-800 text-white shadow-lg shadow-forest-900/30 glow-green'
                    : 'bg-forest-100 text-forest-400'
                }`}
                whileHover={inputValue ? { scale: 1.05 } : {}}
                whileTap={inputValue ? { scale: 0.95 } : {}}
                onClick={() => onSubmit?.()}
              >
                <Send size={18} />
              </motion.button>
            </div>
          </div>
        </div>

        {/* Target Connector Handle with glow */}
        <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 z-30">
          {/* Glow effect - sibling to main handle */}
          <div className="absolute inset-0 w-5 h-5 rounded-full bg-accent-emerald/50 blur-md animate-pulse" />
          <div
            ref={handleRef}
            className="relative w-5 h-5 rounded-full bg-forest-800 border-4 border-cream-100 shadow-lg"
          />
        </div>
      </motion.div>
    </div>
  );
};
