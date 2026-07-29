import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, Mail, Phone, Globe, Cpu, Anchor, Award, Linkedin, Calendar } from 'lucide-react';
import { GlowingCard } from './GlowingCard';

export const FounderSection: React.FC = () => {
  const calendlyUrl = "https://calendly.com/thomasg208/30min?month=2026-05";
  const linkedinUrl = "https://www.linkedin.com/in/thomas-gaye/";

  return (
    <section id="leadership" className="py-24 relative overflow-hidden bg-stone-100/40 dark:bg-zinc-900/40 border-y border-stone-200 dark:border-zinc-800">
      {/* Ambient background glow */}
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-96 h-96 bg-sky-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-sky-500/10 border border-sky-500/20 text-sky-600 dark:text-sky-400 text-xs font-bold uppercase tracking-wider mb-4">
            S&G AI Lab • Founder & Leadership
          </div>
          <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight mb-4">
            Built by <span className="font-serif italic font-normal">Veteran AI Systems Engineers</span>
          </h2>
          <p className="text-stone-600 dark:text-zinc-400 text-base md:text-lg">
            S&G AI Lab is an early-stage deep tech startup engineering turnkey white-label AI Academy platforms and spatial intelligence systems for modern enterprises.
          </p>
        </div>

        {/* Founder Card */}
        <div className="max-w-4xl mx-auto">
          <GlowingCard className="p-8 md:p-12">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center text-left">
              
              {/* Profile Image & Avatar */}
              <div className="md:col-span-4 text-center md:text-left space-y-4">
                <div className="relative inline-block">
                  <div className="w-36 h-36 md:w-40 md:h-40 rounded-3xl bg-gradient-to-tr from-sky-500 via-blue-600 to-indigo-600 p-1 shadow-2xl mx-auto md:mx-0 overflow-hidden">
                    <img 
                      src="/thomas-gaye.png" 
                      alt="Thomas Gaye - Founder, CEO & Technical Lead" 
                      className="w-full h-full object-cover rounded-[22px] hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <span className="absolute -bottom-2 right-0 md:-right-2 px-3 py-1 rounded-full bg-sky-500 text-stone-950 text-[10px] font-extrabold uppercase shadow-lg flex items-center gap-1 z-10">
                    <Anchor className="w-3 h-3" /> US Navy Vet
                  </span>
                </div>

                <div>
                  <h3 className="text-2xl font-bold text-stone-900 dark:text-white flex items-center justify-center md:justify-start gap-2">
                    <span>Thomas Gaye</span>
                    <a 
                      href={linkedinUrl}
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="text-sky-500 hover:text-sky-400 transition-colors"
                      title="View LinkedIn Profile"
                    >
                      <Linkedin className="w-5 h-5" />
                    </a>
                  </h3>
                  <div className="text-xs font-semibold text-sky-600 dark:text-sky-400 mt-0.5">
                    Co-Founder, CEO & Technical Lead
                  </div>
                  <div className="text-[11px] font-mono text-stone-500 dark:text-zinc-400 mt-1">
                    S&G AI Lab • Wingman Co-Founder
                  </div>
                </div>

                <div className="pt-1">
                  <a
                    href={calendlyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-2.5 px-4 rounded-full bg-sky-600 hover:bg-sky-500 text-white font-bold text-xs flex items-center justify-center gap-2 shadow-md shadow-sky-500/20 transition-all hover:scale-105"
                  >
                    <Calendar className="w-4 h-4" />
                    <span>Book 30-Min Call with Thomas</span>
                  </a>
                </div>
              </div>

              {/* Bio & Track Record */}
              <div className="md:col-span-8 space-y-6">
                <p className="text-stone-700 dark:text-zinc-300 text-sm md:text-base leading-relaxed">
                  Co-Founder of <strong>Wingman</strong> and <strong>S&G AI Lab</strong>. Thomas Gaye is a U.S. Navy Veteran and Software Engineer trained through intensive software engineering bootcamps. Having personally architected <strong>over 300+ enterprise software applications, digital twins, and AI microservices</strong>, he leads the technical execution of the Wingman Spatial Intelligence Platform and White-Label AI SaaS Infrastructure.
                </p>

                <div className="grid grid-cols-2 gap-3 pt-2">
                  <div className="p-3.5 rounded-2xl bg-stone-50 dark:bg-zinc-800/60 border border-stone-200/60 dark:border-zinc-700/60 flex items-center gap-3">
                    <Award className="w-5 h-5 text-sky-500 shrink-0" />
                    <div>
                      <div className="text-xs font-bold">U.S. Navy Veteran</div>
                      <div className="text-[10px] text-stone-500">Mission-Critical Systems</div>
                    </div>
                  </div>
                  <div className="p-3.5 rounded-2xl bg-stone-50 dark:bg-zinc-800/60 border border-stone-200/60 dark:border-zinc-700/60 flex items-center gap-3">
                    <Cpu className="w-5 h-5 text-sky-500 shrink-0" />
                    <div>
                      <div className="text-xs font-bold">Wingman Platform</div>
                      <div className="text-[10px] text-stone-500">Spatial AI Architect</div>
                    </div>
                  </div>
                </div>

                {/* Direct Contact Info Row */}
                <div className="pt-4 border-t border-stone-200 dark:border-zinc-800 flex flex-wrap items-center gap-6 text-xs text-stone-600 dark:text-zinc-400 font-medium">
                  <a href="mailto:ailab@sgagilab.com" className="flex items-center gap-2 hover:text-sky-500 transition-colors">
                    <Mail className="w-4 h-4 text-sky-500" />
                    <span>ailab@sgagilab.com</span>
                  </a>
                  <a href="tel:8446076239" className="flex items-center gap-2 hover:text-sky-500 transition-colors">
                    <Phone className="w-4 h-4 text-sky-500" />
                    <span>(844) 607-6239</span>
                  </a>
                  <a href="https://academy.sgagilab.com" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-sky-500 transition-colors">
                    <Globe className="w-4 h-4 text-sky-500" />
                    <span>academy.sgagilab.com</span>
                  </a>
                  <a href={linkedinUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-sky-500 transition-colors">
                    <Linkedin className="w-4 h-4 text-sky-500" />
                    <span>LinkedIn Profile</span>
                  </a>
                </div>
              </div>

            </div>
          </GlowingCard>
        </div>

      </div>
    </section>
  );
};
