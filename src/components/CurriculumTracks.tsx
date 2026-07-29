import React, { useState } from 'react';
import { CurriculumTrackData } from '../types';

interface CurriculumTracksProps {
  onOpenBooking: () => void;
}

const trackDataMap: Record<string, CurriculumTrackData> = {
  exec: {
    id: 'exec',
    badge: '4-Week Intensive • Executive Hybrid Masterclass',
    title: 'Executive Suite AI Vision & Governance Track',
    desc: 'Tailored specifically for CEOs, CTOs, CFOs, and VPs. Gain the strategic clarity to lead your enterprise AI mandate, allocate capital with precision, and enforce rigorous security standards.',
    modules: [
      { num: '01', title: 'Strategic AI Opportunity & Use-Case Mapping', time: 'Week 1' },
      { num: '02', title: 'Enterprise Security, Compliance & SOC2', time: 'Week 2' },
      { num: '03', title: 'Evaluating AI Vendors vs Building In-House', time: 'Week 3' },
      { num: '04', title: 'Executive AI Roadmap & Board Pitch', time: 'Week 4' }
    ]
  },
  eng: {
    id: 'eng',
    badge: '8-Week Deep Dive • Engineering Architect Certification',
    title: 'Autonomous Agent & Multi-Agent Architecture Track',
    desc: 'For CTOs, Principal Engineers, and Tech Leads. Build production RAG pipelines, fine-tuned domain models, vector search, and autonomous multi-agent systems using LangChain and AutoGen.',
    modules: [
      { num: '01', title: 'Enterprise RAG & Hybrid Vector Search', time: 'Weeks 1-2' },
      { num: '02', title: 'Multi-Agent Systems & Tool Calling', time: 'Weeks 3-4' },
      { num: '03', title: 'Private Model Fine-Tuning & Quantization', time: 'Weeks 5-6' },
      { num: '04', title: 'VPC Deployment, Latency & Guardrails', time: 'Weeks 7-8' }
    ]
  },
  ops: {
    id: 'ops',
    badge: '6-Week Program • Operations & Product Lead Certification',
    title: 'Enterprise AI Operations & Change Management Track',
    desc: 'For VP Ops, Product Managers, and Process Leads. Transform operational workflows, automate cross-departmental bottlenecks, and drive 95%+ employee adoption.',
    modules: [
      { num: '01', title: 'Process Automation & Workflow Audit', time: 'Weeks 1-2' },
      { num: '02', title: 'Building Custom Internal AI Assistants', time: 'Weeks 3-4' },
      { num: '03', title: 'Employee Upskilling & SOP Playbooks', time: 'Week 5' },
      { num: '04', title: 'Real-Time ROI & Performance Dashboards', time: 'Week 6' }
    ]
  }
};

export const CurriculumTracks: React.FC<CurriculumTracksProps> = ({ onOpenBooking }) => {
  const [activeTab, setActiveTab] = useState<string>('exec');
  const currentData = trackDataMap[activeTab];

  return (
    <section id="tracks" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-sky-500/10 border border-sky-500/20 text-sky-600 dark:text-sky-400 text-xs font-semibold uppercase tracking-wider mb-4">
            Curriculum Tracks
          </div>
          <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight mb-4">
            Tailored Enablement Pathways for <span className="font-serif italic font-normal">Your Key Leaders</span>
          </h2>
          <p className="text-stone-600 dark:text-zinc-400 text-base md:text-lg">
            Select a track below to review module structures, duration, and strategic outcomes.
          </p>
        </div>

        {/* Tab Switcher Buttons */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          <button 
            onClick={() => setActiveTab('exec')}
            className={`px-6 py-3 rounded-full text-sm font-semibold transition-all ${
              activeTab === 'exec' 
                ? 'bg-sky-600 text-white shadow-md shadow-sky-500/20' 
                : 'bg-stone-200/60 dark:bg-zinc-800/60 text-stone-600 dark:text-zinc-400 hover:bg-stone-300 dark:hover:bg-zinc-700'
            }`}
          >
            Executive Suite & Board
          </button>
          <button 
            onClick={() => setActiveTab('eng')}
            className={`px-6 py-3 rounded-full text-sm font-semibold transition-all ${
              activeTab === 'eng' 
                ? 'bg-sky-600 text-white shadow-md shadow-sky-500/20' 
                : 'bg-stone-200/60 dark:bg-zinc-800/60 text-stone-600 dark:text-zinc-400 hover:bg-stone-300 dark:hover:bg-zinc-700'
            }`}
          >
            AI Engineers & Architects
          </button>
          <button 
            onClick={() => setActiveTab('ops')}
            className={`px-6 py-3 rounded-full text-sm font-semibold transition-all ${
              activeTab === 'ops' 
                ? 'bg-sky-600 text-white shadow-md shadow-sky-500/20' 
                : 'bg-stone-200/60 dark:bg-zinc-800/60 text-stone-600 dark:text-zinc-400 hover:bg-stone-300 dark:hover:bg-zinc-700'
            }`}
          >
            Product & Operations Leads
          </button>
        </div>

        {/* Content Display Card */}
        <div className="p-8 md:p-12 rounded-3xl bg-white dark:bg-zinc-900 border border-stone-200 dark:border-zinc-800 shadow-xl grid grid-cols-1 md:grid-cols-12 gap-8 items-center text-left">
          <div className="md:col-span-7 space-y-4">
            <div className="text-xs font-extrabold uppercase tracking-wider text-sky-600 dark:text-sky-400">
              {currentData.badge}
            </div>
            <h3 className="text-2xl md:text-3xl font-extrabold">{currentData.title}</h3>
            <p className="text-stone-600 dark:text-zinc-400 text-sm md:text-base leading-relaxed">
              {currentData.desc}
            </p>
            <div className="pt-4">
              <button 
                onClick={onOpenBooking}
                className="px-6 py-3 rounded-full bg-sky-600 text-white text-xs font-bold hover:bg-sky-500 transition-all shadow-md"
              >
                Request Full Track Syllabus
              </button>
            </div>
          </div>

          <div className="md:col-span-5 space-y-3">
            {currentData.modules.map(mod => (
              <div key={mod.num} className="p-4 rounded-2xl bg-stone-50 dark:bg-zinc-900/60 border border-stone-200/70 dark:border-zinc-800/70 flex items-center justify-between text-xs">
                <div className="flex items-center gap-3">
                  <span className="font-extrabold text-sky-600 dark:text-sky-400">{mod.num}</span>
                  <span className="font-semibold text-stone-800 dark:text-zinc-200">{mod.title}</span>
                </div>
                <span className="text-stone-500 dark:text-zinc-500 font-medium shrink-0 ml-2">{mod.time}</span>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};
