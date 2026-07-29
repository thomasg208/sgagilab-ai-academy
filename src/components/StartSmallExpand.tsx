import React from 'react';
import { ArrowDown, Layers, CheckCircle2 } from 'lucide-react';

export const StartSmallExpand: React.FC = () => {
  const phases = [
    { phase: 'Phase 1', title: 'Own Your Own AI Academy™', desc: 'Launch your branded upskilling platform & executive masterclasses.' },
    { phase: 'Phase 2', title: 'AI Knowledge Assistant', desc: 'Connect private RAG & document assistants to your internal data.' },
    { phase: 'Phase 3', title: 'Autonomous AI Agents', desc: 'Deploy multi-agent workflows to automate repetitive departmental tasks.' },
    { phase: 'Phase 4', title: 'Voice & Avatar Experiences', desc: 'Integrate conversational voice copilots and video avatar briefings.' },
    { phase: 'Phase 5', title: 'Enterprise AI Enablement', desc: 'Full organizational AI adoption, continuous benchmarking & custom microservices.' }
  ];

  return (
    <section className="py-24 bg-stone-50 dark:bg-zinc-950 text-center">
      <div className="max-w-4xl mx-auto px-6">
        
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-sky-500/10 border border-sky-500/20 text-sky-600 dark:text-sky-400 text-xs font-semibold uppercase tracking-wider mb-4">
          Scalable Capability Phasing
        </div>

        <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight mb-4">
          Start Small. <span className="gradient-text font-sans">Expand Over Time.</span>
        </h2>
        
        <p className="text-stone-600 dark:text-zinc-400 max-w-2xl mx-auto mb-14 text-base md:text-lg">
          Licensing your AI Academy is just the beginning. Our modular architecture allows your organization to unlock advanced capabilities at your own pace.
        </p>

        {/* Vertical Phasing Roadmap */}
        <div className="space-y-4 max-w-2xl mx-auto text-left">
          {phases.map((p, idx) => (
            <div key={idx} className="flex flex-col items-center">
              <div className="w-full p-6 rounded-2xl bg-white dark:bg-zinc-900 border border-stone-200 dark:border-zinc-800 shadow-md flex items-center justify-between gap-4 hover:border-sky-500/50 transition-all">
                <div>
                  <div className="text-xs font-bold font-mono text-sky-600 dark:text-sky-400 uppercase tracking-wider mb-1">
                    {p.phase}
                  </div>
                  <h3 className="text-base font-bold text-stone-900 dark:text-white">
                    {p.title}
                  </h3>
                  <p className="text-xs text-stone-600 dark:text-zinc-400 mt-1">
                    {p.desc}
                  </p>
                </div>
                <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0" />
              </div>
              {idx < phases.length - 1 && (
                <div className="my-2 text-stone-400 dark:text-zinc-600">
                  <ArrowDown className="w-4 h-4 animate-bounce" />
                </div>
              )}
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
