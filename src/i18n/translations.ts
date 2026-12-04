export type LanguageCode = 'en' | 'te' | 'hi';

export interface LanguageOption {
  code: LanguageCode;
  nativeLabel: string;
  shortLabel: string;
}

export const LANGUAGE_OPTIONS: LanguageOption[] = [
  { code: 'en', nativeLabel: 'English', shortLabel: 'EN' },
  { code: 'te', nativeLabel: 'తెలుగు', shortLabel: 'తె' },
  { code: 'hi', nativeLabel: 'हिन्दी', shortLabel: 'हि' },
];

export interface UIStrings {
  brandName: string;
  brandSub: string;
  navCheckSoil: string;
  navResults: string;
  navHistory: string;
  navHowItWorks: string;
  heroTitle: string;
  heroSubtitle: string;
  addReportHeading: string;
  addReportSub: string;
  fieldNameLabel: string;
  fieldNamePlaceholder: string;
  cropLabel: string;
  selectCropPlaceholder: string;
  testDateLabel: string;
  modeUpload: string;
  modeManual: string;
  uploadTitle: string;
  uploadSubtitle: string;
  chooseImageBtn: string;
  changeImageBtn: string;
  viewFullImageBtn: string;
  analyzingImage: string;
  imageLoadedManualHint: string;
  geminiToggleLabel: string;
  geminiKeyPlaceholder: string;
  geminiSaveNote: string;
  uploadedPreviewLabel: string;
  parametersHeading: string;
  optionalNote: string;
  paramPh: string;
  paramN: string;
  paramP: string;
  paramK: string;
  paramOc: string;
  paramZn: string;
  paramFe: string;
  paramMn: string;
  analyzeButton: string;
  validationSelectCrop: string;
  validationEnterValues: string;
  noResultTitle: string;
  noResultDesc: string;
  goToCheckSoilBtn: string;
  resultsHeading: string;
  changeCropLabel: string;
  editInputsBtn: string;
  testDatePrefix: string;
  uploadedImageCardTitle: string;
  uploadedImageZoomHint: string;
  plainSummaryTitle: string;
  whatEachNumberMeansTitle: string;
  microSectionTitle: string;
  soilChartTitle: string;
  recommendedStepsTitle: string;
  beforeSowingTitle: string;
  duringGrowthTitle: string;
  soilCareSavingTitle: string;
  historyHeading: string;
  historyEmpty: string;
  clearHistoryBtn: string;
  viewResultsBtn: string;
  deleteBtn: string;
  newAnalysisBtn: string;
  notTestedLabel: string;
  statusLabels: {
    Good: string;
    Adequate: string;
    Low: string;
    'Very Low': string;
    High: string;
  };
  howItWorksTitle: string;
  howItWorksSubtitle: string;
  howProblemTitle: string;
  howProblemDesc: string;
  howInputTitle: string;
  howInputDesc: string;
  howOutputTitle: string;
  howOutputDesc: string;
  supportedCropsTitle: string;
  idealPhLabel: string;
  targetNpkLabel: string;
  soilTypeLabel: string;
  farmerNoteFooter: string;
}

