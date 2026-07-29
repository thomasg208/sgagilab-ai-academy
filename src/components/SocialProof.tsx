import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, Server, Lock, Cpu } from 'lucide-react';

export const SocialProof: React.FC = () => {
  return (
    <section className="py-16 border-y border-stone-200 dark:border-zinc-800 bg-stone-100/50 dark:bg-zinc-900/40 relative overflow-hidden">
      {/* Background Ambient Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-sky-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 text-center relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-xs font-bold uppercase tracking-widest text-stone-500 dark:text-zinc-500 mb-8"
        >
          S&G AI Lab • Enterprise Platform Standards & Architecture
        </motion.div>

        {/* Real Platform Capabilities Ticker */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="flex flex-wrap justify-around items-center gap-8 opacity-90 mb-14 font-mono font-bold text-xs tracking-wider text-stone-700 dark:text-zinc-300"
        >
          <div className="flex items-center gap-2 hover:text-sky-500 transition-colors"><ShieldCheck className="w-4 h-4 text-sky-500" /> 100% WHITE-LABEL BRANDING</div>
          <div className="flex items-center gap-2 hover:text-sky-500 transition-colors"><Server className="w-4 h-4 text-sky-500" /> CUSTOM DOMAIN & SSL</div>
          <div className="flex items-center gap-2 hover:text-sky-500 transition-colors"><Lock className="w-4 h-4 text-sky-500" /> ZERO DATA RETENTION SLA</div>
          <div className="flex items-center gap-2 hover:text-sky-500 transition-colors"><Cpu className="w-4 h-4 text-sky-500" /> PRIVATE VPC ARCHITECTURE</div>
        </motion.div>

        {/* Verifiable Platform Metrics Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="p-4 rounded-2xl bg-white/40 dark:bg-zinc-800/40 border border-stone-200/50 dark:border-zinc-700/50"
          >
            <div className="text-3xl md:text-4xl font-extrabold font-sans text-sky-600 dark:text-sky-400 mb-1 tracking-tight">
              320+
            </div>
            <div className="text-xs text-stone-600 dark:text-zinc-400 font-medium">SaaS Microservices & Digital Twins</div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="p-4 rounded-2xl bg-white/40 dark:bg-zinc-800/40 border border-stone-200/50 dark:border-zinc-700/50"
          >
            <div className="text-3xl md:text-4xl font-extrabold font-sans text-emerald-600 dark:text-emerald-400 mb-1 tracking-tight">
              100%
            </div>
            <div className="text-xs text-stone-600 dark:text-zinc-400 font-medium">White-Label Custom Domain Isolation</div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="p-4 rounded-2xl bg-white/40 dark:bg-zinc-800/40 border border-stone-200/50 dark:border-zinc-700/50"
          >
            <div className="text-3xl md:text-4xl font-extrabold font-sans text-sky-600 dark:text-sky-400 mb-1 tracking-tight">
              0 Days
            </div>
            <div className="text-xs text-stone-600 dark:text-zinc-400 font-medium">Third-Party LLM Model Data Retention</div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="p-4 rounded-2xl bg-white/40 dark:bg-zinc-800/40 border border-stone-200/50 dark:border-zinc-700/50"
          >
            <div className="text-3xl md:text-4xl font-extrabold font-sans text-indigo-600 dark:text-indigo-400 mb-1 tracking-tight">
              &lt; 30 Days
            </div>
            <div className="text-xs text-stone-600 dark:text-zinc-400 font-medium">Turnkey White-Label Platform Deployment</div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
