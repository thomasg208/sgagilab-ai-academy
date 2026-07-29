import React from 'react';
import { ArrowRight, Calendar, Search, Palette, Settings, Rocket, ShieldCheck } from 'lucide-react';

export const HowWeWorkTimeline: React.FC = () => {
  const steps = [
    { num: '01', title: 'Schedule Executive Demo', desc: 'Briefing session to align on organizational AI goals, domain setup, and technical scope.' },
    { num: '02', title: 'Platform & Tech Review', desc: 'Architecture review of your data pipelines, cloud VPC preference, and security requirements.' },
    { num: '03', title: 'Brand Customization', desc: 'Upload your corporate logo, custom color palette, and configure your domain (academy.yourcompany.com).' },
    { num: '04', title: 'Content & Configuration', desc: 'Enable built-in executive masterclasses, fine-tune AI knowledge bases, and configure student seats.' },
    { num: '05', title: 'Turnkey Launch', desc: 'Go live under your brand in under 30 days with full student & manager administrative controls.' },
    { num: '06', title: 'Ongoing Enablement & Support', desc: 'Continuous platform updates, model benchmarking telemetry, and architect support.' }
  ];

  return (
    <section className="py-24 bg-stone-100/70 dark:bg-zinc-900/60 border-y border-stone-200 dark:border-zinc-800">
      <div className="max-w-7xl mx-auto px-6 text-center">
        
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-sky-500/10 border border-sky-500/20 text-sky-600 dark:text-sky-400 text-xs font-semibold uppercase tracking-wider mb-4">
          Streamlined Engagement Process
        </div>

        <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight mb-4">
          How We Work: <span className="font-serif italic font-normal">Step-by-Step Deployment</span>
        </h2>
        
        <p className="text-stone-600 dark:text-zinc-400 max-w-2xl mx-auto mb-16 text-base md:text-lg">
          A predictable, 6-step timeline designed to reduce friction and eliminate implementation uncertainty.
        </p>

        {/* Timeline Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-4 text-left max-w-7xl mx-auto">
          {steps.map((s, idx) => (
            <div 
              key={idx}
              className="p-6 rounded-2xl bg-white dark:bg-zinc-900 border border-stone-200 dark:border-zinc-800 shadow-md flex flex-col justify-between relative group"
            >
              <div>
                <div className="text-2xl font-black text-sky-600 dark:text-sky-400 mb-3 font-mono">
                  {s.num}
                </div>
                <h3 className="font-bold text-sm text-stone-900 dark:text-white mb-2 group-hover:text-sky-500 transition-colors">
                  {s.title}
                </h3>
                <p className="text-[11px] text-stone-600 dark:text-zinc-400 leading-relaxed">
                  {s.desc}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
