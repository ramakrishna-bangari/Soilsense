import React, { useState, useEffect } from 'react';
import { Menu, X, Sprout, ChevronRight, Sparkles, Layers, Compass, HelpCircle, PhoneCall } from 'lucide-react';

interface NavbarProps {
  onOpenWaitlist: () => void;
  onNavigateToDemo: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenWaitlist, onNavigateToDemo }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Home', href: '#home' },
    { label: 'How It Works', href: '#how-it-works' },
    { label: 'Problem & Solution', href: '#problem' },
    { label: 'Live Demo', href: '#interactive-demo', highlight: true },
    { label: 'Features', href: '#features' },
    { label: 'About Agritekh', href: '#about' },
    { label: 'Contact', href: '#contact' },
  ];

  return (
    <header
      className={`sticky top-0 z-40 transition-all duration-300 ${
        isScrolled
          ? 'bg-[#FAFAF6]/90 backdrop-blur-md shadow-sm border-b border-emerald-950/10 py-3'
          : 'bg-[#FAFAF6] py-4 sm:py-5 border-b border-emerald-950/5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Brand Logo */}
          <a href="#home" className="flex items-center gap-2.5 group">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-forest-800 to-forest-950 flex items-center justify-center text-white shadow-md shadow-forest-900/15 group-hover:scale-105 transition-transform duration-200">
              <Sprout className="w-5 h-5 text-emerald-400 group-hover:rotate-6 transition-transform duration-300" />
            </div>
            <div className="flex flex-col">
              <div className="flex items-center gap-1.5">
                <span className="font-extrabold text-xl tracking-tight text-forest-950 font-display">
                  Agritekh
                </span>
                <span className="bg-emerald-100 text-emerald-800 text-[10px] font-bold px-1.5 py-0.5 rounded uppercase tracking-wider border border-emerald-200">
                  Soil Sense
                </span>
              </div>
              <span className="text-[10px] text-stone-500 font-medium tracking-wide">
                Telangana AgriTech Innovation
              </span>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className={`px-3 py-2 text-sm font-medium rounded-lg transition-colors duration-150 ${
                  link.highlight
                    ? 'text-emerald-700 bg-emerald-50 hover:bg-emerald-100 font-semibold border border-emerald-200/80 flex items-center gap-1'
                    : 'text-stone-700 hover:text-forest-900 hover:bg-stone-100/70'
                }`}
              >
                {link.highlight && <Sparkles className="w-3.5 h-3.5 text-emerald-600" />}
                {link.label}
              </a>
            ))}
          </nav>

          {/* Desktop CTA Buttons */}
          <div className="hidden sm:flex items-center gap-3">
            <button
              onClick={onNavigateToDemo}
              className="px-4 py-2 text-sm font-semibold text-forest-800 bg-white border border-forest-200 rounded-xl hover:bg-forest-50 hover:border-forest-300 transition-all duration-200 shadow-sm"
            >
              Try Sample Report
            </button>
            <button
              onClick={onOpenWaitlist}
              className="px-4 py-2 text-sm font-semibold text-white bg-forest-800 hover:bg-forest-900 rounded-xl transition-all duration-200 shadow-md shadow-forest-900/15 hover:shadow-forest-900/25 flex items-center gap-1.5 group"
            >
              <span>Explore Soil Sense</span>
              <ChevronRight className="w-4 h-4 text-emerald-300 group-hover:translate-x-0.5 transition-transform" />
            </button>
          </div>

          {/* Mobile menu trigger */}
          <div className="flex sm:hidden items-center gap-2">
            <button
              onClick={onNavigateToDemo}
              className="px-2.5 py-1.5 text-xs font-semibold text-forest-800 bg-emerald-50 border border-emerald-200 rounded-lg"
            >
              Demo
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-stone-700 hover:text-forest-900 hover:bg-stone-100 rounded-lg transition-colors"
              aria-label="Toggle mobile menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-b border-stone-200 bg-[#FAFAF6] px-4 pt-3 pb-6 animate-in slide-in-from-top duration-200 shadow-lg">
          <div className="flex flex-col space-y-2">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                  link.highlight
                    ? 'bg-emerald-50 text-emerald-800 font-semibold border border-emerald-200 flex items-center gap-2'
                    : 'text-stone-700 hover:bg-stone-100 hover:text-forest-900'
                }`}
              >
                {link.highlight && <Sparkles className="w-4 h-4 text-emerald-600" />}
                {link.label}
              </a>
            ))}
            <div className="pt-3 border-t border-stone-200 flex flex-col gap-2">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onNavigateToDemo();
                }}
                className="w-full py-2.5 text-sm font-semibold text-forest-800 bg-white border border-stone-300 rounded-xl text-center shadow-sm"
              >
                Launch Soil Card Simulator
              </button>
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenWaitlist();
                }}
                className="w-full py-2.5 text-sm font-semibold text-white bg-forest-800 rounded-xl flex items-center justify-center gap-2 shadow-md shadow-forest-900/15"
              >
                <span>Explore Soil Sense</span>
                <ChevronRight className="w-4 h-4 text-emerald-300" />
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
