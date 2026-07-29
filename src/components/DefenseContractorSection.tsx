import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, Zap, Server, FileText, Anchor, ArrowRight, Lock, CheckCircle2 } from 'lucide-react';

interface DefenseContractorSectionProps {
  onOpenBooking: () => void;
}

export const DefenseContractorSection: React.FC<DefenseContractorSectionProps> = ({ onOpenBooking }) => {
  return (
    <section id="defense-procurement" className="py-24 relative bg-slate-950 text-white overflow-hidden border-y border-sky-500/20">
      {/* Ambient Radial Background Glow */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-sky-600/10 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-indigo-600/10 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Header Badge */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-sky-500/10 border border-sky-400/30 text-sky-400 text-xs font-mono font-bold uppercase tracking-wider mb-4 shadow-[0_0_20px_rgba(56,189,248,0.15)]">
            <Anchor className="w-3.5 h-3.5 text-sky-400" />
            DoD & Federal Contractor Procurement Accelerator
          </div>
          <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight mb-4">
            Fulfill DoD & Federal AI Contract Requirements <br />
            <span className="gradient-text font-sans">In Under 30 Days</span>
          </h2>
          <p className="text-slate-400 text-base md:text-lg leading-relaxed">
            Eliminate 18-month software build cycles. DoD prime contractors and federal integrators can instantly sub-license S&G AI Lab's pre-built VPC sandboxes, RAG engines, and 320+ spatial microservices to satisfy contract deliverables immediately.
          </p>
        </div>

        {/* 4 Core DoD Capability Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16 text-left">
          
          {/* Card 1: Veteran & Software Engineer Leadership */}
          <motion.div 
            whileHover={{ y: -4 }}
            className="p-8 rounded-3xl bg-slate-900/90 border border-slate-800 hover:border-sky-500/50 transition-all shadow-xl flex flex-col justify-between"
          >
            <div>
              <div className="w-12 h-12 rounded-2xl bg-sky-500/10 border border-sky-500/20 flex items-center justify-center text-sky-400 mb-6">
                <Anchor className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">U.S. Navy Veteran & Prolific Software Engineer Leadership</h3>
              <p className="text-xs text-slate-400 leading-relaxed mb-6">
                Co-Founder & CEO <strong>Thomas Gaye</strong> combines U.S. Navy military service discipline with intensive software engineering bootcamp training. Having architected <strong>over 300+ custom enterprise software applications</strong>, we speak mission language, understand command dynamics, and deliver software tailored to exact client specifications.
              </p>
            </div>
            <div className="pt-4 border-slate-800/80 flex items-center gap-2 text-xs font-mono text-sky-400 border-t">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span>300+ Customizable Enterprise Systems</span>
            </div>
          </motion.div>

          {/* Card 2: Bypass 18-Month Build Cycles */}
          <motion.div 
            whileHover={{ y: -4 }}
            className="p-8 rounded-3xl bg-slate-900/90 border border-slate-800 hover:border-sky-500/50 transition-all shadow-xl flex flex-col justify-between"
          >
            <div>
              <div className="w-12 h-12 rounded-2xl bg-sky-500/10 border border-sky-500/20 flex items-center justify-center text-sky-400 mb-6">
                <Zap className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">Bypass Lengthy 18-Month Software Development</h3>
              <p className="text-xs text-slate-400 leading-relaxed mb-6">
                Don't risk missing contract performance milestones or incurring penalty clauses. Instantly sub-license, white-label, or customize S&G AI Lab's battle-tested 320+ AI platforms, digital twins, and autonomous agent modules to hit project deadlines in under 30 days.
              </p>
            </div>
            <div className="pt-4 border-t border-slate-800/80 flex items-center gap-2 text-xs font-mono text-sky-400">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span>Instant Sub-Licensing & Turnkey Setup</span>
            </div>
          </motion.div>

          {/* Card 3: Air-Gapped VPC & Defense Security */}
          <motion.div 
            whileHover={{ y: -4 }}
            className="p-8 rounded-3xl bg-slate-900/90 border border-slate-800 hover:border-sky-500/50 transition-all shadow-xl flex flex-col justify-between"
          >
            <div>
              <div className="w-12 h-12 rounded-2xl bg-sky-500/10 border border-sky-500/20 flex items-center justify-center text-sky-400 mb-6">
                <Lock className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">Defense-Grade Isolation & Zero-Data-Retention</h3>
              <p className="text-xs text-slate-400 leading-relaxed mb-6">
                Deploy inside private cloud VPCs, AWS GovCloud, or air-gapped environments. We enforce strict 0-day model data retention SLAs, zero third-party data leaks, and SOC-2 Type II readiness alignment required for federal information security compliance.
              </p>
            </div>
            <div className="pt-4 border-t border-slate-800/80 flex items-center gap-2 text-xs font-mono text-sky-400">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span>AWS GovCloud & Private VPC Compatible</span>
            </div>
          </motion.div>

          {/* Card 4: RFP Teaming Agreements & Subcontracting */}
          <motion.div 
            whileHover={{ y: -4 }}
            className="p-8 rounded-3xl bg-slate-900/90 border border-slate-800 hover:border-sky-500/50 transition-all shadow-xl flex flex-col justify-between"
          >
            <div>
              <div className="w-12 h-12 rounded-2xl bg-sky-500/10 border border-sky-500/20 flex items-center justify-center text-sky-400 mb-6">
                <FileText className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">RFP Teaming Agreements & Subcontracting Partner</h3>
              <p className="text-xs text-slate-400 leading-relaxed mb-6">
                Bidding on upcoming federal or DoD RFPs? Partner directly with S&G AI Lab as an agile AI software subcontractor. We provide joint proposal copy, technical architecture documentation, and pre-packaged AI capability demos to strengthen your RFP win probability.
              </p>
            </div>
            <div className="pt-4 border-t border-slate-800/80 flex items-center gap-2 text-xs font-mono text-sky-400">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span>Joint RFP Bidding & Teaming Ready</span>
            </div>
          </motion.div>

        </div>

        {/* CTA Box */}
        <div className="p-8 md:p-10 rounded-3xl bg-gradient-to-r from-sky-900/90 via-slate-900 to-indigo-950/90 border border-sky-500/40 text-center flex flex-col md:flex-row items-center justify-between gap-6 shadow-2xl">
          <div className="text-left space-y-1">
            <div className="text-xl font-bold text-white">DoD Procurement Lead or Defense Prime Contractor?</div>
            <p className="text-xs text-slate-300 max-w-2xl">
              Schedule an executive 30-minute briefings session directly with Thomas Gaye to review sub-licensing terms, technical capabilities, and RFP teaming agreements.
            </p>
          </div>
          <button 
            onClick={onOpenBooking}
            className="px-7 py-3.5 rounded-full bg-sky-500 hover:bg-sky-400 text-slate-950 font-extrabold text-xs flex items-center gap-2 shrink-0 shadow-lg shadow-sky-500/30 transition-all"
          >
            <span>Inquire for DoD Teaming / Briefing</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

      </div>
    </section>
  );
};
