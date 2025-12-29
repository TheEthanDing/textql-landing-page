'use client';

import React, { useState, useEffect, useRef } from 'react';
import { Database, FileJson, CheckCircle2 } from 'lucide-react';
import { ChatHeader, ChatContainer, UserMessage, AgentMessage } from './shared';

export const MessyDataVisual: React.FC = () => {
  const [step, setStep] = useState(0);
  const scrollRef = useRef<HTMLDivElement>(null);
  const messyTables = ['cust_v1', 'cust_backup_22', 'dim_customers_FINAL', 'new_customers_jan', 'prod_customers_v2'];

  useEffect(() => {
    let mounted = true;
    const loop = async () => {
      while (mounted) {
        setStep(0);
        await new Promise((r) => setTimeout(r, 500));
        setStep(1); // User
        await new Promise((r) => setTimeout(r, 1000));
        setStep(2); // Scanning
        await new Promise((r) => setTimeout(r, 1000));
        setStep(3); // Result Found
        await new Promise((r) => setTimeout(r, 2000));
        setStep(4); // Fixed
        await new Promise((r) => setTimeout(r, 4500));
      }
    };
    loop();
    return () => {
      mounted = false;
    };
  }, []);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' });
    }
  }, [step]);

  return (
    <ChatContainer>
      <ChatHeader icon={Database} title="SCHEMA_EXPLORER" />
      <div
        ref={scrollRef}
        className="flex-1 p-6 relative bg-cream-50/50 flex flex-col gap-5 overflow-y-auto scroll-smooth"
      >
        <UserMessage visible={step >= 1}>
          Find the customer table, clean it up, and save a production version.
        </UserMessage>

        <AgentMessage visible={step >= 2}>
          <div className="space-y-3">
            {step === 2 && (
              <div className="bg-forest-950 rounded p-3 text-xs font-mono text-cream-100 w-full animate-pulse">
                <span className="text-accent-rust">SCANNING</span> information_schema...
              </div>
            )}
            {step >= 3 && (
              <div className="grid grid-cols-2 gap-2 animate-fadeIn">
                {messyTables.map((t, i) => (
                  <div
                    key={i}
                    className="flex items-center gap-2 text-[10px] font-mono text-forest-600 bg-cream-50 px-2 py-1 rounded border border-cream-100 truncate"
                  >
                    <FileJson size={10} className="text-forest-400" /> {t}
                  </div>
                ))}
              </div>
            )}
            {step >= 4 && (
              <div className="bg-white border border-forest-100 rounded p-3 flex items-center justify-between animate-slideUpFade">
                <div>
                  <div className="font-bold text-forest-900 text-xs">Customer Dim</div>
                  <div className="text-[10px] text-forest-500">prod_customers_v2</div>
                </div>
                <div className="bg-green-100 text-green-700 text-[9px] font-bold px-2 py-1 rounded-full flex items-center gap-1">
                  <CheckCircle2 size={10} /> Saved
                </div>
              </div>
            )}
          </div>
        </AgentMessage>
      </div>
    </ChatContainer>
  );
};
