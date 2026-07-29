import React from 'react';
import { BookOpen, TrendingUp, ShieldAlert, ExternalLink } from 'lucide-react';

export const Testimonials: React.FC = () => {
  return (
    <section id="case-studies" className="py-24 relative bg-stone-100/50 dark:bg-zinc-900/40 border-y border-stone-200 dark:border-zinc-800">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-sky-500/10 border border-sky-500/20 text-sky-600 dark:text-sky-400 text-xs font-semibold uppercase tracking-wider mb-4">
            Market Drivers & Credibility
          </div>
          <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight mb-4">
            The Enterprise <span className="font-serif italic font-normal">AI Literacy Imperative</span>
          </h2>
          <p className="text-stone-600 dark:text-zinc-400 text-base md:text-lg">
            Independently verified research from leading global institutions demonstrating why enterprises are investing in custom white-label AI education infrastructure.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-left">
          
          {/* Research Insight 1 */}
          <div className="p-8 rounded-3xl bg-white dark:bg-zinc-900 border border-stone-200 dark:border-zinc-800 shadow-lg flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-2xl bg-sky-500/10 border border-sky-500/20 flex items-center justify-center text-sky-600 dark:text-sky-400 mb-6">
                <TrendingUp className="w-6 h-6" />
              </div>
              <p className="text-sm text-stone-700 dark:text-zinc-300 mb-6 leading-relaxed">
                "79% of enterprise leaders agree AI adoption is a strategic imperative, but 66% say they will not hire someone without AI skills. Organizations are rapidly shifting to enterprise-wide AI literacy to maintain competitive advantage."
              </p>
            </div>
            <div className="pt-4 border-t border-stone-100 dark:border-zinc-800/80">
              <div className="text-xs font-bold text-stone-900 dark:text-white">Microsoft & LinkedIn Work Trend Index</div>
              <div className="text-[11px] text-stone-500 dark:text-zinc-500 mt-0.5">Annual Global Workplace AI Research</div>
            </div>
          </div>

          {/* Research Insight 2 */}
          <div className="p-8 rounded-3xl bg-white dark:bg-zinc-900 border border-stone-200 dark:border-zinc-800 shadow-lg flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-2xl bg-sky-500/10 border border-sky-500/20 flex items-center justify-center text-sky-600 dark:text-sky-400 mb-6">
                <BookOpen className="w-6 h-6" />
              </div>
              <p className="text-sm text-stone-700 dark:text-zinc-300 mb-6 leading-relaxed">
                "44% of workers' core skills will be disrupted over the next five years. AI literacy, autonomous agentic workflows, and human-AI collaboration represent the top strategic upskilling priority for enterprise talent transformation."
              </p>
            </div>
            <div className="pt-4 border-t border-stone-100 dark:border-zinc-800/80">
              <div className="text-xs font-bold text-stone-900 dark:text-white">World Economic Forum (WEF)</div>
              <div className="text-[11px] text-stone-500 dark:text-zinc-500 mt-0.5">Future of Jobs & Workforce Transformation Report</div>
            </div>
          </div>

          {/* Research Insight 3 */}
          <div className="p-8 rounded-3xl bg-white dark:bg-zinc-900 border border-stone-200 dark:border-zinc-800 shadow-lg flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-2xl bg-sky-500/10 border border-sky-500/20 flex items-center justify-center text-sky-600 dark:text-sky-400 mb-6">
                <ShieldAlert className="w-6 h-6" />
              </div>
              <p className="text-sm text-stone-700 dark:text-zinc-300 mb-6 leading-relaxed">
                "While 72% of enterprises have adopted AI in at least one function, high performers differentiate by establishing dedicated internal enablement platforms, governance frameworks, and proprietary RAG architectures."
              </p>
            </div>
            <div className="pt-4 border-t border-stone-100 dark:border-zinc-800/80">
              <div className="text-xs font-bold text-stone-900 dark:text-white">McKinsey & Company</div>
              <div className="text-[11px] text-stone-500 dark:text-zinc-500 mt-0.5">The State of AI — Global Enterprise Survey</div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

