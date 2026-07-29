import React from 'react';
import { MapPin, Building, ShieldCheck } from 'lucide-react';

export const WhySgAiLab: React.FC = () => {
  return (
    <section className="py-20 bg-stone-100/70 dark:bg-zinc-900/60 border-y border-stone-200 dark:border-zinc-800">
      <div className="max-w-4xl mx-auto px-6 text-center">
        
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-sky-500/10 border border-sky-500/20 text-sky-600 dark:text-sky-400 text-xs font-semibold uppercase tracking-wider mb-4">
          <MapPin className="w-3.5 h-3.5 text-sky-500" />
          Based in Minneapolis, MN
        </div>

        <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight mb-6">
          About <span className="font-serif italic font-normal">S&G AI Lab</span>
        </h2>

        <p className="text-stone-700 dark:text-zinc-300 text-base md:text-lg leading-relaxed max-w-3xl mx-auto mb-8 font-normal">
          S&G AI Lab is an early-stage AI technology company based in Minneapolis, focused on building practical AI solutions for organizations. We combine software engineering, AI development, and customizable learning platforms to help clients accelerate AI adoption safely, transparently, and effectively.
        </p>

        <div className="inline-flex flex-wrap items-center justify-center gap-6 text-xs font-medium text-stone-600 dark:text-zinc-400 pt-4 border-t border-stone-200 dark:border-zinc-800">
          <div className="flex items-center gap-2"><Building className="w-4 h-4 text-sky-500" /> Early-Stage Deep Tech Startup</div>
          <div className="flex items-center gap-2"><ShieldCheck className="w-4 h-4 text-sky-500" /> U.S. Navy Veteran Leadership</div>
          <div className="flex items-center gap-2"><MapPin className="w-4 h-4 text-sky-500" /> Minneapolis Engineering Headquarters</div>
        </div>

      </div>
    </section>
  );
};
