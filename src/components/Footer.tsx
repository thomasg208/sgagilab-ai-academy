import React from 'react';
import { ArrowRight, Mail, Phone, Globe, ShieldCheck } from 'lucide-react';

interface FooterProps {
  onOpenBooking: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenBooking }) => {
  return (
    <footer className="pt-20 pb-12 border-t border-stone-200 dark:border-zinc-800 bg-stone-100/70 dark:bg-zinc-900/60 text-left text-xs text-stone-500 dark:text-zinc-400">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Banner CTA */}
        <div className="p-10 md:p-14 rounded-3xl bg-gradient-to-r from-sky-900 via-blue-950 to-indigo-950 text-white text-center mb-16 shadow-2xl relative overflow-hidden">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-sky-500/20 border border-sky-400/30 text-sky-300 text-xs font-bold uppercase tracking-wider mb-4">
            Turnkey White-Label Licensing
          </div>
          <h2 className="text-3xl md:text-5xl font-extrabold mb-4 font-sans max-w-3xl mx-auto">
            Launch Your Own AI Academy under <span className="font-serif italic font-normal text-sky-300">Your Own Brand</span>
          </h2>
          <p className="text-sky-100 max-w-xl mx-auto mb-8 text-sm md:text-base">
            Schedule a 30-minute strategic white-label consultation with S&G AI Lab leadership to review platform licensing terms.
          </p>
          <button 
            onClick={onOpenBooking}
            className="px-8 py-4 rounded-full bg-white text-stone-950 font-bold text-sm hover:bg-sky-50 transition-all inline-flex items-center gap-2 shadow-lg hover:scale-105"
          >
            <span>Request White-Label Partner Briefing</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-16">
          
          {/* Brand Info */}
          <div className="space-y-4">
            <a href="#" className="flex items-center gap-3 text-lg font-extrabold tracking-tight text-stone-900 dark:text-white">
              <div className="w-9 h-9 rounded-xl bg-sky-600 text-white font-black flex items-center justify-center text-xs shadow-md">
                S&G
              </div>
              <div className="flex flex-col">
                <span>S&G AI ACADEMY</span>
                <span className="text-[10px] font-mono text-sky-500 font-semibold">BY S&G AI LAB</span>
              </div>
            </a>
            <p className="text-xs leading-relaxed max-w-xs text-stone-600 dark:text-zinc-400">
              <strong>S&G AI Lab · Early-Stage Deep Tech Startup</strong><br />
              Developing spatial intelligence platforms & white-label AI Academy infrastructure.
            </p>
            <div className="pt-1 space-y-1.5 font-medium text-[11px]">
              <div><a href="mailto:ailab@sgagilab.com" className="hover:text-sky-500 flex items-center gap-2"><Mail className="w-3.5 h-3.5 text-sky-500" /> ailab@sgagilab.com</a></div>
              <div><a href="tel:8446076239" className="hover:text-sky-500 flex items-center gap-2"><Phone className="w-3.5 h-3.5 text-sky-500" /> (844) 607-6239</a></div>
              <div><a href="https://academy.sgagilab.com" target="_blank" rel="noopener noreferrer" className="hover:text-sky-500 flex items-center gap-2"><Globe className="w-3.5 h-3.5 text-sky-500" /> academy.sgagilab.com</a></div>
            </div>
          </div>

          {/* White-Label Offerings */}
          <div>
            <h4 className="font-bold text-stone-900 dark:text-white mb-3 uppercase tracking-wider text-[11px]">White-Label Solutions</h4>
            <ul className="space-y-2">
              <li><a href="#whitelabel" className="hover:text-stone-900 dark:hover:text-white">Turnkey Academy Platform</a></li>
              <li><a href="#tracks" className="hover:text-stone-900 dark:hover:text-white">Pre-Built Executive Curriculum</a></li>
              <li><a href="#tracks" className="hover:text-stone-900 dark:hover:text-white">Agentic & RAG Student Labs</a></li>
              <li><a href="#pricing" className="hover:text-stone-900 dark:hover:text-white">Agency & Enterprise Licensing</a></li>
            </ul>
          </div>

          {/* Leadership & Ecosystem */}
          <div>
            <h4 className="font-bold text-stone-900 dark:text-white mb-3 uppercase tracking-wider text-[11px]">Leadership & Tech</h4>
            <ul className="space-y-2">
              <li><a href="#leadership" className="hover:text-stone-900 dark:hover:text-white">Thomas Gaye, Founder & CEO</a></li>
              <li><a href="#leadership" className="hover:text-stone-900 dark:hover:text-white">U.S. Navy Veteran Leadership</a></li>
              <li><a href="#leadership" className="hover:text-stone-900 dark:hover:text-white">Wingman Platform Architecture</a></li>
              <li><a href="#roi-calculator" className="hover:text-stone-900 dark:hover:text-white">EBITDA Expansion Calculator</a></li>
            </ul>
          </div>

          {/* Infrastructure Security */}
          <div>
            <h4 className="font-bold text-stone-900 dark:text-white mb-3 uppercase tracking-wider text-[11px]">Platform Infrastructure</h4>
            <ul className="space-y-2">
              <li className="flex items-center gap-1.5"><ShieldCheck className="w-3.5 h-3.5 text-sky-500" /> 100% White-Label Ownership</li>
              <li className="flex items-center gap-1.5"><ShieldCheck className="w-3.5 h-3.5 text-sky-500" /> Custom Domain & SSL</li>
              <li className="flex items-center gap-1.5"><ShieldCheck className="w-3.5 h-3.5 text-sky-500" /> SOC-2 Type II Readiness Support</li>
              <li className="flex items-center gap-1.5"><ShieldCheck className="w-3.5 h-3.5 text-sky-500" /> Zero Data Retention SLA</li>
            </ul>
          </div>

        </div>

        {/* Bottom Copyright & Founder Bar */}
        <div className="pt-8 border-t border-stone-200 dark:border-zinc-800 flex flex-col md:flex-row justify-between items-center gap-4">
          <div>
            © 2026 <strong>S&G AI Lab</strong>. All rights reserved. • <strong>Thomas Gaye</strong>, Founder, CEO & Technical Lead
          </div>
          <div className="flex gap-6">
            <a href="#" className="hover:text-stone-900 dark:hover:text-white">Privacy Policy</a>
            <a href="#" className="hover:text-stone-900 dark:hover:text-white">Terms of Service</a>
            <a href="#" className="hover:text-stone-900 dark:hover:text-white">Licensing Agreement</a>
          </div>
        </div>

      </div>
    </footer>
  );
};
