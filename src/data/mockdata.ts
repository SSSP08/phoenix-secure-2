import { DataFeature, CreditScore, BiasMetric, FeatureWeight } from '@/types/credit';

export const initialFeatures: DataFeature[] = [
  {
    id: 'bill-payment',
    name: 'Bill Payment Consistency',
    description: 'Tracks on-time utility and subscription payments',
    privacyLevel: 'high',
    category: 'payment',
    enabled: true,
    weight: 25,
    currentValue: 92,
    icon: 'Receipt',
  },
  {
    id: 'device-reputation',
    name: 'Device Reputation',
    description: 'Anonymized device trust score',
    privacyLevel: 'high',
    category: 'device',
    enabled: true,
    weight: 15,
    currentValue: 88,
    icon: 'Smartphone',
  },
  {
    id: 'app-usage',
    name: 'Financial App Usage',
    description: 'Frequency of budgeting/savings app activity',
    privacyLevel: 'medium',
    category: 'behavior',
    enabled: true,
    weight: 20,
    currentValue: 75,
    icon: 'PieChart',
  },
  {
    id: 'account-age',
    name: 'Account Longevity',
    description: 'Duration of active financial accounts',
    privacyLevel: 'high',
    category: 'identity',
    enabled: true,
    weight: 15,
    currentValue: 85,
    icon: 'Calendar',
  },
  {
    id: 'social-verification',
    name: 'Social Verification',
    description: 'Verified social connections (anonymized)',
    privacyLevel: 'medium',
    category: 'identity',
    enabled: false,
    weight: 10,
    currentValue: 70,
    icon: 'Users',
  },
  {
    id: 'location-stability',
    name: 'Location Stability',
    description: 'Residential stability indicator',
    privacyLevel: 'low',
    category: 'behavior',
    enabled: false,
    weight: 15,
    currentValue: 80,
    icon: 'MapPin',
  },
];

export const calculateCreditScore = (features: DataFeature[]): CreditScore => {
  const enabledFeatures = features.filter(f => f.enabled);
  const totalWeight = enabledFeatures.reduce((sum, f) => sum + f.weight, 0);
  
  const weightedScore = enabledFeatures.reduce((sum, f) => {
    const normalizedWeight = f.weight / totalWeight;
    return sum + (f.currentValue || 0) * normalizedWeight;
  }, 0);

  const score = Math.round(weightedScore * 8.5); // Scale to ~850 max
  
  let rating: CreditScore['rating'];
  if (score >= 750) rating = 'excellent';
  else if (score >= 670) rating = 'good';
  else if (score >= 580) rating = 'fair';
  else rating = 'poor';

  // Privacy score: higher when using more high-privacy features
  const privacyScore = Math.round(
    enabledFeatures.reduce((sum, f) => {
      const privacyValue = f.privacyLevel === 'high' ? 100 : f.privacyLevel === 'medium' ? 60 : 30;
      return sum + privacyValue * (f.weight / totalWeight);
    }, 0)
  );

  return {
    score,
    maxScore: 850,
    rating,
    privacyScore,
    lastUpdated: new Date(),
    featuresUsed: enabledFeatures.length,
    totalFeatures: features.length,
  };
};

export const biasMetrics: BiasMetric[] = [
  {
    category: 'Age Group',
    groupA: { name: '18-30', score: 712 },
    groupB: { name: '31-50', score: 728 },
    disparity: 2.2,
    status: 'fair',
  },
  {
    category: 'Geographic Region',
    groupA: { name: 'Urban', score: 735 },
    groupB: { name: 'Rural', score: 698 },
    disparity: 5.1,
    status: 'review',
  },
  {
    category: 'Income Bracket',
    groupA: { name: 'Below Median', score: 685 },
    groupB: { name: 'Above Median', score: 762 },
    disparity: 10.1,
    status: 'concern',
  },
  {
    category: 'Employment Type',
    groupA: { name: 'Full-time', score: 742 },
    groupB: { name: 'Gig/Freelance', score: 708 },
    disparity: 4.6,
    status: 'review',
  },
];

export const getFeatureWeights = (features: DataFeature[]): FeatureWeight[] => {
  const enabledFeatures = features.filter(f => f.enabled);
  const totalWeight = enabledFeatures.reduce((sum, f) => sum + f.weight, 0);
  
  return enabledFeatures.map(f => ({
    id: f.id,
    name: f.name,
    weight: f.weight,
    contribution: Math.round((f.weight / totalWeight) * (f.currentValue || 0)),
    privacyLevel: f.privacyLevel,
  }));
};
