import React, { useState, useEffect, useRef } from 'react';
import {
  Leaf,
  Sprout,
  BarChart3,
  UploadCloud,
  CheckCircle2,
  Languages,
  KeyRound,
  Loader2,
  AlertCircle,
  Trash2,
  ArrowLeft,
  ChevronDown,
  ChevronUp,
  ZoomIn,
  X,
  Image as ImageIcon,
  History,
} from 'lucide-react';
import { AGRONOMY_CROP_DATASET } from '../data/agronomyDataset';
import {
  LANGUAGE_OPTIONS,
  LanguageCode,
  TRANSLATIONS,
} from '../i18n/translations';
import {
  analyzeSoilParameters,
  AnalyzedSoilReport,
  extractSoilDataFromPngBuffer,
  extractSoilDataWithGemini,
  ParameterLevel,
  SoilInputValues,
} from '../utils/soilAnalyzer';

type ActiveTab = 'input' | 'results' | 'history' | 'how';

interface FormInputState {
  fieldName: string;
  crop: string;
  testDate: string;
  ph: string;
  n: string;
  p: string;
  k: string;
  oc: string;
  zn: string;
  fe: string;
  mn: string;
}

interface HistoryRecord {
  report: AnalyzedSoilReport;
  imageUrl?: string;
  imageName?: string;
}

const EMPTY_FORM: FormInputState = {
  fieldName: '',
  crop: '',
  testDate: new Date().toISOString().slice(0, 10),
  ph: '',
  n: '',
  p: '',
  k: '',
  oc: '',
  zn: '',
  fe: '',
  mn: '',
};

const STORAGE_HISTORY_KEY = 'soilsense_history_v3';
const STORAGE_LANG_KEY = 'soilsense_lang_v1';
const STORAGE_GEMINI_KEY = 'soilsense_gemini_key';

function valuesToForm(values: SoilInputValues): FormInputState {
  return {
    fieldName: values.fieldName || '',
    crop: values.crop || '',
    testDate: values.testDate || new Date().toISOString().slice(0, 10),
    ph: String(values.ph),
    n: String(values.n),
    p: String(values.p),
    k: String(values.k),
    oc: String(values.oc),
    zn: typeof values.zn === 'number' ? String(values.zn) : '',
    fe: typeof values.fe === 'number' ? String(values.fe) : '',
    mn: typeof values.mn === 'number' ? String(values.mn) : '',
  };
}

