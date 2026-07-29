import React from 'react';
import { Check, X } from 'lucide-react';

export const WhyWhiteLabelTable: React.FC = () => {
  const comparisonRows = [
    { feature: 'Branding & Domain', traditional: 'Third-party vendor branding', whitelabel: '100% Your Brand & Custom Domain' },
    { feature: 'Curriculum & Content', traditional: 'Fixed, rigid course material', whitelabel: 'Fully Customizable Content & Labs' },
    { feature: 'Analytics & Reporting', traditional: 'Basic, limited course completion', whitelabel: 'Comprehensive Enterprise Dashboards' },
    { feature: 'Platform Extensibility', traditional: 'One-time static course', whitelabel: 'Expandable Multi-Capability Platform' },
    { feature: 'User Experience & Control', traditional: 'Vendor-controlled portal', whitelabel: 'You Control the Entire Experience' }
  ];

  return (
    <section className="py-24 bg-stone-100/60 dark:bg-zinc-900/40 border-y border-stone-200 dark:border-zinc-800">
      <div className="max-w-5xl mx-auto px-6 text-center">
        
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-sky-500/10 border border-sky-500/20 text-sky-600 dark:text-sky-400 text-xs font-semibold uppercase tracking-wider mb-4">
          Strategic Platform Comparison
        </div>

        <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight mb-4">
          Why Organizations Choose a <span className="font-serif italic font-normal">White-Label Platform</span>
        </h2>
        
        <p className="text-stone-600 dark:text-zinc-400 max-w-2xl mx-auto mb-14 text-base md:text-lg">
          Why buy temporary seats from third-party providers when you can own, brand, and build long-term equity in your own AI enablement infrastructure?
        </p>

        {/* Comparison Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse bg-white dark:bg-zinc-900 rounded-3xl overflow-hidden shadow-xl border border-stone-200 dark:border-zinc-800 text-xs sm:text-sm">
            <thead>
              <tr className="border-b border-stone-200 dark:border-zinc-800 bg-stone-50 dark:bg-zinc-950">
                <th className="p-4 sm:p-6 font-bold text-stone-500 dark:text-zinc-400 uppercase text-[11px]">Feature</th>
                <th className="p-4 sm:p-6 font-bold text-red-600 dark:text-red-400">Traditional Third-Party Training</th>
                <th className="p-4 sm:p-6 font-bold text-sky-600 dark:text-sky-400 bg-sky-500/10">Own Your Own AI Academy™</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-200 dark:divide-zinc-800">
              {comparisonRows.map((row, idx) => (
                <tr key={idx} className="hover:bg-stone-50/50 dark:hover:bg-zinc-800/30 transition-colors">
                  <td className="p-4 sm:p-6 font-semibold text-stone-900 dark:text-white">{row.feature}</td>
                  <td className="p-4 sm:p-6 text-stone-600 dark:text-zinc-400 flex items-center gap-2">
                    <X className="w-4 h-4 text-red-500 shrink-0" />
                    <span>{row.traditional}</span>
                  </td>
                  <td className="p-4 sm:p-6 text-stone-900 dark:text-white font-semibold bg-sky-500/5">
                    <div className="flex items-center gap-2 text-sky-600 dark:text-sky-400">
                      <Check className="w-4 h-4 text-emerald-500 shrink-0" />
                      <span>{row.whitelabel}</span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

      </div>
    </section>
  );
};
