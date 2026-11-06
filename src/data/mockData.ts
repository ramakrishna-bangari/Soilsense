import { SoilReportSample, FAQItem, Testimonial } from '../types';

export const SAMPLE_REPORTS: SoilReportSample[] = [
  {
    id: 'TS-WGL-2024-082',
    farmerName: 'Ramesh Reddy G.',
    village: 'Dharmaram, Geesugonda Mandal',
    district: 'Warangal Rural',
    state: 'Telangana',
    surveyNumber: 'Sy. No. 142/B',
    soilType: 'Red Sandy Loam (Chalka Soils / ఎర్ర నేలలు)',
    sampleDate: 'October 2024',
    acreage: 3.5,
    currentCrop: 'Chilli & Cotton (మిరప / పత్తి)',
    overallScore: 68,
    statusSummary: 'Moderate Soil Vitality. Needs Organic Carbon restoration and Zinc replenishment.',
    metrics: [
      {
        id: 'ph',
        name: 'Soil Reaction (pH)',
        teluguName: 'నేల ఆమ్ల/క్షార గుణం (pH)',
        category: 'physical',
        value: 6.4,
        unit: 'scale',
        status: 'optimum',
        benchmarkRange: '6.5 - 7.5 (Slightly Acidic to Neutral)',
        plainExplanation: 'Your soil is gently acidic, which is healthy for chilli and cotton roots to drink water and nutrients.',
        teluguExplanation: 'నేల pH సాధారణ స్థితిలో ఉంది. వేర్లు పోషకాలను సులభంగా గ్రహించగలవు.',
        farmerTip: 'No lime or gypsum needed at this stage. Keep adding farmyard manure.',
      },
      {
        id: 'oc',
        name: 'Organic Carbon (OC)',
        teluguName: 'సేంద్రియ కర్బనం (Organic Carbon)',
        category: 'physical',
        value: 0.38,
        unit: '%',
        status: 'low',
        benchmarkRange: '0.50% - 0.75%',
        plainExplanation: 'Low organic matter means soil loses moisture quickly under harsh summer sun and fertilizer washes away.',
        teluguExplanation: 'సేంద్రియ కర్బనం తక్కువగా ఉంది. భూమి తేమను ఎక్కువసేపు నిలుపుకోలేదు.',
        farmerTip: 'Apply 4–5 cartloads of well-rotted FYM (పశువుల ఎరువు) or green manuring before next sowing.',
      },
      {
        id: 'n',
        name: 'Available Nitrogen (N)',
        teluguName: 'లభ్య నత్రజని (Nitrogen)',
        category: 'primary',
        value: 198,
        unit: 'kg/ha',
        status: 'low',
        benchmarkRange: '280 - 560 kg/ha',
        plainExplanation: 'Plants may exhibit pale leaves and slower vegetative growth without steady nitrogen.',
        teluguExplanation: 'నత్రజని తక్కువ. ఆకులు పసుపు రంగులోకి మారి మొక్క పెరుగుదల మందగిస్తుంది.',
        farmerTip: 'Split Urea applications into 3 phases instead of 1 bulk dose to prevent leaching in sandy loam.',
      },
      {
        id: 'p',
        name: 'Available Phosphorus (P₂O₅)',
        teluguName: 'లభ్య భాస్వరం (Phosphorus)',
        category: 'primary',
        value: 26.5,
        unit: 'kg/ha',
        status: 'optimum',
        benchmarkRange: '22 - 55 kg/ha',
        plainExplanation: 'Good level. Roots will establish deeply and early flowering will be vigorous.',
        teluguExplanation: 'భాస్వరం సరైన మోతాదులో ఉంది. వేర్లు బలంగా నాటుకుంటాయి.',
        farmerTip: 'Maintain standard DAP or SSP basal dose without overspending on excess phosphatic fertilizers.',
      },
      {
        id: 'k',
        name: 'Available Potassium (K₂O)',
        teluguName: 'లభ్య పొటాష్ (Potassium)',
        category: 'primary',
        value: 290,
        unit: 'kg/ha',
        status: 'optimum',
        benchmarkRange: '145 - 337 kg/ha',
        plainExplanation: 'Protects chilli crops from pod borer stress and improves fruit color and skin firmness.',
        teluguExplanation: 'పొటాష్ మంచి స్థాయిలో ఉంది. తెగుళ్లను తట్టుకునే శక్తిని మరియు కాయల నాణ్యతను పెంచుతుంది.',
        farmerTip: 'Apply MOP (Muriate of Potash) during pod formation stage for export-grade pungency and weight.',
      },
      {
        id: 'zn',
        name: 'Available Zinc (Zn)',
        teluguName: 'జింక్ లోపం (Zinc)',
        category: 'micronutrient',
        value: 0.48,
        unit: 'ppm',
        status: 'deficient',
        benchmarkRange: '0.6 - 1.2 ppm',
        plainExplanation: 'Deficient. Can lead to "little leaf" symptom and stunted inter-nodal distance in chilli.',
        teluguExplanation: 'జింక్ లోపం ఉంది. ఆకులు చిన్నవిగా మారి ముడుచుకుపోయే అవకాశం ఉంది.',
        farmerTip: 'Soil application of Zinc Sulphate (25 kg/ha) or foliar spray (0.2% ZnSO4) after 30 days.',
      },
    ],
    cropAdvice: [
      {
        cropName: 'Chilli (Teja / Wonder Hot)',
        teluguCropName: 'మిరప',
        suitableSoilType: 'Well-drained red loam with good aeration',
        idealPH: '6.0 - 7.0',
        currentSuitabilityScore: 84,
        suitabilityStatus: 'Highly Suitable',
        keyRecommendation: 'Top up Zinc early during transplanting to avoid flower drop.',
        suggestedBasalApplication: 'Apply 50 kg DAP + 25 kg MOP + 10 kg Zinc Sulphate per acre during land preparation.',
        organicIntervention: 'Spread Neem cake (150 kg/acre) to suppress root nematode damage common in red soils.',
      },
      {
        cropName: 'Cotton (Bt Hybrid)',
        teluguCropName: 'పత్తి',
        suitableSoilType: 'Medium red loam or mixed black soil',
        idealPH: '6.5 - 8.0',
        currentSuitabilityScore: 78,
        suitabilityStatus: 'Highly Suitable',
        keyRecommendation: 'Supplement foliar Magnesium & Boron at square formation to curb leaf reddening.',
        suggestedBasalApplication: 'Basal dose of 20:20:0:13 complex with FYM. Avoid single heavy nitrogen broadcast.',
        organicIntervention: 'Intercrop with Cowpea or Greengram (1:4 ratio) to trap pests and fix biological nitrogen.',
      },
      {
        cropName: 'Red Gram (Pigeonpea)',
        teluguCropName: 'కందులు',
        suitableSoilType: 'Deep well-aerated loam',
        idealPH: '6.5 - 7.5',
        currentSuitabilityScore: 88,
        suitabilityStatus: 'Highly Suitable',
        keyRecommendation: 'Excellent rotation candidate. Will help naturally recharge low soil nitrogen for next cycle.',
        suggestedBasalApplication: 'Low nitrogen requirement. Only 8 kg Urea + 40 kg SSP per acre.',
        organicIntervention: 'Treat seeds with Rhizobium culture prior to sowing.',
      }
    ],
    seasonalTrends: [
      { season: 'Kharif 2023', score: 58, organicCarbon: 0.31, ph: 6.2 },
      { season: 'Rabi 2023-24', score: 62, organicCarbon: 0.34, ph: 6.3 },
      { season: 'Kharif 2024', score: 68, organicCarbon: 0.38, ph: 6.4 },
      { season: 'Projected 2025', score: 76, organicCarbon: 0.46, ph: 6.6 },
    ]
  },
  {
    id: 'TS-KRN-2024-119',
    farmerName: 'Mallesh Yadav B.',
    village: 'Tadikal, Manakondur Mandal',
    district: 'Karimnagar',
    state: 'Telangana',
    surveyNumber: 'Sy. No. 88/1',
    soilType: 'Deep Black Cotton Soil (Nalla Regadi / నల్ల రేగడి)',
    sampleDate: 'September 2024',
    acreage: 4.2,
    currentCrop: 'Paddy & Maize (వరి / మొక్కజొన్న)',
    overallScore: 74,
    statusSummary: 'Good Soil Fertility. High water retention; needs sulfur balance and drainage management.',
    metrics: [
      {
        id: 'ph',
        name: 'Soil Reaction (pH)',
        teluguName: 'నేల ఆమ్ల/క్షార గుణం (pH)',
        category: 'physical',
        value: 7.9,
        unit: 'scale',
        status: 'high',
        benchmarkRange: '6.5 - 7.5',
        plainExplanation: 'Slightly alkaline. High clay buffers nutrients, but micronutrient availability slows down.',
        teluguExplanation: 'నేల స్వల్ప క్షార స్థితిలో ఉంది. సూక్ష్మ పోషకాలు సులభంగా కరగవు.',
        farmerTip: 'Incorporate composted green manure like Dhaincha or Sunhemp to naturally moderate high alkalinity.',
      },
      {
        id: 'oc',
        name: 'Organic Carbon (OC)',
        teluguName: 'సేంద్రియ కర్బనం (Organic Carbon)',
        category: 'physical',
        value: 0.54,
        unit: '%',
        status: 'optimum',
        benchmarkRange: '0.50% - 0.75%',
        plainExplanation: 'Satisfactory organic content. Retains moisture well between canal irrigation turns.',
        teluguExplanation: 'సేంద్రియ కర్బనం బాగుంది. తేమను చక్కగా నిలుపుకుంటుంది.',
        farmerTip: 'Leave paddy stubble to decompose with bio-decomposer instead of burning.',
      },
      {
        id: 'n',
        name: 'Available Nitrogen (N)',
        teluguName: 'లభ్య నత్రజని (Nitrogen)',
        category: 'primary',
        value: 245,
        unit: 'kg/ha',
        status: 'low',
        benchmarkRange: '280 - 560 kg/ha',
        plainExplanation: 'Adequate for basal stage, but top dressing needed as paddy tillering begins.',
        teluguExplanation: 'పిలకలు పెట్టే దశలో నత్రజని సక్రమంగా అందించాలి.',
        farmerTip: 'Use Neem-coated Urea in puddle conditions to avoid nitrogen evaporation losses.',
      },
      {
        id: 'p',
        name: 'Available Phosphorus (P₂O₅)',
        teluguName: 'లభ్య భాస్వరం (Phosphorus)',
        category: 'primary',
        value: 48.0,
        unit: 'kg/ha',
        status: 'optimum',
        benchmarkRange: '22 - 55 kg/ha',
        plainExplanation: 'High phosphorus availability supports healthy panicle development and dense root mat.',
        teluguExplanation: 'వరి కంకి ఏర్పడేందుకు భాస్వరం ఎంతో ఉపయోగకరం.',
        farmerTip: 'Do not overdose with extra DAP; excessive phosphorus locks up zinc in black soils.',
      },
      {
        id: 'k',
        name: 'Available Potassium (K₂O)',
        teluguName: 'లభ్య పొటాష్ (Potassium)',
        category: 'primary',
        value: 360,
        unit: 'kg/ha',
        status: 'high',
        benchmarkRange: '145 - 337 kg/ha',
        plainExplanation: 'Rich natural clay mineral reserve. Provides solid lodging resistance against heavy rains.',
        teluguExplanation: 'పొటాష్ నిల్వలు పుష్కలంగా ఉన్నాయి. పైరు పడిపోకుండా కాపాడుతుంది.',
        farmerTip: 'You can reduce MOP purchase quantity by 20% this season to save money without losing yield.',
      },
      {
        id: 'zn',
        name: 'Available Zinc (Zn)',
        teluguName: 'జింక్ లభ్యత (Zinc)',
        category: 'micronutrient',
        value: 0.72,
        unit: 'ppm',
        status: 'optimum',
        benchmarkRange: '0.6 - 1.2 ppm',
        plainExplanation: 'In safe optimum range. Low risk of Khaira disease in paddy.',
        teluguExplanation: 'జింక్ సరైన మోతాదులో ఉంది. ఖైరా తెగులు వచ్చే అవకాశం తక్కువ.',
        farmerTip: 'Maintain standard maintenance spray only if visual chlorosis appears.',
      },
    ],
    cropAdvice: [
      {
        cropName: 'Paddy (MTU 1010 / Telangana Sona)',
        teluguCropName: 'వరి (తెలంగాణ సోనా)',
        suitableSoilType: 'Clayey water-retentive soils with flat topography',
        idealPH: '6.5 - 7.5',
        currentSuitabilityScore: 92,
        suitabilityStatus: 'Highly Suitable',
        keyRecommendation: 'Reduce potash input slightly to optimize seasonal input cost.',
        suggestedBasalApplication: 'Apply 50 kg 20:20:0:13 at puddle stage. Avoid excessive DAP broadcast.',
        organicIntervention: 'Apply Azospirillum bio-fertilizer during root dip before transplanting.',
      },
      {
        cropName: 'Maize (Corn)',
        teluguCropName: 'మొక్కజొన్న',
        suitableSoilType: 'Well drained black loam (avoid waterlogging)',
        idealPH: '6.5 - 7.8',
        currentSuitabilityScore: 82,
        suitabilityStatus: 'Highly Suitable',
        keyRecommendation: 'Ensure raised ridges for furrow irrigation to prevent root asphyxiation during heavy rains.',
        suggestedBasalApplication: 'Basal 40 kg Urea + 50 kg SSP + 20 kg MOP per acre.',
        organicIntervention: 'Mulching with previous season residue reduces crusting on drying black soil.',
      }
    ],
    seasonalTrends: [
      { season: 'Kharif 2023', score: 66, organicCarbon: 0.48, ph: 8.1 },
      { season: 'Rabi 2023-24', score: 70, organicCarbon: 0.51, ph: 8.0 },
      { season: 'Kharif 2024', score: 74, organicCarbon: 0.54, ph: 7.9 },
      { season: 'Projected 2025', score: 81, organicCarbon: 0.60, ph: 7.7 },
    ]
  },
  {
    id: 'TS-NLG-2024-045',
    farmerName: 'Kavitha Anjaiah M.',
    village: 'Vemulapally, Miryalaguda Mandal',
    district: 'Nalgonda',
    state: 'Telangana',
    surveyNumber: 'Sy. No. 204/C',
    soilType: 'Light Red Chalky Soil (తేలికపాటి ఎర్ర నేల)',
    sampleDate: 'November 2024',
    acreage: 2.8,
    currentCrop: 'Groundnut & Red Gram (వేరుశనగ / కందులు)',
    overallScore: 61,
    statusSummary: 'Needs Nutrient Balancing. High phosphorus accumulation, low potassium and organic humus.',
    metrics: [
      {
        id: 'ph',
        name: 'Soil Reaction (pH)',
        teluguName: 'నేల ఆమ్ల/క్షార గుణం (pH)',
        category: 'physical',
        value: 7.1,
        unit: 'scale',
        status: 'optimum',
        benchmarkRange: '6.5 - 7.5',
        plainExplanation: 'Neutral pH is ideal for legume nodulation and nitrogen-fixing root bacteria.',
        teluguExplanation: 'నేల తటస్థంగా ఉంది. వేరుశనగ కాయలు ఊరడానికి ఎంతో అనుకూలం.',
        farmerTip: 'Ideal pH! No chemical neutralizer required.',
      },
      {
        id: 'oc',
        name: 'Organic Carbon (OC)',
        teluguName: 'సేంద్రియ కర్బనం (Organic Carbon)',
        category: 'physical',
        value: 0.32,
        unit: '%',
        status: 'deficient',
        benchmarkRange: '0.50% - 0.75%',
        plainExplanation: 'Very low humus. Soil gets hard and dry after irrigation, restricting peg penetration for groundnut.',
        teluguExplanation: 'సేంద్రియ కర్బనం చాలా తక్కువ. భూమి గట్టిపడి వేరుశనగ ఊడలు దిగడం కష్టమవుతుంది.',
        farmerTip: 'Add vermicompost (వానపాముల ఎరువు) 500 kg/acre and apply crop residue mulch.',
      },
      {
        id: 'n',
        name: 'Available Nitrogen (N)',
        teluguName: 'లభ్య నత్రజని (Nitrogen)',
        category: 'primary',
        value: 172,
        unit: 'kg/ha',
        status: 'deficient',
        benchmarkRange: '280 - 560 kg/ha',
        plainExplanation: 'Deficient. Needs starter nitrogen before root nodules take over atmospheric nitrogen fixation.',
        teluguExplanation: 'నత్రజని లోపం ఉంది. ప్రారంభ దశలో తగిన మోతాదులో అందించాలి.',
        farmerTip: 'Inoculate groundnut seeds with Rhizobium leguminosarum strain.',
      },
      {
        id: 'p',
        name: 'Available Phosphorus (P₂O₅)',
        teluguName: 'లభ్య భాస్వరం (Phosphorus)',
        category: 'primary',
        value: 62.4,
        unit: 'kg/ha',
        status: 'high',
        benchmarkRange: '22 - 55 kg/ha',
        plainExplanation: 'High residue from repeated past DAP applications. Do not purchase extra phosphorus.',
        teluguExplanation: 'గతంలో వేసిన ఎరువుల వలన భాస్వరం అధికంగా ఉంది. కొత్తగా వేయవలసిన అవసరం లేదు.',
        farmerTip: 'Skip DAP this season! You can save ₹1,350 per bag without hurting production.',
      },
      {
        id: 'k',
        name: 'Available Potassium (K₂O)',
        teluguName: 'లభ్య పొటాష్ (Potassium)',
        category: 'primary',
        value: 130,
        unit: 'kg/ha',
        status: 'low',
        benchmarkRange: '145 - 337 kg/ha',
        plainExplanation: 'Low potassium makes groundnut shells thin and increases hollow pod risk.',
        teluguExplanation: 'పొటాష్ తక్కువగా ఉంటే కాయలు గిడసబారి తాలు గింజలు ఎక్కువవుతాయి.',
        farmerTip: 'Apply 20 kg MOP per acre 30 days after sowing.',
      },
      {
        id: 'zn',
        name: 'Available Zinc (Zn)',
        teluguName: 'జింక్ లభ్యత (Zinc)',
        category: 'micronutrient',
        value: 0.52,
        unit: 'ppm',
        status: 'low',
        benchmarkRange: '0.6 - 1.2 ppm',
        plainExplanation: 'Marginal zinc shortage. May cause pale yellow veins on tender leaves.',
        teluguExplanation: 'జింక్ మోతాదు సరిపోదు. ఆకుల నరాల మధ్య పసుపు రంగు మచ్చలు రావచ్చు.',
        farmerTip: 'Give one foliar spray of Chelated Zinc (1 gm/liter) at pre-flowering stage.',
      },
    ],
    cropAdvice: [
      {
        cropName: 'Groundnut (K-6 / Kadiri Lepakshi)',
        teluguCropName: 'వేరుశనగ',
        suitableSoilType: 'Light sandy loam with loose texture',
        idealPH: '6.2 - 7.3',
        currentSuitabilityScore: 80,
        suitabilityStatus: 'Highly Suitable',
        keyRecommendation: 'Apply Gypsum (200 kg/acre) at flowering for calcium to harden pods and boost oil content.',
        suggestedBasalApplication: 'Zero DAP needed! Apply 20 kg Urea + 25 kg MOP + Gypsum at 40 DAS.',
        organicIntervention: 'Apply Trichoderma viride enriched FYM to protect pods from collar rot.',
      },
      {
        cropName: 'Red Gram (ICPL 87119 / Asha)',
        teluguCropName: 'కందులు',
        suitableSoilType: 'Medium loam with good internal drainage',
        idealPH: '6.5 - 7.5',
        currentSuitabilityScore: 86,
        suitabilityStatus: 'Highly Suitable',
        keyRecommendation: 'Deep root system will unlock subsoil phosphorus reserves naturally.',
        suggestedBasalApplication: 'Only light starter dose of 10 kg Urea + 15 kg MOP.',
        organicIntervention: 'Intercrop with pearl millet or sesame to diversify root exudates.',
      }
    ],
    seasonalTrends: [
      { season: 'Kharif 2023', score: 52, organicCarbon: 0.28, ph: 7.2 },
      { season: 'Rabi 2023-24', score: 56, organicCarbon: 0.30, ph: 7.1 },
      { season: 'Kharif 2024', score: 61, organicCarbon: 0.32, ph: 7.1 },
      { season: 'Projected 2025', score: 71, organicCarbon: 0.42, ph: 7.0 },
    ]
  }
];

