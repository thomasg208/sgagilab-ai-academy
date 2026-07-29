import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Play, Sparkles, Mic } from 'lucide-react';

interface VideoItem {
  id: string;
  youtubeId: string;
  title: string;
  badge: string;
  description: string;
  icon: React.ReactNode;
}

export const platformVideos: VideoItem[] = [
  {
    id: 'academy-demo',
    youtubeId: 'F04sfMOOOBs',
    title: 'What If You Could Own an AI Academy? | Aetheris Academy Platform Demo 🚀',
    badge: 'White-Label AI Academy',
    description: 'Turnkey white-label AI Academy platform demo for enterprises, consultants, and agencies.',
    icon: <Sparkles className="w-4 h-4 text-sky-400" />
  },
  {
    id: 'personalhub-demo',
    youtubeId: 'vzfRGH16yAc',
    title: 'PersonalHub AI Platform | Next-Gen Voice & Avatar Intelligence 🔥',
    badge: 'Voice & Avatar AI',
    description: 'Autonomous voice synthesis, digital avatar intelligence, and interactive AI agent ecosystem.',
    icon: <Mic className="w-4 h-4 text-purple-400" />
  }
];

interface YouTubeModalProps {
  isOpen: boolean;
  onClose: () => void;
  activeVideoId?: string;
}

export const YouTubeModal: React.FC<YouTubeModalProps> = ({ 
  isOpen, 
  onClose, 
  activeVideoId = 'F04sfMOOOBs' 
}) => {
  const [selectedVideo, setSelectedVideo] = useState<VideoItem>(platformVideos[0]);

  useEffect(() => {
    const found = platformVideos.find(v => v.youtubeId === activeVideoId || v.id === activeVideoId);
    if (found) {
      setSelectedVideo(found);
    }
  }, [activeVideoId, isOpen]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop Blur Fade In */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/85 backdrop-blur-xl"
          />

          {/* Modal Container Scale Zoom Entry */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="relative w-full max-w-4xl bg-zinc-900 border border-sky-500/30 rounded-3xl overflow-hidden shadow-[0_0_60px_rgba(56,189,248,0.25)] z-10 text-left"
          >
            {/* Header with Video Tabs */}
            <div className="px-6 py-4 bg-zinc-950 border-b border-zinc-800/80 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-sky-500 animate-pulse" />
                <h3 className="text-sm font-semibold text-white tracking-wide">
                  S&G AI Lab — Official Platform Video Demos
                </h3>
              </div>

              <motion.button 
                whileHover={{ scale: 1.1, rotate: 90 }}
                whileTap={{ scale: 0.9 }}
                onClick={onClose}
                className="p-2 rounded-full text-zinc-400 hover:text-white bg-zinc-800/60 hover:bg-zinc-800 transition-colors"
                aria-label="Close Video Modal"
              >
                <X className="w-5 h-5" />
              </motion.button>
            </div>

            {/* Video Selector Tabs */}
            <div className="px-6 py-3 bg-zinc-900/90 border-b border-zinc-800 flex gap-2 overflow-x-auto">
              {platformVideos.map((item) => (
                <button
                  key={item.id}
                  onClick={() => setSelectedVideo(item)}
                  className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-2 transition-all whitespace-nowrap ${
                    selectedVideo.id === item.id 
                      ? 'bg-sky-500/20 text-sky-400 border border-sky-500/40 shadow-sm' 
                      : 'text-zinc-400 hover:text-white hover:bg-zinc-800/50'
                  }`}
                >
                  {item.icon}
                  <span>{item.badge}</span>
                </button>
              ))}
            </div>

            {/* Video Player Embed */}
            <div className="relative aspect-video w-full bg-black">
              <iframe 
                key={selectedVideo.youtubeId}
                className="w-full h-full"
                src={`https://www.youtube-nocookie.com/embed/${selectedVideo.youtubeId}?autoplay=1&mute=0&rel=0`}
                title={selectedVideo.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                allowFullScreen
              />
            </div>

            {/* Footer Video Info */}
            <div className="p-4 bg-zinc-950 border-t border-zinc-800/80 flex items-center justify-between text-xs text-zinc-400">
              <div className="font-semibold text-white truncate max-w-lg">
                {selectedVideo.title}
              </div>
              <a
                href={`https://youtu.be/${selectedVideo.youtubeId}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sky-400 hover:text-sky-300 font-bold flex items-center gap-1 shrink-0"
              >
                <span>Watch on YouTube ➔</span>
              </a>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
