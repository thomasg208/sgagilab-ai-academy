import React from 'react';
import { motion } from 'framer-motion';
import { Play, Sparkles, Mic, ExternalLink } from 'lucide-react';
import { GlowingCard } from './GlowingCard';

interface VideoShowcaseSectionProps {
  onOpenVideo: (youtubeId: string) => void;
}

export const VideoShowcaseSection: React.FC<VideoShowcaseSectionProps> = ({ onOpenVideo }) => {
  return (
    <section id="platform-demos" className="py-24 relative overflow-hidden bg-stone-100/30 dark:bg-zinc-900/30 border-y border-stone-200 dark:border-zinc-800">
      {/* Background Ambient Glow */}
      <div className="absolute top-1/2 right-1/4 -translate-y-1/2 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10 text-center">
        
        {/* Section Header */}
        <div className="max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-sky-500/10 border border-sky-500/20 text-sky-600 dark:text-sky-400 text-xs font-bold uppercase tracking-wider mb-4">
            <Sparkles className="w-3.5 h-3.5" /> Official Platform Video Demos
          </div>
          <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight mb-4">
            See the Technology <span className="font-serif italic font-normal">In Action</span>
          </h2>
          <p className="text-stone-600 dark:text-zinc-400 text-base md:text-lg">
            Explore live video walkthroughs of S&G AI Lab's flagship white-label platforms: Aetheris AI Academy & PersonalHub Voice Avatar Intelligence.
          </p>
        </div>

        {/* Video Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto text-left">
          
          {/* Video Card 1: Aetheris AI Academy Demo */}
          <GlowingCard className="p-6 md:p-8 flex flex-col justify-between group">
            <div>
              <div className="relative aspect-video rounded-2xl overflow-hidden mb-6 bg-stone-900 border border-stone-200 dark:border-zinc-800 shadow-md">
                <img 
                  src="https://img.youtube.com/vi/F04sfMOOOBs/hqdefault.jpg" 
                  alt="Aetheris AI Academy Platform Demo"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-90 group-hover:opacity-100"
                />
                <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-all flex items-center justify-center">
                  <motion.button
                    whileHover={{ scale: 1.15 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => onOpenVideo('F04sfMOOOBs')}
                    className="w-16 h-16 rounded-full bg-sky-600 text-white flex items-center justify-center shadow-xl shadow-sky-500/40 group-hover:bg-sky-500 transition-colors"
                    aria-label="Play Aetheris AI Academy Demo Video"
                  >
                    <Play className="w-7 h-7 fill-current ml-1" />
                  </motion.button>
                </div>
                <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-black/75 backdrop-blur-md border border-white/20 text-sky-400 text-[10px] font-extrabold uppercase tracking-wider flex items-center gap-1">
                  <Sparkles className="w-3 h-3" /> White-Label AI Academy
                </span>
              </div>

              <h3 className="text-xl font-bold mb-2 text-stone-900 dark:text-white group-hover:text-sky-500 transition-colors">
                What If You Could Own an AI Academy? | Aetheris Academy Demo 🚀
              </h3>
              <p className="text-xs text-stone-600 dark:text-zinc-400 leading-relaxed mb-6">
                Complete platform overview demonstrating how enterprises and agency leaders rebrand, license, and monetize their own AI Academy with turnkey curriculum and RAG labs.
              </p>
            </div>

            <div className="pt-4 border-t border-stone-200 dark:border-zinc-800 flex items-center justify-between">
              <button 
                onClick={() => onOpenVideo('F04sfMOOOBs')}
                className="text-xs font-bold text-sky-600 dark:text-sky-400 hover:underline flex items-center gap-1.5"
              >
                <Play className="w-3.5 h-3.5 fill-current" /> Watch Full Walkthrough (Modal)
              </button>
              <a 
                href="https://youtu.be/F04sfMOOOBs" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-[11px] font-semibold text-stone-500 hover:text-stone-900 dark:hover:text-white flex items-center gap-1 transition-colors"
              >
                <span>YouTube</span> <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </GlowingCard>

          {/* Video Card 2: PersonalHub Voice & Avatar Intelligence */}
          <GlowingCard className="p-6 md:p-8 flex flex-col justify-between group">
            <div>
              <div className="relative aspect-video rounded-2xl overflow-hidden mb-6 bg-stone-900 border border-stone-200 dark:border-zinc-800 shadow-md">
                <img 
                  src="https://img.youtube.com/vi/vzfRGH16yAc/hqdefault.jpg" 
                  alt="PersonalHub AI Platform Demo"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-90 group-hover:opacity-100"
                />
                <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-all flex items-center justify-center">
                  <motion.button
                    whileHover={{ scale: 1.15 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => onOpenVideo('vzfRGH16yAc')}
                    className="w-16 h-16 rounded-full bg-purple-600 text-white flex items-center justify-center shadow-xl shadow-purple-500/40 group-hover:bg-purple-500 transition-colors"
                    aria-label="Play PersonalHub AI Platform Demo Video"
                  >
                    <Play className="w-7 h-7 fill-current ml-1" />
                  </motion.button>
                </div>
                <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-black/75 backdrop-blur-md border border-white/20 text-purple-400 text-[10px] font-extrabold uppercase tracking-wider flex items-center gap-1">
                  <Mic className="w-3 h-3" /> Voice & Avatar AI
                </span>
              </div>

              <h3 className="text-xl font-bold mb-2 text-stone-900 dark:text-white group-hover:text-purple-400 transition-colors">
                🔥 PersonalHub AI Platform | Voice & Avatar Intelligence
              </h3>
              <p className="text-xs text-stone-600 dark:text-zinc-400 leading-relaxed mb-6">
                Next-generation voice synthesis, autonomous digital avatar intelligence, and interactive persona engines developed by S&G AI Lab.
              </p>
            </div>

            <div className="pt-4 border-t border-stone-200 dark:border-zinc-800 flex items-center justify-between">
              <button 
                onClick={() => onOpenVideo('vzfRGH16yAc')}
                className="text-xs font-bold text-purple-600 dark:text-purple-400 hover:underline flex items-center gap-1.5"
              >
                <Play className="w-3.5 h-3.5 fill-current" /> Watch Full Walkthrough (Modal)
              </button>
              <a 
                href="https://youtu.be/vzfRGH16yAc" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-[11px] font-semibold text-stone-500 hover:text-stone-900 dark:hover:text-white flex items-center gap-1 transition-colors"
              >
                <span>YouTube</span> <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </GlowingCard>

        </div>

      </div>
    </section>
  );
};
