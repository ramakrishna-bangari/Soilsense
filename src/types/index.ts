export type SoilHealthStatus = 'deficient' | 'low' | 'optimum' | 'high' | 'excessive';

export interface SoilNutrientMetric {
  id: string;
  name: string;
  teluguName: string;
  category: 'primary' | 'secondary' | 'micronutrient' | 'physical';
  value: number;
  unit: string;
  status: SoilHealthStatus;
  benchmarkRange: string;
  plainExplanation: string;
  teluguExplanation: string;
  farmerTip: string;
}

export interface CropGuidance {
  cropName: string;
  teluguCropName: string;
  suitableSoilType: string;
  idealPH: string;
  currentSuitabilityScore: number; // 0 - 100
  suitabilityStatus: 'Highly Suitable' | 'Moderately Suitable' | 'Needs Soil Amendment';
  keyRecommendation: string;
  suggestedBasalApplication: string;
  organicIntervention: string;
  warningNote?: string;
}

export interface SoilReportSample {
  id: string;
  farmerName: string;
  village: string;
  district: string;
  state: string;
  surveyNumber: string;
  soilType: string;
  sampleDate: string;
  acreage: number;
  currentCrop: string;
  overallScore: number; // 0 - 100
  statusSummary: string;
  metrics: SoilNutrientMetric[];
  cropAdvice: CropGuidance[];
  seasonalTrends: {
    season: string;
    score: number;
    organicCarbon: number;
    ph: number;
  }[];
}

export interface Testimonial {
  quote: string;
  author: string;
  role: string;
  location: string;
  highlight: string;
}

export interface FAQItem {
  question: string;
  answer: string;
  category: 'about' | 'reports' | 'science' | 'startup';
}
