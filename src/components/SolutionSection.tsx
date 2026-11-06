import React from 'react';
import { 
  Sparkles, 
  BookOpenCheck, 
  Sprout, 
  TrendingUp, 
  Coins, 
  ArrowRight, 
  Check, 
  Cpu, 
  ShieldCheck, 
  Smartphone,
  Layers,
  Leaf
} from 'lucide-react';
import { SOLUTION_PILLARS } from '../data/mockData';

interface SolutionSectionProps {
  onOpenDemo: () => void;
}

export const SolutionSection: React.FC<SolutionSectionProps> = ({ onOpenDemo }) => {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'BookOpenCheck':
        return <BookOpenCheck className="w-6 h-6 text-emerald-600" />;
      case 'Sprout':
        return <Sprout className="w-6 h-6 text-amber-600" />;
      case 'TrendingUp':
        return <TrendingUp className="w-6 h-6 text-forest-700" />;
      case 'Coins':
        return <Coins className="w-6 h-6 text-emerald-700" />;
      default:
        return <Leaf className="w-6 h-6 text-emerald-600" />;
    }
  };

  return (
    <section className="py-20 sm:py-28 bg-[#FAFAF6] relative overflow-hidden">
      {/* Decorative background glow */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-80 h-80 bg-emerald-200/20 rounded-full blur-3xl pointer-events-none -z-10" />
      <div className="absolute top-1/3 right-0 w-80 h-80 bg-amber-100/30 rounded-full blur-3xl pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-100/80 text-emerald-900 text-xs font-bold uppercase tracking-wider border border-emerald-200 mb-3">
            <Sparkles className="w-3.5 h-3.5 text-emerald-700" />
            The Proposed Platform
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-forest-950 font-display tracking-tight">
            Introducing Soil Sense
          </h2>
          <p className="mt-4 text-base sm:text-lg text-stone-600 leading-relaxed">
            A digital soil intelligence platform designed to transform raw laboratory test parameters into plain-language explanations, crop-specific fertilization schedules, and long-term soil health records.
          </p>
        </div>

        {/* 4 Pillars Grid */}
        <div className="mt-14 grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {SOLUTION_PILLARS.map((pillar) => (
            <div
              key={pillar.id}
              className="bg-white rounded-3xl p-6 sm:p-7 border border-stone-200/80 shadow-soft hover:shadow-soft-lg hover:-translate-y-1 transition-all duration-200 flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 rounded-2xl bg-emerald-50 border border-emerald-100 flex items-center justify-center group-hover:scale-105 transition-transform">
                    {getIcon(pillar.icon)}
                  </div>
                  <span className="text-[10px] font-extrabold uppercase tracking-wider px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200/60">
                    {pillar.badge}
                  </span>
                </div>

                <h3 className="text-lg font-bold text-forest-950 group-hover:text-forest-800 transition-colors">
                  {pillar.title}
                </h3>
                <p className="text-xs font-semibold text-emerald-800/80 mt-0.5">
                  {pillar.teluguTitle}
                </p>

                <p className="mt-3 text-xs sm:text-sm text-stone-600 leading-relaxed">
                  {pillar.description}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-stone-100 flex items-center gap-1.5 text-xs font-bold text-forest-800 group-hover:text-emerald-700 transition-colors">
                <span>Explore in Demo</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          ))}
        </div>

        {/* Conceptual Architecture Flow banner */}
        <div className="mt-16 bg-gradient-to-br from-forest-950 via-forest-900 to-emerald-950 rounded-3xl text-white p-8 sm:p-10 shadow-soft-lg relative overflow-hidden">
          <div className="absolute right-0 bottom-0 opacity-10 pointer-events-none">
            <Leaf className="w-96 h-96 -mr-16 -mb-16 text-white" />
          </div>

          <div className="relative z-10 max-w-4xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-400/10 text-emerald-300 text-xs font-semibold border border-emerald-400/20 mb-4">
              <Cpu className="w-3.5 h-3.5" />
              Proposed Technology Architecture
            </div>

            <h3 className="text-2xl sm:text-3xl font-extrabold font-display tracking-tight text-white">
              How Soil Sense Converts Complex Chemistry into Confident Sowing
            </h3>

            <p className="mt-3 text-sm sm:text-base text-emerald-100/80 leading-relaxed">
              Instead of forcing farmers to become soil chemists, Soil Sense runs intelligent rule-based benchmarks tailored to Telangana agro-ecological soil zones, mapping nutrients directly to crops like Paddy, Cotton, and Chilli.
            </p>

            <div className="mt-8 grid sm:grid-cols-3 gap-4">
              <div className="bg-white/10 backdrop-blur-sm border border-white/10 rounded-2xl p-4">
                <div className="w-8 h-8 rounded-lg bg-emerald-400/20 text-emerald-300 flex items-center justify-center font-bold text-sm mb-2">
                  01
                </div>
                <h4 className="font-bold text-white text-sm">Lab Data Ingestion</h4>
                <p className="text-xs text-emerald-200/70 mt-1">
                  Accepts soil card numbers (manual entry or photo scan in future vision).
                </p>
              </div>

              <div className="bg-white/10 backdrop-blur-sm border border-white/10 rounded-2xl p-4">
                <div className="w-8 h-8 rounded-lg bg-amber-400/20 text-amber-300 flex items-center justify-center font-bold text-sm mb-2">
                  02
                </div>
                <h4 className="font-bold text-white text-sm">Agro-Zone Benchmarking</h4>
                <p className="text-xs text-emerald-200/70 mt-1">
                  Compares values with ICAR &amp; Telangana state soil health thresholds.
                </p>
              </div>

              <div className="bg-white/10 backdrop-blur-sm border border-white/10 rounded-2xl p-4">
                <div className="w-8 h-8 rounded-lg bg-emerald-400/20 text-emerald-300 flex items-center justify-center font-bold text-sm mb-2">
                  03
                </div>
                <h4 className="font-bold text-white text-sm">Farmer Action Card</h4>
                <p className="text-xs text-emerald-200/70 mt-1">
                  Generates WhatsApp-shareable, plain-language split fertilizer &amp; compost advice.
                </p>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                onClick={onOpenDemo}
                className="px-6 py-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-forest-950 font-bold text-sm transition-all shadow-md shadow-emerald-500/20 flex items-center gap-2 group"
              >
                <span>Try Soil Sense Interactive Demo</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>

              <span className="text-xs text-emerald-300/80">
                100% Mock Demo • No sign-up required to test
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
