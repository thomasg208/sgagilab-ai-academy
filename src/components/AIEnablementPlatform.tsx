import React from 'react';
import { Check, Sparkles, Cpu, Bot, Mic, ShieldCheck, Layers } from 'lucide-react';

export const AIEnablementPlatform: React.FC = () => {
  const capabilities = [
    { name: 'White-Label AI Academy', desc: 'Custom branded learning management platform & student portals' },
    { name: 'Autonomous AI Agents', desc: 'Multi-agent orchestration for enterprise workflows & automated tasks' },
    { name: 'Knowledge Assistants', desc: 'Private RAG systems connected to your internal documents & ERPs' },
    { name: 'Voice & Avatar AI', desc: 'Interactive conversational voice copilots & video avatars' },
    { name: 'Workflow Automation', desc: 'Custom microservices & API integrations with existing software' },
    { name: 'Enterprise Support', desc: 'Dedicated technical onboarding & architect enablement assistance' }
  ];

  return (
    <section className="py-24 relative bg-stone-50 dark:bg-zinc-950">
      <div className="max-w-7xl mx-auto px-6 text-center">
        
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-sky-500/10 border border-sky-500/20 text-sky-600 dark:text-sky-400 text-xs font-semibold uppercase tracking-wider mb-4">
          <Layers className="w-3.5 h-3.5" />
          Expanded Platform Scope
        </div>

        <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight mb-4">
          One Platform. <span className="gradient-text font-sans">Multiple AI Capabilities.</span>
        </h2>
        
        <p className="text-stone-600 dark:text-zinc-400 max-w-2xl mx-auto mb-16 text-base md:text-lg">
          Invest in an extensible AI enablement foundation designed to scale alongside your organization's evolving AI maturity.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left max-w-5xl mx-auto">
          {capabilities.map((cap, idx) => (
            <div 
              key={idx}
              className="p-6 rounded-2xl bg-white dark:bg-zinc-900 border border-stone-200 dark:border-zinc-800 shadow-md hover:border-sky-500/50 transition-all group"
            >
              <div className="flex items-center gap-3 mb-3">
                <div className="w-8 h-8 rounded-xl bg-sky-500/10 text-sky-600 dark:text-sky-400 flex items-center justify-center font-bold">
                  <Check className="w-4 h-4" />
                </div>
                <h3 className="font-bold text-base text-stone-900 dark:text-white group-hover:text-sky-500 transition-colors">
                  {cap.name}
                </h3>
              </div>
              <p className="text-xs text-stone-600 dark:text-zinc-400 leading-relaxed pl-11">
                {cap.desc}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
