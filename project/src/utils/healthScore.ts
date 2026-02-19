export interface MetricValue {
  label: string;
  value: string;
  numericScore: number;
  weight: number;
}

export const METRIC_WEIGHTS = {
  valueAlignment: 0.45,
  momentum: 0.30,
  engagement: 0.25,
};

export const QUALITATIVE_TO_NUMERIC: Record<string, number> = {
  'Strong': 90,
  'Good': 85,
  'Moderate': 60,
  'Medium': 50,
  'Low': 30,
  'Poor': 20,
};

export function calculateHealthScore(metrics: {
  valueAlignment: string;
  momentum: string;
  engagement: string;
}): number {
  const vaScore = QUALITATIVE_TO_NUMERIC[metrics.valueAlignment] || 0;
  const momentumScore = QUALITATIVE_TO_NUMERIC[metrics.momentum] || 0;
  const engagementScore = QUALITATIVE_TO_NUMERIC[metrics.engagement] || 0;

  const healthScore =
    (vaScore * METRIC_WEIGHTS.valueAlignment) +
    (momentumScore * METRIC_WEIGHTS.momentum) +
    (engagementScore * METRIC_WEIGHTS.engagement);

  return Math.round(healthScore);
}

export function getHealthScoreLabel(score: number): string {
  if (score >= 75) return 'Good';
  if (score >= 50) return 'Moderate';
  return 'At Risk';
}

export function getHealthScoreColor(score: number): {
  bg: string;
  border: string;
  text: string;
} {
  if (score >= 75) {
    return {
      bg: 'bg-green-100',
      border: 'border-green-200',
      text: 'text-green-700',
    };
  }
  if (score >= 50) {
    return {
      bg: 'bg-yellow-100',
      border: 'border-yellow-200',
      text: 'text-yellow-700',
    };
  }
  return {
    bg: 'bg-red-100',
    border: 'border-red-200',
    text: 'text-red-700',
  };
}

export interface MetricContribution {
  label: string;
  contribution: number;
  percentage: number;
  color: string;
}

export function calculateMetricContributions(metrics: {
  valueAlignment: string;
  momentum: string;
  engagement: string;
}): MetricContribution[] {
  const vaScore = QUALITATIVE_TO_NUMERIC[metrics.valueAlignment] || 0;
  const momentumScore = QUALITATIVE_TO_NUMERIC[metrics.momentum] || 0;
  const engagementScore = QUALITATIVE_TO_NUMERIC[metrics.engagement] || 0;

  const vaContribution = vaScore * METRIC_WEIGHTS.valueAlignment;
  const momentumContribution = momentumScore * METRIC_WEIGHTS.momentum;
  const engagementContribution = engagementScore * METRIC_WEIGHTS.engagement;

  const totalScore = vaContribution + momentumContribution + engagementContribution;

  return [
    {
      label: 'Value Alignment',
      contribution: Math.round(vaContribution),
      percentage: Math.round((vaContribution / totalScore) * 100),
      color: 'bg-blue-600',
    },
    {
      label: 'Momentum',
      contribution: Math.round(momentumContribution),
      percentage: Math.round((momentumContribution / totalScore) * 100),
      color: 'bg-yellow-600',
    },
    {
      label: 'Engagement',
      contribution: Math.round(engagementContribution),
      percentage: Math.round((engagementContribution / totalScore) * 100),
      color: 'bg-orange-600',
    },
  ];
}

export function generateHealthScoreExplanation(
  score: number,
  metrics: {
    valueAlignment: string;
    momentum: string;
    engagement: string;
  }
): string {
  const vaLabel = metrics.valueAlignment.toLowerCase();
  const momentumLabel = metrics.momentum.toLowerCase();
  const engagementLabel = metrics.engagement.toLowerCase();

  if (score >= 75) {
    return `The deal shows ${vaLabel} value alignment with clear ROI and champion buy-in driving the business case forward. ${momentumLabel === 'strong' ? 'Momentum is excellent' : momentumLabel === 'moderate' ? 'Momentum is steady' : 'Momentum needs attention'} with ${engagementLabel} stakeholder engagement across the buying committee. With two integration risks requiring mitigation, the overall trajectory remains positive.`;
  } else if (score >= 50) {
    return `${vaLabel === 'strong' ? 'Strong' : 'Good'} value alignment positions the deal well, but ${momentumLabel} momentum and ${engagementLabel} engagement levels indicate opportunities to re-energize stakeholder participation and accelerate decision-making. Two technical risks around SCORM integration and vendor preferences need active attention to maintain forward progress.`;
  } else {
    return `Critical attention needed: While the business case shows ${vaLabel} alignment, ${momentumLabel} momentum and ${engagementLabel} engagement signal significant challenges in moving the deal forward. Integration concerns and competing vendor preferences present substantial obstacles. Immediate action required to address stalled progress and re-engage stakeholders before the opportunity is lost.`;
  }
}

export interface CategoryScore {
  score: number;
  maxPoints: number;
}

export function calculateDealHealthFromCategories(categories: CategoryScore[]): number {
  return categories.reduce((total, cat) => total + cat.score, 0);
}

export const CATEGORY_WEIGHTS = {
  'stakeholders': 20,
  'value-alignment': 10,
  'solution-fit': 10,
  'commercial-readiness': 25,
  'risk-clearance': 20,
  'momentum': 15,
};
