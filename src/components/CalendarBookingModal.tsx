import React from 'react';
import { X, ExternalLink, Calendar } from 'lucide-react';

interface CalendarBookingModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const CalendarBookingModal: React.FC<CalendarBookingModalProps> = ({ isOpen, onClose }) => {
  const calendlyUrl = "https://calendly.com/thomasg208/30min";

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-md transition-all">
      <div className="relative w-full max-w-4xl bg-white dark:bg-zinc-900 border border-stone-200 dark:border-zinc-800 rounded-3xl overflow-hidden shadow-2xl text-left flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="p-6 border-b border-stone-200 dark:border-zinc-800 flex items-center justify-between bg-stone-50/50 dark:bg-zinc-900/50 shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-sky-500/10 text-sky-600 dark:text-sky-400 flex items-center justify-center font-bold">
              <Calendar className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-stone-900 dark:text-white">Schedule Partner Briefing</h3>
              <p className="text-xs text-stone-500 dark:text-zinc-400">Direct booking with Thomas Gaye (Founder & CEO)</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <a 
              href={calendlyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-sky-500/10 text-sky-600 dark:text-sky-400 text-xs font-bold hover:bg-sky-500/20 transition-colors"
            >
              <span>Open in Tab</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
            <button 
              onClick={onClose}
              className="p-2 rounded-full text-stone-400 hover:text-stone-900 dark:hover:text-white transition-colors"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Embedded Calendly iFrame Container */}
        <div className="relative w-full flex-1 min-h-[580px] bg-white">
          <iframe
            src={`${calendlyUrl}?embed_domain=${window.location.hostname}&embed_type=Inline`}
            width="100%"
            height="100%"
            frameBorder="0"
            title="Schedule Executive Briefing with Thomas Gaye"
            className="w-full h-full min-h-[580px]"
          />
        </div>
      </div>
    </div>
  );
};