export const PROBLEM_POINTS = [
  {
    id: 'complex-reports',
    title: 'Technical Jargon & Cryptic Units',
    teluguTitle: 'క్లిష్టమైన సైంటిఫిక్ నివేదికలు',
    description: 'Traditional soil-test cards display values like "EC: 0.82 dS/m" and "Zn: 0.48 ppm" with zero explanation of what they mean for tomorrow’s sowing decisions.',
    stat: '84%',
    statLabel: 'of surveyed smallholders cannot interpret lab card numbers without expert assistance',
    badge: 'Interpretation Gap'
  },
  {
    id: 'nutrient-deficiencies',
    title: 'Hidden Nutrient Imbalances',
    teluguTitle: 'పోషక లోపాల గుర్తింపు కష్టం',
    description: 'Farmers often identify zinc, boron, or organic carbon deficiencies only after visible crop damage, stunting, or flower drops occur in the field.',
    stat: '35–40%',
    statLabel: 'unnecessary expenditure on excess fertilizers due to blanket guessing',
    badge: 'Excess Cost'
  },
  {
    id: 'confusing-practices',
    title: 'One-Size-Fits-All Fertilizer Habits',
    teluguTitle: 'అశాస్త్రీయ ఎరువుల వినియోగం',
    description: 'Without clear crop-specific guidance, many farmers follow neighbor practices or merchant suggestions, overdosing DAP or Urea while ignoring soil health.',
    stat: '₹3,200/acre',
    statLabel: 'potential fertilizer savings achievable with precision soil-guided applications',
    badge: 'Cost Inefficiency'
  },
  {
    id: 'no-seasonal-tracking',
    title: 'Lost Long-Term Soil Memory',
    teluguTitle: 'కాలక్రమంలో నేల మార్పుల రికార్డు లేకపోవడం',
    description: 'Soil health cards are paper slips that get misplaced. Tracking whether organic carbon improved or soil degraded over seasons is nearly impossible.',
    stat: '90%+',
    statLabel: 'of paper soil cards are misplaced before the subsequent cropping season',
    badge: 'Data Discontinuity'
  }
];