export const TRANSLATIONS: Record<LanguageCode, UIStrings> = {
  en: {
    brandName: 'Soil Sense',
    brandSub: 'by Agritekh',
    navCheckSoil: 'Check Soil',
    navResults: 'Results & Advice',
    navHistory: 'History',
    navHowItWorks: 'How It Works',
    heroTitle: 'Understand Your Soil in Simple Words',
    heroSubtitle: 'Upload your soil test report image or enter your values manually and select your crop to get clear, farmer-friendly advice.',
    addReportHeading: 'Soil Test Input',
    addReportSub: 'Select the crop you plan to grow, then upload a report image or enter values from your soil card.',
    fieldNameLabel: 'Field Name (Optional)',
    fieldNamePlaceholder: 'e.g. North Plot / Field 1',
    cropLabel: 'Crop You Want to Grow *',
    selectCropPlaceholder: '-- Select a crop --',
    testDateLabel: 'Test Date',
    modeUpload: 'Upload Report Image',
    modeManual: 'Enter Values Manually',
    uploadTitle: 'Upload Soil Test Report Image',
    uploadSubtitle: 'View your uploaded report image right here and alongside your results.',
    chooseImageBtn: 'Choose Report Image',
    changeImageBtn: 'Change Image',
    viewFullImageBtn: 'View Full Image',
    analyzingImage: 'Reading values from your image...',
    imageLoadedManualHint: 'Image loaded. If values did not auto-fill, read the numbers from your image above, enter them below, select your crop, and click Explain My Soil Report.',
    geminiToggleLabel: 'Optional: Add Gemini Key to auto-read camera photos',
    geminiKeyPlaceholder: 'Paste Gemini API key (optional)',
    geminiSaveNote: 'Soil Sense sample PNG reports auto-fill without any key.',
    uploadedPreviewLabel: 'Uploaded Soil Report Image',
    parametersHeading: 'Soil Test Numbers',
    optionalNote: 'Zinc, Iron & Manganese are optional if not listed on your report.',
    paramPh: 'pH *',
    paramN: 'Nitrogen (N) kg/ha *',
    paramP: 'Phosphorus (P) kg/ha *',
    paramK: 'Potassium (K) kg/ha *',
    paramOc: 'Organic Carbon (%) *',
    paramZn: 'Zinc (Zn) ppm',
    paramFe: 'Iron (Fe) ppm',
    paramMn: 'Manganese (Mn) ppm',
    analyzeButton: 'Explain My Soil Report',
    validationSelectCrop: 'Please select which crop you want to grow first.',
    validationEnterValues: 'Please enter pH, Nitrogen (N), Phosphorus (P), Potassium (K), and Organic Carbon (%).',
    noResultTitle: 'No Soil Report Selected Yet',
    noResultDesc: 'Upload a soil report image or enter your soil test numbers and pick a crop to see your simple explanation.',
    goToCheckSoilBtn: 'Go to Check Soil',
    resultsHeading: 'Your Soil Report Explained',
    changeCropLabel: 'Switch Crop:',
    editInputsBtn: 'Back / New Check',
    testDatePrefix: 'Date',
    uploadedImageCardTitle: 'Uploaded Report Image',
    uploadedImageZoomHint: 'Click image to zoom',
    plainSummaryTitle: 'What Your Soil Report Means (In Simple Words)',
    whatEachNumberMeansTitle: 'What Each Test Number Tells You',
    microSectionTitle: 'Soil Vitamins (Micronutrients: Zinc, Iron, Manganese)',
    soilChartTitle: 'Nutrient Level Comparison',
    recommendedStepsTitle: 'Simple Action Plan for',
    beforeSowingTitle: '1. Before Sowing (Land Preparation)',
    duringGrowthTitle: '2. While Crop Grows (Fertilizer Timing)',
    soilCareSavingTitle: '3. Soil Care & Money-Saving Tips',
    historyHeading: 'Analyzed Report History',
    historyEmpty: 'No history yet. Reports you analyze or upload will appear here automatically.',
    clearHistoryBtn: 'Clear All',
    viewResultsBtn: 'Open Report',
    deleteBtn: 'Remove',
    newAnalysisBtn: 'Check New Soil',
    notTestedLabel: 'Not entered',
    statusLabels: {
      Good: 'Good',
      Adequate: 'Enough',
      Low: 'Low',
      'Very Low': 'Very Low',
      High: 'High',
    },
    howItWorksTitle: 'How Soil Sense Works',
    howItWorksSubtitle: 'A simple tool built to help farmers understand lab soil cards without confusing technical terms.',
    howProblemTitle: 'The Problem',
    howProblemDesc: 'Soil health cards only print numbers like kg/ha and ppm. Farmers are rarely told in plain language what is lacking or what steps fit their crop.',
    howInputTitle: 'What You Give',
    howInputDesc: 'Select the crop you plan to grow, and either upload your soil report image or enter the numbers from your soil card.',
    howOutputTitle: 'What You Get',
    howOutputDesc: 'Your uploaded image alongside plain-language explanations of every nutrient and simple crop-specific steps in English, Telugu, or Hindi.',
    supportedCropsTitle: 'Crops Supported',
    idealPhLabel: 'Best pH',
    targetNpkLabel: 'Ideal N / P / K',
    soilTypeLabel: 'Best Soil',
    farmerNoteFooter: 'Early-stage prototype running locally in your browser. Please verify exact fertilizer quantities with a local agricultural officer before purchase.',
  },
  te: {
    brandName: 'సాయిల్ సెన్స్',
    brandSub: 'అగ్రిటెక్ ద్వారా',
    navCheckSoil: 'మట్టి పరీక్ష',
    navResults: 'ఫలితాలు & సలహా',
    navHistory: 'చరిత్ర',
    navHowItWorks: 'ఇది ఎలా పనిచేస్తుంది',
    heroTitle: 'మీ మట్టి నివేదికను సులభంగా అర్థం చేసుకోండి',
    heroSubtitle: 'మీ మట్టి పరీక్ష ఫోటోను అప్‌లోడ్ చేయండి లేదా విలువలు నమోదు చేసి పంటను ఎంచుకోండి — మీ పంటకు సులభమైన సలహాలు పొందండి.',
    addReportHeading: 'మట్టి పరీక్ష వివరాలు',
    addReportSub: 'మీరు వేయాలనుకున్న పంటను ఎంచుకుని, రిపోర్ట్ ఫోటో అప్‌లోడ్ చేయండి లేదా సంఖ్యలు నమోదు చేయండి.',
    fieldNameLabel: 'పొలం పేరు (ఐచ్ఛికం)',
    fieldNamePlaceholder: 'ఉదా. ఉత్తర పొలం / పొలం 1',
    cropLabel: 'మీరు ఏ పంట వేయాలనుకుంటున్నారు? *',
    selectCropPlaceholder: '-- పంటను ఎంచుకోండి --',
    testDateLabel: 'పరీక్ష తేదీ',
    modeUpload: 'రిపోర్ట్ చిత్రం అప్‌లోడ్ చేయండి',
    modeManual: 'విలువలు నేరుగా నమోదు చేయండి',
    uploadTitle: 'మట్టి పరీక్ష రిపోర్ట్ ఫోటో అప్‌లోడ్ చేయండి',
    uploadSubtitle: 'అప్‌లోడ్ చేసిన ఫోటోను ఇక్కడ మరియు ఫలితాల పేజీలో కూడా చూడవచ్చు.',
    chooseImageBtn: 'ఫోటో ఎంచుకోండి',
    changeImageBtn: 'ఫోటో మార్చండి',
    viewFullImageBtn: 'పెద్దదిగా చూడండి',
    analyzingImage: 'ఫోటో నుండి విలువలు చదువుతోంది...',
    imageLoadedManualHint: 'ఫోటో లోడ్ అయింది. విలువలు స్వయంచాలకంగా రాకపోతే, పై చిత్రం చూసి కింద సంఖ్యలు నమోదు చేసి పంటను ఎంచుకోండి.',
    geminiToggleLabel: 'ఐచ్ఛికం: బయటి ఫోటోలు చదవడానికి Gemini Key ఇవ్వండి',
    geminiKeyPlaceholder: 'Gemini API కీ (ఐచ్ఛికం)',
    geminiSaveNote: 'సాయిల్ సెన్స్ నమూనా PNG చిత్రాలు కీ లేకుండానే చదవబడతాయి.',
    uploadedPreviewLabel: 'అప్‌లోడ్ చేసిన మట్టి రిపోర్ట్ ఫోటో',
    parametersHeading: 'మట్టి పరీక్ష సంఖ్యలు',
    optionalNote: 'రిపోర్టులో లేకపోతే జింక్, ఇనుము, మాంగనీస్ వదిలేయవచ్చు.',
    paramPh: 'pH (నేల స్వభావం) *',
    paramN: 'నత్రజని (N) కిలో/హె *',
    paramP: 'భాస్వరం (P) కిలో/హె *',
    paramK: 'పొటాషియం (K) కిలో/హె *',
    paramOc: 'సేంద్రీయ కర్బనం (%) *',
    paramZn: 'జింక్ (Zn) ppm',
    paramFe: 'ఇనుము (Fe) ppm',
    paramMn: 'మాంగనీస్ (Mn) ppm',
    analyzeButton: 'నా మట్టి నివేదికను వివరించండి',
    validationSelectCrop: 'దయచేసి ముందుగా మీరు వేయాలనుకున్న పంటను ఎంచుకోండి.',
    validationEnterValues: 'దయచేసి pH, నత్రజని (N), భాస్వరం (P), పొటాషియం (K), మరియు సేంద్రీయ కర్బనం (%) నమోదు చేయండి.',
    noResultTitle: 'ఇంకా ఏ మట్టి నివేదిక ఎంచుకోలేదు',
    noResultDesc: 'సులభమైన వివరణ చూడటానికి ముందుగా మట్టి పరీక్ష ఫోటో అప్‌లోడ్ చేయండి లేదా సంఖ్యలు నమోదు చేసి పంటను ఎంచుకోండి.',
    goToCheckSoilBtn: 'మట్టి పరీక్షకు వెళ్లండి',
    resultsHeading: 'మీ మట్టి నివేదిక వివరణ',
    changeCropLabel: 'పంట మార్చండి:',
    editInputsBtn: 'వెనక్కి / కొత్త పరీక్ష',
    testDatePrefix: 'తేదీ',
    uploadedImageCardTitle: 'అప్‌లోడ్ చేసిన రిపోర్ట్ చిత్రం',
    uploadedImageZoomHint: 'పెద్దదిగా చూడటానికి క్లిక్ చేయండి',
    plainSummaryTitle: 'మీ మట్టి పరిస్థితి (సులభమైన మాటల్లో)',
    whatEachNumberMeansTitle: 'ప్రతి సంఖ్య అర్థం ఏమిటి',
    microSectionTitle: 'సూక్ష్మ పోషకాలు (మొక్కల విటమిన్లు: జింక్, ఇనుము, మాంగనీస్)',
    soilChartTitle: 'పోషకాల స్థాయి పోలిక',
    recommendedStepsTitle: 'ఈ పంటకు చేయవలసిన పనులు:',
    beforeSowingTitle: '1. విత్తడానికి ముందు (దుక్కిలో)',
    duringGrowthTitle: '2. పంట పెరిగే సమయంలో',
    soilCareSavingTitle: '3. నేల సంరక్షణ & ఖర్చు ఆదా చిట్కాలు',
    historyHeading: 'విశ్లేషించిన నివేదికల చరిత్ర',
    historyEmpty: 'ఇంకా చరిత్ర లేదు. మీరు విశ్లేషించిన లేదా అప్‌లోడ్ చేసిన నివేదికలు ఇక్కడ కనిపిస్తాయి.',
    clearHistoryBtn: 'అన్నీ తొలగించు',
    viewResultsBtn: 'ఫలితాలు చూడండి',
    deleteBtn: 'తొలగించు',
    newAnalysisBtn: 'కొత్త మట్టి పరీక్ష',
    notTestedLabel: 'నమోదు కాలేదు',
    statusLabels: {
      Good: 'బాగుంది',
      Adequate: 'సరిపడా',
      Low: 'తక్కువ',
      'Very Low': 'చాలా తక్కువ',
      High: 'ఎక్కువ',
    },
    howItWorksTitle: 'సాయిల్ సెన్స్ ఎలా పనిచేస్తుంది',
    howItWorksSubtitle: 'ల్యాబ్ మట్టి పరీక్ష సంఖ్యలను రైతుకు అర్థమయ్యే సులభ భాషలో వివరించే నమూనా.',
    howProblemTitle: 'సమస్య',
    howProblemDesc: 'మట్టి కార్డుల్లో kg/ha, ppm వంటి సంఖ్యలు మాత్రమే ఉంటాయి. ఏ లోపం ఉంది, ఏ పంటకు ఏమి వేయాలో సాధారణ రైతులకు స్పష్టంగా అర్థం కాదు.',
    howInputTitle: 'మీరు ఇచ్చే సమాచారం',
    howInputDesc: 'మీరు వేయాలనుకున్న పంటను ఎంచుకుని, రిపోర్ట్ ఫోటో అప్‌లోడ్ చేయండి లేదా సంఖ్యలు టైప్ చేయండి.',
    howOutputTitle: 'మీకు లభించే ఫలితం',
    howOutputDesc: 'ప్రతి పోషకం ఎందుకు అవసరమో సులభమైన వివరణ మరియు మీ పంటకు తగిన ఎరువుల సూచనలు.',
    supportedCropsTitle: 'మద్దతు ఉన్న పంటలు',
    idealPhLabel: 'సరైన pH',
    targetNpkLabel: 'ఆదర్శ N / P / K',
    soilTypeLabel: 'అనుకూల నేల',
    farmerNoteFooter: 'ఇది బ్రౌజర్‌లో నడిచే ప్రారంభ నమూనా. ఎరువులు వేసే ముందు స్థానిక వ్యవసాయ అధికారి సలహా తీసుకోండి.',
  },
  hi: {
    brandName: 'सॉइल सेंस',
    brandSub: 'एग्रीटेक द्वारा',
    navCheckSoil: 'मिट्टी जांच',
    navResults: 'परिणाम व सलाह',
    navHistory: 'इतिहास',
    navHowItWorks: 'यह कैसे काम करता है',
    heroTitle: 'अपनी मिट्टी की रिपोर्ट आसान शब्दों में समझें',
    heroSubtitle: 'मिट्टी जांच की फोटो अपलोड करें या मान भरकर अपनी फसल चुनें — अपनी फसल के लिए सरल सलाह पाएं।',
    addReportHeading: 'मिट्टी जांच विवरण',
    addReportSub: 'आप जो फसल उगाना चाहते हैं उसे चुनें, फिर रिपोर्ट की फोटो अपलोड करें या मान दर्ज करें।',
    fieldNameLabel: 'खेत का नाम (वैकल्पिक)',
    fieldNamePlaceholder: 'जैसे उत्तरी प्लॉट / खेत 1',
    cropLabel: 'आप कौन सी फसल उगाना चाहते हैं? *',
    selectCropPlaceholder: '-- फसल चुनें --',
    testDateLabel: 'जांच की तारीख',
    modeUpload: 'रिपोर्ट फोटो अपलोड करें',
    modeManual: 'मान स्वयं दर्ज करें',
    uploadTitle: 'मिट्टी जांच रिपोर्ट की फोटो अपलोड करें',
    uploadSubtitle: 'आप अपलोड की गई फोटो को यहीं और परिणाम पेज पर भी देख सकते हैं।',
    chooseImageBtn: 'रिपोर्ट फोटो चुनें',
    changeImageBtn: 'फोटो बदलें',
    viewFullImageBtn: 'बड़ी फोटो देखें',
    analyzingImage: 'फोटो से मिट्टी के मान पढ़े जा रहे हैं...',
    imageLoadedManualHint: 'फोटो लोड हो गई है। यदि मान अपने आप नहीं भरे, तो ऊपर की फोटो देखकर नीचे संख्याएं भरें, फसल चुनें और बटन दबाएं।',
    geminiToggleLabel: 'वैकल्पिक: कैमरा फोटो पढ़ने के लिए Gemini Key डालें',
    geminiKeyPlaceholder: 'Gemini API कुंजी (वैकल्पिक)',
    geminiSaveNote: 'सॉइल सेंस सैंपल PNG फोटो बिना किसी कुंजी के अपने आप पढ़ी जाती हैं।',
    uploadedPreviewLabel: 'अपलोड की गई मिट्टी रिपोर्ट फोटो',
    parametersHeading: 'मिट्टी जांच के आंकड़े',
    optionalNote: 'यदि रिपोर्ट में न हो तो जिंक, आयरन और मैंगनीज खाली छोड़ सकते हैं।',
    paramPh: 'pH मान *',
    paramN: 'नाइट्रोजन (N) किग्रा/हे *',
    paramP: 'फास्फोरस (P) किग्रा/हे *',
    paramK: 'पोटाशियम (K) किग्रा/हे *',
    paramOc: 'जैविक कार्बन (%) *',
    paramZn: 'जिंक (Zn) ppm',
    paramFe: 'आयरन (Fe) ppm',
    paramMn: 'मैंगनीज (Mn) ppm',
    analyzeButton: 'मेरी मिट्टी रिपोर्ट समझाएं',
    validationSelectCrop: 'कृपया पहले वह फसल चुनें जिसे आप उगाना चाहते हैं।',
    validationEnterValues: 'कृपया pH, नाइट्रोजन (N), फास्फोरस (P), पोटाशियम (K) और जैविक कार्बन (%) दर्ज करें।',
    noResultTitle: 'अभी कोई मिट्टी रिपोर्ट नहीं चुनी गई है',
    noResultDesc: 'आसान व्याख्या देखने के लिए पहले मिट्टी रिपोर्ट की फोटो अपलोड करें या मान भरकर फसल चुनें।',
    goToCheckSoilBtn: 'मिट्टी जांच पर जाएं',
    resultsHeading: 'आपकी मिट्टी रिपोर्ट की सरल व्याख्या',
    changeCropLabel: 'फसल बदलें:',
    editInputsBtn: 'वापस / नई जांच',
    testDatePrefix: 'तारीख',
    uploadedImageCardTitle: 'अपलोड की गई रिपोर्ट फोटो',
    uploadedImageZoomHint: 'बड़ा देखने के लिए क्लिक करें',
    plainSummaryTitle: 'आपकी मिट्टी क्या कहती है (आसान भाषा में)',
    whatEachNumberMeansTitle: 'हर आंकड़े का सरल मतलब',
    microSectionTitle: 'सूक्ष्म पोषक तत्व (पौधों के विटामिन: जिंक, आयरन, मैंगनीज)',
    soilChartTitle: 'पोषक तत्वों की तुलना',
    recommendedStepsTitle: 'इस फसल के लिए आसान कार्य योजना:',
    beforeSowingTitle: '1. बुवाई से पहले (खेत की तैयारी)',
    duringGrowthTitle: '2. फसल बढ़ने के दौरान (खाद का समय)',
    soilCareSavingTitle: '3. मिट्टी की देखभाल व खर्च बचत',
    historyHeading: 'विश्लेषण इतिहास',
    historyEmpty: 'अभी कोई इतिहास नहीं है। आपके द्वारा जांची या अपलोड की गई रिपोर्ट यहां दिखाई देंगी।',
    clearHistoryBtn: 'सभी हटाएं',
    viewResultsBtn: 'रिपोर्ट खोलें',
    deleteBtn: 'हटाएं',
    newAnalysisBtn: 'नई मिट्टी जांच',
    notTestedLabel: 'दर्ज नहीं',
    statusLabels: {
      Good: 'अच्छा',
      Adequate: 'पर्याप्त',
      Low: 'कम',
      'Very Low': 'बहुत कम',
      High: 'अधिक',
    },
    howItWorksTitle: 'सॉइल सेंस कैसे काम करता है',
    howItWorksSubtitle: 'लैब मिट्टी रिपोर्ट के कठिन आंकड़ों को किसानों के लिए सरल भाषा में समझाने का उपकरण।',
    howProblemTitle: 'समस्या',
    howProblemDesc: 'मिट्टी कार्ड में केवल kg/ha और ppm जैसे आंकड़े होते हैं। किसान को सरल भाषा में यह समझ नहीं आता कि क्या कम है और फसल के लिए क्या डालना है।',
    howInputTitle: 'आप क्या देते हैं',
    howInputDesc: 'अपनी फसल चुनें और या तो मिट्टी रिपोर्ट की फोटो अपलोड करें या कार्ड के नंबर भरें।',
    howOutputTitle: 'आपको क्या मिलता है',
    howOutputDesc: 'हर पोषक तत्व का आसान मतलब, कमी या अधिकता की पहचान, और आपकी भाषा में फसल-अनुसार कदम।',
    supportedCropsTitle: 'समर्थित फसलें',
    idealPhLabel: 'आदर्श pH',
    targetNpkLabel: 'लक्ष्य N / P / K',
    soilTypeLabel: 'उपयुक्त मिट्टी',
    farmerNoteFooter: 'यह ब्राउज़र में चलने वाला प्रारंभिक प्रोटोटाइप है। खाद खरीदने से पहले स्थानीय कृषि अधिकारी से मात्रा की पुष्टि करें।',
  },
};
