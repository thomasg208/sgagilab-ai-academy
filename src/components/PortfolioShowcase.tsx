import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Building2, 
  ShieldCheck, 
  Activity, 
  Plane, 
  Cpu, 
  TrendingUp, 
  Layers, 
  ExternalLink,
  ArrowRight,
  Sparkles
} from 'lucide-react';

interface PortfolioItem {
  id: string;
  name: string;
  category: 'Healthcare' | 'Defense' | 'Fintech' | 'Geospatial' | 'AI & Robotics' | 'Infrastructure';
  description: string;
  badge: string;
  createdDate: string;
}

const portfolioData: PortfolioItem[] = [
  {
    id: '1',
    name: 'Wingman Hospital Intelligence Layer',
    category: 'Healthcare',
    description: 'Cinematic hospital AI OS featuring real-time patient flow, live beds floor map, ICU vitals predictions & interactive Gemini voice copilot.',
    badge: 'Enterprise Healthcare',
    createdDate: 'Jul 2026'
  },
  {
    id: '2',
    name: 'NeuroShield Defense Digital Twin',
    category: 'Defense',
    description: 'Next-generation autonomous defense & critical infrastructure resilience dashboard powered by Azure Digital Twins and AI agents.',
    badge: 'Defense & Aerospace',
    createdDate: 'Mar 2026'
  },
  {
    id: '3',
    name: 'Wingman Intelligence Command',
    category: 'Geospatial',
    description: 'Spatial Intelligence Command Center for monitoring global activity, regional heatmaps, and live multimodal AI telemetry streams.',
    badge: 'Spatial AI',
    createdDate: 'Jul 2026'
  },
  {
    id: '4',
    name: 'Frontier Global Luxury AI OS',
    category: 'Fintech',
    description: 'Luxury asset, access & lifestyle operating system with AI intelligence for ultra-luxury real estate, yachts, jets & investment assets.',
    badge: 'Fintech & Asset Mgmt',
    createdDate: 'Jun 2026'
  },
  {
    id: '5',
    name: 'Wingman FlightLine AI',
    category: 'Defense',
    description: 'Spatial AI Aviation Command Platform featuring digital twin visualizations, geospatial predictive maintenance & computer vision.',
    badge: 'Aviation & Defense',
    createdDate: 'Jul 2026'
  },
  {
    id: '6',
    name: 'Maverick Veteran Intelligence Platform',
    category: 'AI & Robotics',
    description: 'AI-powered operating system for veteran outcomes, integrating document intelligence, strategic benefits analysis & real-time support.',
    badge: 'Public Sector AI',
    createdDate: 'Jul 2026'
  },
  {
    id: '7',
    name: 'Wingman Solar Ops',
    category: 'Infrastructure',
    description: 'AI-powered field safety, operational intelligence & workforce coordination system for utility-scale solar construction & ops.',
    badge: 'Clean Energy Ops',
    createdDate: 'Jul 2026'
  },
  {
    id: '8',
    name: 'AETHERIS Engineering Academy',
    category: 'AI & Robotics',
    description: 'High-fidelity routing & instructional authority for NASA Systems Engineering and Zero-Trust Architecture enablement.',
    badge: 'NASA Systems Eng',
    createdDate: 'Feb 2026'
  },
  {
    id: '9',
    name: 'Wingman Sports Intelligence',
    category: 'AI & Robotics',
    description: 'World Cup 2026 sovereign platform powered by Wingman Intelligent Concierge, featuring high-fidelity simulations & stadium analytics.',
    badge: 'Sports Analytics',
    createdDate: 'Jun 2026'
  },
  {
    id: '10',
    name: 'AquaHorizon™ National Digital Twin',
    category: 'Geospatial',
    description: 'National-scale decision intelligence platform & digital twin with human-centric situational awareness & telemetry maps.',
    badge: 'National Infrastructure',
    createdDate: 'Jun 2026'
  },
  {
    id: '11',
    name: 'LIB Drop Trust Platform',
    category: 'Fintech',
    description: 'Liberia premium escrow & transaction platform for verified QR delivery, funds release, and fraud prevention.',
    badge: 'Escrow & Payments',
    createdDate: 'Jul 2026'
  },
  {
    id: '12',
    name: 'NeuroStrike EEG Agent OS',
    category: 'AI & Robotics',
    description: 'Brainwave-powered agent operating system with real-time EEG visualization & neural command interface for autonomous AI agents.',
    badge: 'Neural Interface',
    createdDate: 'Jun 2026'
  }
];

