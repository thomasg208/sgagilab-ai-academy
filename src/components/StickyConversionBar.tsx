import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, ArrowRight, X, Phone } from 'lucide-react';

interface StickyConversionBarProps {
  onOpenBooking: () => void;
  isVisible?: boolean;
  onDismiss?: () => void;
}

export const StickyConversionBar: React.FC<StickyConversionBarProps> = ({ 
  onOpenBooking,
  isVisible = true,
  onDismiss 
}) => {
  if (!isVisible) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: -50, opacity: 0 }}
        className="fixed top-0 left-0 right-0 z-50 bg-gradient-to-r from-sky-950 via-zinc-950 to-indigo-950 text-white border-b border-sky-500/30 text-xs py-2 px-4 shadow-xl backdrop-blur-lg flex items-center justify-between"
      >
        <div className="max-w-7xl mx-auto w-full flex items-center justify-between gap-4">
          <div className="flex items-center gap-2.5 overflow-hidden">
            <span className="flex h-2 w-2 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-sky-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-sky-500"></span>
            </span>
            <span className="font-semibold tracking-wide truncate">
              <strong className="text-sky-300">S&G AI Lab Announcement:</strong> Launch your own <span className="underline decoration-sky-400 font-bold text-white">White-Label AI Academy</span> in under 30 days
            </span>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <a href="tel:8446076239" className="hidden sm:flex items-center gap-1.5 text-[11px] font-bold text-sky-400 hover:text-white transition-colors">
              <Phone className="w-3 h-3" />
              <span>(844) 607-6239</span>
            </a>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={onOpenBooking}
              className="px-3.5 py-1 rounded-full bg-sky-500 text-stone-950 font-extrabold text-[11px] hover:bg-sky-400 transition-all flex items-center gap-1 shadow-md shadow-sky-500/30"
            >
              <span>Reserve Partner Briefing</span>
              <ArrowRight className="w-3 h-3" />
            </motion.button>

            <button
              onClick={() => onDismiss && onDismiss()}
              className="p-1 text-zinc-400 hover:text-white transition-colors"
              aria-label="Dismiss banner"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
};
