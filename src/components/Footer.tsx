import React from 'react';
import { Sprout, Heart, ShieldAlert, ArrowUp } from 'lucide-react';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-forest-950 text-stone-300 pt-16 pb-12 border-t border-emerald-900/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Footer Row */}
        <div className="grid md:grid-cols-12 gap-10 pb-12 border-b border-forest-900">
          
          {/* Brand Info */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-10 h-10 rounded-xl bg-forest-800 flex items-center justify-center text-white shadow-md">
                <Sprout className="w-5 h-5 text-emerald-400" />
              </div>
              <div className="flex flex-col">
                <div className="flex items-center gap-1.5">
                  <span className="font-extrabold text-xl text-white font-display">
                    Agritekh
                  </span>
                  <span className="bg-emerald-900 text-emerald-300 text-[10px] font-bold px-1.5 py-0.2 rounded uppercase border border-emerald-700">
                    Soil Sense
                  </span>
                </div>
                <span className="text-[10px] text-stone-400">
                  Student AgriTech Venture • Telangana
                </span>
              </div>
            </div>

            <p className="text-stone-400 text-sm leading-relaxed max-w-sm">
              <strong>Tagline:</strong> Understand Your Soil. Make Better Farming Decisions.
            </p>
            <p className="text-xs text-stone-500 leading-relaxed max-w-sm">
              Empowering small and medium-scale farmers across Telangana with simple soil report explanations, crop-specific guidance, and field health tracking.
            </p>

            <div className="pt-1">
              <span className="inline-flex items-center gap-1.5 text-xs text-emerald-400 bg-forest-900/60 px-3 py-1 rounded-full border border-forest-800">
                <span>🌱 Dedicated to the farmers of Telangana</span>
              </span>
            </div>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3 space-y-3">
            <h4 className="text-white font-bold text-sm uppercase tracking-wider">
              Quick Navigation
            </h4>
            <ul className="space-y-2 text-xs text-stone-400">
              <li>
                <a href="#home" className="hover:text-white transition-colors">Home</a>
              </li>
              <li>
                <a href="#problem" className="hover:text-white transition-colors">The Farmer Dilemma</a>
              </li>
              <li>
                <a href="#interactive-demo" className="hover:text-emerald-300 transition-colors font-medium">
                  Live Soil Card Simulator
                </a>
              </li>
              <li>
                <a href="#how-it-works" className="hover:text-white transition-colors">How It Works</a>
              </li>
              <li>
                <a href="#features" className="hover:text-white transition-colors">Features &amp; WhatsApp Share</a>
              </li>
              <li>
                <a href="#about" className="hover:text-white transition-colors">About Agritekh Story</a>
              </li>
              <li>
                <a href="#contact" className="hover:text-white transition-colors">Contact Founders</a>
              </li>
            </ul>
          </div>

          {/* Regional Focus */}
          <div className="md:col-span-4 space-y-3">
            <h4 className="text-white font-bold text-sm uppercase tracking-wider">
              Target Agro-Climatic Zones
            </h4>
            <p className="text-xs text-stone-400 leading-relaxed">
              Research model calibrated for key Telangana agricultural hubs:
            </p>
            <div className="flex flex-wrap gap-1.5 text-[11px] text-stone-300">
              <span className="px-2 py-0.5 rounded bg-forest-900 border border-forest-800">Warangal (Chilli &amp; Cotton)</span>
              <span className="px-2 py-0.5 rounded bg-forest-900 border border-forest-800">Karimnagar (Paddy &amp; Maize)</span>
              <span className="px-2 py-0.5 rounded bg-forest-900 border border-forest-800">Nalgonda (Pulses &amp; Citrus)</span>
              <span className="px-2 py-0.5 rounded bg-forest-900 border border-forest-800">Khammam (Chilli &amp; Oil Palm)</span>
              <span className="px-2 py-0.5 rounded bg-forest-900 border border-forest-800">Nizamabad (Turmeric &amp; Rice)</span>
            </div>

            <div className="pt-2">
              <button
                onClick={scrollToTop}
                className="inline-flex items-center gap-1.5 text-xs text-stone-400 hover:text-white transition-colors"
              >
                <span>Back to top</span>
                <ArrowUp className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

        </div>

        {/* Early-Stage Startup Disclaimer Alert */}
        <div className="mt-8 p-4 rounded-2xl bg-forest-900/70 border border-forest-800/80 text-stone-400 text-xs leading-relaxed flex items-start gap-3">
          <ShieldAlert className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
          <div>
            <strong className="text-stone-200">Prototype Disclaimer:</strong> Agritekh Soil Sense is an early-stage student startup concept and frontend demonstration only. The platform is not yet commercially operational. Soil recommendations and benchmarks displayed are mock representative models designed for user experience testing and academic demonstration.
          </div>
        </div>

        {/* Bottom Credits */}
        <div className="mt-8 pt-6 border-t border-forest-900 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-stone-500">
          <div>
            &copy; {new Date().getFullYear()} Agritekh. All rights reserved. Built as a student venture prototype.
          </div>
          <div className="flex items-center gap-1">
            <span>Crafted with passion for Indian agriculture</span>
            <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500" />
          </div>
        </div>

      </div>
    </footer>
  );
};
