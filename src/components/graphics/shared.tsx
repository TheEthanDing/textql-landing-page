'use client';

import React from 'react';
import { LucideIcon } from 'lucide-react';

/**
 * Feature Demo Shared Components
 *
 * Standard building blocks for home page feature demonstrations.
 * All demos use consistent 420px height and animation patterns.
 */

// Standard height for all feature demos
export const DEMO_HEIGHT = 420;

export const ChatHeader = ({ icon: Icon, title }: { icon: LucideIcon; title: string }) => (
  <div className="bg-white border-b border-cream-200 p-3 flex items-center justify-between z-10 shrink-0 h-14">
    <div className="flex items-center gap-2">
      <Icon size={16} className="text-forest-700" />
      <span className="font-bold text-forest-900 text-xs tracking-wide uppercase">{title}</span>
    </div>
    <div className="flex gap-1.5">
      <div className="w-2 h-2 rounded-full bg-cream-300"></div>
      <div className="w-2 h-2 rounded-full bg-cream-300"></div>
    </div>
  </div>
);

export const ChatContainer = ({
  children,
  className = '',
}: {
  children?: React.ReactNode;
  className?: string;
}) => (
  <div
    className={`w-full max-w-lg mx-auto bg-white rounded-xl shadow-2xl overflow-hidden font-sans text-sm flex flex-col relative ${className}`}
    style={{ height: DEMO_HEIGHT }}
  >
    {children}
  </div>
);

export const UserMessage = ({
  children,
  visible = true,
}: {
  children?: React.ReactNode;
  visible?: boolean;
}) => (
  <div
    className={`flex gap-3 transition-all duration-500 transform ${
      visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
    }`}
  >
    <div className="w-8 h-8 rounded-lg bg-cream-200 flex-shrink-0 flex items-center justify-center font-bold text-forest-700 text-xs border border-cream-300">
      E
    </div>
    <div className="bg-white border border-cream-200 p-3 rounded-lg text-forest-900 shadow-sm max-w-[85%] text-sm leading-relaxed">
      {children}
    </div>
  </div>
);

export const AgentMessage = ({
  children,
  visible = true,
  delay = false,
}: {
  children?: React.ReactNode;
  visible?: boolean;
  delay?: boolean;
}) => (
  <div
    className={`flex gap-3 transition-all duration-500 transform ${delay ? 'delay-200' : ''} ${
      visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
    }`}
  >
    <div className="w-8 h-8 rounded-lg bg-forest-900 flex-shrink-0 flex items-center justify-center font-bold text-white text-xs shadow-md font-serif italic">
      T
    </div>
    <div className="w-full max-w-[85%]">{children}</div>
  </div>
);

export const SlackHeader = ({ channel }: { channel: string }) => (
  <div className="bg-brand-slack p-4 flex items-center justify-between h-14 shrink-0">
    <div className="flex items-center gap-2">
      <span className="text-white/70 font-bold">#</span>
      <span className="text-white font-bold text-sm tracking-wide">{channel}</span>
    </div>
    <div className="flex gap-1.5 opacity-50">
      <div className="w-2 h-2 rounded-full bg-white"></div>
      <div className="w-2 h-2 rounded-full bg-white"></div>
    </div>
  </div>
);

export const SlackContainer = ({ children }: { children?: React.ReactNode }) => (
  <div
    className="w-full max-w-lg mx-auto shadow-2xl rounded-xl overflow-hidden bg-white flex flex-col"
    style={{ height: DEMO_HEIGHT }}
  >
    {children}
  </div>
);

// Semantic aliases for clearer usage
export const DemoContainer = ChatContainer;
export const DemoHeader = ChatHeader;