export const SOLUTION_PILLARS = [
  {
    id: 'plain-translator',
    title: 'Plain-Language Soil Translator',
    teluguTitle: 'సరళమైన తెలుగు & ఇంగ్లీష్ వివరణ',
    description: 'Converts complex chemical symbols (N, P₂O₅, K₂O, Zn, Fe, EC, OC) into intuitive color-coded dials and human explanations any farmer can understand in seconds.',
    icon: 'BookOpenCheck',
    badge: 'Clarity First'
  },
  {
    id: 'crop-advisor',
    title: 'Crop-Specific Nutrient Advisory',
    teluguTitle: 'పంటల వారీగా ప్రత్యేక సలహాలు',
    description: 'Select whether you plan to cultivate Cotton, Paddy, Chilli, or Red Gram. Soil Sense maps your specific soil test metrics to that crop’s exact nutritional demands.',
    icon: 'Sprout',
    badge: 'Actionable'
  },
  {
    id: 'seasonal-tracker',
    title: 'Field-Wise Seasonal Health Tracker',
    teluguTitle: 'ప్రతి సర్వే నంబర్ వారీగా హెల్త్ ట్రాకింగ్',
    description: 'Digitally logs historical records by survey number and field plot. Watch your Organic Carbon and nutrient benchmarks recover season over season.',
    icon: 'TrendingUp',
    badge: 'Long-Term Value'
  },
  {
    id: 'cost-optimizer',
    title: 'Fertilizer Budget Optimizer',
    teluguTitle: 'ఎరువుల ఖర్చు ఆదా చేసే మార్గదర్శి',
    description: 'Highlights which nutrients are already sufficient in your soil so you don’t waste hard-earned money buying redundant bags of DAP or MOP.',
    icon: 'Coins',
    badge: 'Direct Savings'
  }
];

