import React from 'react';
import { Building2, GraduationCap, ShieldCheck, Users, Briefcase, Cpu } from 'lucide-react';

export const WhoWeHelp: React.FC = () => {
  const audiences = [
    { title: 'Government Contractors & Defense Integrators', desc: 'Accelerate DoD contract deliverables with rapid, sub-licensable AI software modules in under 30 days.' },
    { title: 'Workforce Development Organizations', desc: 'Deploy branded upskilling portals to train regional workforces in high-demand AI skills.' },
    { title: 'Universities & Higher Education Institutions', desc: 'Launch turnkey executive AI certificate programs under your university brand without building tech from scratch.' },
    { title: 'Corporate Learning & Development Teams', desc: 'Provide governed, enterprise-wide AI literacy across business units with private VPC data protection.' },
    { title: 'Consulting & Advisory Firms', desc: 'Expand your service portfolio by licensing a branded AI platform to your corporate clients.' },
    { title: 'Technology & Enterprise Solution Partners', desc: 'Bundle customized AI sandboxes and knowledge tools directly into your software offerings.' }
  ];

  return (
    <section className="py-24 relative bg-stone-50 dark:bg-zinc-950">
      <div className="max-w-7xl mx-auto px-6 text-center">
        
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-sky-500/10 border border-sky-500/20 text-sky-600 dark:text-sky-400 text-xs font-semibold uppercase tracking-wider mb-4">
          Target Audiences & Market Fit
        </div>

        <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight mb-4">
          Who We <span className="gradient-text font-sans">Empower & Help</span>
        </h2>
        
        <p className="text-stone-600 dark:text-zinc-400 max-w-2xl mx-auto mb-16 text-base md:text-lg">
          Tailored white-label platform enablement designed for organizations leading AI transformation.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left max-w-6xl mx-auto">
          {audiences.map((aud, idx) => (
            <div 
              key={idx}
              className="p-8 rounded-3xl bg-white dark:bg-zinc-900 border border-stone-200 dark:border-zinc-800 shadow-lg flex flex-col justify-between hover:border-sky-500/50 transition-all"
            >
              <div>
                <h3 className="font-bold text-lg text-stone-900 dark:text-white mb-3">
                  {aud.title}
                </h3>
                <p className="text-xs text-stone-600 dark:text-zinc-400 leading-relaxed">
                  {aud.desc}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
