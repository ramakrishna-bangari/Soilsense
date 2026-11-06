import React from 'react';
import { 
  Users, 
  GraduationCap, 
  Heart, 
  MapPin, 
  ShieldAlert, 
  Sparkles, 
  CheckCircle2, 
  ArrowRight,
  Target,
  Compass
} from 'lucide-react';

interface AboutSectionProps {
  onOpenFeedback: () => void;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ onOpenFeedback }) => {
  return (
    <section id="about" className="py-20 sm:py-28 bg-[#FAFAF6] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-forest-900/5 text-forest-900 text-xs font-bold uppercase tracking-wider border border-forest-900/10 mb-3">
            <GraduationCap className="w-3.5 h-3.5 text-emerald-700" />
            Student Startup Story
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-forest-950 font-display tracking-tight">
            About Agritekh
          </h2>
          <p className="mt-4 text-base sm:text-lg text-stone-600 leading-relaxed">
            Agritekh is a student-led agricultural technology venture founded by engineering students with roots in Telangana’s farming districts.
          </p>
        </div>

        {/* Story Grid */}
        <div className="mt-14 grid lg:grid-cols-12 gap-10 items-center">
          
          {/* Left Column: Mission & Genesis */}
          <div className="lg:col-span-7 space-y-6">
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-stone-200/90 shadow-soft">
              <h3 className="text-xl font-bold text-forest-950 font-display">
                Born From Rural Field Visits in Telangana
              </h3>
              <p className="mt-3 text-stone-600 text-sm sm:text-base leading-relaxed">
                During academic village immersion trips across Warangal, Karimnagar, and Nalgonda, we noticed a persistent pattern: farmers had collected government soil health cards, but kept them folded away in cupboards.
              </p>
              <p className="mt-3 text-stone-600 text-sm sm:text-base leading-relaxed">
                When asked why, the answer was unanimous: <em className="text-forest-900 font-medium">"We see the numbers, but we don’t know how many bags of fertilizer to purchase for our crop this Monday."</em>
              </p>
              <p className="mt-3 text-stone-600 text-sm sm:text-base leading-relaxed">
                We founded <strong>Agritekh</strong> to build <strong>Soil Sense</strong>: a bridge that turns laboratory chemistry into simple, actionable farming decisions.
              </p>

              <div className="mt-6 pt-6 border-t border-stone-100 grid sm:grid-cols-2 gap-4 text-xs">
                <div className="flex items-start gap-2.5">
                  <div className="w-8 h-8 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center shrink-0">
                    <Target className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="font-bold text-forest-950">Mission</h4>
                    <p className="text-stone-500 mt-0.5">Empower smallholders with transparent, low-cost soil insights.</p>
                  </div>
                </div>

                <div className="flex items-start gap-2.5">
                  <div className="w-8 h-8 rounded-xl bg-amber-50 text-amber-700 flex items-center justify-center shrink-0">
                    <Heart className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="font-bold text-forest-950">Focus</h4>
                    <p className="text-stone-500 mt-0.5">Grassroots accessibility, bilingual design, farmer dignity.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Transparent Early-Stage Status Box */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-gradient-to-br from-forest-900 to-emerald-950 text-white rounded-3xl p-6 sm:p-8 shadow-soft-lg">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-400/20 text-emerald-300 text-xs font-bold border border-emerald-400/30 mb-4">
                <ShieldAlert className="w-3.5 h-3.5" />
                Transparent Disclosure
              </div>

              <h4 className="text-xl font-bold font-display text-white">
                Early-Stage Conceptual Demonstration
              </h4>

              <p className="mt-3 text-xs sm:text-sm text-emerald-100/80 leading-relaxed">
                Agritekh Soil Sense is an active academic research prototype and frontend demonstration. 
              </p>
              
              <ul className="mt-4 space-y-2 text-xs text-emerald-200/90">
                <li className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 mt-1.5 shrink-0"></span>
                  <span><strong>Not fully operational:</strong> We are currently conducting field interviews and prototype testing.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 mt-1.5 shrink-0"></span>
                  <span><strong>Demonstration models:</strong> Soil calculations are representative mock models; they do not replace certified soil agronomist lab recommendations.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 mt-1.5 shrink-0"></span>
                  <span><strong>Open for collaboration:</strong> We actively invite feedback from Krishi Vignan Kendras, agri-researchers, and rural extension teams.</span>
                </li>
              </ul>

              <div className="mt-6 pt-5 border-t border-white/10 flex items-center justify-between">
                <span className="text-[11px] text-stone-300">
                  Telangana Student Venture • 2024
                </span>
                <button
                  onClick={onOpenFeedback}
                  className="px-3.5 py-1.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-forest-950 font-bold text-xs transition-colors flex items-center gap-1"
                >
                  <span>Connect With Us</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