export const TELANGANA_CROPS = [
  {
    id: 'paddy',
    name: 'Paddy / Rice (వరి)',
    regions: 'Karimnagar, Nalgonda, Nizamabad, Khammam',
    soils: 'Black clayey & heavy loam',
    keyNutrients: 'Nitrogen (split), Phosphorus (basal), Zinc',
    icon: 'Wheat'
  },
  {
    id: 'cotton',
    name: 'Cotton / Kapas (పత్తి)',
    regions: 'Warangal, Adilabad, Nalgonda, Mahabubnagar',
    soils: 'Deep black soils & medium red loams',
    keyNutrients: 'Potassium, Boron, Magnesium, Nitrogen',
    icon: 'CloudSun'
  },
  {
    id: 'chilli',
    name: 'Chilli / Mirapa (మిరప)',
    regions: 'Khammam, Warangal, Mahabubabad, Gadwal',
    soils: 'Well-drained red chalka & loamy soils',
    keyNutrients: 'Organic Carbon, Zinc, Potassium, Sulphur',
    icon: 'Flame'
  },
  {
    id: 'redgram',
    name: 'Red Gram / Pigeonpea (కందులు)',
    regions: 'Vikarabad, Tandur, Sangareddy, Adilabad',
    soils: 'Medium to deep loamy soils with good drainage',
    keyNutrients: 'Phosphorus, Rhizobium bio-inoculant, Sulphur',
    icon: 'Trees'
  },
  {
    id: 'maize',
    name: 'Maize / Corn (మొక్కజొన్న)',
    regions: 'Karimnagar, Warangal, Nizamabad',
    soils: 'Loamy to clay loam with zero water stagnation',
    keyNutrients: 'Nitrogen (3 stages), Zinc, Potash',
    icon: 'Corn'
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    quote: "When I received the Government Soil Card, I could not understand what 0.42 ppm Zinc meant. If Soil Sense translates this into 'Give one bag Zinc Sulphate with FYM', it will save us hundreds of rupees.",
    author: "K. Narayana Rao",
    role: "Chilli & Cotton Cultivator (4 Acres)",
    location: "Narsampet, Warangal",
    highlight: "Saves money on blind fertilizer buying"
  },
  {
    quote: "Every season, fertilizer shop owners push DAP even when our black soils already have enough phosphorus. A clean tool like this gives farmers the confidence to say no to unnecessary bags.",
    author: "B. Sammaiah",
    role: "Paddy & Maize Farmer (6.5 Acres)",
    location: "Huzurabad, Karimnagar",
    highlight: "Helps make independent decisions"
  },
  {
    quote: "As agricultural engineering students, the Agritekh team has identified the real bottleneck: not the lack of testing labs, but the lack of an intelligible bridge between lab figures and field action.",
    author: "Dr. P. V. Ramana",
    role: "Visiting Agronomy Mentor & Researcher",
    location: "Hyderabad, Telangana",
    highlight: "Practical early-stage student vision"
  }
];

