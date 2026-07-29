import React, { useState, useEffect } from 'react';
import { useTheme } from '../context/ThemeContext';
import { Sun, Moon, ArrowRight, Menu, X, Phone } from 'lucide-react';

interface NavbarProps {
  onOpenBooking: () => void;
  bannerVisible?: boolean;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenBooking, bannerVisible = true }) => {
  const { theme, toggleTheme } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`fixed left-0 right-0 z-40 transition-all duration-300 ${
      bannerVisible ? 'top-[36px]' : 'top-0'
    } ${
      scrolled 
        ? 'py-3 bg-opacity-80 backdrop-blur-xl border-b border-black/10 dark:border-white/10 shadow-sm' 
        : 'py-5 bg-transparent'
    }`}
    style={{ backgroundColor: scrolled ? 'var(--bg-glass)' : 'transparent' }}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Brand Logo with Ampersand */}
        <a href="#" className="flex items-center gap-3 text-xl font-extrabold tracking-tight font-sans">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-sky-500 to-blue-600 flex items-center justify-center text-white font-black text-sm shadow-md shadow-sky-500/20">
            S&G
          </div>
          <div className="flex flex-col text-left">
            <span className="tracking-tighter leading-none text-base font-extrabold">S&G AI ACADEMY</span>
            <span className="text-[10px] font-mono text-sky-600 dark:text-sky-400 font-semibold">BY S&G AI LAB</span>
          </div>
        </a>

        {/* Desktop Nav Links */}
        <nav className="hidden md:flex items-center gap-7 text-xs font-semibold text-stone-600 dark:text-zinc-400">
          <a href="#whitelabel" className="hover:text-stone-900 dark:hover:text-white transition-colors">White-Label Platform</a>
          <a href="#portfolio" className="hover:text-stone-900 dark:hover:text-white transition-colors flex items-center gap-1">
            <span>320+ Portfolio</span>
            <span className="px-1.5 py-0.5 rounded-full bg-sky-500/20 text-sky-500 text-[10px] font-bold">New</span>
          </a>
          <a href="#defense-procurement" className="hover:text-stone-900 dark:hover:text-white transition-colors text-sky-600 dark:text-sky-400">DoD Procurement</a>
          <a href="#leadership" className="hover:text-stone-900 dark:hover:text-white transition-colors">Leadership</a>
          <a href="#pricing" className="hover:text-stone-900 dark:hover:text-white transition-colors">Licensing</a>
        </nav>

        {/* CTA, Phone & Theme Switcher */}
        <div className="hidden md:flex items-center gap-4">
          <a href="tel:8446076239" className="text-xs font-bold text-stone-600 dark:text-zinc-300 hover:text-sky-500 flex items-center gap-1.5 transition-colors">
            <Phone className="w-3.5 h-3.5 text-sky-500" />
            <span>(844) 607-6239</span>
          </a>
          <button 
            onClick={toggleTheme}
            className="w-9 h-9 rounded-full border border-stone-300 dark:border-zinc-700 flex items-center justify-center text-stone-700 dark:text-zinc-200 hover:scale-105 transition-all shadow-sm"
            aria-label="Toggle Theme"
            title={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
          >
            {theme === 'dark' ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-slate-700" />}
          </button>
          <button 
            onClick={onOpenBooking}
            className="px-5 py-2.5 rounded-full bg-gradient-to-r from-sky-600 to-blue-600 text-white text-xs font-bold hover:shadow-lg hover:shadow-sky-500/25 hover:-translate-y-0.5 transition-all flex items-center gap-2"
          >
            <span>Request White-Label Briefing</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Mobile Menu Toggle */}
        <div className="flex md:hidden items-center gap-3">
          <button onClick={toggleTheme} className="p-2 rounded-full border border-stone-300 dark:border-zinc-700">
            {theme === 'dark' ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-slate-700" />}
          </button>
          <button onClick={() => setMobileOpen(!mobileOpen)} className="p-2 text-stone-700 dark:text-zinc-200">
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="md:hidden bg-white/95 dark:bg-zinc-950/95 backdrop-blur-xl border-b border-stone-200 dark:border-zinc-800 px-6 py-6 space-y-4 text-left shadow-2xl animate-in slide-in-from-top-2 duration-200">
          <a href="#whitelabel" onClick={() => setMobileOpen(false)} className="block text-sm font-semibold text-stone-900 dark:text-white">White-Label Platform</a>
          <a href="#portfolio" onClick={() => setMobileOpen(false)} className="block text-sm font-semibold text-sky-600 dark:text-sky-400">320+ Portfolio Catalog (New)</a>
          <a href="#defense-procurement" onClick={() => setMobileOpen(false)} className="block text-sm font-semibold text-sky-600 dark:text-sky-400">DoD Procurement Acceleration</a>
          <a href="#leadership" onClick={() => setMobileOpen(false)} className="block text-sm font-semibold text-stone-900 dark:text-white">Leadership (Thomas Gaye)</a>
          <a href="#pricing" onClick={() => setMobileOpen(false)} className="block text-sm font-semibold text-stone-900 dark:text-white">Licensing Tiers</a>
          <div className="pt-3 border-t border-stone-200 dark:border-zinc-800 space-y-3">
            <a href="tel:8446076239" className="text-xs font-bold text-sky-500 flex items-center gap-2">
              <Phone className="w-4 h-4" /> Call: (844) 607-6239
            </a>
            <button 
              onClick={() => { setMobileOpen(false); onOpenBooking(); }} 
              className="w-full py-3 rounded-full bg-gradient-to-r from-sky-600 to-blue-600 text-white font-bold text-xs text-center shadow-lg shadow-sky-500/25"
            >
              Request White-Label Briefing
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
