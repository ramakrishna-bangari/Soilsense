import React, { useState } from 'react';
import { 
  Sparkles, 
  MapPin, 
  Calendar, 
  Layers, 
  Activity, 
  AlertCircle, 
  CheckCircle2, 
  Info, 
  Languages, 
  Download, 
  Share2, 
  RotateCcw, 
  Sliders, 
  ChevronRight, 
  Leaf, 
  Sprout,
  TrendingUp, 
  ShieldCheck,
  FileText,
  Eye,
  ArrowUpRight
} from 'lucide-react';
import { SAMPLE_REPORTS } from '../data/mockData';
import { SoilHealthStatus, SoilNutrientMetric, SoilReportSample } from '../types';

interface InteractiveReportDemoProps {
  onOpenFeedback: () => void;
}

export const InteractiveReportDemo: React.FC<InteractiveReportDemoProps> = ({ onOpenFeedback }) => {
  const [selectedReportId, setSelectedReportId] = useState<string>(SAMPLE_REPORTS[0].id);
  const [showTelugu, setShowTelugu] = useState<boolean>(true);
  const [viewMode, setViewMode] = useState<'soilsense' | 'rawlab'>('soilsense');
  const [activeCropIndex, setActiveCropIndex] = useState<number>(0);
  const [simulatedValues, setSimulatedValues] = useState<{ [key: string]: number }>({});
  const [isSimulating, setIsSimulating] = useState<boolean>(false);
  const [copiedShare, setCopiedShare] = useState<boolean>(false);

  const currentReport = SAMPLE_REPORTS.find((r) => r.id === selectedReportId) || SAMPLE_REPORTS[0];

  const getMetricValue = (metric: SoilNutrientMetric) => {
    if (isSimulating && simulatedValues[metric.id] !== undefined) {
      return simulatedValues[metric.id];
    }
    return metric.value;
  };

  const getStatusColor = (status: SoilHealthStatus) => {
    switch (status) {
      case 'optimum':
        return {
          bg: 'bg-emerald-50 text-emerald-800 border-emerald-200',
          dot: 'bg-emerald-500',
          badge: 'Optimum (సమృద్ధిగా ఉంది)',
        };
      case 'low':
        return {
          bg: 'bg-amber-50 text-amber-800 border-amber-200',
          dot: 'bg-amber-500',
          badge: 'Low / Deficient (తక్కువ)',
        };
      case 'deficient':
        return {
          bg: 'bg-rose-50 text-rose-800 border-rose-200',
          dot: 'bg-rose-500',
          badge: 'Deficient (తీవ్ర లోపం)',
        };
      case 'high':
      case 'excessive':
        return {
          bg: 'bg-blue-50 text-blue-800 border-blue-200',
          dot: 'bg-blue-500',
          badge: 'High / Surplus (అధికం)',
        };
      default:
        return {
          bg: 'bg-stone-50 text-stone-800 border-stone-200',
          dot: 'bg-stone-400',
          badge: 'Normal',
        };
    }
  };

  const handleShareClick = () => {
    setCopiedShare(true);
    setTimeout(() => setCopiedShare(false), 2500);
  };

  const handleSimulateChange = (metricId: string, delta: number) => {
    setIsSimulating(true);
    setSimulatedValues((prev) => {
      const current = prev[metricId] !== undefined ? prev[metricId] : (currentReport.metrics.find(m => m.id === metricId)?.value || 0);
      return {
        ...prev,
        [metricId]: Math.max(0, parseFloat((current + delta).toFixed(2)))
      };
    });
  };

  const resetSimulation = () => {
    setIsSimulating(false);
    setSimulatedValues({});
  };

  const activeCrop = currentReport.cropAdvice[activeCropIndex] || currentReport.cropAdvice[0];

  return (
    <section id="interactive-demo" className="py-20 sm:py-28 bg-[#FBFBF8] relative border-t border-stone-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-100/90 text-emerald-900 text-xs font-bold uppercase tracking-wider border border-emerald-200 mb-3">
            <Sparkles className="w-3.5 h-3.5 text-emerald-700" />
            Interactive Frontend Demo
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-forest-950 font-display tracking-tight">
            Explore Soil Sense in Action
          </h2>
          <p className="mt-4 text-base sm:text-lg text-stone-600 leading-relaxed">
            Select a representative soil test profile from Telangana farming districts. Experience how complex scientific parameters convert into clear farmer guidance.
          </p>
        </div>

        {/* Control Toolbar */}
        <div className="mt-10 bg-white rounded-2xl p-4 border border-stone-200 shadow-soft flex flex-wrap items-center justify-between gap-4">
          
          {/* Preset Selector */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-bold text-stone-500 uppercase tracking-wider mr-1">
              Select Field:
            </span>
            {SAMPLE_REPORTS.map((report) => (
              <button
                key={report.id}
                onClick={() => {
                  setSelectedReportId(report.id);
                  setActiveCropIndex(0);
                  resetSimulation();
                }}
                className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-150 flex items-center gap-1.5 ${
                  selectedReportId === report.id
                    ? 'bg-forest-800 text-white shadow-sm'
                    : 'bg-stone-50 text-stone-700 hover:bg-stone-100 border border-stone-200'
                }`}
              >
                <MapPin className="w-3.5 h-3.5" />
                <span>{report.district} ({report.currentCrop.split(' ')[0]})</span>
              </button>
            ))}
          </div>

          {/* View & Language Switches */}
          <div className="flex flex-wrap items-center gap-2.5">
            {/* View Mode Toggle */}
            <div className="flex bg-stone-100 p-1 rounded-xl text-xs font-semibold">
              <button
                onClick={() => setViewMode('soilsense')}
                className={`px-3 py-1.5 rounded-lg transition-all flex items-center gap-1.5 ${
                  viewMode === 'soilsense'
                    ? 'bg-white text-forest-950 shadow-xs'
                    : 'text-stone-600 hover:text-stone-900'
                }`}
              >
                <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
                <span>Soil Sense View</span>
              </button>
              <button
                onClick={() => setViewMode('rawlab')}
                className={`px-3 py-1.5 rounded-lg transition-all flex items-center gap-1.5 ${
                  viewMode === 'rawlab'
                    ? 'bg-white text-forest-950 shadow-xs'
                    : 'text-stone-600 hover:text-stone-900'
                }`}
              >
                <FileText className="w-3.5 h-3.5 text-stone-500" />
                <span>Raw Lab Card</span>
              </button>
            </div>

            {/* Telugu Toggle */}
            <button
              onClick={() => setShowTelugu(!showTelugu)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition-all flex items-center gap-1.5 ${
                showTelugu
                  ? 'bg-emerald-50 text-emerald-800 border-emerald-300'
                  : 'bg-white text-stone-600 border-stone-200 hover:bg-stone-50'
              }`}
              title="Toggle Telugu language terminology"
            >
              <Languages className="w-3.5 h-3.5 text-emerald-600" />
              <span>తెలుగు {showTelugu ? 'ON' : 'OFF'}</span>
            </button>
          </div>
        </div>

        {/* Main Demo Display Area */}
        {viewMode === 'soilsense' ? (
          <div className="mt-8 space-y-8">
            
            {/* Farmer Profile Card & Overall Vitality Dial */}
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-stone-200/90 shadow-soft">
              <div className="grid lg:grid-cols-12 gap-8 items-center">
                
                {/* Profile Summary */}
                <div className="lg:col-span-7">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-xs font-mono font-bold text-stone-500 bg-stone-100 px-2 py-0.5 rounded">
                      {currentReport.surveyNumber}
                    </span>
                    <span className="text-xs font-bold text-emerald-800 bg-emerald-100/70 px-2 py-0.5 rounded-full border border-emerald-200">
                      Sample #{currentReport.id}
                    </span>
                  </div>

                  <h3 className="text-2xl sm:text-3xl font-extrabold text-forest-950 font-display">
                    {currentReport.farmerName}
                  </h3>
                  <p className="text-sm text-stone-600 mt-1 flex items-center gap-1.5">
                    <MapPin className="w-4 h-4 text-emerald-700" />
                    <span>{currentReport.village}, {currentReport.district}, {currentReport.state}</span>
                  </p>

                  <div className="mt-4 grid grid-cols-2 sm:grid-cols-3 gap-3 text-xs">
                    <div className="p-3 bg-stone-50 rounded-xl border border-stone-200/60">
                      <div className="text-stone-400 font-medium">Soil Typology</div>
                      <div className="font-bold text-forest-950 mt-0.5">{currentReport.soilType}</div>
                    </div>
                    <div className="p-3 bg-stone-50 rounded-xl border border-stone-200/60">
                      <div className="text-stone-400 font-medium">Holding Area</div>
                      <div className="font-bold text-forest-950 mt-0.5">{currentReport.acreage} Acres</div>
                    </div>
                    <div className="p-3 bg-stone-50 rounded-xl border border-stone-200/60 col-span-2 sm:col-span-1">
                      <div className="text-stone-400 font-medium">Testing Cycle</div>
                      <div className="font-bold text-forest-950 mt-0.5">{currentReport.sampleDate}</div>
                    </div>
                  </div>

                  <div className="mt-4 p-3.5 bg-emerald-50/70 border border-emerald-200/80 rounded-2xl flex items-start gap-2.5">
                    <Info className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                    <div className="text-xs sm:text-sm text-forest-950 leading-relaxed font-medium">
                      <strong>Overall Diagnosis:</strong> {currentReport.statusSummary}
                    </div>
                  </div>
                </div>

                {/* Soil Health Gauge Dial */}
                <div className="lg:col-span-5 flex flex-col items-center justify-center p-6 bg-gradient-to-br from-forest-950 via-forest-900 to-emerald-950 rounded-2xl text-white shadow-soft">
                  <div className="relative w-36 h-36 flex items-center justify-center">
                    <svg className="w-full h-full -rotate-90" viewBox="0 0 120 120">
                      <circle
                        cx="60"
                        cy="60"
                        r="48"
                        stroke="rgba(255,255,255,0.15)"
                        strokeWidth="10"
                        fill="none"
                      />
                      <circle
                        cx="60"
                        cy="60"
                        r="48"
                        stroke="#22c55e"
                        strokeWidth="10"
                        strokeDasharray={301.6}
                        strokeDashoffset={301.6 - (301.6 * currentReport.overallScore) / 100}
                        strokeLinecap="round"
                        fill="none"
                        className="transition-all duration-1000 ease-out"
                      />
                    </svg>
                    <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                      <span className="text-3xl font-black font-display tracking-tight text-white">
                        {currentReport.overallScore}
                      </span>
                      <span className="text-[10px] font-semibold uppercase tracking-wider text-emerald-300">
                        Score / 100
                      </span>
                    </div>
                  </div>

                  <div className="mt-4 text-center">
                    <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-400/20 text-emerald-300 text-xs font-bold border border-emerald-400/30">
                      <Activity className="w-3.5 h-3.5" />
                      {currentReport.overallScore >= 70 ? 'Good Vitality' : 'Needs Nutrient Balancing'}
                    </div>
                    <p className="text-xs text-stone-300 mt-2 max-w-xs">
                      Computed from pH buffer, Organic Carbon index, N-P-K reserves &amp; micronutrient availability.
                    </p>
                  </div>

                  <div className="mt-4 pt-4 border-t border-white/10 w-full flex items-center justify-center gap-3">
                    <button
                      onClick={handleShareClick}
                      className="px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-semibold text-white transition-colors flex items-center gap-1.5"
                    >
                      <Share2 className="w-3.5 h-3.5" />
                      <span>{copiedShare ? 'Copied Summary Link!' : 'Share Card'}</span>
                    </button>
                    <button
                      onClick={onOpenFeedback}
                      className="px-3 py-1.5 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-xs font-bold text-forest-950 transition-colors flex items-center gap-1.5"
                    >
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>Request Field Pilot</span>
                    </button>
                  </div>
                </div>

              </div>
            </div>

            {/* Nutrient Cards Grid */}
            <div>
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
                <div>
                  <h3 className="text-xl font-bold text-forest-950 font-display">
                    Key Soil Parameters &amp; Plain-Language Translations
                  </h3>
                  <p className="text-xs text-stone-500">
                    Click any card to inspect benchmark thresholds and farmer recommendations.
                  </p>
                </div>
                {isSimulating && (
                  <button
                    onClick={resetSimulation}
                    className="self-start sm:self-auto text-xs font-bold text-amber-700 bg-amber-50 hover:bg-amber-100 border border-amber-200 px-3 py-1 rounded-lg flex items-center gap-1"
                  >
                    <RotateCcw className="w-3 h-3" />
                    Reset Simulation
                  </button>
                )}
              </div>

              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
                {currentReport.metrics.map((metric) => {
                  const style = getStatusColor(metric.status);
                  const displayValue = getMetricValue(metric);

                  return (
                    <div
                      key={metric.id}
                      className="bg-white rounded-3xl p-5 sm:p-6 border border-stone-200/90 shadow-soft hover:shadow-soft-lg transition-all duration-200 flex flex-col justify-between"
                    >
                      <div>
                        {/* Header: Title and Status Badge */}
                        <div className="flex items-start justify-between gap-2 mb-3">
                          <div>
                            <h4 className="font-bold text-base text-forest-950">
                              {metric.name}
                            </h4>
                            {showTelugu && (
                              <p className="text-xs font-semibold text-emerald-800/80 mt-0.5">
                                {metric.teluguName}
                              </p>
                            )}
                          </div>
                          <span className={`text-[10px] font-bold px-2.5 py-1 rounded-full border ${style.bg} shrink-0`}>
                            {style.badge}
                          </span>
                        </div>

                        {/* Value & Benchmark */}
                        <div className="my-3 p-3.5 rounded-2xl bg-stone-50 border border-stone-100 flex items-baseline justify-between">
                          <div>
                            <span className="text-2xl font-black text-forest-950 font-display">
                              {displayValue}
                            </span>
                            <span className="ml-1 text-xs font-semibold text-stone-500">
                              {metric.unit}
                            </span>
                          </div>
                          <div className="text-right">
                            <span className="text-[10px] uppercase font-bold text-stone-400 block">
                              Target Benchmark
                            </span>
                            <span className="text-xs font-semibold text-stone-700">
                              {metric.benchmarkRange}
                            </span>
                          </div>
                        </div>

                        {/* Plain Language Explanation */}
                        <div className="mt-3 text-xs text-stone-600 leading-relaxed">
                          <p className="font-medium text-stone-800">
                            {metric.plainExplanation}
                          </p>
                          {showTelugu && (
                            <p className="mt-1 text-emerald-900/90 text-[11px] leading-relaxed bg-emerald-50/50 p-2 rounded-lg border border-emerald-100">
                              {metric.teluguExplanation}
                            </p>
                          )}
                        </div>
                      </div>

                      {/* Farmer Action Tip */}
                      <div className="mt-4 pt-3 border-t border-stone-100">
                        <div className="flex items-start gap-1.5 text-xs text-forest-900 bg-amber-50/70 p-2.5 rounded-xl border border-amber-200/70">
                          <Sparkles className="w-3.5 h-3.5 text-amber-700 shrink-0 mt-0.5" />
                          <div>
                            <strong className="text-[11px] uppercase tracking-wider text-amber-900 block font-bold">
                              Farmer Action:
                            </strong>
                            <span className="text-[11px] text-amber-950 leading-snug">
                              {metric.farmerTip}
                            </span>
                          </div>
                        </div>

                        {/* Interactive What-If Simulator Buttons */}
                        <div className="mt-3 flex items-center justify-between text-[11px] text-stone-500 pt-1">
                          <span className="font-medium">What-If Test:</span>
                          <div className="flex items-center gap-1.5">
                            <button
                              onClick={() => handleSimulateChange(metric.id, -1)}
                              className="px-2 py-0.5 bg-stone-100 hover:bg-stone-200 rounded text-stone-700 font-bold"
                              title="Decrease value by 1"
                            >
                              -
                            </button>
                            <span className="font-mono text-stone-800 font-semibold">{displayValue}</span>
                            <button
                              onClick={() => handleSimulateChange(metric.id, +1)}
                              className="px-2 py-0.5 bg-stone-100 hover:bg-stone-200 rounded text-stone-700 font-bold"
                              title="Increase value by 1"
                            >
                              +
                            </button>
                          </div>
                        </div>
                      </div>

                    </div>
                  );
                })}
              </div>
            </div>

            {/* Crop Specific Guidance Explorer */}
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-stone-200/90 shadow-soft">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-6 border-b border-stone-100">
                <div>
                  <div className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-800 uppercase tracking-wider mb-1">
                    <Sprout className="w-3.5 h-3.5 text-amber-700" />
                    Crop-Specific Soil Alignment
                  </div>
                  <h3 className="text-xl sm:text-2xl font-extrabold text-forest-950 font-display">
                    Tailored Guidance for Your Planned Crops
                  </h3>
                  <p className="text-xs sm:text-sm text-stone-500 mt-0.5">
                    Different crops demand different soil chemistry. See how this soil matches each crop.
                  </p>
                </div>

                {/* Crop Tab Buttons */}
                <div className="flex flex-wrap gap-2">
                  {currentReport.cropAdvice.map((crop, idx) => (
                    <button
                      key={crop.cropName}
                      onClick={() => setActiveCropIndex(idx)}
                      className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
                        activeCropIndex === idx
                          ? 'bg-forest-800 text-white shadow-xs'
                          : 'bg-stone-100 text-stone-700 hover:bg-stone-200/70'
                      }`}
                    >
                      {crop.cropName}
                    </button>
                  ))}
                </div>
              </div>

              {/* Active Crop Detail Card */}
              <div className="mt-6 grid lg:grid-cols-12 gap-6 items-center">
                <div className="lg:col-span-8 space-y-4">
                  <div className="flex flex-wrap items-center gap-3">
                    <h4 className="text-lg sm:text-xl font-bold text-forest-950">
                      {activeCrop.cropName}
                    </h4>
                    {showTelugu && (
                      <span className="text-sm font-bold text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-200">
                        {activeCrop.teluguCropName}
                      </span>
                    )}
                    <span className="text-xs font-bold text-emerald-700 bg-emerald-100 px-2.5 py-1 rounded-full">
                      Suitability: {activeCrop.currentSuitabilityScore}% ({activeCrop.suitabilityStatus})
                    </span>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-3 text-xs">
                    <div className="p-3 bg-stone-50 rounded-xl border border-stone-200">
                      <span className="text-stone-400 font-bold block uppercase text-[10px]">Ideal Soil Type</span>
                      <span className="font-semibold text-stone-800">{activeCrop.suitableSoilType}</span>
                    </div>
                    <div className="p-3 bg-stone-50 rounded-xl border border-stone-200">
                      <span className="text-stone-400 font-bold block uppercase text-[10px]">Optimal pH Range</span>
                      <span className="font-semibold text-stone-800">{activeCrop.idealPH}</span>
                    </div>
                  </div>

                  <div className="p-4 rounded-2xl bg-amber-50/80 border border-amber-200/80">
                    <div className="text-xs font-bold text-amber-900 uppercase tracking-wide flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5 text-amber-700" />
                      Key Nutritional Recommendation
                    </div>
                    <p className="text-xs sm:text-sm text-stone-800 mt-1 leading-relaxed">
                      {activeCrop.keyRecommendation}
                    </p>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-3 text-xs">
                    <div className="p-3.5 bg-emerald-50/60 rounded-2xl border border-emerald-200">
                      <div className="font-bold text-emerald-900 text-xs flex items-center gap-1 mb-1">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-700" />
                        Suggested Basal Fertilizer Dose
                      </div>
                      <p className="text-stone-700 text-xs leading-relaxed">
                        {activeCrop.suggestedBasalApplication}
                      </p>
                    </div>

                    <div className="p-3.5 bg-forest-50/60 rounded-2xl border border-forest-200">
                      <div className="font-bold text-forest-900 text-xs flex items-center gap-1 mb-1">
                        <Leaf className="w-3.5 h-3.5 text-forest-700" />
                        Organic Matter &amp; Bio-Intervention
                      </div>
                      <p className="text-stone-700 text-xs leading-relaxed">
                        {activeCrop.organicIntervention}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Crop Action Card Graphic */}
                <div className="lg:col-span-4 bg-stone-50 rounded-2xl p-5 border border-stone-200 text-center flex flex-col items-center justify-center">
                  <div className="w-14 h-14 rounded-2xl bg-forest-800 text-white flex items-center justify-center mb-3 shadow-sm">
                    <Sprout className="w-7 h-7 text-emerald-400" />
                  </div>
                  <h5 className="font-bold text-forest-950 text-sm">
                    Digital Crop Guide Card
                  </h5>
                  <p className="text-xs text-stone-500 mt-1 leading-snug">
                    Print or save this tailored guidance to carry directly to your local Rythu Bharosa Kendra or input dealer.
                  </p>
                  <button
                    onClick={onOpenFeedback}
                    className="mt-4 w-full py-2 bg-white hover:bg-stone-100 text-forest-900 font-bold text-xs rounded-xl border border-stone-300 transition-colors shadow-xs"
                  >
                    Send to My Phone (Mock)
                  </button>
                </div>
              </div>
            </div>

            {/* Field Health Seasonal Tracking History */}
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-stone-200/90 shadow-soft">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-6">
                <div>
                  <div className="inline-flex items-center gap-1.5 text-xs font-bold text-forest-800 uppercase tracking-wider mb-1">
                    <TrendingUp className="w-3.5 h-3.5 text-forest-700" />
                    Long-Term Field Memory
                  </div>
                  <h3 className="text-xl sm:text-2xl font-extrabold text-forest-950 font-display">
                    Field-Wise Health Trajectory (Season-over-Season)
                  </h3>
                  <p className="text-xs sm:text-sm text-stone-500">
                    See how regular soil monitoring and organic interventions build soil vitality over time.
                  </p>
                </div>
                <span className="text-xs font-semibold text-emerald-800 bg-emerald-50 px-3 py-1.5 rounded-xl border border-emerald-200 self-start sm:self-auto">
                  Survey: {currentReport.surveyNumber}
                </span>
              </div>

              {/* Seasonal timeline cards */}
              <div className="grid sm:grid-cols-4 gap-4">
                {currentReport.seasonalTrends.map((trend, idx) => (
                  <div
                    key={trend.season}
                    className={`rounded-2xl p-4 border transition-all ${
                      idx === 2
                        ? 'bg-emerald-50/70 border-emerald-300 shadow-xs ring-2 ring-emerald-500/20'
                        : 'bg-stone-50 border-stone-200'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs font-bold text-forest-950">
                        {trend.season}
                      </span>
                      {idx === 2 && (
                        <span className="text-[10px] font-bold bg-emerald-700 text-white px-1.5 py-0.2 rounded">
                          Current
                        </span>
                      )}
                      {idx === 3 && (
                        <span className="text-[10px] font-bold bg-amber-200 text-amber-900 px-1.5 py-0.2 rounded">
                          Target
                        </span>
                      )}
                    </div>

                    <div className="text-2xl font-extrabold text-forest-950 font-display">
                      {trend.score} <span className="text-xs font-normal text-stone-400">/ 100</span>
                    </div>

                    <div className="mt-3 pt-2 border-t border-stone-200/80 space-y-1 text-xs">
                      <div className="flex justify-between text-stone-600">
                        <span>Organic Carbon:</span>
                        <strong className="text-forest-900">{trend.organicCarbon}%</strong>
                      </div>
                      <div className="flex justify-between text-stone-600">
                        <span>Soil pH:</span>
                        <strong className="text-forest-900">{trend.ph}</strong>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>
        ) : (
          /* Raw Lab View (Simulating the old paper card for comparison) */
          <div className="mt-8 bg-white rounded-3xl p-6 sm:p-8 border border-dashed border-stone-300 font-mono text-xs sm:text-sm shadow-soft">
            <div className="flex items-center justify-between pb-4 border-b border-stone-200">
              <div>
                <div className="font-bold text-stone-900 text-sm">
                  TELANGANA SOIL TESTING LABORATORY (MOCK RAW DATA)
                </div>
                <div className="text-stone-500 text-xs">
                  SAMPLE ID: {currentReport.id} | SURVEY: {currentReport.surveyNumber}
                </div>
              </div>
              <button
                onClick={() => setViewMode('soilsense')}
                className="px-3 py-1.5 rounded-lg bg-forest-800 text-white text-xs font-sans font-bold flex items-center gap-1.5"
              >
                <Sparkles className="w-3.5 h-3.5" />
                Return to Soil Sense View
              </button>
            </div>

            <div className="mt-6 overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-stone-200 text-stone-500 font-bold text-xs uppercase">
                    <th className="py-2">Test Parameter</th>
                    <th className="py-2">Observed Value</th>
                    <th className="py-2">Standard Unit</th>
                    <th className="py-2">Standard Reference</th>
                    <th className="py-2">Chemical Code</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-100 text-stone-700">
                  {currentReport.metrics.map((m) => (
                    <tr key={m.id}>
                      <td className="py-3 font-semibold">{m.name}</td>
                      <td className="py-3 font-bold text-stone-900">{m.value}</td>
                      <td className="py-3 text-stone-500">{m.unit}</td>
                      <td className="py-3 text-stone-500">{m.benchmarkRange}</td>
                      <td className="py-3 uppercase text-stone-400">{m.id}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="mt-6 p-4 rounded-2xl bg-amber-50 border border-amber-200 text-stone-800 font-sans text-xs flex items-center gap-3">
              <AlertCircle className="w-5 h-5 text-amber-700 shrink-0" />
              <span>
                <strong>Notice:</strong> This raw scientific format provides numbers, but does not provide actionable crop-specific timing, fertilizer combinations, or cost-saving advice for local Telangana farming realities.
              </span>
            </div>
          </div>
        )}

      </div>
    </section>
  );
};
