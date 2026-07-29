import React from 'react';
import { motion } from 'framer-motion';
import { ShieldAlert, TrendingUp, CheckCircle2 } from 'lucide-react';

export const ExecutiveReality: React.FC = () => {
  return (
    <section className="py-20 bg-stone-100/70 dark:bg-zinc-900/60 border-y border-stone-200 dark:border-zinc-800 relative">
      <div className="max-w-5xl mx-auto px-6 text-center">
        
        <motion.div 
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-600 dark:text-amber-400 text-xs font-semibold uppercase tracking-wider mb-4"
        >
          <ShieldAlert className="w-3.5 h-3.5" />
          The Executive Reality
        </motion.div>

        <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight mb-6">
          AI Is No Longer Optional. <br />
          <span className="font-serif italic font-normal text-sky-600 dark:text-sky-400">Execution Is the Challenge.</span>
        </h2>

        <p className="text-stone-700 dark:text-zinc-300 text-base md:text-xl leading-relaxed max-w-3xl mx-auto mb-12 font-normal">
          Organizations know AI is transforming every industry, but many struggle to move beyond pilots and isolated tools. Success requires more than software—it requires training, adoption, governance, and practical implementation.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
          <div className="p-6 rounded-2xl bg-white dark:bg-zinc-900 border border-stone-200 dark:border-zinc-800 shadow-md">
            <div className="text-sky-500 font-bold text-sm mb-2">01. Beyond Pilot Purgatory</div>
            <p className="text-xs text-stone-600 dark:text-zinc-400 leading-relaxed">
              Moving from fragmented employee experiments to an enterprise-wide, governed capability.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-white dark:bg-zinc-900 border border-stone-200 dark:border-zinc-800 shadow-md">
            <div className="text-sky-500 font-bold text-sm mb-2">02. Cultural & Workforce Adoption</div>
            <p className="text-xs text-stone-600 dark:text-zinc-400 leading-relaxed">
              Equipping teams with practical AI fluency rather than high-level theoretical prompt tricks.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-white dark:bg-zinc-900 border border-stone-200 dark:border-zinc-800 shadow-md">
            <div className="text-sky-500 font-bold text-sm mb-2">03. Governance & IP Protection</div>
            <p className="text-xs text-stone-600 dark:text-zinc-400 leading-relaxed">
              Enforcing zero data retention SLAs and private VPC security so company data stays confidential.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
};
