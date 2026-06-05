export interface CustomerSegment {
  segment: string;
  description: string;
}

export interface SolutionFeature {
  feature: string;
  description: string;
}

export interface RevenueChannel {
  channel: string;
  description: string;
}

export interface CompetitorData {
  name: string;
  weakness: string;
}

export interface InvestmentAllocation {
  category: string;
  percentage: number;
}

export interface TeamMember {
  name: string;
  role: string;
  avatarType: string; // CEO, CTO, CMO, LOGISTICS etc.
  bio: string;
}

export interface PitchDeckData {
  startupName: string;
  tagline: string;
  hook: string;
  problemPoints: string[];
  customerSegments: CustomerSegment[];
  socialImpact: string;
  solutionFeatures: SolutionFeature[];
  marketTam: string;
  marketSam: string;
  marketSom: string;
  marketGrowth: string;
  revenueModel: RevenueChannel[];
  revenueForecast: string;
  competitors: CompetitorData[];
  competitiveAdvantages: string[];
  milestones: string[];
  investmentAsk: string;
  investmentAllocation: InvestmentAllocation[];
  teamMembers: TeamMember[];
  closingCta: string;
}

export type AppLanguage = "ka" | "en";

export interface StaticContent {
  title: string;
  subtitle: string;
  proTipsHeader: string;
  objectiveHeader: string;
  visualsHeader: string;
  sidebarTitle: string;
  learnMode: string;
  aiMode: string;
  aiTitle: string;
  aiSubtitle: string;
  aiNameLabel: string;
  aiIdeaLabel: string;
  aiSectorLabel: string;
  aiBtnGenerate: string;
  aiBtnGenerating: string;
  exportBtn: string;
  copiedMsg: string;
  startupNamePlaceholder: string;
  companyIdeaPlaceholder: string;
  sectorPlaceholder: string;
  slideOf: string;
  moitaneLabel: string;
  customDeckLabel: string;
  noCustomDeckYet: string;
  viewDeckOutline: string;
}
