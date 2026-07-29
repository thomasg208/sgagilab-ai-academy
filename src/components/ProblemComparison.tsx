import React from 'react';
import { X, Check } from 'lucide-react';

export const ProblemComparison: React.FC = () => {
  return (
    <section id="problem" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-sky-500/10 border border-sky-500/20 text-sky-600 dark:text-sky-400 text-xs font-semibold uppercase tracking-wider mb-4">
            The Strategic AI Gap
          </div>
          <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight mb-4">
            The $4.4T AI Realignment: Why 85% of Corporate Pilots <span className="font-serif italic font-normal">Fail to Reach Production</span>
          </h2>
          <p className="text-stone-600 dark:text-zinc-400 text-base md:text-lg">
            Generic prompt workshops create dangerous security vulnerabilities and isolated demos. S&G AI Lab transforms your workforce into an enterprise AI execution engine.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Traditional Card */}
          <div className="p-8 rounded-3xl bg-red-500/5 border border-red-500/20 text-left">
            <h3 className="text-xl font-bold text-red-600 dark:text-red-400 mb-6 flex items-center gap-2">
              <span>❌ Traditional Corporate AI Training</span>
            </h3>
            <ul className="space-y-4 text-sm text-stone-700 dark:text-zinc-300">
              <li className="flex items-start gap-3">
                <X className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />
                <span>Surface-level consumer prompt tricks with zero architectural integration</span>
              </li>
              <li className="flex items-start gap-3">
                <X className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />
                <span>Ungoverned tool sprawl creating severe data leak & IP risks</span>
              </li>
              <li className="flex items-start gap-3">
                <X className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />
                <span>Isolated point solutions that stall in permanent "pilot purgatory"</span>
              </li>
              <li className="flex items-start gap-3">
                <X className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />
                <span>Dismal employee adoption (&lt; 15% sustained operational usage)</span>
              </li>
              <li className="flex items-start gap-3">
                <X className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />
                <span>Zero board accountability or audited financial return on capital</span>
              </li>
            </ul>
          </div>

          {/* S&G Solution Card */}
          <div className="p-8 rounded-3xl bg-white dark:bg-zinc-900 border border-stone-300 dark:border-zinc-700 shadow-xl text-left">
            <h3 className="text-xl font-bold text-sky-600 dark:text-sky-400 mb-6 flex items-center gap-2">
              <span>⚡ S&G AI Lab White-Label Transformation</span>
            </h3>
            <ul className="space-y-4 text-sm text-stone-700 dark:text-zinc-300">
              <li className="flex items-start gap-3">
                <Check className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
                <span>Production Multi-Agent RAG, Fine-Tuned Models & Autonomous Workflows</span>
              </li>
              <li className="flex items-start gap-3">
                <Check className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
                <span>Private VPC sandbox, SOC-2 Type II readiness support & strict data governance</span>
              </li>
              <li className="flex items-start gap-3">
                <Check className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
                <span>Customized white-label platform aligned directly with your brand & domain</span>
              </li>
              <li className="flex items-start gap-3">
                <Check className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
                <span>98.4% workforce completion backed by dedicated Principal AI Architects</span>
              </li>
              <li className="flex items-start gap-3">
                <Check className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
                <span>Audited board-level ROI frameworks measuring real-time EBITDA impact</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};
