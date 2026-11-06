import React, { useState } from 'react';
import { 
  FileText, 
  Sprout, 
  LineChart, 
  ArrowRight, 
  PlayCircle, 
  CheckCircle2, 
  Activity, 
  Droplet, 
  Sparkles, 
  HelpCircle,
  ShieldCheck,
  TrendingUp,
  MapPin
} from 'lucide-react';

interface HeroProps {
  onExploreClick: () => void;
  onHowItWorksClick: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onExploreClick, onHowItWorksClick }) => {
  const [activeTab, setActiveTab] = useState<'sample1' | 'sample2'>('sample1');

  return (
    <section id="home" className="relative pt-6 pb-20 sm:pt-12 sm:pb-28 overflow-hidden">
      {/* Background ambient blurs */}
      <div className="absolute top-12 left-1/2 -translate-x-1/2 w-full max-w-7xl h-96 bg-gradient-to-tr from-emerald-100/60 via-amber-50/40 to-forest-100/40 rounded-full blur-3xl pointer-events-none -z-10" />
      <div className="absolute -top-24 right-0 w-96 h-96 bg-emerald-200/20 rounded-full blur-2xl pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Concept Badge */}
        <div className="flex justify-center mb-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-forest-900/5 border border-forest-900/10 text-forest-900 text-xs sm:text-sm font-medium shadow-xs">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
            <span className="font-semibold text-emerald-800">Student Venture Prototype</span>
            <span className="text-stone-300">•</span>
            <span className="text-stone-600">Built for Small &amp; Medium Farmers in Telangana</span>
          </div>
        </div>

        {/* Split Grid Layout */}
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Column: Headline & Action */}
          <div className="lg:col-span-7 flex flex-col items-start text-left">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-forest-950 tracking-tight leading-[1.12] font-display">
              Understand Your Soil.{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-forest-700 via-emerald-600 to-amber-600">
                Grow With Confidence.
              </span>
            </h1>

            <p className="mt-5 text-lg sm:text-xl text-stone-600 leading-relaxed max-w-2xl">
              Soil Sense makes soil-test reports easier to understand with simple explanations, crop-specific guidance, and soil-health tracking.
            </p>

            {/* CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-4 w-full sm:w-auto">
              <button
                onClick={onExploreClick}
                className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-forest-800 hover:bg-forest-900 text-white font-semibold shadow-lg shadow-forest-900/20 hover:shadow-forest-900/30 transition-all duration-200 flex items-center justify-center gap-2 group text-base"
              >
                <span>Explore Soil Sense</span>
                <ArrowRight className="w-4 h-4 text-emerald-300 group-hover:translate-x-1 transition-transform" />
              </button>

              <button
                onClick={onHowItWorksClick}
                className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-white hover:bg-stone-50 text-forest-900 font-semibold border border-stone-200/90 shadow-sm transition-all duration-200 flex items-center justify-center gap-2 text-base"
              >
                <PlayCircle className="w-5 h-5 text-emerald-600" />
                <span>How It Works</span>
              </button>
            </div>

            {/* Trust and regional context chips */}
            <div className="mt-8 pt-6 border-t border-stone-200/80 flex flex-wrap items-center gap-y-2 gap-x-6 text-xs sm:text-sm text-stone-600">
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span>No Jargon. Plain Language</span>
              </div>
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span>Paddy, Cotton, Chilli, Pulses</span>
              </div>
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span>English &amp; తెలుగు Highlights</span>
              </div>
            </div>

            {/* 3 Small Highlights requested in prompt */}
            <div className="mt-10 grid grid-cols-1 sm:grid-cols-3 gap-3 w-full">
              <div className="bg-white/80 backdrop-blur-sm p-4 rounded-2xl border border-emerald-950/5 shadow-soft hover:shadow-md transition-shadow">
                <div className="w-9 h-9 rounded-xl bg-emerald-100/80 text-emerald-800 flex items-center justify-center mb-2.5">
                  <FileText className="w-5 h-5 text-emerald-700" />
                </div>
                <h3 className="font-bold text-forest-950 text-sm">Simple Soil Reports</h3>
                <p className="text-stone-500 text-xs mt-1 leading-snug">
                  Translates confusing lab numbers into clear green/amber health cards.
                </p>
              </div>

              <div className="bg-white/80 backdrop-blur-sm p-4 rounded-2xl border border-emerald-950/5 shadow-soft hover:shadow-md transition-shadow">
                <div className="w-9 h-9 rounded-xl bg-amber-100/80 text-amber-800 flex items-center justify-center mb-2.5">
                  <Sprout className="w-5 h-5 text-amber-700" />
                </div>
                <h3 className="font-bold text-forest-950 text-sm">Crop-Specific Guidance</h3>
                <p className="text-stone-500 text-xs mt-1 leading-snug">
                  Tailored fertilizer splits for cotton, paddy, chilli, and maize.
                </p>
              </div>

              <div className="bg-white/80 backdrop-blur-sm p-4 rounded-2xl border border-emerald-950/5 shadow-soft hover:shadow-md transition-shadow">
                <div className="w-9 h-9 rounded-xl bg-forest-100/80 text-forest-800 flex items-center justify-center mb-2.5">
                  <LineChart className="w-5 h-5 text-forest-700" />
                </div>
                <h3 className="font-bold text-forest-950 text-sm">Soil Health Tracking</h3>
                <p className="text-stone-500 text-xs mt-1 leading-snug">
                  Watch organic carbon and fertility improve across cropping seasons.
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Dashboard Mockup */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              {/* Outer decorative card frame with subtle glow */}
              <div className="rounded-3xl p-1 bg-gradient-to-b from-emerald-500/20 via-amber-400/20 to-emerald-800/10 shadow-soft-lg">
                <div className="bg-white rounded-[22px] border border-stone-200/80 p-5 sm:p-6 shadow-sm">
                  {/* Mockup Header */}
                  <div className="flex items-center justify-between pb-4 border-b border-stone-100">
                    <div className="flex items-center gap-2.5">
                      <div className="w-8 h-8 rounded-lg bg-forest-800 flex items-center justify-center text-emerald-300 font-bold text-xs">
                        SS
                      </div>
                      <div>
                        <div className="flex items-center gap-1.5">
                          <h4 className="text-xs font-bold text-forest-950 uppercase tracking-wide">
                            Soil Sense Card
                          </h4>
                          <span className="bg-emerald-100 text-emerald-800 text-[9px] font-bold px-1.5 py-0.2 rounded-full">
                            Interactive Mockup
                          </span>
                        </div>
                        <p className="text-[11px] text-stone-500 flex items-center gap-1">
                          <MapPin className="w-3 h-3 text-stone-400" />
                          {activeTab === 'sample1' ? 'Warangal (Red Sandy Loam)' : 'Karimnagar (Black Cotton Soil)'}
                        </p>
                      </div>
                    </div>

                    {/* Preset Switcher */}
                    <div className="flex bg-stone-100 p-0.5 rounded-lg text-[11px] font-semibold text-stone-600">
                      <button
                        onClick={() => setActiveTab('sample1')}
                        className={`px-2 py-1 rounded-md transition-colors ${
                          activeTab === 'sample1' ? 'bg-white text-forest-900 shadow-xs' : 'hover:text-stone-900'
                        }`}
                      >
                        Chilli Field
                      </button>
                      <button
                        onClick={() => setActiveTab('sample2')}
                        className={`px-2 py-1 rounded-md transition-colors ${
                          activeTab === 'sample2' ? 'bg-white text-forest-900 shadow-xs' : 'hover:text-stone-900'
                        }`}
                      >
                        Paddy Field
                      </button>
                    </div>
                  </div>

                  {/* Soil Vitality Score Dial Banner */}
                  <div className="mt-4 p-4 rounded-2xl bg-gradient-to-br from-emerald-50 to-emerald-100/40 border border-emerald-200/70 flex items-center justify-between">
                    <div>
                      <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-800">
                        Soil Vitality Score
                      </span>
                      <div className="flex items-baseline gap-1.5 mt-0.5">
                        <span className="text-3xl font-extrabold text-forest-950 font-display">
                          {activeTab === 'sample1' ? '68' : '74'}
                        </span>
                        <span className="text-xs font-semibold text-stone-500">/ 100</span>
                        <span className="ml-1 text-[11px] font-bold text-emerald-700 bg-emerald-100/90 px-2 py-0.5 rounded-full border border-emerald-200">
                          {activeTab === 'sample1' ? 'Moderate Health' : 'Good Fertility'}
                        </span>
                      </div>
                      <p className="text-xs text-stone-600 mt-1">
                        {activeTab === 'sample1'
                          ? 'Needs Organic Carbon & Zinc replenishment'
                          : 'Rich potassium; reduce excess DAP spend'}
                      </p>
                    </div>

                    <div className="w-14 h-14 rounded-full bg-white flex items-center justify-center border-4 border-emerald-500/80 shadow-xs">
                      <Activity className="w-6 h-6 text-emerald-700" />
                    </div>
                  </div>

                  {/* 4 Nutrient Gauge Badges */}
                  <div className="mt-4 grid grid-cols-2 gap-2.5">
                    {/* pH */}
                    <div className="p-3 rounded-xl bg-stone-50 border border-stone-200/70">
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-semibold text-stone-600">Soil Reaction (pH)</span>
                        <span className="text-[10px] font-bold px-1.5 py-0.2 rounded bg-emerald-100 text-emerald-800">
                          Optimum
                        </span>
                      </div>
                      <div className="mt-1 flex items-baseline justify-between">
                        <span className="text-lg font-bold text-forest-950">
                          {activeTab === 'sample1' ? '6.4' : '7.9'}
                        </span>
                        <span className="text-[10px] text-stone-500">
                          {activeTab === 'sample1' ? 'Slightly Acidic' : 'Mildly Alkaline'}
                        </span>
                      </div>
                    </div>

                    {/* Organic Carbon */}
                    <div className="p-3 rounded-xl bg-stone-50 border border-stone-200/70">
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-semibold text-stone-600">Organic Carbon</span>
                        <span className={`text-[10px] font-bold px-1.5 py-0.2 rounded ${
                          activeTab === 'sample1' ? 'bg-amber-100 text-amber-800' : 'bg-emerald-100 text-emerald-800'
                        }`}>
                          {activeTab === 'sample1' ? 'Low' : 'Optimum'}
                        </span>
                      </div>
                      <div className="mt-1 flex items-baseline justify-between">
                        <span className="text-lg font-bold text-forest-950">
                          {activeTab === 'sample1' ? '0.38%' : '0.54%'}
                        </span>
                        <span className="text-[10px] text-stone-500">Target &gt; 0.60%</span>
                      </div>
                    </div>

                    {/* Nitrogen */}
                    <div className="p-3 rounded-xl bg-stone-50 border border-stone-200/70">
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-semibold text-stone-600">Nitrogen (N)</span>
                        <span className="text-[10px] font-bold px-1.5 py-0.2 rounded bg-amber-100 text-amber-800">
                          Low (Split Urea)
                        </span>
                      </div>
                      <div className="mt-1 flex items-baseline justify-between">
                        <span className="text-lg font-bold text-forest-950">
                          {activeTab === 'sample1' ? '198' : '245'} <span className="text-xs font-normal text-stone-500">kg/ha</span>
                        </span>
                        <span className="text-[10px] text-stone-500">Benchmark: 280+</span>
                      </div>
                    </div>

                    {/* Potassium */}
                    <div className="p-3 rounded-xl bg-stone-50 border border-stone-200/70">
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-semibold text-stone-600">Potash (K)</span>
                        <span className="text-[10px] font-bold px-1.5 py-0.2 rounded bg-emerald-100 text-emerald-800">
                          {activeTab === 'sample1' ? 'Optimum' : 'High Reserve'}
                        </span>
                      </div>
                      <div className="mt-1 flex items-baseline justify-between">
                        <span className="text-lg font-bold text-forest-950">
                          {activeTab === 'sample1' ? '290' : '360'} <span className="text-xs font-normal text-stone-500">kg/ha</span>
                        </span>
                        <span className="text-[10px] text-stone-500">Safe Level</span>
                      </div>
                    </div>
                  </div>

                  {/* Immediate Actionable Tip */}
                  <div className="mt-4 p-3 rounded-xl bg-amber-50/80 border border-amber-200/80 flex items-start gap-2.5">
                    <Sparkles className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
                    <div>
                      <p className="text-xs font-bold text-amber-900">
                        {activeTab === 'sample1' ? 'Actionable Advisory for Chilli:' : 'Advisory for Paddy Sowing:'}
                      </p>
                      <p className="text-[11px] text-amber-950/80 leading-relaxed mt-0.5">
                        {activeTab === 'sample1'
                          ? 'Zinc is deficient (0.48 ppm). Apply 10 kg Zinc Sulphate with FYM during basal dose to avoid flower drop and leaf curling.'
                          : 'Phosphorus and Potash are already in surplus. Save ₹1,200/acre by skipping excess DAP this Kharif.'}
                      </p>
                    </div>
                  </div>

                  {/* Footer inside mockup */}
                  <div className="mt-3.5 pt-3 border-t border-stone-100 flex items-center justify-between text-[11px] text-stone-500">
                    <span className="flex items-center gap-1 font-medium text-emerald-800">
                      <ShieldCheck className="w-3.5 h-3.5" /> Client-Side Demo
                    </span>
                    <button
                      onClick={onExploreClick}
                      className="text-forest-800 hover:text-emerald-700 font-bold inline-flex items-center gap-1 group"
                    >
                      Open Full Report Explorer <ArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Decorative Floating Metric Badge */}
              <div className="hidden sm:flex absolute -bottom-5 -left-6 bg-white/95 backdrop-blur-md border border-stone-200 p-3 rounded-2xl shadow-soft items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-forest-900 text-white flex items-center justify-center">
                  <TrendingUp className="w-5 h-5 text-emerald-400" />
                </div>
                <div>
                  <div className="text-xs font-bold text-forest-950">Field Memory Active</div>
                  <div className="text-[11px] text-stone-500">Tracks 4 consecutive crop seasons</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
