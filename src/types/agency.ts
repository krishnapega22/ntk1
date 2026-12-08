export type FocusAreaId = 
  | 'web-apps'
  | 'crm'
  | 'operations'
  | 'seo'
  | 'microsites'
  | 'voice-agents'
  | 'chatbots';

export interface TechStackRecommendation {
  focusAreaId: FocusAreaId;
  name: string;
  tagline: string;
  starterDifficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  timeToFirstMvp: string;
  recommendedStack: {
    frontend: string[];
    backend: string[];
    aiAndModels: string[];
    databaseAndStorage: string[];
    infrastructure: string[];
  };
  whyThisStack: string;
  tradeOffs: string[];
  starterChecklist: string[];
  architectureOverview: string;
  topLibraries: { name: string; purpose: string; npmPackage?: string }[];
}

export interface FocusAreaService {
  id: FocusAreaId;
  title: string;
  subtitle: string;
  description: string;
  keyDeliverables: string[];
  idealClients: string[];
  roiMetric: string;
  recommendedStackSummary: string;
  complexity: 'Medium' | 'High' | 'Enterprise';
}

export interface RoadmapPhase {
  phaseNumber: number;
  title: string;
  subtitle: string;
  duration: string;
  objective: string;
  steps: {
    title: string;
    description: string;
    deliverables: string[];
    toolsToUse: string[];
  }[];
}

export interface EstimateConfiguration {
  selectedAreas: FocusAreaId[];
  clientScale: 'startup' | 'sme' | 'enterprise';
  integrations: string[];
  timelineRequirement: 'rush' | 'standard' | 'flexible';
  needVoiceCapability: boolean;
  slaSupport: boolean;
}
