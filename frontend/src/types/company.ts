export type SpecificCompanyId =
  | 'company-one'
  | 'company-two'
  | 'company-three'
  | 'company-four'
  | 'company-five'
  | 'company-six';

export type CompanyContextId = 'all' | SpecificCompanyId;

export type CompanyIconName =
  | 'Building2'
  | 'Cpu'
  | 'ShoppingBag'
  | 'HeartPulse'
  | 'Landmark'
  | 'Sun'
  | 'Factory'
  | 'Zap';

export interface CompanyInfo {
  id: SpecificCompanyId;
  name: string;
  tagline: string;
  icon: CompanyIconName;
  accentGradient: string;
  badgeColor: string;
  websiteUrl: string;
  description: string;
  services: string[];
  quickInfo: {
    label: string;
    value: string;
  }[];
}

export interface KnowledgeFAQ {
  question: string;
  answer: string;
}

export interface KnowledgeProduct {
  name: string;
  description: string;
  price?: string;
}

export interface KnowledgeService {
  name: string;
  description: string;
  details?: string;
}

export interface KnowledgePricingTier {
  plan: string;
  price: string;
  features: string[];
}

export interface CompanyKnowledge {
  companyId: SpecificCompanyId;
  companyName: string;
  websiteUrl: string;
  introduction: string;
  aboutUs: string;
  products: KnowledgeProduct[];
  services: KnowledgeService[];
  pricing: KnowledgePricingTier[];
  contact: {
    email: string;
    phone: string;
    supportHours: string;
    website: string;
  };
  address: string;
  faqs: KnowledgeFAQ[];
  policies: {
    title: string;
    summary: string;
  }[];
  additionalInfo: string[];
}
