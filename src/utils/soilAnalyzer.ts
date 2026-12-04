import { AGRONOMY_CROP_DATASET } from '../data/agronomyDataset';
import type { LanguageCode } from '../i18n/translations';

export interface SoilInputValues {
  fieldName: string;
  crop: string;
  testDate: string;
  soilType?: string;
  ph: number;
  n: number;
  p: number;
  k: number;
  oc: number;
  zn?: number;
  fe?: number;
  mn?: number;
}

export type ParameterLevel = 'Good' | 'Adequate' | 'Low' | 'Very Low' | 'High';

export interface ParameterBreakdown {
  id: 'ph' | 'n' | 'p' | 'k' | 'oc';
  label: string;
  simpleRole: string;
  valueDisplay: string;
  unitDisplay: string;
  level: ParameterLevel;
  farmerExplanation: string;
}

export interface MicronutrientItem {
  id: 'zn' | 'fe' | 'mn';
  label: string;
  valueDisplay: string;
  isTested: boolean;
  isLow: boolean;
  explanation: string;
}

export interface AnalyzedSoilReport {
  id: string;
  input: SoilInputValues;
  farmerSummary: string;
  parameterBreakdowns: ParameterBreakdown[];
  micronutrients: MicronutrientItem[];
  stepPlan: {
    beforeSowing: string[];
    duringGrowth: string[];
    soilCareSaving: string[];
  };
  aiNote?: string;
  savedAt: string;
}

export interface GeminiExtractionResult {
  values: SoilInputValues;
  aiNote?: string;
}

/**
 * Reads embedded `soilsense` PNG tEXt metadata chunk purely in the browser.
 */
export function extractSoilDataFromPngBuffer(buffer: ArrayBuffer): SoilInputValues | null {
  try {
    const bytes = new Uint8Array(buffer);
    const sig = [137, 80, 78, 71, 13, 10, 26, 10];
    if (bytes.length < 24 || !sig.every((v, i) => bytes[i] === v)) {
      return null;
    }

    const view = new DataView(buffer);
    const decoder = new TextDecoder('utf-8');
    let offset = 8;

    while (offset + 8 <= bytes.length) {
      const length = view.getUint32(offset, false);
      const chunkType = decoder.decode(bytes.subarray(offset + 4, offset + 8));
      const dataStart = offset + 8;
      const dataEnd = dataStart + length;

      if (dataEnd > bytes.length) break;

      if (chunkType === 'tEXt') {
        const chunkBytes = bytes.subarray(dataStart, dataEnd);
        const nullIdx = chunkBytes.indexOf(0);
        if (nullIdx !== -1) {
          const keyword = decoder.decode(chunkBytes.subarray(0, nullIdx));
          if (keyword === 'soilsense') {
            const textValue = decoder.decode(chunkBytes.subarray(nullIdx + 1));
            const parsed = JSON.parse(textValue) as Record<string, unknown>;
            if (typeof parsed.ph === 'number' && typeof parsed.n === 'number') {
              return {
                fieldName: String(parsed.fieldName || 'Field 1'),
                crop: AGRONOMY_CROP_DATASET[String(parsed.crop)] ? String(parsed.crop) : 'Paddy (Rice)',
                testDate: String(parsed.testDate || new Date().toISOString().slice(0, 10)),
                soilType: typeof parsed.soilType === 'string' ? parsed.soilType : undefined,
                ph: Number(parsed.ph),
                n: Number(parsed.n),
                p: typeof parsed.p === 'number' ? parsed.p : 12,
                k: typeof parsed.k === 'number' ? parsed.k : 120,
                oc: typeof parsed.oc === 'number' ? parsed.oc : 0.5,
                zn: typeof parsed.zn === 'number' ? parsed.zn : 0.8,
                fe: typeof parsed.fe === 'number' ? parsed.fe : 4.2,
                mn: typeof parsed.mn === 'number' ? parsed.mn : 2.1,
              };
            }
          }
        }
      }

      if (chunkType === 'IEND') break;
      offset = dataEnd + 4;
    }
  } catch {
    return null;
  }
  return null;
}

/**
 * Optional Gemini Vision extraction for external soil report photos/screenshots.
 */
