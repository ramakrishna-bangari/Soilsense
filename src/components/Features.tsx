import React, { useState } from 'react';
import { 
  Languages, 
  Sprout, 
  Share2, 
  Coins, 
  Layers, 
  Leaf, 
  Mic, 
  ShieldCheck, 
  Sparkles,
  Smartphone,
  CheckCircle2
} from 'lucide-react';

export const Features: React.FC = () => {
  const [activePreview, setActivePreview] = useState<'whatsapp' | 'cost' | 'audio'>('whatsapp');

  const featuresList = [
    {
      id: 'bilingual',
      title: 'Bilingual Telugu & English Interface',
      teluguTitle: 'తెలుగు & ఇంగ్లీష్ పూర్తి మద్దతు',
      description: 'Built with Telangana farming communities in mind. Every chemical metric is accompanied by traditional vernacular terms (నత్రజని, భాస్వరం, పొటాష్).',
      icon: <Languages className="w-5 h-5 text-emerald-600" />
    },
    {
      id: 'cost-cut',
      title: 'Fertilizer Budget Optimizer',
      teluguTitle: 'ఎరువుల ఖర్చు తగ్గించే ప్లానర్',
      description: 'Identifies existing soil reserves so farmers don’t purchase redundant chemical bags. Potential seasonal savings of ₹1,200 to ₹3,500 per acre.',
      icon: <Coins className="w-5 h-5 text-amber-600" />
    },
    {
      id: 'whatsapp',
      title: 'WhatsApp-Shareable Summary Cards',
      teluguTitle: 'వాట్సాప్ ద్వారా సులభంగా షేర్ చేయండి',
      description: 'Generates clean, image-based summary cards that can be messaged to village WhatsApp groups, Rythu Mithras, or fertilizer dealers.',
      icon: <Share2 className="w-5 h-5 text-emerald-600" />
    },
    {
      id: 'organic',
      title: 'Organic Carbon Regeneration Tips',
      teluguTitle: 'సేంద్రియ కర్బనం పెంపొందించే మార్గాలు',
      description: 'Practical schedules for farmyard manure (FYM), vermicompost, and green manuring (Dhaincha / Sunhemp) to revive tired soils.',
      icon: <Leaf className="w-5 h-5 text-forest-700" />
    },
    {
      id: 'field-tracking',
      title: 'Multi-Plot Survey Number Logging',
      teluguTitle: 'ప్రతి సర్వే నంబర్ వారీగా డిజిటల్ రికార్డు',
      description: 'Keep distinct records for each parcel of land. Track how your red chalka field and black clay field behave differently over seasons.',
      icon: <Layers className="w-5 h-5 text-emerald-600" />
    },
    {
      id: 'voice',
      title: 'Voice-Assist Conceptual Architecture',
      teluguTitle: 'వాయిస్ సపోర్ట్ కాన్సెప్ట్',
      description: 'Designed for accessibility so farmers can listen to spoken summaries of their soil status and required actions in native Telugu accents.',
      icon: <Mic className="w-5 h-5 text-amber-600" />
    }
  ];

  return (
    <section id="features" className="py-20 sm:py-28 bg-[#F4F5ED]/60 relative border-t border-stone-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-forest-900/5 text-forest-900 text-xs font-bold uppercase tracking-wider border border-forest-900/10 mb-3">
            <Sparkles className="w-3.5 h-3.5 text-emerald-700" />
            Designed for Smallholders
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-forest-950 font-display tracking-tight">
            Built for Modern Agri-Clarity
          </h2>
          <p className="mt-4 text-base sm:text-lg text-stone-600 leading-relaxed">
            Every feature is crafted to solve real-world friction points faced by farmers, youth ambassadors, and grassroots agriculture workers.
          </p>
        </div>

        {/* Feature Grid */}
        <div className="mt-14 grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuresList.map((f) => (
            <div
              key={f.id}
              className="bg-white rounded-3xl p-6 sm:p-7 border border-stone-200/80 shadow-soft hover:shadow-soft-lg hover:-translate-y-1 transition-all duration-200 flex flex-col justify-between group"
            >
              <div>
                <div className="w-11 h-11 rounded-2xl bg-forest-50 border border-forest-100 flex items-center justify-center mb-4 group-hover:scale-105 transition-transform">
                  {f.icon}
                </div>
                <h3 className="text-lg font-bold text-forest-950 group-hover:text-forest-800 transition-colors">
                  {f.title}
                </h3>
                <p className="text-xs font-semibold text-emerald-800/80 mt-0.5">
                  {f.teluguTitle}
                </p>
                <p className="mt-3 text-xs sm:text-sm text-stone-600 leading-relaxed">
                  {f.description}
                </p>
              </div>

              <div className="mt-6 pt-3 border-t border-stone-100 flex items-center gap-1.5 text-xs font-semibold text-stone-500">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                <span>Prototype Demonstration</span>
              </div>
            </div>
          ))}
        </div>

        {/* Interactive Feature Spotlight: WhatsApp Card Preview & Savings Estimator */}
        <div className="mt-16 bg-white rounded-3xl border border-stone-200 p-6 sm:p-8 shadow-soft">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-stone-100">
            <div>
              <h3 className="text-xl font-bold text-forest-950 font-display">
                Feature Spotlight: Real Village Usability
              </h3>
              <p className="text-xs sm:text-sm text-stone-500 mt-1">
                Explore how Soil Sense outputs actionable information right where farmers need it.
              </p>
            </div>

            <div className="flex bg-stone-100 p-1 rounded-xl text-xs font-semibold">
              <button
                onClick={() => setActivePreview('whatsapp')}
                className={`px-3 py-1.5 rounded-lg transition-all ${
                  activePreview === 'whatsapp' ? 'bg-forest-800 text-white shadow-xs' : 'text-stone-600'
                }`}
              >
                WhatsApp Share Preview
              </button>
              <button
                onClick={() => setActivePreview('cost')}
                className={`px-3 py-1.5 rounded-lg transition-all ${
                  activePreview === 'cost' ? 'bg-forest-800 text-white shadow-xs' : 'text-stone-600'
                }`}
              >
                Fertilizer Cost Calculator
              </button>
            </div>
          </div>

          <div className="mt-6">
            {activePreview === 'whatsapp' ? (
              <div className="max-w-md mx-auto bg-[#EFEAE2] rounded-2xl p-4 border border-stone-300 font-sans shadow-sm text-xs">
                {/* Chat Bubble */}
                <div className="bg-white rounded-xl p-3.5 shadow-xs border border-stone-200/60 max-w-sm ml-auto">
                  <div className="flex items-center gap-2 pb-2 border-b border-stone-100">
                    <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
                    <strong className="text-forest-950 font-bold">Soil Sense Card • Warangal</strong>
                  </div>
                  <div className="mt-2 space-y-1 text-stone-700">
                    <p>🌾 <strong>రైతు:</strong> రమేష్ రెడ్డి (Geesugonda)</p>
                    <p>🧪 <strong>నేల రకం:</strong> ఎర్ర చల్కా నేల (pH 6.4 - Optimum)</p>
                    <p>⚠️ <strong>ముఖ్య లోపం:</strong> జింక్ (0.48 ppm) &amp; సేంద్రియ కర్బనం</p>
                    <p>🌶️ <strong>మిరప సలహా:</strong> ఎకరాకు 10 kg జింక్ సల్ఫేట్ + పశువుల ఎరువు తప్పనిసరి.</p>
                    <p>💰 <strong>ఆదా:</strong> భాస్వరం బాగుంది; అదనపు DAP కొనవద్దు.</p>
                  </div>
                  <div className="mt-2 pt-1.5 border-t border-stone-100 flex items-center justify-between text-[10px] text-stone-400">
                    <span>Generated by Agritekh Soil Sense</span>
                    <span>11:42 AM ✓✓</span>
                  </div>
                </div>
              </div>
            ) : (
              <div className="max-w-xl mx-auto bg-emerald-50/60 rounded-2xl p-6 border border-emerald-200">
                <div className="flex items-center justify-between pb-3 border-b border-emerald-200/80">
                  <span className="font-bold text-forest-950 text-sm">Estimated Fertilizer Saving Potential</span>
                  <span className="text-xs font-bold text-emerald-800 bg-emerald-100 px-2 py-0.5 rounded-full">
                    Typical 4-Acre Holding
                  </span>
                </div>
                <div className="mt-4 space-y-3 text-xs text-stone-700">
                  <div className="flex justify-between items-center bg-white p-3 rounded-xl border border-emerald-100">
                    <span>Skipping 2 unnecessary DAP bags (Phosphorus already high):</span>
                    <strong className="text-forest-950 text-sm font-bold text-emerald-700">₹2,700 saved</strong>
                  </div>
                  <div className="flex justify-between items-center bg-white p-3 rounded-xl border border-emerald-100">
                    <span>Reducing 1 MOP bag in high-potash black cotton soil:</span>
                    <strong className="text-forest-950 text-sm font-bold text-emerald-700">₹1,750 saved</strong>
                  </div>
                  <div className="flex justify-between items-center bg-emerald-100/70 p-3 rounded-xl border border-emerald-300 font-bold text-forest-950">
                    <span>Total Estimated Seasonal Input Cost Saved:</span>
                    <span className="text-base text-emerald-900 font-extrabold">₹4,450 / season</span>
                  </div>
                </div>
                <p className="mt-3 text-[11px] text-stone-500 italic text-center">
                  * Representative model based on standard 2024 retail fertilizer prices and PJTSAU baseline dosages.
                </p>
              </div>
            )}
          </div>
        </div>

      </div>
    </section>
  );
};
