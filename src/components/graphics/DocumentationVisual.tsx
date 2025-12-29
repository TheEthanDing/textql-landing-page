'use client';

import React, { useState, useEffect } from 'react';
import { BookOpen, Loader2, CheckCircle2 } from 'lucide-react';
import { ChatHeader, ChatContainer, UserMessage, AgentMessage } from './shared';

export const DocumentationVisual: React.FC = () => {
  const [step, setStep] = useState(0);

  useEffect(() => {
    let mounted = true;
    const loop = async () => {
      while (mounted) {
        setStep(0);
        await new Promise((r) => setTimeout(r, 500));
        setStep(1); // Connecting
        await new Promise((r) => setTimeout(r, 1000));
        setStep(2); // Success
        await new Promise((r) => setTimeout(r, 1500));
        setStep(3); // Chat starts
        await new Promise((r) => setTimeout(r, 1000));
        setStep(4); // Agent reply
        await new Promise((r) => setTimeout(r, 5000));
      }
    };
    loop();
    return () => {
      mounted = false;
    };
  }, []);

  return (
    <ChatContainer>
      <ChatHeader icon={BookOpen} title="KNOWLEDGE_SYNC" />
      <div
        className={`flex-1 p-6 relative bg-cream-50/50 flex flex-col gap-5 transition-all duration-500 ${
          step < 3 ? 'opacity-30 blur-[1px]' : 'opacity-100'
        }`}
      >
        <UserMessage visible={step >= 3}>
          Read &quot;Pricing V2&quot; and save all relevant definitions.
        </UserMessage>

        <AgentMessage visible={step >= 4} delay>
          <div className="space-y-2">
            <p className="text-forest-800 text-sm">Found and saved 2 definitions:</p>
            <div className="grid gap-2">
              <div className="bg-white border border-cream-200 p-2.5 rounded flex items-center justify-between shadow-sm">
                <span className="font-mono text-xs font-bold text-forest-700">gross_margin_adj</span>
                <CheckCircle2 size={12} className="text-green-600" />
              </div>
              <div className="bg-white border border-cream-200 p-2.5 rounded flex items-center justify-between shadow-sm">
                <span className="font-mono text-xs font-bold text-forest-700">cac_blended</span>
                <CheckCircle2 size={12} className="text-green-600" />
              </div>
            </div>
          </div>
        </AgentMessage>
      </div>

      {/* Modal */}
      <div
        className={`absolute inset-0 z-20 flex items-center justify-center transition-all duration-500 ${
          step >= 3 ? 'opacity-0 pointer-events-none translate-y-4' : 'opacity-100 translate-y-0'
        }`}
      >
        <div className="bg-white p-6 rounded-xl shadow-2xl border border-cream-200 w-[260px] text-center">
          <div className="w-10 h-10 bg-blue-50 text-blue-600 rounded-lg mx-auto flex items-center justify-center mb-4">
            <BookOpen size={20} />
          </div>
          {step === 0 && (
            <>
              <h4 className="font-bold text-forest-900 mb-2 text-sm">Connect Source</h4>
              <button className="w-full bg-blue-600 text-white text-xs font-bold py-2 rounded shadow-sm mt-2">
                Connect Confluence
              </button>
            </>
          )}
          {step === 1 && (
            <>
              <h4 className="font-bold text-forest-900 mb-2 text-sm">Syncing...</h4>
              <Loader2 size={20} className="animate-spin text-blue-600 mx-auto mt-2" />
            </>
          )}
          {step === 2 && (
            <>
              <h4 className="font-bold text-forest-900 mb-1 text-sm">Sync Complete</h4>
              <p className="text-xs text-forest-500">14 documents indexed.</p>
              <div className="w-8 h-8 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mt-3">
                <CheckCircle2 size={16} />
              </div>
            </>
          )}
        </div>
      </div>
    </ChatContainer>
  );
};
