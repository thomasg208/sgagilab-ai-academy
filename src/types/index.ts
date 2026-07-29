export type ThemeMode = 'light' | 'dark';

export interface CurriculumModule {
  num: string;
  title: string;
  time: string;
}

export interface CurriculumTrackData {
  id: string;
  badge: string;
  title: string;
  desc: string;
  modules: CurriculumModule[];
}

export interface PricingPlan {
  id: string;
  name: string;
  tagline: string;
  monthlyPrice: number;
  annualPrice: number;
  popular?: boolean;
  features: string[];
  ctaText: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}
