import React, { useState } from 'react';
import { AlertCircle, X, Sparkles } from 'lucide-react';

export const StudentDisclaimerBanner: React.FC = () => {
  const [isVisible, setIsVisible] = useState(true);

  if (!isVisible) return null;

  return (
    <div className="bg-gradient-to-r from-emerald-950 via-forest-900 to-emerald-950 text-white text-xs sm:text-sm py-2 px-4 border-b border-emerald-800/40 relative z-50">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-3">
        <div className="flex items-center gap-2 flex-1">
          <span className="inline-flex items-center gap-1 bg-amber-400/20 text-amber-300 font-semibold px-2 py-0.5 rounded-full text-[11px] border border-amber-400/30 whitespace-nowrap">
            <Sparkles className="w-3 h-3" />
            Student Startup Prototype
          </span>
          <p className="text-emerald-100/90 text-xs sm:text-sm leading-tight">
            <strong>Agritekh Soil Sense</strong> is an early-stage startup concept &amp; frontend demonstration. Designed for Telangana smallholder farming research.
          </p>
        </div>
        <button
          onClick={() => setIsVisible(false)}
          className="text-emerald-300 hover:text-white p-1 rounded-md transition-colors hover:bg-emerald-800/50"
          aria-label="Dismiss banner"
          title="Dismiss banner"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
