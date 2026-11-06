import React from 'react';
import { Quote, Sparkles, MapPin, CheckCircle2 } from 'lucide-react';
import { TESTIMONIALS } from '../data/mockData';

export const TestimonialsSection: React.FC = () => {
  return (
    <section className="py-20 sm:py-28 bg-[#FBFBF8] relative border-t border-stone-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-forest-900/5 text-forest-900 text-xs font-bold uppercase tracking-wider border border-forest-900/10 mb-3">
            <Quote className="w-3.5 h-3.5 text-emerald-700" />
            Field Voices &amp; Early Insights
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-forest-950 font-display tracking-tight">
            What Farmers &amp; Mentors Say
          </h2>
          <p className="mt-4 text-base sm:text-lg text-stone-600 leading-relaxed">
            Direct feedback collected during our student research interviews and village design validation rounds in Telangana.
          </p>
        </div>

        {/* Testimonials 3 Columns */}
        <div className="mt-14 grid md:grid-cols-3 gap-6">
          {TESTIMONIALS.map((t, idx) => (
            <div
              key={idx}
              className="bg-white rounded-3xl p-6 sm:p-7 border border-stone-200/80 shadow-soft hover:shadow-soft-lg transition-all duration-200 flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="w-10 h-10 rounded-xl bg-forest-50 text-emerald-800 flex items-center justify-center">
                    <Quote className="w-5 h-5 text-emerald-700" />
                  </div>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200/60">
                    {t.highlight}
                  </span>
                </div>

                <p className="text-stone-700 text-xs sm:text-sm leading-relaxed italic">
                  "{t.quote}"
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-stone-100 flex items-start justify-between">
                <div>
                  <h4 className="font-bold text-forest-950 text-sm">
                    {t.author}
                  </h4>
                  <p className="text-stone-500 text-xs mt-0.5">
                    {t.role}
                  </p>
                </div>
                <div className="flex items-center gap-1 text-[11px] text-stone-400">
                  <MapPin className="w-3 h-3 text-stone-400" />
                  <span>{t.location}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
