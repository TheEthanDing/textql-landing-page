'use client';

import React, { useState, useEffect } from 'react';
import { Shield, CheckCircle2 } from 'lucide-react';
import { ChatHeader, ChatContainer, UserMessage, AgentMessage } from './shared';

export const SecurityVisual: React.FC = () => {
  const [step, setStep] = useState(0);

  useEffect(() => {
    let mounted = true;
    const loop = async () => {
      while (mounted) {
        setStep(0);
        await new Promise((r) => setTimeout(r, 500));
        setStep(1); // User
        await new Promise((r) => setTimeout(r, 1000));
        setStep(2); // Denied
        await new Promise((r) => setTimeout(r, 2000));
        setStep(3); // Yes
        await new Promise((r) => setTimeout(r, 1000));
        setStep(4); // Ticket
        await new Promise((r) => setTimeout(r, 4500));
      }
    };
    loop();
    return () => {
      mounted = false;
    };
  }, []);

  return (
    <ChatContainer>
      <ChatHeader icon={Shield} title="ACCESS_CONTROL" />
      <div className="flex-1 p-6 relative bg-cream-50/50 flex flex-col gap-5 overflow-y-auto scroll-smooth">
        <UserMessage visible={step >= 1}>Show me the engineering payroll breakdown.</UserMessage>

        <AgentMessage visible={step >= 2}>
          <div className="bg-red-50 border border-red-100 rounded-lg p-3 shadow-sm">
            <div className="flex items-center gap-2 text-red-700 font-bold mb-2 text-xs uppercase tracking-wide">
              <Shield size={12} /> Access Denied
            </div>
            <p className="text-forest-800 text-sm leading-relaxed mb-3">
              You do not have the <span className="font-mono font-bold">payroll_admin</span> role.
            </p>
            <p className="text-forest-800 text-sm">Submit access request?</p>
          </div>
        </AgentMessage>

        <UserMessage visible={step >= 3}>Yes, please.</UserMessage>

        <AgentMessage visible={step >= 4} delay>
          <div className="bg-white border border-cream-200 p-3 rounded-lg text-forest-900 shadow-sm flex items-center gap-2">
            <CheckCircle2 size={16} className="text-green-600" />
            <span>
              Ticket <span className="font-mono font-bold text-forest-700">#IT-4921</span> submitted.
            </span>
          </div>
        </AgentMessage>
      </div>
    </ChatContainer>
  );
};
