'use client';

import React, { useState, useEffect } from 'react';
import { BookOpen, Database, Loader2, CheckCircle2 } from 'lucide-react';
import { ChatHeader, ChatContainer, UserMessage, AgentMessage } from './shared';

export const OntologyVisual: React.FC = () => {
  const [step, setStep] = useState(0);

  useEffect(() => {
    let mounted = true;
    const loop = async () => {
      while (mounted) {
        setStep(0);
        await new Promise((r) => setTimeout(r, 500));
        setStep(1); // User
        await new Promise((r) => setTimeout(r, 1500));
        setStep(2); // Agent Processing
        await new Promise((r) => setTimeout(r, 1000));
        setStep(3); // Result Card
        await new Promise((r) => setTimeout(r, 6000));
      }
    };
    loop();
    return () => {
      mounted = false;
    };
  }, []);

  return (
    <ChatContainer>
      <ChatHeader icon={BookOpen} title="ONTOLOGY_MANAGER" />
      <div className="flex-1 p-6 relative bg-cream-50/50 flex flex-col gap-6">
        <UserMessage visible={step >= 1}>
          Remember that{' '}
          <span className="font-mono bg-cream-100 px-1 rounded text-forest-700 text-xs">
            onboarding_churn
          </span>{' '}
          is users who drop off before step 3 within 7 days.
        </UserMessage>

        <AgentMessage visible={step >= 2} delay>
          {step < 3 ? (
            <div className="text-forest-600 text-xs pl-1 flex items-center gap-2">
              <Loader2 size={12} className="animate-spin" /> Processing definition...
            </div>
          ) : (
            <div className="bg-white border border-forest-200 rounded-lg shadow-lg overflow-hidden relative animate-slideUpFade">
              <div className="absolute top-0 left-0 w-1 h-full bg-accent-gold"></div>
              <div className="p-4 pl-5">
                <div className="flex justify-between items-center mb-3">
                  <span className="font-bold text-forest-900 flex items-center gap-2 text-xs">
                    <Database size={12} className="text-forest-500" />
                    Saved to Ontology
                  </span>
                  <span className="bg-green-100 text-green-700 text-[9px] px-2 py-0.5 rounded-full font-bold inline-flex items-center gap-1">
                    <CheckCircle2 size={10} /> Active
                  </span>
                </div>
                <div className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-2 text-xs">
                  <div className="text-forest-400 font-medium uppercase tracking-wider text-[9px] py-1">
                    Metric
                  </div>
                  <div className="font-mono text-forest-800 bg-cream-50 border border-cream-100 px-2 py-1 rounded w-fit">
                    onboarding_churn
                  </div>
                  <div className="text-forest-400 font-medium uppercase tracking-wider text-[9px] py-1">
                    Logic
                  </div>
                  <div className="font-mono text-forest-600">step &lt; 3 AND days &lt;= 7</div>
                </div>
              </div>
            </div>
          )}
        </AgentMessage>
      </div>
    </ChatContainer>
  );
};
