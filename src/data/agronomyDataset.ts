import type { LanguageCode } from '../i18n/translations';

export interface LocalizedCropGuidance {
  idealSoil: string;
  nitrogenAdvice: string;
  phosphorusAdvice: string;
  potassiumAdvice: string;
  organicAdvice: string;
}

export interface CropProfile {
  name: string;
  localizedName: Record<LanguageCode, string>;
  idealPhMin: number;
  idealPhMax: number;
  targetN: number;
  targetP: number;
  targetK: number;
  guidance: Record<LanguageCode, LocalizedCropGuidance>;
}

export const AGRONOMY_CROP_DATASET: Record<string, CropProfile> = {
  'Paddy (Rice)': {
    name: 'Paddy (Rice)',
    localizedName: {
      en: 'Paddy (Rice)',
      te: 'వరి (Paddy)',
      hi: 'धान (Paddy)',
    },
    idealPhMin: 6.0,
    idealPhMax: 7.5,
    targetN: 280,
    targetP: 22,
    targetK: 145,
    guidance: {
      en: {
        idealSoil: 'Clayey & water-retentive loam soils',
        nitrogenAdvice: 'Apply Neem-coated Urea in 3 split doses (basal, active tillering, panicle initiation).',
        phosphorusAdvice: 'Apply Single Super Phosphate (SSP) or DAP at puddling; skip extra DAP if P is already High.',
        potassiumAdvice: 'Apply Muriate of Potash (MOP) in 2 splits during puddling and panicle stage.',
        organicAdvice: 'Incorporate green manure (Dhaincha) or well-rotted FYM/compost and use Azospirillum bio-fertilizer.',
      },
      te: {
        idealSoil: 'బంకమట్టి మరియు నీరు నిల్వ ఉంచే లోమ్ నేలలు',
        nitrogenAdvice: 'వేప పూత యూరియాను 3 దశల్లో (నాటు సమయం, పిలకలు వేసే దశ, పొట్ట దశ) వేయండి.',
        phosphorusAdvice: 'దమ్ము సమయంలో సింగిల్ సూపర్ ఫాస్ఫేట్ (SSP) వేయండి; ఫాస్పరస్ ఎక్కువగా ఉంటే అదనపు DAP ఆపండి.',
        potassiumAdvice: 'పొటాష్ (MOP) ను దమ్ములో మరియు పొట్ట దశలో 2 భాగాలుగా వేయండి.',
        organicAdvice: 'జీలుగ పచ్చిరొట్ట ఎరువు లేదా బాగా కుళ్లిన పశువుల ఎరువు మరియు అజోస్పిరిల్లమ్ వాడండి.',
      },
      hi: {
        idealSoil: 'चिकनी और नमी रोकने वाली दोमट मिट्टी',
        nitrogenAdvice: 'नीम-लेपित यूरिया को 3 भागों में (रोपाई, कल्ले निकलने और बाली बनते समय) दें।',
        phosphorusAdvice: 'कद्दू (puddling) के समय SSP या DAP डालें; यदि फास्फोरस पहले से अधिक हो तो अतिरिक्त DAP न डालें।',
        potassiumAdvice: 'म्यूरेट ऑफ पोटाश (MOP) को रोपाई और बाली अवस्था में 2 बार में डालें।',
        organicAdvice: 'ढैंचा हरी खाद या सड़ी हुई गोबर खाद मिलाएं और एज़ोस्पिरिलम जैव-उर्वरक का उपयोग करें।',
      },
    },
  },
  Cotton: {
    name: 'Cotton',
    localizedName: {
      en: 'Cotton',
      te: 'పత్తి (Cotton)',
      hi: 'कपास (Cotton)',
    },
    idealPhMin: 6.5,
    idealPhMax: 8.0,
    targetN: 280,
    targetP: 22,
    targetK: 160,
    guidance: {
      en: {
        idealSoil: 'Deep black soils & well-drained medium red loams',
        nitrogenAdvice: 'Split Nitrogen across 30, 60, and 90 days after sowing instead of one heavy broadcast.',
        phosphorusAdvice: 'Apply basal SSP or 20:20:0:13 complex with FYM during ridge preparation.',
        potassiumAdvice: 'Potash improves boll weight and prevents leaf reddening—apply MOP at flowering if Low.',
        organicAdvice: 'Intercrop with Cowpea or Greengram (1:4 ratio) to fix nitrogen and support soil microbes.',
      },
      te: {
        idealSoil: 'లోతైన నల్ల రేగడి మరియు నీరు ఇంకే ఎర్ర నేలలు',
        nitrogenAdvice: 'నత్రజనిని ఒకేసారి కాకుండా విత్తిన 30, 60, 90 రోజులకు విభజించి వేయండి.',
        phosphorusAdvice: 'బోదెలు చేసే సమయంలో పశువుల ఎరువుతో పాటు SSP వేయండి.',
        potassiumAdvice: 'పూత దశలో పొటాష్ వేస్తే కాయ బరువు పెరుగుతుంది మరియు ఆకు ఎరుపు సమస్య తగ్గుతుంది.',
        organicAdvice: 'పెసర లేదా అలసందను అంతర పంటగా (1:4) వేసి నేల సారం పెంచండి.',
      },
      hi: {
        idealSoil: 'गहरी काली मिट्टी और अच्छे जल निकास वाली मध्यम लाल दोमट',
        nitrogenAdvice: 'एक साथ यूरिया देने के बजाय बुवाई के 30, 60 और 90 दिन पर बांटकर दें।',
        phosphorusAdvice: 'मेड़ बनाते समय गोबर खाद के साथ बेसल SSP या 20:20:0:13 डालें।',
        potassiumAdvice: 'फूल आने पर कम पोटाश वाले खेत में MOP डालें—इससे टिंडे का वजन बढ़ता है और पत्तियां लाल नहीं पड़तीं।',
        organicAdvice: 'मूंग या लोबिया की सह-फसल (1:4) लगाएं ताकि मिट्टी में नाइट्रोजन व जीवांश बढ़ें।',
      },
    },
  },
  Chilli: {
    name: 'Chilli',
    localizedName: {
      en: 'Chilli',
      te: 'మిరప (Chilli)',
      hi: 'मिर्च (Chilli)',
    },
    idealPhMin: 6.0,
    idealPhMax: 7.0,
    targetN: 280,
    targetP: 25,
    targetK: 180,
    guidance: {
      en: {
        idealSoil: 'Well-drained red sandy loam soils',
        nitrogenAdvice: 'Apply Nitrogen in 3–4 splits after transplanting to support continuous flowering and fruiting.',
        phosphorusAdvice: 'Ensure adequate basal Phosphorus for early root anchoring; avoid over-dosing if High.',
        potassiumAdvice: 'Potash boosts pod color, skin firmness, and quality—apply during fruit setting.',
        organicAdvice: 'Apply Neem cake with well-rotted FYM to enrich soil carbon and reduce root nematode risk.',
      },
      te: {
        idealSoil: 'నీరు నిలవని ఎర్ర ఇసుక నేలలు',
        nitrogenAdvice: 'నాటిన తర్వాత 3–4 విడతలుగా నత్రజని వేస్తే నిరంతర పూత, కాయ వస్తుంది.',
        phosphorusAdvice: 'వేర్లు బలంగా పాతుకోవడానికి ప్రారంభంలో సరైన భాస్వరం అందించండి.',
        potassiumAdvice: 'కాయ రంగు మరియు నాణ్యత కోసం కాయ దశలో పొటాష్ వేయండి.',
        organicAdvice: 'బాగా కుళ్లిన పశువుల ఎరువుతో వేప పిండి కలిపి వేయడం వల్ల సేంద్రీయ కర్బనం పెరుగుతుంది.',
      },
      hi: {
        idealSoil: 'अच्छे जल निकास वाली लाल बलुई दोमट मिट्टी',
        nitrogenAdvice: 'रोपाई के बाद लगातार फूल और फल के लिए नाइट्रोजन को 3-4 किस्तों में दें।',
        phosphorusAdvice: 'शुरुआती जड़ विकास के लिए बुवाई/रोपाई पर पर्याप्त फास्फोरस दें; अधिक होने पर अतिरिक्त न डालें।',
        potassiumAdvice: 'फल बनते समय पोटाश देने से मिर्च का रंग, चमक और गुणवत्ता बेहतर होती है।',
        organicAdvice: 'सड़ी गोबर खाद के साथ नीम की खली मिलाएं ताकि जैविक कार्बन बढ़े और जड़ कीट कम हों।',
      },
    },
  },
  Maize: {
    name: 'Maize',
    localizedName: {
      en: 'Maize',
      te: 'మొక్కజొన్న (Maize)',
      hi: 'मक्का (Maize)',
    },
    idealPhMin: 6.5,
    idealPhMax: 7.8,
    targetN: 280,
    targetP: 22,
    targetK: 145,
    guidance: {
      en: {
        idealSoil: 'Well-drained loam to clay loam without water stagnation',
        nitrogenAdvice: 'Split Urea across sowing, knee-high stage (30 DAS), and tasseling (50 DAS).',
        phosphorusAdvice: 'Place SSP/DAP near root zone at sowing; skip excess DAP if reserves are High.',
        potassiumAdvice: 'Adequate Potash strengthens stalks and helps prevent lodging during heavy wind.',
        organicAdvice: 'Use previous crop residue as surface mulch and incorporate FYM before ridging.',
      },
      te: {
        idealSoil: 'నీరు నిలవని లోమ్ నుండి బంక లోమ్ నేలలు',
        nitrogenAdvice: 'విత్తేటప్పుడు, మోకాలి ఎత్తు దశలో (30 రోజులు), మరియు పుష్పించే దశలో (50 రోజులు) యూరియా వేయండి.',
        phosphorusAdvice: 'విత్తేటప్పుడు వేర్ల దగ్గర SSP/DAP వేయండి; నిల్వలు ఎక్కువగా ఉంటే తగ్గించండి.',
        potassiumAdvice: 'సరైన పొటాష్ వల్ల మొక్క కాండం బలంగా ఉండి గాలికి పడిపోదు.',
        organicAdvice: 'పాత పంట అవశేషాలను మల్చింగ్‌గా వాడి, పశువుల ఎరువును భూమిలో కలపండి.',
      },
      hi: {
        idealSoil: 'बिना जलभराव वाली दोमट से चिकनी दोमट मिट्टी',
        nitrogenAdvice: 'बुवाई, घुटने बराबर ऊंचाई (30 दिन) और झंडी निकलने (50 दिन) पर यूरिया को बांटकर दें।',
        phosphorusAdvice: 'बुवाई के समय जड़ क्षेत्र के पास SSP/DAP दें; यदि मिट्टी में पर्याप्त हो तो मात्रा घटाएं।',
        potassiumAdvice: 'पर्याप्त पोटाश तने को मजबूत बनाता है और तेज हवा में फसल गिरने से बचाता है।',
        organicAdvice: 'पिछली फसल के अवशेषों से पलवार (मल्चिंग) करें और जुताई से पहले गोबर खाद मिलाएं।',
      },
    },
  },
  Groundnut: {
    name: 'Groundnut',
    localizedName: {
      en: 'Groundnut',
      te: 'వేరుశనగ (Groundnut)',
      hi: 'मूंगफली (Groundnut)',
    },
    idealPhMin: 6.2,
    idealPhMax: 7.3,
    targetN: 240,
    targetP: 22,
    targetK: 145,
    guidance: {
      en: {
        idealSoil: 'Loose, well-aerated light sandy loam for peg penetration',
        nitrogenAdvice: 'Needs only a light starter Nitrogen dose; treat seeds with Rhizobium before sowing.',
        phosphorusAdvice: 'Prefer SSP (provides Sulphur + Calcium) instead of excess DAP if P is adequate.',
        potassiumAdvice: 'Supplement Potash if Low to reduce hollow pods and improve kernel filling.',
        organicAdvice: 'Apply Gypsum at flowering for calcium and enrich soil with Trichoderma-treated FYM.',
      },
      te: {
        idealSoil: 'ఊడలు సులభంగా దిగడానికి గుల్లగా ఉండే ఇసుక లోమ్ నేలలు',
        nitrogenAdvice: 'తక్కువ నత్రజని సరిపోతుంది; విత్తే ముందు రైజోబియంతో విత్తన శుద్ధి చేయండి.',
        phosphorusAdvice: 'సల్ఫర్ మరియు కాల్షియం లభించే SSP వాడడం వేరుశనగకు మేలు చేస్తుంది.',
        potassiumAdvice: 'తొలుకలు తగ్గించి, గింజ బలంగా ఊరడానికి తక్కువగా ఉంటే పొటాష్ వేయండి.',
        organicAdvice: 'పూత దశలో జిప్సం వేసి, ట్రైకోడెర్మా కలిపిన పశువుల ఎరువును ఉపయోగించండి.',
      },
      hi: {
        idealSoil: 'भुरभुरी और हवादार हल्की बलुई दोमट मिट्टी ताकि खूंटी (pegs) आसानी से अंदर जाएं',
        nitrogenAdvice: 'शुरुआत में हल्की नाइट्रोजन ही काफी है; बुवाई से पहले बीज को राइजोबियम से उपचारित करें।',
        phosphorusAdvice: 'DAP की जगह SSP को प्राथमिकता दें क्योंकि इसमें सल्फर और कैल्शियम भी मिलता है।',
        potassiumAdvice: 'खाली फलियां रोकने और दाने भरने के लिए कमी होने पर पोटाश डालें।',
        organicAdvice: 'फूल आने पर जिप्सम डालें और ट्राइकोडर्मा-मिश्रित गोबर खाद का प्रयोग करें।',
      },
    },
  },
  'Red Gram (Pigeonpea)': {
    name: 'Red Gram (Pigeonpea)',
    localizedName: {
      en: 'Red Gram (Pigeonpea)',
      te: 'కందులు (Red Gram)',
      hi: 'अरहर / तुअर (Red Gram)',
    },
    idealPhMin: 6.5,
    idealPhMax: 7.5,
    targetN: 220,
    targetP: 22,
    targetK: 145,
    guidance: {
      en: {
        idealSoil: 'Medium to deep well-drained loam',
        nitrogenAdvice: 'Minimal Urea required as root nodules fix atmospheric nitrogen naturally.',
        phosphorusAdvice: 'Apply basal SSP at sowing to stimulate deep root nodulation.',
        potassiumAdvice: 'Maintain standard Potash only if soil reading is below 145 kg/ha.',
        organicAdvice: 'Inoculate seeds with Rhizobium + PSB culture before sowing.',
      },
      te: {
        idealSoil: 'నీరు నిలవని మధ్యస్థ నుండి లోతైన లోమ్ నేలలు',
        nitrogenAdvice: 'వేరు బుడిపెలు నత్రజనిని తయారు చేస్తాయి కాబట్టి తక్కువ యూరియా చాలు.',
        phosphorusAdvice: 'వేరు వ్యవస్థ బాగా ఎదగడానికి విత్తేటప్పుడు SSP వేయండి.',
        potassiumAdvice: 'పొటాష్ 145 kg/ha కన్నా తక్కువగా ఉన్నప్పుడే అదనంగా వేయండి.',
        organicAdvice: 'విత్తే ముందు రైజోబియం + PSB జీవ ఎరువులతో విత్తన శుద్ధి చేయండి.',
      },
      hi: {
        idealSoil: 'अच्छे जल निकास वाली मध्यम से गहरी दोमट मिट्टी',
        nitrogenAdvice: 'जड़ की गांठें प्राकृतिक रूप से नाइट्रोजन बनाती हैं, इसलिए बहुत कम यूरिया काफी है।',
        phosphorusAdvice: 'गहरी जड़ और गांठ बनने के लिए बुवाई के समय बेसल SSP डालें।',
        potassiumAdvice: 'यदि मिट्टी में पोटाश 145 kg/ha से कम हो तभी सामान्य पोटाश दें।',
        organicAdvice: 'बुवाई से पहले बीज को राइजोबियम और PSB कल्चर से उपचारित करें।',
      },
    },
  },
  Turmeric: {
    name: 'Turmeric',
    localizedName: {
      en: 'Turmeric',
      te: 'పసుపు (Turmeric)',
      hi: 'हल्दी (Turmeric)',
    },
    idealPhMin: 5.5,
    idealPhMax: 7.5,
    targetN: 280,
    targetP: 25,
    targetK: 200,
    guidance: {
      en: {
        idealSoil: 'Rich loamy or alluvial soil with good drainage',
        nitrogenAdvice: 'Apply Nitrogen in splits at 45 and 90 days after planting alongside earthing-up.',
        phosphorusAdvice: 'Apply basal Phosphorus during bed preparation with compost.',
        potassiumAdvice: 'Turmeric is Potash-loving; ensure full MOP dose for healthy rhizome weight.',
        organicAdvice: 'Apply well-rotted FYM or vermicompost plus leaf mulching on raised beds.',
      },
      te: {
        idealSoil: 'సారవంతమైన మరియు నీరు సులభంగా పోయే లోమ్ నేలలు',
        nitrogenAdvice: 'నాటిన 45 మరియు 90 రోజులకు మట్టి ఎగదోసేటప్పుడు నత్రజని వేయండి.',
        phosphorusAdvice: 'బెడ్లు తయారు చేసే సమయంలో కంపోస్ట్‌తో పాటు భాస్వరం వేయండి.',
        potassiumAdvice: 'పసుపు దుంప ఊరడానికి తగినంత పొటాష్ (MOP) తప్పనిసరి.',
        organicAdvice: 'ఎత్తైన బెడ్లపై వర్మీకంపోస్ట్ మరియు ఆకుల మల్చింగ్ వేయండి.',
      },
      hi: {
        idealSoil: 'अच्छे जल निकास वाली उपजाऊ दोमट या जलोढ़ मिट्टी',
        nitrogenAdvice: 'रोपाई के 45 और 90 दिन बाद मिट्टी चढ़ाते समय नाइट्रोजन को बांटकर दें।',
        phosphorusAdvice: 'क्यारी तैयार करते समय कम्पोस्ट के साथ बेसल फास्फोरस डालें।',
        potassiumAdvice: 'हल्दी को पोटाश की अधिक जरूरत होती है; अच्छी गांठों के लिए पूरी MOP खुराक दें।',
        organicAdvice: 'उठी हुई क्यारियों पर वर्मीकम्पोस्ट/गोबर खाद और पत्तियों की मल्चिंग करें।',
      },
    },
  },
  Sugarcane: {
    name: 'Sugarcane',
    localizedName: {
      en: 'Sugarcane',
      te: 'చెరకు (Sugarcane)',
      hi: 'गन्ना (Sugarcane)',
    },
    idealPhMin: 6.5,
    idealPhMax: 7.5,
    targetN: 300,
    targetP: 25,
    targetK: 180,
    guidance: {
      en: {
        idealSoil: 'Deep loamy soil with balanced moisture retention',
        nitrogenAdvice: 'Split Nitrogen across 30, 60, and 90 days after planting for thick cane tillering.',
        phosphorusAdvice: 'Apply Phosphorus at planting in furrows; avoid extra bags if reading is High.',
        potassiumAdvice: 'Potash improves sugar recovery and stress tolerance—apply in 2 splits.',
        organicAdvice: 'Incorporate press-mud compost or FYM and trash-mulch between rows.',
      },
      te: {
        idealSoil: 'సమతుల్య తేమ నిల్వ ఉండే లోతైన లోమ్ నేలలు',
        nitrogenAdvice: 'నాటిన 30, 60, 90 రోజులకు నత్రజని విడతలుగా వేస్తే గడ బలంగా పెరుగుతుంది.',
        phosphorusAdvice: 'నాటేటప్పుడు సాళ్లలో భాస్వరం వేయండి; స్థాయి ఎక్కువగా ఉంటే తగ్గించండి.',
        potassiumAdvice: 'పొటాష్ చెరకు రసంలో తీపి శాతం మరియు నీటి తట్టుకునే శక్తిని పెంచుతుంది.',
        organicAdvice: 'ప్రెస్-మడ్ కంపోస్ట్ లేదా పశువుల ఎరువు వేసి, వరుసల మధ్య చెత్త మల్చింగ్ చేయండి.',
      },
      hi: {
        idealSoil: 'संतुलित नमी रोकने वाली गहरी दोमट मिट्टी',
        nitrogenAdvice: 'मोटे कल्लों के लिए रोपाई के 30, 60 और 90 दिन बाद नाइट्रोजन को बांटकर डालें।',
        phosphorusAdvice: 'रोपाई के समय कूंड़ों में फास्फोरस डालें; यदि स्तर अधिक हो तो अतिरिक्त बैग न डालें।',
        potassiumAdvice: 'पोटाश गन्ने में मिठास (रिकवरी) और सूखा सहनशक्ति बढ़ाता है—इसे 2 बार में दें।',
        organicAdvice: 'प्रेस-मड कम्पोस्ट या गोबर खाद मिलाएं और कतारों के बीच सूखी पत्ती (मल्च) बिछाएं।',
      },
    },
  },
};

export const SOIL_TYPES = [
  'Red Sandy Loam',
  'Black Cotton Soil',
  'Clay Loam',
  'Alluvial Loam',
  'Light Sandy Loam',
];
