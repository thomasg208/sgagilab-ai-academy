import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { GlowingCard } from './GlowingCard';
import { AnimatedCounter } from './AnimatedCounter';
import { ArrowRight, Calculator } from 'lucide-react';

interface EbitdaCalculatorProps {
  onOpenBooking: () => void;
}

export const EbitdaCalculator: React.FC<EbitdaCalculatorProps> = ({ onOpenBooking }) => {
  const [teamSize, setTeamSize] = useState<number>(150);
  const [avgCost, setAvgCost] = useState<number>(110000);
  const [efficiency, setEfficiency] = useState<number>(25);

  // Math Calculations
  const totalPayroll = teamSize * avgCost;
  const netSavings = Math.round(totalPayroll * (efficiency / 100) * 0.25);
  const totalHoursSaved = Math.round(teamSize * 2000 * (efficiency / 100) * 0.2);
  const paybackDays = Math.max(14, Math.round(90 - (efficiency * 1.2)));

  return (
    <section id="roi-calculator" className="py-24 relative overflow-hidden">
      {/* Background Ambient Glow */}
      <div className="absolute top-1/2 right-10 -translate-y-1/2 w-96 h-96 bg-sky-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <GlowingCard className="p-8 md:p-14">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-center">
            
            {/* Sliders Form */}
            <div className="md:col-span-6 space-y-8 text-left">
              <div>
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-sky-500/10 text-sky-600 dark:text-sky-400 text-xs font-semibold uppercase mb-3">
                  <Calculator className="w-3.5 h-3.5" /> Audited ROI Estimator
                </div>
                <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight mb-3">
                  Project Your <span className="font-serif italic font-normal">EBITDA Expansion</span>
                </h2>
                <p className="text-sm text-stone-600 dark:text-zinc-400">
                  Adjust your organization's parameters to estimate annual operational efficiency gains and financial returns.
                </p>
              </div>

              {/* Slider 1 */}
              <div className="space-y-2">
                <div className="flex justify-between text-xs font-semibold">
                  <span>Knowledge Workforce (FTEs):</span>
                  <span className="text-sky-600 dark:text-sky-400 font-bold">{teamSize} Employees</span>
                </div>
                <input 
                  type="range" 
                  min="10" 
                  max="1000" 
                  step="10"
                  value={teamSize}
                  onChange={(e) => setTeamSize(Number(e.target.value))}
                  className="w-full h-2 bg-stone-200 dark:bg-zinc-800 rounded-lg appearance-none cursor-pointer accent-sky-500 transition-all"
                />
              </div>

              {/* Slider 2 */}
              <div className="space-y-2">
                <div className="flex justify-between text-xs font-semibold">
                  <span>Average Annual FTE Compensation:</span>
                  <span className="text-sky-600 dark:text-sky-400 font-bold">${avgCost.toLocaleString()} / yr</span>
                </div>
                <input 
                  type="range" 
                  min="50000" 
                  max="250000" 
                  step="5000"
                  value={avgCost}
                  onChange={(e) => setAvgCost(Number(e.target.value))}
                  className="w-full h-2 bg-stone-200 dark:bg-zinc-800 rounded-lg appearance-none cursor-pointer accent-sky-500 transition-all"
                />
              </div>

              {/* Slider 3 */}
              <div className="space-y-2">
                <div className="flex justify-between text-xs font-semibold">
                  <span>Target Operational Productivity Gain:</span>
                  <span className="text-sky-600 dark:text-sky-400 font-bold">{efficiency}% Efficiency</span>
                </div>
                <input 
                  type="range" 
                  min="10" 
                  max="50" 
                  step="5"
                  value={efficiency}
                  onChange={(e) => setEfficiency(Number(e.target.value))}
                  className="w-full h-2 bg-stone-200 dark:bg-zinc-800 rounded-lg appearance-none cursor-pointer accent-sky-500 transition-all"
                />
              </div>
            </div>

            {/* Display Output Card with Upward Counting Numbers */}
            <div className="md:col-span-6 p-8 md:p-10 rounded-3xl bg-stone-100/70 dark:bg-zinc-800/60 border border-stone-200 dark:border-zinc-700/80 text-center space-y-6 shadow-inner">
              <div className="text-xs font-bold uppercase tracking-wider text-stone-500 dark:text-zinc-400">
                Projected Net EBITDA Value Realized
              </div>

              <div className="text-5xl md:text-6xl font-extrabold text-sky-600 dark:text-sky-400 font-sans tracking-tight">
                <AnimatedCounter key={netSavings} value={netSavings} prefix="$" duration={1.2} />
              </div>

              <div className="text-xs text-stone-500 dark:text-zinc-400 font-medium">
                Annual operational capacity value recovered
              </div>

              <div className="grid grid-cols-2 gap-4 pt-4 border-t border-stone-200 dark:border-zinc-700">
                <div>
                  <div className="text-2xl font-bold text-stone-900 dark:text-white">
                    <AnimatedCounter key={totalHoursSaved} value={totalHoursSaved} suffix=" hrs" duration={1.2} />
                  </div>
                  <div className="text-[11px] text-stone-500 dark:text-zinc-400">FTE Capacity Recovered</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-emerald-500">
                    <AnimatedCounter key={paybackDays} value={paybackDays} suffix=" Days" duration={1.0} />
                  </div>
                  <div className="text-[11px] text-stone-500 dark:text-zinc-400">Payback Horizon</div>
                </div>
              </div>

              <motion.button 
                whileHover={{ y: -3, scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={onOpenBooking}
                className="w-full py-4 rounded-full bg-gradient-to-r from-sky-600 to-blue-600 text-white font-bold text-xs hover:shadow-[0_0_25px_rgba(56,189,248,0.4)] transition-all flex items-center justify-center gap-2"
              >
                <span>Request Custom Enterprise ROI Report</span>
                <ArrowRight className="w-4 h-4" />
              </motion.button>
            </div>

          </div>
        </GlowingCard>
      </div>
    </section>
  );
};
