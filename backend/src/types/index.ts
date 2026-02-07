export interface DataFeature {
  id: string;
  name: string;
  description: string;
  privacyLevel: 'high' | 'medium' | 'low';
  category: 'payment' | 'device' | 'behavior' | 'identity';
  enabled: boolean;
  weight: number;
  currentValue?: number;
  icon: string;
}

export interface CreditScore {
  score: number;
  maxScore: number;
  rating: 'excellent' | 'good' | 'fair' | 'poor';
  privacyScore: number;
  lastUpdated: Date;
  featuresUsed: number;
  totalFeatures: number;
}

export interface BiasMetric {
  category: string;
  groupA: { name: string; score: number };
  groupB: { name: string; score: number };
  disparity: number;
  status: 'fair' | 'review' | 'concern';
}

export interface FeatureWeight {
  id: string;
  name: string;
  weight: number;
  contribution: number;
  privacyLevel: 'high' | 'medium' | 'low';
}

export interface UserData {
  userId: string;
  email: string;
  name: string;
  features: DataFeature[];
  creditScore: CreditScore;
  biasMetrics: BiasMetric[];
  consent: ConsentSettings;
  createdAt: Date;
  updatedAt: Date;
}

export interface ConsentSettings {
  billPaymentTracking: boolean;
  deviceReputation: boolean;
  appUsageTracking: boolean;
  socialVerification: boolean;
  locationTracking: boolean;
  dataRetention: 'minimal' | 'standard' | 'extended';
  lastUpdated: Date;
}
