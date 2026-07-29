import React from 'react';
import { Flame, CheckCircle, ArrowRight } from 'lucide-react';

interface FoundingPartnerProps {
  onOpenBooking: () => void;
}

export const FoundingPartner: React.FC<FoundingPartnerProps> = ({ onOpenBooking }) => {
  return (
    <section id="founding-partner" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="p-8 md:p-14 rounded-3xl bg-white dark:bg-zinc-900 border-2 border-sky-500 shadow-2xl text-left relative overflow-hidden">
          
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 items-center relative z-10">
            <div className="md:col-span-8 space-y-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-600 dark:text-amber-400 text-xs font-bold uppercase tracking-wider">
                <Flame className="w-4 h-4 fill-current text-amber-500" />
                Scarcity Notice • Q3 Executive Cohort
              </div>

              <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight">
                The 2026 Executive <span className="font-serif italic font-normal">Founding Partner Initiative</span>
              </h2>

              <p className="text-stone-600 dark:text-zinc-400 text-base md:text-lg leading-relaxed">
                To ensure bespoke strategic alignment, <strong>S&G AI Lab</strong> accepts only <strong>12 enterprise organizations per quarter</strong> into our White-Label Founding Partner program.
              </p>

              <ul className="space-y-3 text-xs md:text-sm text-stone-700 dark:text-zinc-300">
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-sky-500 shrink-0 mt-0.5" />
                  <span><strong>Dedicated AI Architect-in-Residence:</strong> Embedded technical lead for 90 days.</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-sky-500 shrink-0 mt-0.5" />
                  <span><strong>Custom VPC Environment:</strong> Dedicated private cloud deployment zero-data-retention guarantee.</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-sky-500 shrink-0 mt-0.5" />
                  <span><strong>Board-Ready ROI Governance:</strong> Audited EBITDA expansion reporting package.</span>
                </li>
              </ul>

              <div className="pt-2">
                <button 
                  onClick={onOpenBooking}
                  className="px-8 py-4 rounded-full bg-sky-600 text-white font-bold text-sm hover:bg-sky-500 shadow-xl shadow-sky-500/25 transition-all flex items-center gap-2"
                >
                  <span>Apply for Founding Partner Slot</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Availability Widget */}
            <div className="md:col-span-4 p-8 rounded-2xl bg-stone-100 dark:bg-zinc-800/80 border border-stone-200 dark:border-zinc-700 text-center space-y-3">
              <div className="text-xs font-bold uppercase tracking-wider text-stone-500 dark:text-zinc-400">
                Cohort Availability Status
              </div>
              <div className="text-6xl font-extrabold text-amber-500 font-sans">
                4 / 12
              </div>
              <div className="text-xs font-medium text-stone-600 dark:text-zinc-400">
                Remaining Enterprise Slots for Q3
              </div>
              <div className="pt-2">
                <div className="text-[11px] font-semibold text-sky-600 dark:text-sky-400 bg-sky-500/10 px-3 py-1.5 rounded-lg border border-sky-500/20 inline-block">
                  ⚡ Applications Reviewed Within 24 Hours
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
