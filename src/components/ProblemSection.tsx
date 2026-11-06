import React, { useState } from 'react';
import { 
  FileQuestion, 
  SearchX, 
  HelpCircle, 
  History, 
  AlertTriangle, 
  CheckCircle2, 
  XCircle,
  TrendingDown,
  Coins,
  ArrowRight
} from 'lucide-react';
import { PROBLEM_POINTS } from '../data/mockData';

export const ProblemSection: React.FC = () => {
  const [activeComparison, setActiveComparison] = useState<'traditional' | 'soilsense'>('traditional');

  const problemIcons = [
    <FileQuestion className="w-6 h-6 text-amber-700" key="1" />,
    <SearchX className="w-6 h-6 text-emerald-800" key="2" />,
    <Coins className="w-6 h-6 text-amber-700" key="3" />,
    <History className="w-6 h-6 text-emerald-800" key="4" />,
  ];

  return (
    <section id="problem" className="py-20 sm:py-28 bg-[#F4F5ED]/70 relative border-t border-stone-200/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-100/80 text-amber-900 text-xs font-bold uppercase tracking-wider border border-amber-200 mb-3">
            <AlertTriangle className="w-3.5 h-3.5 text-amber-700" />
            The Smallholder Dilemma
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-forest-950 font-display tracking-tight">
            Good Farming Starts With Understanding Your Soil
          </h2>
          <p className="mt-4 text-base sm:text-lg text-stone-600 leading-relaxed">
            Thousands of soil samples are tested every season across Telangana. Yet, because the results are trapped in complex chemical units and unorganized slips, farmers are left guessing.
          </p>
        </div>

        {/* 4 Cards Grid */}
        <div className="mt-14 grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {PROBLEM_POINTS.map((item, index) => (
            <div
              key={item.id}
              className="bg-white rounded-3xl p-6 border border-stone-200/80 shadow-soft hover:shadow-soft-lg hover:-translate-y-1 transition-all duration-200 flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 rounded-2xl bg-forest-50 border border-forest-100 flex items-center justify-center group-hover:scale-105 transition-transform">
                    {problemIcons[index]}
                  </div>
                  <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-stone-100 text-stone-600 group-hover:bg-amber-100 group-hover:text-amber-800 transition-colors">
                    {item.badge}
                  </span>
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

              {/* Problem Impact Stat Box */}
              <div className="mt-6 pt-4 border-t border-stone-100 bg-stone-50/70 -mx-6 -mb-6 p-4 rounded-b-3xl">
                <div className="text-2xl font-black text-amber-700 font-display">
                  {item.stat}
                </div>
                <div className="text-[11px] text-stone-500 font-medium leading-snug mt-0.5">
                  {item.statLabel}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Interactive Before / After Comparison Showcase */}
        <div className="mt-16 bg-white rounded-3xl border border-stone-200 p-6 sm:p-8 shadow-soft">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-stone-100">
            <div>
              <h3 className="text-xl font-bold text-forest-950 font-display">
                The Soil Experience: Yesterday vs. Tomorrow
              </h3>
              <p className="text-xs sm:text-sm text-stone-500 mt-1">
                Toggle below to compare what a farmer currently receives versus the proposed Soil Sense digital card.
              </p>
            </div>

            <div className="flex bg-stone-100 p-1 rounded-xl self-start md:self-auto font-semibold text-xs">
              <button
                onClick={() => setActiveComparison('traditional')}
                className={`px-4 py-2 rounded-lg transition-all ${
                  activeComparison === 'traditional'
                    ? 'bg-amber-700 text-white shadow-xs'
                    : 'text-stone-600 hover:text-stone-950'
                }`}
              >
                Traditional Soil Slip (Current)
              </button>
              <button
                onClick={() => setActiveComparison('soilsense')}
                className={`px-4 py-2 rounded-lg transition-all flex items-center gap-1.5 ${
                  activeComparison === 'soilsense'
                    ? 'bg-forest-800 text-white shadow-xs'
                    : 'text-stone-600 hover:text-stone-950'
                }`}
              >
                <span>Soil Sense (Proposed)</span>
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
              </button>
            </div>
          </div>

          <div className="mt-6">
            {activeComparison === 'traditional' ? (
              <div className="bg-stone-50 rounded-2xl p-6 border border-dashed border-stone-300 font-mono text-xs sm:text-sm text-stone-700">
                <div className="flex items-center justify-between pb-3 border-b border-stone-300">
                  <span className="font-bold text-stone-900 uppercase">
                    GOVT LAB TEST RECEIPT #TS-WGL-082
                  </span>
                  <span className="text-[11px] bg-stone-200 px-2 py-0.5 rounded text-stone-700">
                    Unorganized Paper Format
                  </span>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 py-4 text-stone-600">
                  <div>pH: <strong>6.4</strong> (1:2.5)</div>
                  <div>EC: <strong>0.28 dS/m</strong></div>
                  <div>OC: <strong>0.38%</strong></div>
                  <div>N: <strong>198 kg/ha</strong></div>
                  <div>P₂O₅: <strong>26.5 kg/ha</strong></div>
                  <div>K₂O: <strong>290 kg/ha</strong></div>
                  <div>Zn: <strong>0.48 ppm</strong></div>
                  <div>Fe: <strong>4.2 ppm</strong></div>
                </div>
                <div className="p-3 bg-red-50 text-red-900 rounded-xl border border-red-200 text-xs flex items-center gap-2">
                  <XCircle className="w-4 h-4 text-red-600 shrink-0" />
                  <span>
                    <strong>Farmer experience:</strong> What fertilizer should Ramesh buy for Chilli next Monday? No split timing, no plain translation, no local crop connection.
                  </span>
                </div>
              </div>
            ) : (
              <div className="bg-gradient-to-br from-emerald-50/70 to-emerald-100/30 rounded-2xl p-6 border border-emerald-200">
                <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-emerald-200/80">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-forest-950 font-sans">
                      Ramesh Reddy • Warangal (Red Sandy Loam)
                    </span>
                    <span className="bg-emerald-700 text-white text-[10px] font-bold px-2 py-0.5 rounded-full">
                      Soil Sense Clarity
                    </span>
                  </div>
                  <span className="text-xs font-semibold text-emerald-900">
                    Vitality Score: 68/100 (Moderate)
                  </span>
                </div>

                <div className="grid sm:grid-cols-3 gap-3 py-4">
                  <div className="bg-white p-3 rounded-xl border border-emerald-100 shadow-xs">
                    <div className="text-[11px] font-bold text-stone-500 uppercase">1. Plain Soil Status</div>
                    <div className="text-sm font-bold text-forest-900 mt-1">Zinc &amp; Organic Carbon Deficient</div>
                    <div className="text-xs text-stone-600 mt-0.5">Potash &amp; Phosphorus are healthy.</div>
                  </div>

                  <div className="bg-white p-3 rounded-xl border border-emerald-100 shadow-xs">
                    <div className="text-[11px] font-bold text-stone-500 uppercase">2. Targeted Crop Action</div>
                    <div className="text-sm font-bold text-forest-900 mt-1">Chilli (Mirapa) Advisory</div>
                    <div className="text-xs text-stone-600 mt-0.5">Apply 10 kg Zinc Sulphate with FYM early.</div>
                  </div>

                  <div className="bg-white p-3 rounded-xl border border-emerald-100 shadow-xs">
                    <div className="text-[11px] font-bold text-stone-500 uppercase">3. Pocket Savings</div>
                    <div className="text-sm font-bold text-forest-900 mt-1">Save ₹1,200/acre</div>
                    <div className="text-xs text-stone-600 mt-0.5">Do not buy excess DAP; P is in optimum range.</div>
                  </div>
                </div>

                <div className="p-3 bg-emerald-100/80 text-emerald-950 rounded-xl border border-emerald-300 text-xs flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" />
                  <span>
                    <strong>The Soil Sense outcome:</strong> Clear decisions, healthier soil biology, and confidence before visiting the input dealer.
                  </span>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
