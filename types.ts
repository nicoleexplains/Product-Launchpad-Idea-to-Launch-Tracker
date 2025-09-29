
export enum FeatureStage {
  Idea = "Idea",
  Discovery = "Discovery",
  Development = "Development",
  Testing = "Testing",
  Launched = "Launched",
}

export interface CustomerFeedback {
  id: string;
  source: 'Intercom' | 'Pendo' | 'Survey' | 'Support Ticket';
  quote: string;
  customer: string;
}

export interface Feature {
  id: string;
  name: string;
  description: string;
  stage: FeatureStage;
  linkedFeedback: CustomerFeedback[];
  estimatedValue: number; // in USD, representing potential revenue impact
  actualCost: number;     // in USD, representing development cost
  timeSpent: number;      // in hours
  createdAt: Date;
}