export const SoilSenseApp: React.FC = () => {
  const [lang, setLang] = useState<LanguageCode>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_LANG_KEY);
      if (saved === 'en' || saved === 'te' || saved === 'hi') return saved;
    } catch {
      // Ignore storage error
    }
    return 'en';
  });

  const t = TRANSLATIONS[lang];

  const [activeTab, setActiveTab] = useState<ActiveTab>('input');
  const [entryMode, setEntryMode] = useState<'upload' | 'manual'>('upload');
  const [formState, setFormState] = useState<FormInputState>(EMPTY_FORM);
  const [formError, setFormError] = useState('');
  const [showGeminiConfig, setShowGeminiConfig] = useState(false);

  // History starts completely empty until the user analyzes/uploads reports
  const [historyRecords, setHistoryRecords] = useState<HistoryRecord[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_HISTORY_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as HistoryRecord[];
        if (Array.isArray(parsed)) return parsed;
      }
    } catch {
      // Ignore storage error
    }
    return [];
  });

  // Current analyzed result starts null (no pre-loaded dummy landing data)
  const [currentResult, setCurrentResult] = useState<AnalyzedSoilReport | null>(null);

  // Uploaded Image Viewer & Optional Gemini AI states
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [uploadedName, setUploadedName] = useState('');
  const [manualImageNotice, setManualImageNotice] = useState(false);
  const [zoomImageUrl, setZoomImageUrl] = useState<string | null>(null);
  const [isScanning, setIsScanning] = useState(false);
  const [scanError, setScanError] = useState('');
  const [geminiKey, setGeminiKey] = useState<string>(() => {
    try {
      return localStorage.getItem(STORAGE_GEMINI_KEY) || '';
    } catch {
      return '';
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_LANG_KEY, lang);
    } catch {
      // Ignore storage error
    }
    setCurrentResult((prev) => {
      if (!prev) return null;
      return {
        ...analyzeSoilParameters(prev.input, lang, prev.aiNote),
        id: prev.id,
        savedAt: prev.savedAt,
      };
    });
  }, [lang]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_HISTORY_KEY, JSON.stringify(historyRecords));
    } catch {
      // Ignore quota exceeded
    }
  }, [historyRecords]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_GEMINI_KEY, geminiKey);
    } catch {
      // Ignore storage error
    }
  }, [geminiKey]);

  const updateField = (key: keyof FormInputState, value: string) => {
    setFormError('');
    setFormState((prev) => ({ ...prev, [key]: value }));
  };

  const runAndRecordAnalysis = (
    values: SoilInputValues,
    imageUrl?: string,
    imageName?: string,
    aiNote?: string
  ) => {
    const cleanValues: SoilInputValues = {
      ...values,
      fieldName: values.fieldName.trim() || 'My Field',
    };
    const analyzed = analyzeSoilParameters(cleanValues, lang, aiNote);
    setCurrentResult(analyzed);
    setHistoryRecords((prev) => [
      { report: analyzed, imageUrl, imageName },
      ...prev.slice(0, 19),
    ]);
    setActiveTab('results');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleAnalyzeSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError('');

    if (!formState.crop) {
      setFormError(t.validationSelectCrop);
      return;
    }

    const ph = parseFloat(formState.ph);
    const n = parseFloat(formState.n);
    const p = parseFloat(formState.p);
    const k = parseFloat(formState.k);
    const oc = parseFloat(formState.oc);

    if ([ph, n, p, k, oc].some((v) => Number.isNaN(v))) {
      setFormError(t.validationEnterValues);
      return;
    }

    const parseOptional = (raw: string) => {
      if (!raw.trim()) return undefined;
      const num = parseFloat(raw);
      return Number.isNaN(num) ? undefined : num;
    };

    const values: SoilInputValues = {
      fieldName: formState.fieldName.trim() || 'My Field',
      crop: formState.crop,
      testDate: formState.testDate || new Date().toISOString().slice(0, 10),
      ph,
      n,
      p,
      k,
      oc,
      zn: parseOptional(formState.zn),
      fe: parseOptional(formState.fe),
      mn: parseOptional(formState.mn),
    };

    runAndRecordAnalysis(
      values,
      previewUrl || undefined,
      uploadedName || undefined
    );
  };

  const handleResultCropSwitch = (newCrop: string) => {
    if (!currentResult || !newCrop) return;
    const updatedInput = { ...currentResult.input, crop: newCrop };
    setFormState((prev) => ({ ...prev, crop: newCrop }));
    const recalculated = analyzeSoilParameters(updatedInput, lang, currentResult.aiNote);
    const updatedReport = {
      ...recalculated,
      id: currentResult.id,
      savedAt: currentResult.savedAt,
    };
    setCurrentResult(updatedReport);
    setHistoryRecords((prev) =>
      prev.map((rec) =>
        rec.report.id === currentResult.id ? { ...rec, report: updatedReport } : rec
      )
    );
  };

  const handleFileSelected = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setScanError('');
    setFormError('');
    setManualImageNotice(false);
    setUploadedName(file.name);
    setIsScanning(true);

    const urlReader = new FileReader();
    urlReader.onload = async () => {
      const dataUrl = typeof urlReader.result === 'string' ? urlReader.result : null;
      if (dataUrl) setPreviewUrl(dataUrl);

      // 1. Optional Gemini Vision extraction when API key is provided
      if (geminiKey.trim() && dataUrl) {
        try {
          const res = await extractSoilDataWithGemini(dataUrl, geminiKey);
          const chosenCrop = formState.crop || res.values.crop;
          const merged: SoilInputValues = { ...res.values, crop: chosenCrop };
          setFormState(valuesToForm(merged));
          setIsScanning(false);
          runAndRecordAnalysis(merged, dataUrl, file.name, res.aiNote);
          return;
        } catch (err) {
          setScanError(err instanceof Error ? err.message : 'Could not read photo with Gemini.');
          setIsScanning(false);
          return;
        }
      }

      // 2. Client-side PNG parameter extraction
      const bufReader = new FileReader();
      bufReader.onload = () => {
        const buffer = bufReader.result instanceof ArrayBuffer ? bufReader.result : null;
        const extracted = buffer ? extractSoilDataFromPngBuffer(buffer) : null;

        if (extracted) {
          const chosenCrop = formState.crop || extracted.crop;
          const merged: SoilInputValues = { ...extracted, crop: chosenCrop };
          setFormState(valuesToForm(merged));
          setIsScanning(false);
          runAndRecordAnalysis(merged, dataUrl || undefined, file.name);
        } else {
          // Regular photo/image without embedded metadata: keep image visible so farmer can read & type values
          setIsScanning(false);
          setManualImageNotice(true);
        }
      };
      bufReader.readAsArrayBuffer(file);
    };
    urlReader.readAsDataURL(file);
  };

  const openHistoryRecord = (record: HistoryRecord) => {
    const localized = analyzeSoilParameters(record.report.input, lang, record.report.aiNote);
    setCurrentResult({
      ...localized,
      id: record.report.id,
      savedAt: record.report.savedAt,
    });
    setFormState(valuesToForm(record.report.input));
    setPreviewUrl(record.imageUrl || null);
    setUploadedName(record.imageName || '');
    setEntryMode(record.imageUrl ? 'upload' : 'manual');
    setActiveTab('results');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDeleteHistory = (id: string) => {
    setHistoryRecords((prev) => prev.filter((r) => r.report.id !== id));
  };

  const handleClearHistory = () => {
    setHistoryRecords([]);
  };

  const handleResetNewCheck = () => {
    setFormState(EMPTY_FORM);
    setPreviewUrl(null);
    setUploadedName('');
    setManualImageNotice(false);
    setScanError('');
    setFormError('');
    if (fileInputRef.current) fileInputRef.current.value = '';
    setActiveTab('input');
  };

  const getLevelStyles = (level: ParameterLevel) => {
    switch (level) {
      case 'Good':
        return {
          card: 'bg-[#F2FAF3] border-[#CBE6CE]',
          pill: 'bg-[#D6F0D8] text-[#166534]',
          dot: 'bg-[#16A34A]',
        };
      case 'Adequate':
        return {
          card: 'bg-[#EFF8F5] border-[#C7E7DD]',
          pill: 'bg-[#D1EFE3] text-[#115E59]',
          dot: 'bg-[#14B8A6]',
        };
      case 'Low':
        return {
          card: 'bg-[#FFFBEB] border-[#F6E4A8]',
          pill: 'bg-[#FDECB2] text-[#92400E]',
          dot: 'bg-[#EAB308]',
        };
      case 'Very Low':
        return {
          card: 'bg-[#FEF2F2] border-[#F5CDCD]',
          pill: 'bg-[#FAD7D7] text-[#991B1B]',
          dot: 'bg-[#EF4444]',
        };
      case 'High':
        return {
          card: 'bg-[#EFF6FF] border-[#BFDBFE]',
          pill: 'bg-[#DBEAFE] text-[#1E40AF]',
          dot: 'bg-[#3B82F6]',
        };
    }
  };

  const barHeightPct = (value: number, maxVal: number) =>
    Math.max(8, Math.min(100, Math.round((value / maxVal) * 100)));

  const currentCropLabel = currentResult
    ? AGRONOMY_CROP_DATASET[currentResult.input.crop]?.localizedName[lang] ||
      currentResult.input.crop
    : '';

  const navTabs: { id: 'input' | 'history' | 'how'; label: string }[] = [
    { id: 'input', label: t.navCheckSoil },
    { id: 'history', label: t.navHistory },
    { id: 'how', label: t.navHowItWorks },
  ];

  const isTabActive = (tabId: 'input' | 'history' | 'how') =>
    activeTab === tabId || (tabId === 'input' && activeTab === 'results');

  return (
    <div className="min-h-screen bg-[#F4F7F4] text-slate-800 font-sans flex flex-col">
      {/* Clean Single Header */}
      <header className="sticky top-0 z-30 bg-white border-b border-slate-200 shadow-xs">
        <div className="max-w-5xl mx-auto px-4 h-16 flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => setActiveTab('input')}
            className="flex items-center gap-2.5 text-left shrink-0"
          >
            <div className="w-9 h-9 rounded-full bg-[#E8F5E9] flex items-center justify-center border border-[#C8E6C9]">
              <Leaf className="w-5 h-5 text-[#1B5E20]" />
            </div>
            <div className="leading-tight">
              <div className="text-base sm:text-lg font-extrabold text-[#144326] tracking-tight">
                {t.brandName}
              </div>
              <div className="text-[11px] font-medium text-slate-500 -mt-0.5">{t.brandSub}</div>
            </div>
          </button>

          <nav className="hidden md:flex items-center gap-1 text-sm font-medium">
            {navTabs.map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`px-3.5 py-1.5 rounded-lg transition-colors flex items-center gap-1.5 ${
                  isTabActive(tab.id)
                    ? 'bg-[#E8F5E9] text-[#1B5E20] font-bold'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                }`}
              >
                <span>{tab.label}</span>
                {tab.id === 'history' && historyRecords.length > 0 && (
                  <span className="text-[11px] px-1.5 py-0.5 rounded-full bg-emerald-100 text-[#1B5E20]">
                    {historyRecords.length}
                  </span>
                )}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-xl border border-slate-200 shrink-0">
            <Languages className="w-4 h-4 text-[#1B5E20] ml-1 hidden sm:block" />
            {LANGUAGE_OPTIONS.map((opt) => (
              <button
                key={opt.code}
                type="button"
                onClick={() => setLang(opt.code)}
                className={`px-2.5 py-1 rounded-lg text-xs font-bold transition-all ${
                  lang === opt.code
                    ? 'bg-[#1F6E3D] text-white shadow-xs'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-white/70'
                }`}
              >
                <span className="sm:hidden">{opt.shortLabel}</span>
                <span className="hidden sm:inline">{opt.nativeLabel}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Mobile Tab Strip */}
        <div className="md:hidden border-t border-slate-100 px-3 py-2 flex items-center gap-1.5 overflow-x-auto bg-slate-50/70">
          {navTabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap ${
                isTabActive(tab.id)
                  ? 'bg-[#1F6E3D] text-white'
                  : 'bg-white text-slate-600 border border-slate-200'
              }`}
            >
              {tab.label}
              {tab.id === 'history' && historyRecords.length > 0
                ? ` (${historyRecords.length})`
                : ''}
            </button>
          ))}
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-5xl w-full mx-auto px-4 py-6 sm:py-8">
        {/* ==================== SCREEN 1: CHECK SOIL (CLEAN EMPTY START) ==================== */}
        {activeTab === 'input' && (
          <div className="space-y-6">
            <div className="rounded-2xl bg-gradient-to-r from-[#133821] via-[#1B5E20] to-[#2E7D32] text-white p-6 sm:p-7 shadow-sm">
              <h1 className="text-xl sm:text-3xl font-extrabold tracking-tight">{t.heroTitle}</h1>
              <p className="mt-2 text-sm text-emerald-100/95 max-w-2xl leading-relaxed">
                {t.heroSubtitle}
              </p>
            </div>

            <form
              onSubmit={handleAnalyzeSubmit}
              className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-7 shadow-xs space-y-6"
            >
              <div>
                <h2 className="text-lg font-bold text-slate-900">{t.addReportHeading}</h2>
                <p className="text-xs text-slate-500 mt-0.5">{t.addReportSub}</p>
              </div>

              {/* Crop Selection + Optional Field Name & Date */}
              <div className="grid sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                    {t.cropLabel}
                  </label>
                  <select
                    value={formState.crop}
                    onChange={(e) => updateField('crop', e.target.value)}
                    className="w-full px-3.5 py-2 border border-slate-300 rounded-lg text-sm bg-white font-semibold focus:outline-none focus:border-[#1F6E3D]"
                  >
                    <option value="">{t.selectCropPlaceholder}</option>
                    {Object.keys(AGRONOMY_CROP_DATASET).map((c) => (
                      <option key={c} value={c}>
                        {AGRONOMY_CROP_DATASET[c].localizedName[lang]}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1.5">
                    {t.fieldNameLabel}
                  </label>
                  <input
                    type="text"
                    value={formState.fieldName}
                    onChange={(e) => updateField('fieldName', e.target.value)}
                    placeholder={t.fieldNamePlaceholder}
                    className="w-full px-3.5 py-2 border border-slate-300 rounded-lg text-sm focus:outline-none focus:border-[#1F6E3D]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1.5">
                    {t.testDateLabel}
                  </label>
                  <input
                    type="date"
                    value={formState.testDate}
                    onChange={(e) => updateField('testDate', e.target.value)}
                    className="w-full px-3.5 py-2 border border-slate-300 rounded-lg text-sm focus:outline-none focus:border-[#1F6E3D]"
                  />
                </div>
              </div>

              {/* 2 Input Modes: Upload Report Image | Enter Values Manually */}
              <div className="grid grid-cols-2 bg-slate-100 p-1 rounded-xl border border-slate-200">
                <button
                  type="button"
                  onClick={() => setEntryMode('upload')}
                  className={`py-2.5 px-3 rounded-lg text-xs sm:text-sm font-semibold transition-all ${
                    entryMode === 'upload'
                      ? 'bg-[#E3F3E4] text-[#144326] shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {t.modeUpload}
                </button>
                <button
                  type="button"
                  onClick={() => setEntryMode('manual')}
                  className={`py-2.5 px-3 rounded-lg text-xs sm:text-sm font-semibold transition-all ${
                    entryMode === 'manual'
                      ? 'bg-[#E3F3E4] text-[#144326] shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {t.modeManual}
                </button>
              </div>

              {/* Upload Report Image Panel */}
              {entryMode === 'upload' && (
                <div className="rounded-xl border-2 border-dashed border-emerald-300 bg-emerald-50/40 p-5 space-y-4">
                  <div className="flex flex-col sm:flex-row items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-white border border-emerald-200 flex items-center justify-center shrink-0">
                      {isScanning ? (
                        <Loader2 className="w-6 h-6 text-[#1F6E3D] animate-spin" />
                      ) : (
                        <UploadCloud className="w-6 h-6 text-[#1F6E3D]" />
                      )}
                    </div>
                    <div className="flex-1 text-center sm:text-left">
                      <div className="text-sm font-bold text-slate-900">
                        {isScanning ? t.analyzingImage : t.uploadTitle}
                      </div>
                      <p className="text-xs text-slate-600 mt-0.5">{t.uploadSubtitle}</p>
                    </div>
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept="image/png,image/jpeg,image/webp"
                      className="hidden"
                      onChange={handleFileSelected}
                    />
                    <button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      className="px-4 py-2.5 rounded-lg bg-[#1F6E3D] hover:bg-[#17552F] text-white text-xs font-bold shrink-0 transition-colors"
                    >
                      {uploadedName ? t.changeImageBtn : t.chooseImageBtn}
                    </button>
                  </div>

                  {/* Viewable Uploaded Image Card */}
                  {previewUrl && (
                    <div className="bg-white rounded-xl border border-slate-200 p-3 space-y-2.5">
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2 text-xs font-bold text-slate-800">
                          <ImageIcon className="w-4 h-4 text-[#1F6E3D]" />
                          <span className="truncate">{uploadedName || t.uploadedPreviewLabel}</span>
                        </div>
                        <button
                          type="button"
                          onClick={() => setZoomImageUrl(previewUrl)}
                          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-emerald-50 hover:bg-emerald-100 text-[#1B5E20] text-xs font-bold"
                        >
                          <ZoomIn className="w-3.5 h-3.5" />
                          <span>{t.viewFullImageBtn}</span>
                        </button>
                      </div>
                      <button
                        type="button"
                        onClick={() => setZoomImageUrl(previewUrl)}
                        className="block w-full overflow-hidden rounded-lg border border-slate-200 bg-slate-50 hover:opacity-95 transition-opacity"
                      >
                        <img
                          src={previewUrl}
                          alt={t.uploadedPreviewLabel}
                          className="w-full max-h-64 object-contain mx-auto"
                        />
                      </button>
                    </div>
                  )}

                  {manualImageNotice && (
                    <div className="text-xs text-emerald-900 bg-emerald-100/80 border border-emerald-200 px-3 py-2.5 rounded-lg">
                      {t.imageLoadedManualHint}
                    </div>
                  )}

                  {scanError && (
                    <div className="text-xs text-rose-800 bg-rose-50 border border-rose-200 px-3 py-2 rounded-lg flex items-center gap-2">
                      <AlertCircle className="w-4 h-4 shrink-0" />
                      <span>{scanError}</span>
                    </div>
                  )}

                  {/* Optional Gemini API Key */}
                  <div className="pt-2 border-t border-emerald-200/70">
                    <button
                      type="button"
                      onClick={() => setShowGeminiConfig(!showGeminiConfig)}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-900 hover:underline"
                    >
                      <KeyRound className="w-3.5 h-3.5" />
                      <span>{t.geminiToggleLabel}</span>
                      {showGeminiConfig ? (
                        <ChevronUp className="w-3.5 h-3.5" />
                      ) : (
                        <ChevronDown className="w-3.5 h-3.5" />
                      )}
                    </button>

                    {showGeminiConfig && (
                      <div className="mt-2 space-y-1">
                        <input
                          type="password"
                          value={geminiKey}
                          onChange={(e) => setGeminiKey(e.target.value)}
                          placeholder={t.geminiKeyPlaceholder}
                          className="w-full px-3 py-2 bg-white border border-emerald-200 rounded-lg text-xs focus:outline-none focus:border-[#1F6E3D]"
                        />
                        <p className="text-[11px] text-slate-500">{t.geminiSaveNote}</p>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* 8 Soil Parameters + Submit Button (shown in Manual Mode OR after uploading an unreadable photo) */}
              {(entryMode === 'manual' || manualImageNotice) && (
                <>
                  <div>
                    <div className="flex flex-wrap items-baseline justify-between gap-2 mb-3">
                      <h3 className="text-sm font-bold text-slate-800">{t.parametersHeading}</h3>
                      <span className="text-[11px] text-slate-500">{t.optionalNote}</span>
                    </div>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5">
                      <div>
                        <label className="block text-[11px] font-semibold text-slate-700 mb-1">
                          {t.paramPh}
                        </label>
                        <input
                          type="number"
                          step="0.1"
                          placeholder="e.g. 6.5"
                          value={formState.ph}
                          onChange={(e) => updateField('ph', e.target.value)}
                          className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm font-semibold placeholder:font-normal placeholder:text-slate-400 focus:outline-none focus:border-[#1F6E3D]"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-semibold text-slate-700 mb-1">
                          {t.paramN}
                        </label>
                        <input
                          type="number"
                          step="1"
                          placeholder="e.g. 180"
                          value={formState.n}
                          onChange={(e) => updateField('n', e.target.value)}
                          className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm font-semibold placeholder:font-normal placeholder:text-slate-400 focus:outline-none focus:border-[#1F6E3D]"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-semibold text-slate-700 mb-1">
                          {t.paramP}
                        </label>
                        <input
                          type="number"
                          step="0.5"
                          placeholder="e.g. 22"
                          value={formState.p}
                          onChange={(e) => updateField('p', e.target.value)}
                          className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm font-semibold placeholder:font-normal placeholder:text-slate-400 focus:outline-none focus:border-[#1F6E3D]"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-semibold text-slate-700 mb-1">
                          {t.paramK}
                        </label>
                        <input
                          type="number"
                          step="1"
                          placeholder="e.g. 160"
                          value={formState.k}
                          onChange={(e) => updateField('k', e.target.value)}
                          className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm font-semibold placeholder:font-normal placeholder:text-slate-400 focus:outline-none focus:border-[#1F6E3D]"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-semibold text-slate-700 mb-1">
                          {t.paramOc}
                        </label>
                        <input
                          type="number"
                          step="0.01"
                          placeholder="e.g. 0.50"
                          value={formState.oc}
                          onChange={(e) => updateField('oc', e.target.value)}
                          className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm font-semibold placeholder:font-normal placeholder:text-slate-400 focus:outline-none focus:border-[#1F6E3D]"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-semibold text-slate-500 mb-1">
                          {t.paramZn}
                        </label>
                        <input
                          type="number"
                          step="0.01"
                          placeholder="e.g. 0.80"
                          value={formState.zn}
                          onChange={(e) => updateField('zn', e.target.value)}
                          className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm font-semibold placeholder:font-normal placeholder:text-slate-400 focus:outline-none focus:border-[#1F6E3D]"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-semibold text-slate-500 mb-1">
                          {t.paramFe}
                        </label>
                        <input
                          type="number"
                          step="0.1"
                          placeholder="e.g. 4.2"
                          value={formState.fe}
                          onChange={(e) => updateField('fe', e.target.value)}
                          className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm font-semibold placeholder:font-normal placeholder:text-slate-400 focus:outline-none focus:border-[#1F6E3D]"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-semibold text-slate-500 mb-1">
                          {t.paramMn}
                        </label>
                        <input
                          type="number"
                          step="0.1"
                          placeholder="e.g. 2.1"
                          value={formState.mn}
                          onChange={(e) => updateField('mn', e.target.value)}
                          className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm font-semibold placeholder:font-normal placeholder:text-slate-400 focus:outline-none focus:border-[#1F6E3D]"
                        />
                      </div>
                    </div>
                  </div>

                  {formError && (
                    <div className="text-xs sm:text-sm text-rose-800 bg-rose-50 border border-rose-200 px-3.5 py-2.5 rounded-xl flex items-center gap-2 font-medium">
                      <AlertCircle className="w-4 h-4 shrink-0" />
                      <span>{formError}</span>
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={isScanning}
                    className="w-full py-3.5 rounded-xl bg-[#1F6E3D] hover:bg-[#17552F] text-white font-bold text-sm sm:text-base shadow-sm transition-colors flex items-center justify-center gap-2 disabled:opacity-60"
                  >
                    <BarChart3 className="w-5 h-5" />
                    <span>{t.analyzeButton}</span>
                  </button>
                </>
              )}
            </form>
          </div>
        )}

        {/* ==================== SCREEN 2: RESULTS & ADVICE (EMPTY UNTIL SELECTED/ANALYZED) ==================== */}
        {activeTab === 'results' && (
          <>
            {!currentResult ? (
              <div className="bg-white rounded-2xl border border-slate-200 p-8 sm:p-12 text-center space-y-4 shadow-xs">
                <div className="w-14 h-14 rounded-2xl bg-emerald-50 border border-emerald-200 flex items-center justify-center mx-auto">
                  <Sprout className="w-7 h-7 text-[#1F6E3D]" />
                </div>
                <h1 className="text-xl font-extrabold text-slate-900">{t.noResultTitle}</h1>
                <p className="text-sm text-slate-600 max-w-md mx-auto leading-relaxed">
                  {t.noResultDesc}
                </p>
                <button
                  type="button"
                  onClick={() => setActiveTab('input')}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#1F6E3D] hover:bg-[#17552F] text-white text-sm font-bold transition-colors"
                >
                  <span>{t.goToCheckSoilBtn}</span>
                </button>
              </div>
            ) : (
              <div className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-7 shadow-xs space-y-6">
                {/* Header */}
                <div className="flex flex-wrap items-start justify-between gap-4 pb-4 border-b border-slate-100">
                  <div>
                    <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900">
                      {t.resultsHeading}
                    </h1>
                    <p className="text-xs sm:text-sm text-slate-500 mt-1">
                      <strong>{currentResult.input.fieldName}</strong> &nbsp;|&nbsp;{' '}
                      <strong>{currentCropLabel}</strong> &nbsp;|&nbsp; {t.testDatePrefix}:{' '}
                      {currentResult.input.testDate}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2.5">
                    <div className="flex items-center gap-2 bg-emerald-50/70 border border-emerald-200 rounded-lg px-2.5 py-1.5">
                      <label className="text-xs font-bold text-[#144326]">
                        {t.changeCropLabel}
                      </label>
                      <select
                        value={currentResult.input.crop}
                        onChange={(e) => handleResultCropSwitch(e.target.value)}
                        className="text-xs font-bold text-[#1B5E20] bg-transparent focus:outline-none cursor-pointer"
                      >
                        {Object.keys(AGRONOMY_CROP_DATASET).map((c) => (
                          <option key={c} value={c}>
                            {AGRONOMY_CROP_DATASET[c].localizedName[lang]}
                          </option>
                        ))}
                      </select>
                    </div>

                    <button
                      type="button"
                      onClick={handleResetNewCheck}
                      className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-slate-100 hover:bg-slate-200 text-slate-700 flex items-center gap-1.5"
                    >
                      <ArrowLeft className="w-3.5 h-3.5" />
                      <span>{t.editInputsBtn}</span>
                    </button>
                  </div>
                </div>

                {/* Plain Summary + Uploaded Report Image Side-by-Side */}
                <div className={previewUrl ? 'grid md:grid-cols-12 gap-5 items-stretch' : ''}>
                  <div
                    className={`${
                      previewUrl ? 'md:col-span-7' : ''
                    } rounded-xl bg-[#EEF7EF] border border-[#C6E5CA] p-5 flex flex-col justify-center space-y-2`}
                  >
                    <div className="flex items-center gap-2 text-sm font-extrabold text-[#144326]">
                      <Sprout className="w-4 h-4 text-[#1F6E3D]" />
                      <span>{t.plainSummaryTitle}</span>
                    </div>
                    <p className="text-sm text-slate-800 leading-relaxed font-medium">
                      {currentResult.farmerSummary}
                    </p>
                    {currentResult.aiNote && (
                      <p className="text-xs text-emerald-900 bg-white/70 rounded-lg p-2.5 border border-emerald-200 mt-2">
                        {currentResult.aiNote}
                      </p>
                    )}
                  </div>

                  {previewUrl && (
                    <div className="md:col-span-5 rounded-xl border border-slate-200 bg-slate-50 p-3.5 flex flex-col justify-between space-y-2">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-bold text-slate-800 flex items-center gap-1.5">
                          <ImageIcon className="w-4 h-4 text-[#1F6E3D]" />
                          {t.uploadedImageCardTitle}
                        </span>
                        <button
                          type="button"
                          onClick={() => setZoomImageUrl(previewUrl)}
                          className="text-xs font-bold text-[#1B5E20] hover:underline flex items-center gap-1"
                        >
                          <ZoomIn className="w-3.5 h-3.5" />
                          <span>{t.viewFullImageBtn}</span>
                        </button>
                      </div>
                      <button
                        type="button"
                        onClick={() => setZoomImageUrl(previewUrl)}
                        className="w-full rounded-lg overflow-hidden border border-slate-200 bg-white hover:opacity-95 transition-opacity"
                      >
                        <img
                          src={previewUrl}
                          alt={t.uploadedImageCardTitle}
                          className="w-full h-44 object-contain mx-auto"
                        />
                      </button>
                      <div className="text-[11px] text-slate-500 text-center">
                        {t.uploadedImageZoomHint}
                      </div>
                    </div>
                  )}
                </div>

                {/* Parameter-by-Parameter Plain Explanation */}
                <div>
                  <h2 className="text-base font-bold text-slate-900 mb-3">
                    {t.whatEachNumberMeansTitle}
                  </h2>
                  <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {currentResult.parameterBreakdowns.map((item) => {
                      const st = getLevelStyles(item.level);
                      return (
                        <div
                          key={item.id}
                          className={`rounded-xl border p-4 space-y-2.5 ${st.card}`}
                        >
                          <div className="flex items-start justify-between gap-2">
                            <div>
                              <div className="text-sm font-extrabold text-slate-900">
                                {item.label}
                              </div>
                              <div className="text-[11px] text-slate-600 mt-0.5 leading-snug">
                                {item.simpleRole}
                              </div>
                            </div>
                            <span
                              className={`inline-flex items-center gap-1.5 text-[11px] font-bold px-2.5 py-0.5 rounded-full shrink-0 ${st.pill}`}
                            >
                              <span className={`w-2 h-2 rounded-full ${st.dot}`} />
                              {t.statusLabels[item.level]}
                            </span>
                          </div>

                          <div className="flex items-baseline gap-1 pt-1">
                            <span className="text-2xl font-extrabold text-slate-900">
                              {item.valueDisplay}
                            </span>
                            {item.unitDisplay && (
                              <span className="text-xs font-medium text-slate-500">
                                {item.unitDisplay}
                              </span>
                            )}
                          </div>

                          <p className="text-xs text-slate-700 leading-relaxed pt-1 border-t border-black/5">
                            {item.farmerExplanation}
                          </p>
                        </div>
                      );
                    })}

                    {/* Visual Chart Card */}
                    <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 flex flex-col justify-between">
                      <div className="text-sm font-extrabold text-slate-900 mb-2">
                        {t.soilChartTitle}
                      </div>
                      <div className="flex items-end justify-between gap-3 h-36 pt-3 px-2 border-b border-l border-slate-300 bg-white rounded-lg p-3">
                        <div className="flex-1 flex flex-col items-center h-full justify-end">
                          <span className="text-[10px] font-bold text-slate-600 mb-1">
                            {currentResult.input.n}
                          </span>
                          <div
                            className="w-7 bg-[#F59E0B] rounded-t-md transition-all duration-500"
                            style={{ height: `${barHeightPct(currentResult.input.n, 300)}%` }}
                          />
                          <span className="text-[11px] font-bold text-slate-600 mt-1">N</span>
                        </div>
                        <div className="flex-1 flex flex-col items-center h-full justify-end">
                          <span className="text-[10px] font-bold text-slate-600 mb-1">
                            {currentResult.input.p}
                          </span>
                          <div
                            className="w-7 bg-[#EF4444] rounded-t-md transition-all duration-500"
                            style={{ height: `${barHeightPct(currentResult.input.p, 80)}%` }}
                          />
                          <span className="text-[11px] font-bold text-slate-600 mt-1">P</span>
                        </div>
                        <div className="flex-1 flex flex-col items-center h-full justify-end">
                          <span className="text-[10px] font-bold text-slate-600 mb-1">
                            {currentResult.input.k}
                          </span>
                          <div
                            className="w-7 bg-[#1F6E3D] rounded-t-md transition-all duration-500"
                            style={{ height: `${barHeightPct(currentResult.input.k, 260)}%` }}
                          />
                          <span className="text-[11px] font-bold text-slate-600 mt-1">K</span>
                        </div>
                        <div className="flex-1 flex flex-col items-center h-full justify-end">
                          <span className="text-[10px] font-bold text-slate-600 mb-1">
                            {currentResult.input.oc}%
                          </span>
                          <div
                            className="w-7 bg-[#14B8A6] rounded-t-md transition-all duration-500"
                            style={{ height: `${barHeightPct(currentResult.input.oc, 1.2)}%` }}
                          />
                          <span className="text-[11px] font-bold text-slate-600 mt-1">OC</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Micronutrients */}
                <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 sm:p-5 space-y-3">
                  <h2 className="text-sm font-bold text-slate-900">{t.microSectionTitle}</h2>
                  <div className="grid sm:grid-cols-3 gap-3">
                    {currentResult.micronutrients.map((m) => (
                      <div
                        key={m.id}
                        className={`rounded-lg border p-3.5 space-y-1.5 ${
                          !m.isTested
                            ? 'bg-slate-50 border-slate-200'
                            : m.isLow
                            ? 'bg-[#FFFBEB] border-[#F6E4A8]'
                            : 'bg-white border-slate-200'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-bold text-xs text-slate-900">{m.label}</span>
                          {!m.isTested ? (
                            <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-slate-200 text-slate-600">
                              {t.notTestedLabel}
                            </span>
                          ) : (
                            <span
                              className={`text-[11px] font-bold px-2 py-0.5 rounded-full ${
                                m.isLow
                                  ? 'bg-[#FDECB2] text-[#92400E]'
                                  : 'bg-[#D6F0D8] text-[#166534]'
                              }`}
                            >
                              {m.valueDisplay} •{' '}
                              {m.isLow ? t.statusLabels.Low : t.statusLabels.Good}
                            </span>
                          )}
                        </div>
                        <p className="text-xs text-slate-700 leading-relaxed">{m.explanation}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Step-by-Step Farmer Action Plan */}
                <div>
                  <h2 className="text-base font-bold text-slate-900 mb-3">
                    {t.recommendedStepsTitle} {currentCropLabel}
                  </h2>
                  <div className="grid md:grid-cols-3 gap-4">
                    <div className="rounded-xl bg-[#F3FAF3] border border-[#CFE8D0] p-4 space-y-2">
                      <div className="font-bold text-sm text-[#144326]">
                        {t.beforeSowingTitle}
                      </div>
                      <ul className="space-y-2 text-xs text-slate-700">
                        {currentResult.stepPlan.beforeSowing.map((step, i) => (
                          <li key={i} className="flex items-start gap-2 leading-relaxed">
                            <CheckCircle2 className="w-3.5 h-3.5 text-[#1F6E3D] mt-0.5 shrink-0" />
                            <span>{step}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="rounded-xl bg-[#FFFDF2] border border-[#F3E6B3] p-4 space-y-2">
                      <div className="font-bold text-sm text-amber-900">{t.duringGrowthTitle}</div>
                      <ul className="space-y-2 text-xs text-slate-700">
                        {currentResult.stepPlan.duringGrowth.map((step, i) => (
                          <li key={i} className="flex items-start gap-2 leading-relaxed">
                            <CheckCircle2 className="w-3.5 h-3.5 text-amber-600 mt-0.5 shrink-0" />
                            <span>{step}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="rounded-xl bg-[#F2F8FD] border border-[#C9E1F5] p-4 space-y-2">
                      <div className="font-bold text-sm text-sky-900">
                        {t.soilCareSavingTitle}
                      </div>
                      <ul className="space-y-2 text-xs text-slate-700">
                        {currentResult.stepPlan.soilCareSaving.map((step, i) => (
                          <li key={i} className="flex items-start gap-2 leading-relaxed">
                            <CheckCircle2 className="w-3.5 h-3.5 text-sky-700 mt-0.5 shrink-0" />
                            <span>{step}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </>
        )}

        {/* ==================== SCREEN 3: HISTORY (POPULATED ONLY BY USER ACTIONS) ==================== */}
        {activeTab === 'history' && (
          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <History className="w-5 h-5 text-[#1F6E3D]" />
                <h1 className="text-xl font-extrabold text-slate-900">{t.historyHeading}</h1>
              </div>
              <div className="flex items-center gap-2">
                {historyRecords.length > 0 && (
                  <button
                    type="button"
                    onClick={handleClearHistory}
                    className="px-3 py-2 rounded-lg border border-rose-200 bg-rose-50 hover:bg-rose-100 text-rose-700 text-xs font-bold"
                  >
                    {t.clearHistoryBtn}
                  </button>
                )}
                <button
                  type="button"
                  onClick={handleResetNewCheck}
                  className="px-3.5 py-2 rounded-lg bg-[#1F6E3D] hover:bg-[#17552F] text-white text-xs font-bold"
                >
                  + {t.newAnalysisBtn}
                </button>
              </div>
            </div>

            {historyRecords.length === 0 ? (
              <div className="text-center py-10 px-4 rounded-xl bg-slate-50 border border-slate-200 space-y-3">
                <p className="text-sm text-slate-500">{t.historyEmpty}</p>
                <button
                  type="button"
                  onClick={() => setActiveTab('input')}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#1F6E3D] text-white text-xs font-bold"
                >
                  {t.goToCheckSoilBtn}
                </button>
              </div>
            ) : (
              <div className="space-y-3">
                {historyRecords.map((rec, idx) => {
                  const localizedCrop =
                    AGRONOMY_CROP_DATASET[rec.report.input.crop]?.localizedName[lang] ||
                    rec.report.input.crop;
                  return (
                    <div
                      key={`${rec.report.id}-${idx}`}
                      className="p-4 rounded-xl border border-slate-200 bg-slate-50/70 flex flex-wrap items-center justify-between gap-4"
                    >
                      <div className="flex items-center gap-3">
                        {rec.imageUrl && (
                          <button
                            type="button"
                            onClick={() => setZoomImageUrl(rec.imageUrl || null)}
                            className="shrink-0 rounded border border-slate-200 overflow-hidden hover:opacity-90"
                          >
                            <img
                              src={rec.imageUrl}
                              alt={rec.imageName || 'Report'}
                              className="w-16 h-12 object-cover"
                            />
                          </button>
                        )}
                        <div>
                          <div className="font-bold text-slate-900 text-sm">
                            {rec.report.input.fieldName} — {localizedCrop}
                          </div>
                          <div className="text-xs text-slate-500 mt-0.5">
                            pH {rec.report.input.ph} | N {rec.report.input.n} | P{' '}
                            {rec.report.input.p} | K {rec.report.input.k} | OC{' '}
                            {rec.report.input.oc}% &nbsp;|&nbsp; {t.testDatePrefix}:{' '}
                            {rec.report.input.testDate}
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => openHistoryRecord(rec)}
                          className="px-3 py-1.5 rounded-lg bg-emerald-100 hover:bg-emerald-200 text-emerald-900 text-xs font-bold"
                        >
                          {t.viewResultsBtn}
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDeleteHistory(rec.report.id)}
                          title={t.deleteBtn}
                          className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {/* ==================== SCREEN 4: HOW IT WORKS ==================== */}
        {activeTab === 'how' && (
          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-5">
            <div>
              <h1 className="text-xl font-extrabold text-slate-900">{t.howItWorksTitle}</h1>
              <p className="text-xs sm:text-sm text-slate-500 mt-1">{t.howItWorksSubtitle}</p>
            </div>

            <div className="grid sm:grid-cols-3 gap-4">
              <div className="p-4 rounded-xl border border-rose-200 bg-rose-50/50">
                <div className="font-bold text-sm text-rose-900">{t.howProblemTitle}</div>
                <p className="text-xs text-slate-700 mt-1.5 leading-relaxed">{t.howProblemDesc}</p>
              </div>
              <div className="p-4 rounded-xl border border-amber-200 bg-amber-50/50">
                <div className="font-bold text-sm text-amber-900">{t.howInputTitle}</div>
                <p className="text-xs text-slate-700 mt-1.5 leading-relaxed">{t.howInputDesc}</p>
              </div>
              <div className="p-4 rounded-xl border border-emerald-200 bg-emerald-50/60">
                <div className="font-bold text-sm text-emerald-900">{t.howOutputTitle}</div>
                <p className="text-xs text-slate-700 mt-1.5 leading-relaxed">{t.howOutputDesc}</p>
              </div>
            </div>

            <div>
              <h2 className="text-sm font-bold text-slate-800 mb-3">{t.supportedCropsTitle}</h2>
              <div className="grid sm:grid-cols-2 gap-3.5">
                {Object.values(AGRONOMY_CROP_DATASET).map((c) => (
                  <div
                    key={c.name}
                    className="p-4 rounded-xl border border-slate-200 bg-slate-50/60 space-y-1.5"
                  >
                    <div className="font-bold text-slate-900 text-sm">
                      {c.localizedName[lang]}
                    </div>
                    <div className="text-xs text-slate-600">
                      <strong>{t.idealPhLabel}:</strong> {c.idealPhMin}–{c.idealPhMax} &nbsp;|&nbsp;{' '}
                      <strong>{t.targetNpkLabel}:</strong> {c.targetN} / {c.targetP} /{' '}
                      {c.targetK}
                    </div>
                    <div className="text-xs text-emerald-800">
                      <strong>{t.soilTypeLabel}:</strong> {c.guidance[lang].idealSoil}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="p-3.5 rounded-xl bg-slate-100 border border-slate-200 text-xs text-slate-600">
              {t.farmerNoteFooter}
            </div>
          </div>
        )}
      </main>

      {/* Full-Size Image Lightbox Modal */}
      {zoomImageUrl && (
        <div
          className="fixed inset-0 z-50 bg-black/75 flex items-center justify-center p-4"
          onClick={() => setZoomImageUrl(null)}
        >
          <div
            className="relative max-w-4xl w-full bg-white rounded-2xl p-3 sm:p-4 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-2 mb-2 border-b border-slate-100">
              <span className="text-sm font-bold text-slate-900">
                {uploadedName || t.uploadedImageCardTitle}
              </span>
              <button
                type="button"
                onClick={() => setZoomImageUrl(null)}
                className="p-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700"
                aria-label="Close"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <img
              src={zoomImageUrl}
              alt={t.uploadedImageCardTitle}
              className="max-h-[80vh] w-full object-contain rounded-lg bg-slate-50"
            />
          </div>
        </div>
      )}
    </div>
  );
};
