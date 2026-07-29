import React from 'react';
import { Target, Bot, Zap } from 'lucide-react';

interface MethodologyPillarsProps {
  onOpenBooking: () => void;
}

export const MethodologyPillars: React.FC<MethodologyPillarsProps> = ({ onOpenBooking }) => {
  return (
    <section id="pillars" className="py-24 relative bg-stone-100/60 dark:bg-zinc-900/40 border-y border-stone-200 dark:border-zinc-800">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-sky-500/10 border border-sky-500/20 text-sky-600 dark:text-sky-400 text-xs font-semibold uppercase tracking-wider mb-4">
            Built-in SaaS Platform Framework
          </div>
          <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight mb-4">
            The 3-Pillar Framework for <span className="font-serif italic font-normal">Enterprise AI Capability</span>
          </h2>
          <p className="text-stone-600 dark:text-zinc-400 text-base md:text-lg">
            An integrated software architecture connecting C-Suite strategy, engineering sandboxes, and operational change management.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-left">
          
          {/* Pillar 1 */}
          <div className="p-8 rounded-3xl bg-white dark:bg-zinc-900 border border-stone-200 dark:border-zinc-800 shadow-lg flex flex-col justify-between">
            <div>
              <div className="w-14 h-14 rounded-2xl bg-sky-500/10 border border-sky-500/20 flex items-center justify-center text-sky-600 dark:text-sky-400 mb-6">
                <Target className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold mb-3">Pillar 1: Executive Strategy & Governance</h3>
              <p className="text-sm text-stone-600 dark:text-zinc-400 mb-6">Align your board and leadership around high-impact AI use cases, risk mitigation, capital allocation, and governance frameworks.</p>
              <ul className="space-y-2.5 text-xs text-stone-700 dark:text-zinc-300 mb-8 font-medium">
                <li className="flex items-center gap-2">• Enterprise AI Opportunity Heatmap</li>
                <li className="flex items-center gap-2">• SOC-2 & Data Sovereignty Policies</li>
                <li className="flex items-center gap-2">• Board-Level Capital Allocation Models</li>
              </ul>
            </div>
            <button 
              onClick={onOpenBooking}
              className="w-full py-3 rounded-full border border-stone-300 dark:border-zinc-700 text-xs font-semibold text-stone-900 dark:text-white hover:bg-stone-100 dark:hover:bg-zinc-800 transition-all text-center"
            >
              Explore Executive Track
            </button>
          </div>

          {/* Pillar 2 */}
          <div className="p-8 rounded-3xl bg-white dark:bg-zinc-900 border border-stone-200 dark:border-zinc-800 shadow-lg flex flex-col justify-between">
            <div>
              <div className="w-14 h-14 rounded-2xl bg-sky-500/10 border border-sky-500/20 flex items-center justify-center text-sky-600 dark:text-sky-400 mb-6">
                <Bot className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold mb-3">Pillar 2: Multi-Agent System Architecture</h3>
              <p className="text-sm text-stone-600 dark:text-zinc-400 mb-6">Upskill senior engineers to architect autonomous multi-agent systems, hybrid vector search, and fine-tuned open/closed LLMs.</p>
              <ul className="space-y-2.5 text-xs text-stone-700 dark:text-zinc-300 mb-8 font-medium">
                <li className="flex items-center gap-2">• LangChain & AutoGen Enterprise Design</li>
                <li className="flex items-center gap-2">• Production RAG & Vector Database Ops</li>
                <li className="flex items-center gap-2">• API Integration & Autonomous Tooling</li>
              </ul>
            </div>
            <button 
              onClick={onOpenBooking}
              className="w-full py-3 rounded-full border border-stone-300 dark:border-zinc-700 text-xs font-semibold text-stone-900 dark:text-white hover:bg-stone-100 dark:hover:bg-zinc-800 transition-all text-center"
            >
              Explore Architect Track
            </button>
          </div>

          {/* Pillar 3 */}
          <div className="p-8 rounded-3xl bg-white dark:bg-zinc-900 border border-stone-200 dark:border-zinc-800 shadow-lg flex flex-col justify-between">
            <div>
              <div className="w-14 h-14 rounded-2xl bg-sky-500/10 border border-sky-500/20 flex items-center justify-center text-sky-600 dark:text-sky-400 mb-6">
                <Zap className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold mb-3">Pillar 3: Operations & Change Management</h3>
              <p className="text-sm text-stone-600 dark:text-zinc-400 mb-6">Embed AI fluency across business units with hands-on labs, custom operational playbooks, and continuous performance tracking.</p>
              <ul className="space-y-2.5 text-xs text-stone-700 dark:text-zinc-300 mb-8 font-medium">
                <li className="flex items-center gap-2">• Departmental AI Adoption SOPs</li>
                <li className="flex items-center gap-2">• Private Cloud VPC Infrastructure</li>
                <li className="flex items-center gap-2">• Continuous Model Benchmark Monitoring</li>
              </ul>
            </div>
            <button 
              onClick={onOpenBooking}
              className="w-full py-3 rounded-full border border-stone-300 dark:border-zinc-700 text-xs font-semibold text-stone-900 dark:text-white hover:bg-stone-100 dark:hover:bg-zinc-800 transition-all text-center"
            >
              Explore Operations Track
            </button>
          </div>

        </div>
      </div>
    </section>
  );
};
