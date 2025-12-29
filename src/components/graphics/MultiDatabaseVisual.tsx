'use client';

import React, { useState, useEffect, useRef } from 'react';
import { Database, Loader2, CheckCircle2 } from 'lucide-react';
import { ChatHeader, ChatContainer, UserMessage, AgentMessage } from './shared';

interface Item {
  type: 'user' | 'tool' | 'agent';
  content?: string;
  tool?: string;
  source?: string;
  status?: 'loading' | 'complete';
  rows?: string;
  id?: string;
}

export const MultiDatabaseVisual: React.FC = () => {
  const [items, setItems] = useState<Item[]>([]);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let mounted = true;
    const addItem = (item: Item) => mounted && setItems((prev) => [...prev, item]);
    const updateItem = (id: string, updates: Partial<Item>) =>
      mounted && setItems((prev) => prev.map((i) => (i.id === id ? { ...i, ...updates } : i)));

    const loop = async () => {
      while (mounted) {
        setItems([]);
        await new Promise((r) => setTimeout(r, 500));
        addItem({
          type: 'user',
          content: 'Find anomalous claims in Snowflake and verify with Databricks records.',
        });

        await new Promise((r) => setTimeout(r, 1000));
        addItem({ type: 'tool', tool: 'SQL', source: 'Snowflake Claims', status: 'loading', id: 'sf' });

        await new Promise((r) => setTimeout(r, 600));
        updateItem('sf', { status: 'complete', rows: '14k rows' });
        addItem({ type: 'tool', tool: 'SQL', source: 'Databricks Patients', status: 'loading', id: 'db' });

        await new Promise((r) => setTimeout(r, 600));
        updateItem('db', { status: 'complete', rows: '840 rows' });
        addItem({ type: 'tool', tool: 'Py', source: 'Anomaly Detection', status: 'loading', id: 'py' });

        await new Promise((r) => setTimeout(r, 800));
        updateItem('py', { status: 'complete', rows: '3 found' });

        await new Promise((r) => setTimeout(r, 500));
        addItem({
          type: 'agent',
          content: 'I found 3 providers with billing patterns >3σ from the mean.',
        });

        await new Promise((r) => setTimeout(r, 5000));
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
  }, [items]);

  return (
    <ChatContainer>
      <ChatHeader icon={Database} title="ANALYSIS_SESSION" />
      <div
        ref={scrollRef}
        className="flex-1 bg-cream-50/50 p-6 overflow-hidden space-y-4 relative flex flex-col"
      >
        {items.map((item, idx) => (
          <div key={idx} className="animate-slideUpFade">
            {item.type === 'user' ? (
              <UserMessage visible={true}>{item.content}</UserMessage>
            ) : item.type === 'agent' ? (
              <AgentMessage visible={true}>
                <div className="text-forest-800 text-sm leading-relaxed bg-white border border-cream-200 p-3 rounded-lg shadow-sm">
                  {item.content}
                </div>
              </AgentMessage>
            ) : (
              <div className="flex gap-3 ml-11">
                <div className="flex items-center justify-between bg-white border border-cream-200 p-2.5 rounded-md shadow-sm w-full max-w-[85%]">
                  <div className="flex items-center gap-3">
                    <div
                      className={`w-6 h-6 rounded flex items-center justify-center text-[10px] font-bold border ${
                        item.tool === 'Py'
                          ? 'bg-yellow-50 text-yellow-700 border-yellow-200'
                          : 'bg-blue-50 text-blue-700 border-blue-200'
                      }`}
                    >
                      {item.tool}
                    </div>
                    <span className="text-xs font-bold text-forest-900 leading-none">{item.source}</span>
                  </div>
                  {item.status === 'complete' ? (
                    <div className="flex items-center gap-1.5 animate-fadeIn">
                      <span className="text-[10px] text-forest-500 font-mono">{item.rows}</span>
                      <CheckCircle2 size={14} className="text-green-600" />
                    </div>
                  ) : (
                    <Loader2 size={14} className="animate-spin text-forest-400" />
                  )}
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </ChatContainer>
  );
};
