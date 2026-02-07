import { BiasMetric } from '../types/index.js';

export const calculateBiasMetrics = (): BiasMetric[] => {
  return [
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
};

/**
 * Analyze bias metrics and provide recommendations
 */
export const analyzeBiasConcern = (
  disparity: number
): { status: 'fair' | 'review' | 'concern'; recommendation: string } => {
  if (disparity < 2) {
    return {
      status: 'fair',
      recommendation:
        'Disparities within acceptable range. Continue monitoring.',
    };
  } else if (disparity < 5) {
    return {
      status: 'review',
      recommendation:
        'Minor disparities detected. Review scoring algorithm for potential improvements.',
    };
  } else {
    return {
      status: 'concern',
      recommendation:
        'Significant disparities detected. Immediate review and algorithm adjustment recommended.',
    };
  }
};
