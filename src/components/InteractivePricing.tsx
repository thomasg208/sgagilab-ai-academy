import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Zap, Sparkles } from 'lucide-react';

interface InteractivePricingProps {
  onOpenBooking: () => void;
}

export const InteractivePricing: React.FC<InteractivePricingProps> = ({ onOpenBooking }) => {
  const [annualBilling, setAnnualBilling] = useState(true);

  return (
    <section id="pricing" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-6 text-center">
        
        {/* Badge & Title */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-sky-500/10 border border-sky-500/20 text-sky-600 dark:text-sky-400 text-xs font-semibold uppercase tracking-wider mb-4">
          White-Label SaaS Licensing
        </div>
        <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight mb-4">
          Select Your Enterprise <span className="font-serif italic font-normal">SaaS License Tier</span>
        </h2>
        <p className="text-stone-600 dark:text-zinc-400 max-w-2xl mx-auto mb-10 text-base md:text-lg">
          Flexible software platform licensing tailored for executive teams, engineering cohorts, and full enterprise white-label deployment. Includes full onboarding and architect enablement support.
        </p>

        {/* Toggle Switch */}
        <div className="inline-flex items-center gap-3 p-1.5 rounded-full bg-stone-200/70 dark:bg-zinc-800/70 border border-stone-300 dark:border-zinc-700 mb-14">
          <button 
            onClick={() => setAnnualBilling(false)}
            className={`px-5 py-2 rounded-full text-xs font-bold transition-all ${
              !annualBilling ? 'bg-white dark:bg-zinc-900 shadow-md text-stone-900 dark:text-white' : 'text-stone-600 dark:text-zinc-400'
            }`}
          >
            Quarterly SaaS License
          </button>
          <button 
            onClick={() => setAnnualBilling(true)}
            className={`px-5 py-2 rounded-full text-xs font-bold transition-all flex items-center gap-1.5 ${
              annualBilling ? 'bg-sky-600 text-white shadow-md shadow-sky-500/20' : 'text-stone-600 dark:text-zinc-400'
            }`}
          >
            <span>Annual White-Label License</span>
            <span className="px-2 py-0.5 rounded-full bg-amber-400 text-stone-950 text-[10px] font-extrabold uppercase">Save 25%</span>
          </button>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto text-left">
          
          {/* Tier 1: Executive Cohort */}
          <motion.div 
            whileHover={{ y: -6 }}
            className="p-8 rounded-3xl bg-stone-50 dark:bg-zinc-900/60 border border-stone-200 dark:border-zinc-800 flex flex-col justify-between"
          >
            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-stone-500 dark:text-zinc-400 mb-2">Tier 1 • Executive License</div>
              <h3 className="text-2xl font-bold mb-2">Leadership SaaS License</h3>
              <p className="text-sm text-stone-600 dark:text-zinc-400 mb-6">Software platform license for C-Suite & Board leadership with included executive enablement.</p>
              
              <div className="mb-6">
                <span className="text-4xl font-extrabold">{annualBilling ? '$4,500' : '$6,000'}</span>
                <span className="text-xs text-stone-500 dark:text-zinc-500 ml-2">/ licensed seat</span>
              </div>

              <ul className="space-y-3 text-xs text-stone-700 dark:text-zinc-300 mb-8">
                <li className="flex items-center gap-2.5"><Check className="w-4 h-4 text-sky-500" /> Full White-Label Academy Platform Access</li>
                <li className="flex items-center gap-2.5"><Check className="w-4 h-4 text-sky-500" /> Executive Vision & Governance Software</li>
                <li className="flex items-center gap-2.5"><Check className="w-4 h-4 text-sky-500" /> Included 4-Week Onboarding Support</li>
                <li className="flex items-center gap-2.5"><Check className="w-4 h-4 text-sky-500" /> 1-on-1 Senior Architect Advisory</li>
              </ul>
            </div>
            <button 
              onClick={onOpenBooking}
              className="w-full py-3 rounded-full border border-stone-300 dark:border-zinc-700 text-stone-900 dark:text-white font-semibold text-xs hover:bg-stone-200/50 dark:hover:bg-zinc-800 transition-all text-center"
            >
              Request Leadership License
            </button>
          </motion.div>

          {/* Tier 2: Engineering Architect (Popular) */}
          <motion.div 
            whileHover={{ y: -6 }}
            className="p-8 rounded-3xl bg-white dark:bg-zinc-900 border-2 border-sky-500 shadow-2xl relative flex flex-col justify-between"
          >
            <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-gradient-to-r from-sky-600 to-blue-600 text-white text-[11px] font-extrabold uppercase tracking-wider shadow-md flex items-center gap-1">
              <Zap className="w-3 h-3 fill-current" /> Most Popular SaaS License
            </div>

            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-sky-600 dark:text-sky-400 mb-2">Tier 2 • Engineering License</div>
              <h3 className="text-2xl font-bold mb-2">Architect SaaS Platform</h3>
              <p className="text-sm text-stone-600 dark:text-zinc-400 mb-6">Complete software license with private VPC sandboxes & included deep-dive engineering support.</p>
              
              <div className="mb-6">
                <span className="text-4xl font-extrabold">{annualBilling ? '$7,500' : '$9,800'}</span>
                <span className="text-xs text-stone-500 dark:text-zinc-500 ml-2">/ engineer seat</span>
              </div>

              <ul className="space-y-3 text-xs text-stone-700 dark:text-zinc-300 mb-8">
                <li className="flex items-center gap-2.5"><Check className="w-4 h-4 text-sky-500" /> Multi-Tenant Student & Admin Portal</li>
                <li className="flex items-center gap-2.5"><Check className="w-4 h-4 text-sky-500" /> Private Cloud VPC LLM Sandbox</li>
                <li className="flex items-center gap-2.5"><Check className="w-4 h-4 text-sky-500" /> Fine-Tuning & Vector Database Studio</li>
                <li className="flex items-center gap-2.5"><Check className="w-4 h-4 text-sky-500" /> Included 8-Week Architect Enablement</li>
                <li className="flex items-center gap-2.5"><Check className="w-4 h-4 text-sky-500" /> Model Benchmarking Telemetry Suite</li>
              </ul>
            </div>
            <button 
              onClick={onOpenBooking}
              className="w-full py-3.5 rounded-full bg-sky-600 text-white font-bold text-xs hover:bg-sky-500 shadow-lg shadow-sky-500/25 transition-all text-center"
            >
              Request Architect License
            </button>
          </motion.div>

          {/* Tier 3: Founding Partner Enterprise */}
          <motion.div 
            whileHover={{ y: -6 }}
            className="p-8 rounded-3xl bg-stone-50 dark:bg-zinc-900/60 border border-stone-200 dark:border-zinc-800 flex flex-col justify-between"
          >
            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400 mb-2">Tier 3 • Enterprise Partner</div>
              <h3 className="text-2xl font-bold mb-2 flex items-center gap-2">
                <span>White-Label Enterprise</span>
                <Sparkles className="w-4 h-4 text-amber-500" />
              </h3>
              <p className="text-sm text-stone-600 dark:text-zinc-400 mb-6">Unlimited white-label SaaS software license with dedicated Architect-in-Residence onboarding.</p>
              
              <div className="mb-6">
                <span className="text-4xl font-extrabold">Custom</span>
                <span className="text-xs text-stone-500 dark:text-zinc-500 ml-2">/ enterprise SaaS license</span>
              </div>

              <ul className="space-y-3 text-xs text-stone-700 dark:text-zinc-300 mb-8">
                <li className="flex items-center gap-2.5"><Check className="w-4 h-4 text-amber-500" /> 100% White-Label Platform & Custom Domain</li>
                <li className="flex items-center gap-2.5"><Check className="w-4 h-4 text-amber-500" /> Embedded Principal AI Architect (90 Days)</li>
                <li className="flex items-center gap-2.5"><Check className="w-4 h-4 text-amber-500" /> All Platform Modules & Tracks Included</li>
                <li className="flex items-center gap-2.5"><Check className="w-4 h-4 text-amber-500" /> Audited EBITDA Dashboard & SLA Support</li>
              </ul>
            </div>
            <button 
              onClick={onOpenBooking}
              className="w-full py-3 rounded-full bg-stone-900 dark:bg-white text-white dark:text-stone-900 font-bold text-xs hover:opacity-90 transition-all text-center"
            >
              Apply for Enterprise License (4 Left)
            </button>
          </motion.div>

        </div>
      </div>
    </section>
  );
};
