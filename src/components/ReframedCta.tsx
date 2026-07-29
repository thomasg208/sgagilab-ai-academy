import React from 'react';
import { ArrowRight, Calendar } from 'lucide-react';

interface ReframedCtaProps {
  onOpenBooking: () => void;
}

export const ReframedCta: React.FC<ReframedCtaProps> = ({ onOpenBooking }) => {
  return (
    <section className="py-20 bg-gradient-to-r from-sky-950 via-zinc-950 to-indigo-950 text-white text-center border-t border-sky-500/30 relative overflow-hidden">
      <div className="max-w-4xl mx-auto px-6 relative z-10">
        
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-sky-500/20 border border-sky-400/30 text-sky-300 text-xs font-bold uppercase tracking-wider mb-6">
          Take the Next Step
        </div>

        <h2 className="text-3xl md:text-5xl font-extrabold mb-6 font-sans">
          Ready to Build Your Organization's <span className="font-serif italic font-normal text-sky-300">AI Capability?</span>
        </h2>

        <p className="text-sky-100 max-w-2xl mx-auto mb-10 text-base md:text-lg leading-relaxed">
          See how a white-label AI Academy can help your organization train teams, accelerate AI adoption, and create a strong foundation for future AI initiatives.
        </p>

        <button 
          onClick={onOpenBooking}
          className="px-9 py-4 rounded-full bg-sky-500 hover:bg-sky-400 text-stone-950 font-extrabold text-sm sm:text-base transition-all inline-flex items-center gap-3 shadow-xl hover:scale-105 shadow-sky-500/30"
        >
          <span>Request Your Executive Demo</span>
          <ArrowRight className="w-5 h-5" />
        </button>

      </div>
    </section>
  );
};