export const FAQS: FAQItem[] = [
  {
    question: "What is Soil Sense by Agritekh?",
    answer: "Soil Sense is a conceptual digital platform created by student innovators at Agritekh. It aims to bridge the gap between technical soil-test laboratory reports and daily farming decisions by translating chemical values into simple, actionable explanations and crop guidance.",
    category: 'about'
  },
  {
    question: "Is this platform currently operational or certified?",
    answer: "No. This is an early-stage startup prototype and frontend demonstration. It is not currently certified by the Department of Agriculture or ICAR. The data and recommendations shown are representative mock models designed to demonstrate user experience and value proposition.",
    category: 'startup'
  },
  {
    question: "How does Soil Sense simplify soil reports?",
    answer: "Instead of raw lab numbers and scientific acronyms, Soil Sense uses visual gauge indicators (Deficient, Low, Optimum, High), bilingual badges (English & Telugu), and conversational farmer tips explaining what to do next (e.g. splitting urea doses or applying compost).",
    category: 'reports'
  },
  {
    question: "Can I enter my own Soil Health Card from the Government portal?",
    answer: "In this interactive frontend demo, you can explore representative real-world soil profiles from Warangal, Karimnagar, and Nalgonda, or use the interactive parameter simulator. In future production iterations, manual entry and OCR card scanning are planned.",
    category: 'reports'
  },
  {
    question: "Why focus primarily on small and medium farmers in Telangana?",
    answer: "Telangana is home to millions of hardworking smallholders cultivating diverse crops like Paddy, Cotton, Chilli, and Pulses across varied soil typologies (Red Chalka, Black Regadi, Dubba). Many incur high chemical fertilizer debts due to lack of localized, easy-to-read soil health guidance.",
    category: 'about'
  },
  {
    question: "Will Soil Sense support the Telugu language?",
    answer: "Yes, our core design philosophy is accessibility first. The platform is designed from day one with bilingual concepts (English & Telugu) so farmers, youth, and local Krishi Vignan Kendra field workers can use it seamlessly.",
    category: 'science'
  }
];
