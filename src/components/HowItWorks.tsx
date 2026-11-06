import React from 'react';
import { 
  UploadCloud, 
  Cpu, 
  Sprout, 
  TrendingUp, 
  ArrowRight, 
  Sparkles,
  Smartphone,
  ShieldCheck,
  CheckCircle2
} from 'lucide-react';

interface HowItWorksProps {
  onExploreDemo: () => void;
}

export const HowItWorks: React.FC<HowItWorksProps> = ({ onExploreDemo }) => {
  const steps = [
    {
      step: '01',
      title: 'Enter or Scan Soil Test Data',
      teluguTitle: 'సాయిల్ కార్డ్ వివరాలు నమోదు చేయండి',
      description: 'Enter the numbers from your government lab card or choose a village preset. (OCR photo scan planned in future roadmap).',
      icon: <UploadCloud className="w-6 h-6 text-emerald-600" />,
      badge: 'Step 1'
    },
    {
      step: '02',
      title: 'Instant Plain-Language Translation',
      teluguTitle: 'స్పష్టమైన భాషలో విశ్లేషణ',
      description: 'Scientific acronyms turn into color-coded status dials (Optimum, Low, Deficient) with conversational Telugu & English explanations.',
      icon: <Cpu className="w-6 h-6 text-forest-700" />,
      badge: 'Step 2'
    },
    {
      step: '03',
      title: 'Select Your Planned Crop',
      teluguTitle: 'మీరు వేసే పంటను ఎంచుకోండి',
      description: 'Choose Paddy, Cotton, Chilli, or Red Gram. Soil Sense matches your soil reserves to that exact crop’s seasonal nutritional appetite.',
      icon: <Sprout className="w-6 h-6 text-amber-600" />,
      badge: 'Step 3'
    },
    {
      step: '04',
      title: 'Track Field Health & Cut Waste',
      teluguTitle: 'ప్రతి సీజన్ రికార్డు & ఖర్చు ఆదా',
      description: 'Carry digital guidance to your fertilizer dealer. Skip unnecessary chemical bags and track Organic Carbon restoration over seasons.',
      icon: <TrendingUp className="w-6 h-6 text-emerald-700" />,
      badge: 'Step 4'
    }
  ];

  return (
    <section id="how-it-works" className="py-20 sm:py-28 bg-[#FAFAF6] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-forest-900/5 text-forest-900 text-xs font-bold uppercase tracking-wider border border-forest-900/10 mb-3">
            <Sparkles className="w-3.5 h-3.5 text-emerald-700" />
            Simple 4-Step Journey
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-forest-950 font-display tracking-tight">
            How Soil Sense Works
          </h2>
          <p className="mt-4 text-base sm:text-lg text-stone-600 leading-relaxed">
            Designed for real village environments where simplicity, clarity, and practical action matter most.
          </p>
        </div>

        {/* Steps Grid */}
        <div className="mt-16 grid md:grid-cols-2 lg:grid-cols-4 gap-6 relative">
          {steps.map((item, index) => (
            <div
              key={item.step}
              className="bg-white rounded-3xl p-6 sm:p-7 border border-stone-200 shadow-soft hover:shadow-soft-lg hover:-translate-y-1 transition-all duration-200 flex flex-col justify-between group relative"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-3xl font-black text-emerald-600/30 group-hover:text-emerald-600 font-display transition-colors">
                    {item.step}
                  </span>
                  <div className="w-12 h-12 rounded-2xl bg-emerald-50 border border-emerald-100 flex items-center justify-center group-hover:scale-105 transition-transform">
                    {item.icon}
                  </div>
                </div>

                <h3 className="text-lg font-bold text-forest-950 group-hover:text-forest-800 transition-colors">
                  {item.title}
                </h3>
                <p className="text-xs font-semibold text-emerald-800/80 mt-0.5">
                  {item.teluguTitle}
                </p>

                <p className="mt-3 text-xs sm:text-sm text-stone-600 leading-relaxed">
                  {item.description}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-stone-100 flex items-center justify-between text-xs text-stone-500 font-medium">
                <span className="flex items-center gap-1 text-emerald-800 font-bold">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                  {item.badge}
                </span>
                <span className="text-stone-400">Step {index + 1} of 4</span>
              </div>
            </div>
          ))}
        </div>

        {/* Interactive Try Button */}
        <div className="mt-14 text-center">
          <button
            onClick={onExploreDemo}
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-forest-800 hover:bg-forest-900 text-white font-semibold text-sm shadow-md shadow-forest-900/15 hover:shadow-forest-900/25 transition-all group"
          >
            <span>Test the 4-Step Process With Sample Data</span>
            <ArrowRight className="w-4 h-4 text-emerald-300 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

      </div>
    </section>
  );
};