export async function extractSoilDataWithGemini(
  dataUrl: string,
  apiKey: string
): Promise<GeminiExtractionResult> {
  const match = dataUrl.match(/^data:(image\/[a-zA-Z0-9+.-]+);base64,(.+)$/);
  if (!match) {
    throw new Error('Please upload a valid image file (PNG, JPG, WEBP).');
  }
  const mimeType = match[1];
  const base64Data = match[2];

  const prompt = `Read this soil test report image and return ONLY valid JSON with these keys:
{
  "fieldName": string,
  "crop": one of ["Paddy (Rice)", "Cotton", "Chilli", "Maize", "Groundnut", "Red Gram (Pigeonpea)", "Turmeric", "Sugarcane"],
  "testDate": "YYYY-MM-DD",
  "ph": number,
  "n": number (Nitrogen kg/ha),
  "p": number (Phosphorus kg/ha),
  "k": number (Potassium kg/ha),
  "oc": number (Organic Carbon %),
  "zn": number (Zinc ppm),
  "fe": number (Iron ppm),
  "mn": number (Manganese ppm),
  "aiNote": short 1-2 sentence practical note in plain words
}
Use sensible neutral defaults only for fields not visible on the image.`;

  const res = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(
      apiKey.trim()
    )}`,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [
          {
            parts: [
              { text: prompt },
              { inline_data: { mime_type: mimeType, data: base64Data } },
            ],
          },
        ],
        generationConfig: {
          responseMimeType: 'application/json',
        },
      }),
    }
  );

  if (!res.ok) {
    const errText = await res.text();
    throw new Error(`Gemini API error (${res.status}): ${errText.slice(0, 120)}`);
  }

  const json = await res.json();
  const rawText: string = json?.candidates?.[0]?.content?.parts?.[0]?.text || '';
  const cleaned = rawText.replace(/```json|```/g, '').trim();
  const parsed = JSON.parse(cleaned);

  return {
    values: {
      fieldName: String(parsed.fieldName || 'Field 1'),
      crop: AGRONOMY_CROP_DATASET[parsed.crop] ? parsed.crop : 'Paddy (Rice)',
      testDate: String(parsed.testDate || new Date().toISOString().slice(0, 10)),
      ph: Number(parsed.ph) || 6.5,
      n: Number(parsed.n) || 180,
      p: Number(parsed.p) || 12,
      k: Number(parsed.k) || 120,
      oc: Number(parsed.oc) || 0.5,
      zn: Number(parsed.zn) || 0.8,
      fe: Number(parsed.fe) || 4.2,
      mn: Number(parsed.mn) || 2.1,
    },
    aiNote: typeof parsed.aiNote === 'string' ? parsed.aiNote : undefined,
  };
}

export function analyzeSoilParameters(
  input: SoilInputValues,
  lang: LanguageCode = 'en',
  aiNote?: string
): AnalyzedSoilReport {
  const profile = AGRONOMY_CROP_DATASET[input.crop] || AGRONOMY_CROP_DATASET['Paddy (Rice)'];
  const cropGuidance = profile.guidance[lang];
  const cropLabel = profile.localizedName[lang];

  const phLevel: ParameterLevel =
    input.ph < 5.5
      ? 'Very Low'
      : input.ph < profile.idealPhMin
      ? 'Low'
      : input.ph <= profile.idealPhMax
      ? 'Good'
      : 'High';

  const nLevel: ParameterLevel =
    input.n < 140 ? 'Very Low' : input.n < profile.targetN ? 'Low' : input.n <= 560 ? 'Good' : 'High';

  const pLevel: ParameterLevel =
    input.p < 15 ? 'Very Low' : input.p < profile.targetP ? 'Low' : input.p <= 55 ? 'Good' : 'High';

  const kLevel: ParameterLevel =
    input.k < 90
      ? 'Very Low'
      : input.k < 115
      ? 'Low'
      : input.k <= profile.targetK
      ? 'Adequate'
      : input.k <= 337
      ? 'Good'
      : 'High';

  const ocLevel: ParameterLevel =
    input.oc < 0.45 ? 'Very Low' : input.oc < 0.55 ? 'Low' : input.oc <= 0.8 ? 'Good' : 'High';

  const znLow = typeof input.zn === 'number' && input.zn < 0.6;
  const feLow = typeof input.fe === 'number' && input.fe < 4.0;
  const mnLow = typeof input.mn === 'number' && input.mn < 2.0;

  const micronutrients = buildMicronutrients(input, lang);

  if (lang === 'te') {
    const goodParts: string[] = [];
    const fixParts: string[] = [];
    if (phLevel === 'Good') goodParts.push('మట్టి pH');
    else fixParts.push('మట్టి pH');
    if (nLevel === 'Good' || nLevel === 'High') goodParts.push('నత్రజని (N)');
    else fixParts.push('నత్రజని (N)');
    if (pLevel === 'Good' || pLevel === 'High') goodParts.push('భాస్వరం (P)');
    else fixParts.push('భాస్వరం (P)');
    if (kLevel === 'Good' || kLevel === 'Adequate' || kLevel === 'High') goodParts.push('పొటాషియం (K)');
    else fixParts.push('పొటాషియం (K)');
    if (ocLevel === 'Low' || ocLevel === 'Very Low') fixParts.push('సేంద్రీయ కర్బనం');
    if (znLow) fixParts.push('జింక్');

    const farmerSummary = `${cropLabel} పంట కోసం మీ పొలం (${input.fieldName}) పరిస్థితి: ${
      goodParts.length > 0 ? `${goodParts.join(', ')} బాగున్నాయి` : 'మట్టికి పోషకాలు పెంచడం అవసరం'
    }. ${
      fixParts.length > 0
        ? `ముఖ్యంగా ${fixParts.join(', ')} తక్కువగా ఉన్నాయి కాబట్టి కింది సూచనల ప్రకారం ఎరువులు మరియు పశువుల ఎరువు వేస్తే మంచి దిగుబడి వస్తుంది.`
        : 'అన్ని ప్రధాన పోషకాలు సమతుల్యంగా ఉన్నాయి — సాధారణ పంట సంరక్షణ పాటిస్తే సరిపోతుంది.'
    }`;

    const parameterBreakdowns: ParameterBreakdown[] = [
      {
        id: 'ph',
        label: 'pH (నేల స్వభావం)',
        simpleRole: 'వేర్లు నేల నుండి పోషకాలను ఎంత సులభంగా తీసుకుంటాయో చూపిస్తుంది.',
        valueDisplay: `${input.ph}`,
        unitDisplay: '',
        level: phLevel,
        farmerExplanation:
          phLevel === 'Good'
            ? `మీ pH (${input.ph}) ${cropLabel} కు సరైన స్థాయిలో (${profile.idealPhMin}–${profile.idealPhMax}) ఉంది. వేర్లు ఎరువులను బాగా గ్రహిస్తాయి.`
            : phLevel === 'High'
            ? `మీ pH (${input.ph}) కొంచెం క్షారంగా (ఉప్పు స్వభావం) ఉంది. పశువుల ఎరువు మరియు జిప్సం వాడితే పోషకాలు బాగా అందుతాయి.`
            : `మీ pH (${input.ph}) ఆమ్లంగా (పులుపు స్వభావం) ఉంది. సున్నం లేదా కంపోస్ట్ కలిపితే మొక్కలు బలంగా పెరుగుతాయి.`,
      },
      {
        id: 'n',
        label: 'నత్రజని (Nitrogen - N)',
        simpleRole: 'ఆకులు పచ్చగా ఉండటానికి మరియు మొక్క ఎత్తుగా ఎదగడానికి తోడ్పడుతుంది.',
        valueDisplay: `${input.n}`,
        unitDisplay: 'కిలో/హె',
        level: nLevel,
        farmerExplanation:
          nLevel === 'Good' || nLevel === 'High'
            ? `నత్రజని (${input.n}) సరిపడా ఉంది. మొక్క ఆకులు పచ్చగా బలంగా ఉంటాయి; ఎక్కువ యూరియా వేసి ఖర్చు పెంచుకోకండి.`
            : `నత్రజని (${input.n}) తక్కువగా ఉంది (లక్ష్యం ${profile.targetN}). తక్కువగా ఉంటే ఆకులు పసుపు రంగులోకి మారి పెరుగుదల ఆగుతుంది — విడతలుగా యూరియా వేయాలి.`,
      },
      {
        id: 'p',
        label: 'భాస్వరం (Phosphorus - P)',
        simpleRole: 'మొక్కకు బలమైన వేర్లు ఏర్పడటానికి మరియు పూత రావడానికి అవసరం.',
        valueDisplay: `${input.p}`,
        unitDisplay: 'కిలో/హె',
        level: pLevel,
        farmerExplanation:
          pLevel === 'High'
            ? `భాస్వరం (${input.p}) ఇప్పటికే చాలా ఎక్కువగా ఉంది. ఈ పంటకు అదనపు DAP కొనడం ఆపి డబ్బు ఆదా చేయండి.`
            : pLevel === 'Good'
            ? `భాస్వరం (${input.p}) మంచి స్థాయిలో ఉంది (కనీసం ${profile.targetP} అవసరం). వేర్ల పెరుగుదలకు ఇది సరిపోతుంది.`
            : `భాస్వరం (${input.p}) తక్కువగా ఉంది. తక్కువగా ఉంటే వేర్లు బలహీనంగా ఉంటాయి — నాటు సమయంలో SSP వేయండి.`,
      },
      {
        id: 'k',
        label: 'పొటాషియం (Potassium - K)',
        simpleRole: 'కాయ/గింజ బరువును పెంచుతుంది మరియు రోగాలు, ఎండ నుండి కాపాడుతుంది.',
        valueDisplay: `${input.k}`,
        unitDisplay: 'కిలో/హె',
        level: kLevel,
        farmerExplanation:
          kLevel === 'High'
            ? `పొటాషియం (${input.k}) చాలా బాగుంది. అదనపు పొటాష్ తగ్గించవచ్చు.`
            : kLevel === 'Good' || kLevel === 'Adequate'
            ? `పొటాషియం (${input.k}) సరిపడా ఉంది. పంటకు వ్యాధి నిరోధక శక్తి బాగుంటుంది.`
            : `పొటాషియం (${input.k}) తక్కువగా ఉంది. మొక్క బలహీనపడి గింజ నాణ్యత తగ్గకుండా MOP పొటాష్ వేయాలి.`,
      },
      {
        id: 'oc',
        label: 'సేంద్రీయ కర్బనం (OC)',
        simpleRole: 'నేలలో సహజ జీవం మరియు వర్షపు నీటిని నిల్వ ఉంచే శక్తిని చూపుతుంది.',
        valueDisplay: `${input.oc}%`,
        unitDisplay: '',
        level: ocLevel,
        farmerExplanation:
          ocLevel === 'Low' || ocLevel === 'Very Low'
            ? `సేంద్రీయ కర్బనం (${input.oc}%) తక్కువగా ఉంది (కనీసం 0.55% ఉండాలి). నేల గట్టిపడి త్వరగా ఆరిపోతుంది — పశువుల ఎరువు, కంపోస్ట్ వేయడం చాలా ముఖ్యం.`
            : `సేంద్రీయ కర్బనం (${input.oc}%) ఆరోగ్యకర స్థాయిలో ఉంది. నేల గుల్లగా ఉండి తేమను బాగా నిల్వ చేస్తుంది.`,
      },
    ];

    const stepPlan = {
      beforeSowing: [
        ocLevel === 'Low' || ocLevel === 'Very Low'
          ? `దుక్కిలో ఎకరాకు 3–4 ట్రాక్టర్ల బాగా కుళ్లిన పశువుల ఎరువు లేదా కంపోస్ట్ కలపండి. ${cropGuidance.organicAdvice}`
          : cropGuidance.organicAdvice,
        pLevel === 'Low' || pLevel === 'Very Low'
          ? cropGuidance.phosphorusAdvice
          : pLevel === 'Good'
          ? 'భాస్వరం ఇప్పటికే బాగుంది కాబట్టి సాధారణ ప్రారంభ మోతాదు మాత్రమే చాలు.'
          : 'భాస్వరం ఎక్కువగా ఉన్నందున దుక్కిలో అదనపు DAP వేయకండి.',
        ...(znLow ? ['విత్తడానికి ముందు పశువుల ఎరువుతో కలిపి ఎకరాకు 10 కిలోల జింక్ సల్ఫేట్ వేయండి (యూరియాతో నేరుగా కలపకండి).'] : []),
      ],
      duringGrowth: [
        nLevel === 'Low' || nLevel === 'Very Low'
          ? cropGuidance.nitrogenAdvice
          : 'నత్రజని బాగుంది కాబట్టి ఒకేసారి ఎక్కువ యూరియా వేయకుండా అవసరమైనప్పుడు మాత్రమే కొద్దిగా వేయండి.',
        kLevel === 'Low' || kLevel === 'Very Low'
          ? cropGuidance.potassiumAdvice
          : 'పొటాషియం సరిపడా ఉంది — పంట పూత మరియు కాయ దశలో సమతుల్యంగా ఉంచండి.',
      ],
      soilCareSaving: [
        pLevel === 'High' || pLevel === 'Good'
          ? 'మీ నేలలో భాస్వరం ఇప్పటికే బాగుంది — అనవసరంగా అదనపు DAP బ్యాగులు కొని ఖర్చు పెంచుకోకండి.'
          : 'రసాయన ఎరువులతో పాటు పశువుల ఎరువు వేస్తే ఎరువులు మట్టిలో వృథా కావు.',
        'ప్రతి 1–2 పంట కాలాలకు ఒకసారి మట్టి పరీక్ష చేయించుకుంటే ఎరువుల ఖర్చు తగ్గుతుంది.',
      ],
    };

    return {
      id: `REP-${Date.now().toString().slice(-4)}`,
      input,
      farmerSummary,
      parameterBreakdowns,
      micronutrients,
      stepPlan,
      aiNote,
      savedAt: new Date().toLocaleDateString('en-IN'),
    };
  }

  if (lang === 'hi') {
    const goodParts: string[] = [];
    const fixParts: string[] = [];
    if (phLevel === 'Good') goodParts.push('मिट्टी का pH');
    else fixParts.push('pH');
    if (nLevel === 'Good' || nLevel === 'High') goodParts.push('नाइट्रोजन (N)');
    else fixParts.push('नाइट्रोजन (N)');
    if (pLevel === 'Good' || pLevel === 'High') goodParts.push('फास्फोरस (P)');
    else fixParts.push('फास्फोरस (P)');
    if (kLevel === 'Good' || kLevel === 'Adequate' || kLevel === 'High') goodParts.push('पोटाशियम (K)');
    else fixParts.push('पोटाशियम (K)');
    if (ocLevel === 'Low' || ocLevel === 'Very Low') fixParts.push('जैविक कार्बन');
    if (znLow) fixParts.push('जिंक');

    const farmerSummary = `${cropLabel} की फसल के लिए आपके खेत (${input.fieldName}) का हाल: ${
      goodParts.length > 0 ? `${goodParts.join(', ')} अच्छी स्थिति में हैं` : 'मिट्टी में सुधार की जरूरत है'
    }. ${
      fixParts.length > 0
        ? `लेकिन ${fixParts.join(', ')} की कमी है — नीचे बताए गए आसान तरीके अपनाने से पौधे मजबूत होंगे और अच्छी पैदावार मिलेगी।`
        : 'सभी मुख्य पोषक तत्व संतुलित हैं — सामान्य देखभाल से अच्छी फसल होगी।'
    }`;

    const parameterBreakdowns: ParameterBreakdown[] = [
      {
        id: 'ph',
        label: 'pH (मिट्टी की प्रकृति)',
        simpleRole: 'बताता है कि मिट्टी अम्लीय, संतुलित या क्षारीय है ताकि जड़ें खाद ले सकें।',
        valueDisplay: `${input.ph}`,
        unitDisplay: '',
        level: phLevel,
        farmerExplanation:
          phLevel === 'Good'
            ? `आपका pH (${input.ph}) ${cropLabel} के लिए बिल्कुल सही सीमा (${profile.idealPhMin}–${profile.idealPhMax}) में है। जड़ें आसानी से पोषण लेंगी।`
            : phLevel === 'High'
            ? `pH (${input.ph}) थोड़ा क्षारीय है। गोबर खाद मिलाने से जड़ों को खाद आसानी से मिलेगी।`
            : `pH (${input.ph}) थोड़ा अम्लीय है। कम्पोस्ट या हल्का चूना मिलाने से मिट्टी संतुलित होगी।`,
      },
      {
        id: 'n',
        label: 'नाइट्रोजन (Nitrogen - N)',
        simpleRole: 'पत्तों को हरा-भरा रखने और पौधे की लंबाई बढ़ाने का काम करता है।',
        valueDisplay: `${input.n}`,
        unitDisplay: 'किग्रा/हे',
        level: nLevel,
        farmerExplanation:
          nLevel === 'Good' || nLevel === 'High'
            ? `नाइट्रोजन (${input.n}) पर्याप्त है। पत्तियां स्वस्थ रहेंगी; एक साथ ज्यादा यूरिया डालने की जरूरत नहीं है।`
            : `नाइट्रोजन (${input.n}) कम है (लक्ष्य ${profile.targetN})। कमी होने से पत्ते पीले पड़ते हैं और बढ़वार रुकती है — यूरिया को किस्तों में दें।`,
      },
      {
        id: 'p',
        label: 'फास्फोरस (Phosphorus - P)',
        simpleRole: 'मजबूत जड़ें बनाने और समय पर फूल आने में मदद करता है।',
        valueDisplay: `${input.p}`,
        unitDisplay: 'किग्रा/हे',
        level: pLevel,
        farmerExplanation:
          pLevel === 'High'
            ? `फास्फोरस (${input.p}) पहले से अधिक है। इस सीजन अतिरिक्त DAP न खरीदकर पैसे बचाएं।`
            : pLevel === 'Good'
            ? `फास्फोरस (${input.p}) अच्छी मात्रा में है (न्यूनतम जरूरत ${profile.targetP})। जड़ें मजबूत बनेंगी।`
            : `फास्फोरस (${input.p}) कम है। कमी से जड़ें कमजोर रहती हैं — बुवाई पर SSP खाद डालें।`,
      },
      {
        id: 'k',
        label: 'पोटाशियम (Potassium - K)',
        simpleRole: 'दाने/फल का वजन बढ़ाता है और पौधे को बीमारी व सूखे से बचाता है।',
        valueDisplay: `${input.k}`,
        unitDisplay: 'किग्रा/हे',
        level: kLevel,
        farmerExplanation:
          kLevel === 'High'
            ? `पोटाशियम (${input.k}) भरपूर है। अतिरिक्त पोटाश खाद कम कर सकते हैं।`
            : kLevel === 'Good' || kLevel === 'Adequate'
            ? `पोटाशियम (${input.k}) पर्याप्त है। फसल में रोग और मौसम से लड़ने की ताकत अच्छी रहेगी।`
            : `पोटाशियम (${input.k}) कम है। दाने कमजोर न पड़ें इसके लिए फसल के दौरान MOP पोटाश दें।`,
      },
      {
        id: 'oc',
        label: 'जैविक कार्बन (OC)',
        simpleRole: 'मिट्टी में देसी खाद/जीवांश और पानी रोकने की क्षमता बताता है।',
        valueDisplay: `${input.oc}%`,
        unitDisplay: '',
        level: ocLevel,
        farmerExplanation:
          ocLevel === 'Low' || ocLevel === 'Very Low'
            ? `जैविक कार्बन (${input.oc}%) कम है (कम से कम 0.55% होना चाहिए)। मिट्टी सख्त होकर जल्दी सूखती है — गोबर की सड़ी खाद डालना जरूरी है।`
            : `जैविक कार्बन (${input.oc}%) अच्छा है। इससे मिट्टी भुरभुरी रहती है और नमी बनी रहती है।`,
      },
    ];

    const stepPlan = {
      beforeSowing: [
        ocLevel === 'Low' || ocLevel === 'Very Low'
          ? `खेत की तैयारी में प्रति एकड़ 3–4 ट्रॉली सड़ी गोबर खाद या कम्पोस्ट मिलाएं। ${cropGuidance.organicAdvice}`
          : cropGuidance.organicAdvice,
        pLevel === 'Low' || pLevel === 'Very Low'
          ? cropGuidance.phosphorusAdvice
          : pLevel === 'Good'
          ? 'मिट्टी में फास्फोरस पहले से पर्याप्त है, इसलिए केवल सामान्य शुरुआती मात्रा ही दें।'
          : 'फास्फोरस अधिक होने से बुवाई पर अतिरिक्त DAP की जरूरत नहीं है।',
        ...(znLow ? ['बुवाई के समय गोबर खाद के साथ प्रति एकड़ 10 किग्रा जिंक सल्फेट मिलाएं (सीधे यूरिया/DAP में न मिलाएं)।'] : []),
      ],
      duringGrowth: [
        nLevel === 'Low' || nLevel === 'Very Low'
          ? cropGuidance.nitrogenAdvice
          : 'नाइट्रोजन अच्छी स्थिति में है — एक साथ ज्यादा यूरिया डालने से बचें।',
        kLevel === 'Low' || kLevel === 'Very Low'
          ? cropGuidance.potassiumAdvice
          : 'पोटाशियम पर्याप्त है — फूल और फल बनते समय सामान्य देखभाल रखें।',
      ],
      soilCareSaving: [
        pLevel === 'High' || pLevel === 'Good'
          ? 'फास्फोरस मिट्टी में पहले से अच्छा है — बिना वजह अतिरिक्त DAP पर पैसा खर्च न करें।'
          : 'रासायनिक खाद के साथ गोबर खाद मिलाने से खाद का पूरा लाभ पौधे को मिलता है।',
        'हर 1–2 फसल के बाद मिट्टी जांच कराने से अनावश्यक खाद का खर्च बचता है।',
      ],
    };

    return {
      id: `REP-${Date.now().toString().slice(-4)}`,
      input,
      farmerSummary,
      parameterBreakdowns,
      micronutrients,
      stepPlan,
      aiNote,
      savedAt: new Date().toLocaleDateString('en-IN'),
    };
  }

  // English (plain, warm, jargon-free farmer language)
  const goodParts: string[] = [];
  const fixParts: string[] = [];
  if (phLevel === 'Good') goodParts.push('Soil pH');
  else fixParts.push('Soil pH');
  if (nLevel === 'Good' || nLevel === 'High') goodParts.push('Nitrogen');
  else fixParts.push('Nitrogen');
  if (pLevel === 'Good' || pLevel === 'High') goodParts.push('Phosphorus');
  else fixParts.push('Phosphorus');
  if (kLevel === 'Good' || kLevel === 'Adequate' || kLevel === 'High') goodParts.push('Potassium');
  else fixParts.push('Potassium');
  if (ocLevel === 'Low' || ocLevel === 'Very Low') fixParts.push('Organic Carbon (Compost)');
  if (znLow) fixParts.push('Zinc');

  const farmerSummary = `For growing ${cropLabel} in ${input.fieldName}, ${
    goodParts.length > 0
      ? `your ${goodParts.join(', ')} ${goodParts.length === 1 ? 'is' : 'are'} already healthy`
      : 'the soil needs overall nutrient buildup'
  }. ${
    fixParts.length > 0
      ? `However, ${fixParts.join(', ')} ${
          fixParts.length === 1 ? 'is' : 'are'
        } low — following the simple steps below will protect your plants and improve yield without wasting money on extra fertilizers.`
      : 'All key soil nutrients are balanced — follow regular seasonal care for a healthy harvest.'
  }`;

  const parameterBreakdowns: ParameterBreakdown[] = [
    {
      id: 'ph',
      label: 'pH (Soil Nature)',
      simpleRole: 'Shows if soil is sour (acidic), balanced, or salty (alkaline) so roots can absorb food.',
      valueDisplay: `${input.ph}`,
      unitDisplay: '',
      level: phLevel,
      farmerExplanation:
        phLevel === 'Good'
          ? `Your pH (${input.ph}) is in the sweet spot (${profile.idealPhMin}–${profile.idealPhMax}) for ${cropLabel}. Roots will absorb fertilizers easily.`
          : phLevel === 'High'
          ? `Your pH (${input.ph}) is slightly alkaline. Mixing compost or farmyard manure helps plants take up nutrients better.`
          : `Your pH (${input.ph}) is slightly acidic. Adding compost or a little agricultural lime helps balance the soil.`,
    },
    {
      id: 'n',
      label: 'Nitrogen (N)',
      simpleRole: 'Helps plants grow green leaves and strong stems.',
      valueDisplay: `${input.n}`,
      unitDisplay: 'kg/ha',
      level: nLevel,
      farmerExplanation:
        nLevel === 'Good' || nLevel === 'High'
          ? `Nitrogen (${input.n} kg/ha) is healthy. Plants will get enough leaf growth without heavy extra Urea.`
          : `Nitrogen (${input.n} kg/ha) is below the target (${profile.targetN}) for ${cropLabel}. Low nitrogen causes pale yellow leaves and slow growth — apply Urea in small split doses.`,
    },
    {
      id: 'p',
      label: 'Phosphorus (P)',
      simpleRole: 'Builds strong roots early and supports good flowering.',
      valueDisplay: `${input.p}`,
      unitDisplay: 'kg/ha',
      level: pLevel,
      farmerExplanation:
        pLevel === 'High'
          ? `Phosphorus (${input.p} kg/ha) is already high in your soil. Skip buying extra DAP this season and save money.`
          : pLevel === 'Good'
          ? `Phosphorus (${input.p} kg/ha) is good (above ${profile.targetP}). Early root growth is already supported—no heavy extra DAP needed.`
          : `Phosphorus (${input.p} kg/ha) is low. Without enough phosphorus, roots stay weak — apply SSP or basal fertilizer when preparing the land.`,
    },
    {
      id: 'k',
      label: 'Potassium (K)',
      simpleRole: 'Improves grain/fruit weight and protects crops from heat and disease.',
      valueDisplay: `${input.k}`,
      unitDisplay: 'kg/ha',
      level: kLevel,
      farmerExplanation:
        kLevel === 'High'
          ? `Potassium (${input.k} kg/ha) reserve is high. You can reduce extra Potash purchase.`
          : kLevel === 'Good' || kLevel === 'Adequate'
          ? `Potassium (${input.k} kg/ha) is enough for ${cropLabel}. It will support strong fruit/grain filling and plant strength.`
          : `Potassium (${input.k} kg/ha) is low. Adding Muriate of Potash (MOP) prevents weak stems and hollow/light produce.`,
    },
    {
      id: 'oc',
      label: 'Organic Carbon (OC)',
      simpleRole: 'Shows natural compost in the soil that holds rainwater and keeps soil soft.',
      valueDisplay: `${input.oc}%`,
      unitDisplay: '',
      level: ocLevel,
      farmerExplanation:
        ocLevel === 'Low' || ocLevel === 'Very Low'
          ? `Organic carbon (${input.oc}%) is low (healthy soils have 0.55% or more). Low organic matter makes soil hard and dry quickly — mixing cow dung/FYM or compost is very important.`
          : `Organic carbon (${input.oc}%) is healthy, keeping your soil soft, alive, and able to hold moisture.`,
    },
  ];

  const stepPlan = {
    beforeSowing: [
      ocLevel === 'Low' || ocLevel === 'Very Low'
        ? `Mix 3–4 cartloads of well-rotted cow dung (FYM) or compost per acre before ploughing. ${cropGuidance.organicAdvice}`
        : cropGuidance.organicAdvice,
      pLevel === 'Low' || pLevel === 'Very Low'
        ? cropGuidance.phosphorusAdvice
        : pLevel === 'Good'
        ? 'Phosphorus is already at a good level for this crop—use only normal starter quantity, no heavy extra DAP needed.'
        : 'Phosphorus is already High—skip extra DAP during land preparation to save cost.',
      ...(znLow
        ? ['Mix 10 kg/acre Zinc Sulphate with compost/FYM before sowing (do not mix directly with DAP/Urea).']
        : []),
    ],
    duringGrowth: [
      nLevel === 'Low' || nLevel === 'Very Low'
        ? cropGuidance.nitrogenAdvice
        : 'Nitrogen is already healthy—do not dump heavy Urea all at once; only light maintenance doses if needed.',
      kLevel === 'Low' || kLevel === 'Very Low'
        ? cropGuidance.potassiumAdvice
        : 'Potassium is enough—follow standard watering and balanced crop care during flowering/fruiting.',
    ],
    soilCareSaving: [
      pLevel === 'Good' || pLevel === 'High'
        ? 'Money-Saving Tip: Because Phosphorus is already good/high, avoid buying unnecessary DAP bags.'
        : 'Adding FYM/compost along with fertilizers prevents nutrients from washing away in rain.',
      'Re-test your field soil every 1–2 cropping seasons to track improvement and cut fertilizer waste.',
    ],
  };

  return {
    id: `REP-${Date.now().toString().slice(-4)}`,
    input,
    farmerSummary,
    parameterBreakdowns,
    micronutrients,
    stepPlan,
    aiNote,
    savedAt: new Date().toLocaleDateString('en-IN'),
  };
}

function buildMicronutrients(input: SoilInputValues, lang: LanguageCode): MicronutrientItem[] {
  const specs: Array<{
    id: 'zn' | 'fe' | 'mn';
    val: number | undefined;
    min: number;
    labels: Record<LanguageCode, string>;
    lowMsg: Record<LanguageCode, string>;
    okMsg: Record<LanguageCode, string>;
  }> = [
    {
      id: 'zn',
      val: input.zn,
      min: 0.6,
      labels: { en: 'Zinc (Zn)', te: 'జింక్ (Zn)', hi: 'जिंक (Zn)' },
      lowMsg: {
        en: 'Zinc is low (below 0.6 ppm). Without zinc, new leaves stay small and patchy yellow. Mix 10 kg Zinc Sulphate per acre with compost before sowing.',
        te: 'జింక్ తక్కువగా ఉంది (0.6 కన్నా తక్కువ). విత్తేటప్పుడు ఎకరాకు 10 కిలోల జింక్ సల్ఫేట్ కంపోస్ట్‌తో కలపండి.',
        hi: 'जिंक कम है (0.6 से नीचे)। बुवाई पर प्रति एकड़ 10 किग्रा जिंक सल्फेट गोबर खाद में मिलाकर डालें।',
      },
      okMsg: {
        en: 'Zinc is enough — leaves and plant shoots will grow normally.',
        te: 'జింక్ తగినంతగా ఉంది — ఆకుల పెరుగుదల ఆరోగ్యంగా ఉంటుంది.',
        hi: 'जिंक सही स्तर पर है — पत्तियों का विकास सामान्य रहेगा।',
      },
    },
    {
      id: 'fe',
      val: input.fe,
      min: 4.0,
      labels: { en: 'Iron (Fe)', te: 'ఇనుము (Fe)', hi: 'आयरन (Fe)' },
      lowMsg: {
        en: 'Iron is low. Watch young leaves for yellowing and spray Ferrous Sulphate if needed.',
        te: 'ఇనుము తక్కువగా ఉంది. లేత ఆకులు తెల్లబడితే ఫెర్రస్ సల్ఫేట్ పిచికారీ చేయండి.',
        hi: 'आयरन कम है। नई पत्तियां पीली दिखें तो फेरस सल्फेट का छिड़काव करें।',
      },
      okMsg: {
        en: 'Iron is enough — leaves can stay healthy dark green.',
        te: 'ఇనుము సరిపడా ఉంది — ఆకుల్లో పచ్చదనం బాగుంటుంది.',
        hi: 'आयरन पर्याप्त है — पत्तियों में हरापन ठीक रहेगा।',
      },
    },
    {
      id: 'mn',
      val: input.mn,
      min: 2.0,
      labels: { en: 'Manganese (Mn)', te: 'మాంగనీస్ (Mn)', hi: 'मैंगनीज (Mn)' },
      lowMsg: {
        en: 'Manganese is slightly low — keep an eye out for pale streaks on young leaves.',
        te: 'మాంగనీస్ కొంచెం తక్కువగా ఉంది — ఆకులపై పాలిపోయిన మచ్చలు గమనించండి.',
        hi: 'मैंगनीज थोड़ा कम है — पत्तियों पर हल्के धब्बों के लिए ध्यान रखें।',
      },
      okMsg: {
        en: 'Manganese is at a normal level.',
        te: 'మాంగనీస్ సాధారణ స్థాయిలో ఉంది.',
        hi: 'मैंगनीज सामान्य स्तर पर है।',
      },
    },
  ];

  const notTestedMsg: Record<LanguageCode, string> = {
    en: 'Not entered on this report — if available on your lab card, you can add it anytime.',
    te: 'ఈ నివేదికలో నమోదు చేయలేదు — మీ కార్డులో ఉంటే తర్వాత చేర్చవచ్చు.',
    hi: 'इस रिपोर्ट में दर्ज नहीं है — यदि आपके कार्ड में हो तो जोड़ सकते हैं।',
  };

  return specs.map((s) => {
    const isTested = typeof s.val === 'number' && !Number.isNaN(s.val);
    const isLow = isTested ? (s.val as number) < s.min : false;
    return {
      id: s.id,
      label: s.labels[lang],
      valueDisplay: isTested ? `${s.val} ppm` : '-',
      isTested,
      isLow,
      explanation: !isTested ? notTestedMsg[lang] : isLow ? s.lowMsg[lang] : s.okMsg[lang],
    };
  });
}
