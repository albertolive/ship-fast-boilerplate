import rawOpportunity from "../../content/opportunity.json";

export type Opportunity = {
  name: string;
  tagline: string;
  description: string;
  category?: string;
  pricing?: { offer?: string; currency?: string };
  problem: { headline: string; points: string[] };
  solution: { headline: string; points: string[] };
  features: { title: string; body: string }[];
  faq: { q: string; a: string }[];
  cta: { primary: string; placeholder: string; success: string };
  accentColor: string;
  twitter?: string;
  organization?: { name?: string; url?: string; sameAs?: string[] };
};

export const opportunity = rawOpportunity as Opportunity;