interface PortfolioShowcaseProps {
  onOpenBooking: () => void;
}

export const PortfolioShowcase: React.FC<PortfolioShowcaseProps> = ({ onOpenBooking }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const categories = ['All', 'Healthcare', 'Defense', 'Fintech', 'Geospatial', 'AI & Robotics', 'Infrastructure'];

  const filteredItems = selectedCategory === 'All' 
    ? portfolioData 
    : portfolioData.filter(item => item.category === selectedCategory);

  return (
    <section id="portfolio" className="py-24 relative bg-stone-900 text-white overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[500px] bg-sky-600/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Header Badge & Counter */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-sky-500/10 border border-sky-400/30 text-sky-400 text-xs font-semibold uppercase tracking-wider mb-4">
            <Sparkles className="w-3.5 h-3.5 text-sky-400" />
            S&G AI Lab Ecosystem • 320+ Proprietary SaaS Applications
          </div>
          <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight mb-4">
            Explore Our <span className="gradient-text">320+ White-Label SaaS Portfolio</span>
          </h2>
          <p className="text-zinc-400 text-base md:text-lg">
            Beyond our White-Label AI Academy, S&G AI Lab has architected over 320+ enterprise-grade SaaS microservices, digital twins, and autonomous agent frameworks ready for acquisition & custom re-branding.
          </p>
        </div>

        {/* Filter Categories */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-full text-xs font-bold transition-all ${
                selectedCategory === cat 
                  ? 'bg-sky-500 text-stone-950 shadow-lg shadow-sky-500/30' 
                  : 'bg-zinc-800/80 text-zinc-400 hover:text-white hover:bg-zinc-700'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Portfolio Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          {filteredItems.map((item) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              whileHover={{ y: -6 }}
              className="p-6 rounded-2xl bg-zinc-950/80 border border-zinc-800/80 hover:border-sky-500/50 shadow-xl flex flex-col justify-between transition-all group"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className="px-3 py-1 rounded-full bg-sky-500/10 text-sky-400 text-[10px] font-mono font-bold uppercase border border-sky-500/20">
                    {item.badge}
                  </span>
                  <span className="text-[10px] text-zinc-500 font-mono">{item.createdDate}</span>
                </div>
                <h3 className="text-lg font-bold text-white mb-2 group-hover:text-sky-400 transition-colors">
                  {item.name}
                </h3>
                <p className="text-xs text-zinc-400 leading-relaxed mb-6">
                  {item.description}
                </p>
              </div>

              <button
                onClick={onOpenBooking}
                className="w-full py-2.5 rounded-xl bg-zinc-900 group-hover:bg-sky-600 text-zinc-300 group-hover:text-white font-bold text-xs flex items-center justify-center gap-2 transition-all border border-zinc-800 group-hover:border-sky-500"
              >
                <span>Inquire for White-Label License</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </motion.div>
          ))}
        </div>

        {/* Portfolio Stats Banner */}
        <div className="p-8 rounded-3xl bg-gradient-to-r from-sky-950/80 via-zinc-950 to-indigo-950/80 border border-sky-500/30 flex flex-col md:flex-row items-center justify-between gap-6 text-left">
          <div className="space-y-1">
            <div className="text-xl font-bold text-white flex items-center gap-2">
              <Layers className="w-5 h-5 text-sky-400" />
              <span>Have a specific enterprise software requirement?</span>
            </div>
            <p className="text-xs text-zinc-400 max-w-xl">
              Access our complete 320+ application catalog spanning healthcare telemetry, aerospace, spatial defense, autonomous AI agents, and fintech microservices.
            </p>
          </div>
          <button
            onClick={onOpenBooking}
            className="px-6 py-3 rounded-full bg-sky-500 hover:bg-sky-400 text-stone-950 font-extrabold text-xs shrink-0 flex items-center gap-2 shadow-lg shadow-sky-500/20 transition-all"
          >
            <span>Request Complete 320+ Catalog Briefing</span>
            <ExternalLink className="w-4 h-4" />
          </button>
        </div>

      </div>
    </section>
  );
};
