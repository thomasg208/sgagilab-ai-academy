import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, Server, Lock, Play, ArrowRight, Activity, Cpu, Database, Sparkles } from 'lucide-react';
import { AnimatedCounter } from './AnimatedCounter';
import { GlowingCard } from './GlowingCard';

interface HeroProps {
  onOpenBooking: () => void;
  onOpenVideo: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenBooking, onOpenVideo }) => {
  const [activeTab, setActiveTab] = useState<'dash' | 'agents' | 'roi' | 'security'>('dash');

  return (
    <section className="relative pt-32 sm:pt-40 pb-16 sm:pb-24 overflow-hidden text-center">
      {/* Background Animated Gradient Blobs */}
      <div className="absolute top-20 left-1/2 -translate-x-1/2 w-[350px] sm:w-[650px] h-[350px] sm:h-[650px] bg-gradient-to-tr from-sky-500/15 via-blue-600/10 to-purple-500/15 rounded-full blur-[100px] sm:blur-[130px] pointer-events-none animate-pulse" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        
        {/* Badge Header */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-sky-500/10 border border-sky-500/20 text-sky-600 dark:text-sky-400 text-[11px] sm:text-xs font-semibold uppercase tracking-wider mb-6 shadow-[0_0_20px_rgba(56,189,248,0.15)] max-w-full truncate"
        >
          <span className="w-2 h-2 rounded-full bg-sky-500 animate-ping shrink-0" />
          <span className="truncate">S&G AI Lab • White-Label SaaS Platform & Enablement</span>
        </motion.div>

        {/* Hero Title */}
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-3xl sm:text-5xl md:text-6xl font-extrabold tracking-tight max-w-5xl mx-auto leading-tight mb-6"
        >
          License & Deploy Your White-Label <br className="hidden sm:inline" />
          <span className="gradient-text">Enterprise AI Academy SaaS</span> under <span className="font-serif italic font-normal">Your Own Brand</span>
        </motion.h1>

        {/* Hero Subtitle */}
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-base sm:text-lg md:text-xl text-stone-600 dark:text-zinc-400 max-w-3xl mx-auto mb-10 leading-relaxed font-normal px-2"
        >
          S&G AI Lab delivers a turnkey White-Label Software-as-a-Service (SaaS) platform for enterprises, agencies, and consultants. License the software to launch your own branded academy—complete with private VPC LLM sandboxes, custom domain hosting, and included onboarding training support.
        </motion.p>

        {/* CTAs with Apple-grade Floating Motion & Glow */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-10"
        >
          <motion.button 
            whileHover={{ y: -4, scale: 1.03 }}
            whileTap={{ scale: 0.98 }}
            onClick={onOpenBooking}
            className="w-full sm:w-auto px-8 py-4 rounded-full bg-gradient-to-r from-sky-600 via-blue-600 to-indigo-600 text-white font-bold text-sm sm:text-base hover:shadow-[0_0_35px_rgba(56,189,248,0.45)] transition-all flex items-center justify-center gap-3 relative overflow-hidden group"
          >
            <span className="relative z-10">Request White-Label Partner Briefing</span>
            <ArrowRight className="w-5 h-5 relative z-10 group-hover:translate-x-1 transition-transform" />
            <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300 pointer-events-none" />
          </motion.button>

          <motion.button 
            whileHover={{ y: -4, scale: 1.03 }}
            whileTap={{ scale: 0.98 }}
            onClick={onOpenVideo}
            className="w-full sm:w-auto px-7 py-4 rounded-full border border-stone-300 dark:border-zinc-700 bg-white/70 dark:bg-zinc-900/70 text-stone-900 dark:text-white font-semibold text-sm sm:text-base hover:bg-stone-200/60 dark:hover:bg-zinc-800/60 hover:shadow-xl hover:shadow-sky-500/10 transition-all flex items-center justify-center gap-2.5 backdrop-blur-md"
          >
            <div className="w-7 h-7 rounded-full bg-sky-500/20 text-sky-600 dark:text-sky-400 flex items-center justify-center group-hover:scale-110 transition-transform">
              <Play className="w-3.5 h-3.5 fill-current ml-0.5" />
            </div>
            <span>Platform Overview Demo (90s)</span>
          </motion.button>
        </motion.div>

        {/* Trust Badges */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="flex flex-wrap items-center justify-center gap-4 sm:gap-8 text-xs font-semibold text-stone-500 dark:text-zinc-500 mb-12 sm:mb-16"
        >
          <div className="flex items-center gap-2 hover:text-stone-700 dark:hover:text-zinc-300 transition-colors"><ShieldCheck className="w-4 h-4 text-sky-500" /> 100% White-Label Branding</div>
          <div className="flex items-center gap-2 hover:text-stone-700 dark:hover:text-zinc-300 transition-colors"><Server className="w-4 h-4 text-sky-500" /> Custom Domain & VPC Hosting</div>
          <div className="flex items-center gap-2 hover:text-stone-700 dark:hover:text-zinc-300 transition-colors"><Lock className="w-4 h-4 text-sky-500" /> Zero Third-Party Model Retention</div>
        </motion.div>

        {/* Interactive Glowing White-Label Platform Control Center */}
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.5 }}
          className="max-w-5xl mx-auto"
        >
          <GlowingCard className="text-left shadow-2xl overflow-hidden">
            {/* Header */}
            <div className="px-4 sm:px-6 py-4 bg-stone-100/70 dark:bg-zinc-900/90 border-b border-stone-200 dark:border-zinc-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
              <div className="flex items-center gap-2 overflow-hidden w-full sm:w-auto">
                <span className="w-3 h-3 rounded-full bg-red-500 shrink-0 inline-block" />
                <span className="w-3 h-3 rounded-full bg-amber-500 shrink-0 inline-block" />
                <span className="w-3 h-3 rounded-full bg-emerald-500 shrink-0 inline-block" />
                <span className="ml-2 text-[11px] sm:text-xs font-mono text-stone-500 dark:text-zinc-500 truncate">sg-ai-lab-whitelabel-admin.yourcompany.com</span>
              </div>
              <div className="text-[11px] sm:text-xs font-semibold text-emerald-600 dark:text-emerald-400 flex items-center gap-1.5 shrink-0">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
                White-Label Multi-Tenant Live Portal
              </div>
            </div>

            {/* Body Grid */}
            <div className="p-4 sm:p-6 grid grid-cols-1 md:grid-cols-4 gap-6 min-h-[380px]">
              {/* Sidebar Tabs */}
              <div className="p-3 sm:p-4 bg-stone-50/80 dark:bg-zinc-900/60 rounded-2xl border border-stone-200/60 dark:border-zinc-800/60 flex md:flex-col overflow-x-auto md:overflow-x-visible gap-2">
                <div className="hidden md:block text-[11px] font-bold uppercase tracking-wider text-stone-400 dark:text-zinc-500 mb-3 px-2 font-mono">Platform Admin</div>
                <button 
                  onClick={() => setActiveTab('dash')}
                  className={`shrink-0 md:w-full text-left px-3 py-2.5 rounded-xl text-xs font-semibold flex items-center gap-2 transition-all ${
                    activeTab === 'dash' ? 'bg-sky-500/10 text-sky-600 dark:text-sky-400 border border-sky-500/20 shadow-sm' : 'text-stone-600 dark:text-zinc-400 hover:bg-stone-200/50 dark:hover:bg-zinc-800/50'
                  }`}
                >
                  <Activity className="w-4 h-4" /> <span>Analytics</span>
                </button>
                <button 
                  onClick={() => setActiveTab('agents')}
                  className={`shrink-0 md:w-full text-left px-3 py-2.5 rounded-xl text-xs font-semibold flex items-center gap-2 transition-all ${
                    activeTab === 'agents' ? 'bg-sky-500/10 text-sky-600 dark:text-sky-400 border border-sky-500/20 shadow-sm' : 'text-stone-600 dark:text-zinc-400 hover:bg-stone-200/50 dark:hover:bg-zinc-800/50'
                  }`}
                >
                  <Cpu className="w-4 h-4" /> <span>Agent Labs</span>
                </button>
                <button 
                  onClick={() => setActiveTab('roi')}
                  className={`shrink-0 md:w-full text-left px-3 py-2.5 rounded-xl text-xs font-semibold flex items-center gap-2 transition-all ${
                    activeTab === 'roi' ? 'bg-sky-500/10 text-sky-600 dark:text-sky-400 border border-sky-500/20 shadow-sm' : 'text-stone-600 dark:text-zinc-400 hover:bg-stone-200/50 dark:hover:bg-zinc-800/50'
                  }`}
                >
                  <Database className="w-4 h-4" /> <span>Rebrand & Domain</span>
                </button>
              </div>

              {/* Content Display */}
              <div className="md:col-span-3 space-y-6 flex flex-col justify-between">
                {activeTab === 'dash' && (
                  <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }} className="space-y-6">
                    <div className="grid grid-cols-3 gap-4">
                      <div className="p-4 rounded-xl bg-stone-100/60 dark:bg-zinc-800/40 border border-stone-200/40 dark:border-zinc-700/40">
                        <div className="text-[11px] font-medium text-stone-500 dark:text-zinc-400">White-Label Client Enrolled</div>
                        <div className="text-2xl font-bold text-sky-600 dark:text-sky-400 mt-1">
                          <AnimatedCounter value={1250} suffix=" Seats" />
                        </div>
                      </div>
                      <div className="p-4 rounded-xl bg-stone-100/60 dark:bg-zinc-800/40 border border-stone-200/40 dark:border-zinc-700/40">
                        <div className="text-[11px] font-medium text-stone-500 dark:text-zinc-400">Academy Revenue Generated</div>
                        <div className="text-2xl font-bold text-emerald-600 dark:text-emerald-400 mt-1">
                          <AnimatedCounter value={2.8} prefix="$" suffix="M" decimals={1} />
                        </div>
                      </div>
                      <div className="p-4 rounded-xl bg-stone-100/60 dark:bg-zinc-800/40 border border-stone-200/40 dark:border-zinc-700/40">
                        <div className="text-[11px] font-medium text-stone-500 dark:text-zinc-400">White-Label Branding Status</div>
                        <div className="text-2xl font-bold text-indigo-600 dark:text-indigo-400 mt-1 flex items-center gap-1">
                          <span>100% Custom</span>
                        </div>
                      </div>
                    </div>
                    <div className="p-4 rounded-xl bg-stone-100/60 dark:bg-zinc-800/40 border border-stone-200/40 dark:border-zinc-700/40 font-mono text-xs text-stone-600 dark:text-zinc-300">
                      <div className="text-emerald-500 font-bold mb-1">✓ S&G AI Lab Engine: Custom Domain Configured</div>
                      <div>Serving active white-label cohorts for your agency clients at academy.yourbrand.com...</div>
                    </div>
                  </motion.div>
                )}

                {activeTab === 'agents' && (
                  <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }} className="space-y-4">
                    <div className="p-4 rounded-xl bg-stone-100/60 dark:bg-zinc-800/40 border border-stone-200/40 dark:border-zinc-700/40 flex items-center justify-between">
                      <div>
                        <div className="font-semibold text-xs text-stone-900 dark:text-white">Pre-Packaged Executive Masterclass</div>
                        <div className="text-[11px] text-stone-500">Includes Custom Slides, Video Modules & Certifications</div>
                      </div>
                      <span className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-400 text-[10px] font-bold">READY TO SELL</span>
                    </div>
                    <div className="p-4 rounded-xl bg-stone-100/60 dark:bg-zinc-800/40 border border-stone-200/40 dark:border-zinc-700/40 flex items-center justify-between">
                      <div>
                        <div className="font-semibold text-xs text-stone-900 dark:text-white">Hands-on RAG & Agentic Sandbox</div>
                        <div className="text-[11px] text-stone-500">Private VPC LLM Lab Environment for Students</div>
                      </div>
                      <span className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-400 text-[10px] font-bold">WHITE-LABEL LAB</span>
                    </div>
                  </motion.div>
                )}

                {activeTab === 'roi' && (
                  <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }} className="space-y-4">
                    <div className="p-4 rounded-xl bg-stone-100/60 dark:bg-zinc-800/40 border border-stone-200/40 dark:border-zinc-700/40">
                      <div className="text-xs font-semibold mb-2">Custom Brand Setup (Logo, Domain, Styling)</div>
                      <div className="w-full bg-stone-200 dark:bg-zinc-700 h-3 rounded-full overflow-hidden">
                        <motion.div initial={{ width: '0%' }} animate={{ width: '100%' }} transition={{ duration: 1 }} className="bg-gradient-to-r from-sky-500 to-emerald-500 h-full" />
                      </div>
                      <div className="text-right text-[10px] text-emerald-400 mt-1 font-mono">100% Brand Independence Achieved</div>
                    </div>
                  </motion.div>
                )}

                <div className="pt-4 border-t border-stone-200/40 dark:border-zinc-800/40 flex items-center justify-between text-xs text-stone-500 dark:text-zinc-400">
                  <span>S&G AI Lab White-Label Architecture</span>
                  <button onClick={onOpenBooking} className="text-sky-500 hover:text-sky-400 font-semibold flex items-center gap-1 transition-colors">
                    Schedule White-Label Demo <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </GlowingCard>
        </motion.div>
      </div>
    </section>
  );
};
