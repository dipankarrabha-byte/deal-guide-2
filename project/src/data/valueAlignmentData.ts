export interface ValueAlignmentItem {
  buyerPriority: string;
  source?: string;
  keyKPI: string;
  kpiSource?: string;
  sellerValue: string;
  sellerSource?: string;
}

export interface ValueAlignmentData {
  painPoints: {
    text: string;
    source?: string;
  }[];
  desiredOutcomes: {
    text: string;
    source?: string;
  }[];
  valueAlignment: ValueAlignmentItem[];
}

export const valueAlignmentDetails: ValueAlignmentData = {
  painPoints: [
    {
      text: 'Fragmented enablement and content systems (Brainshark + Mediafly) creating inefficiencies and lack of insight.',
      source: 'expedient.com'
    },
    {
      text: 'Long seller ramp time (~2 years) impacting productivity.',
      source: 'expedient.com'
    },
    {
      text: 'Inability to track competency progression and readiness effectively.',
      source: 'expedient.com'
    },
    {
      text: 'No single source of truth trying enablement to forecasting and pipeline improvements.',
      source: 'expedient.com'
    },
    {
      text: 'Pressure to establish partner enablement and certification without scalable systems.',
      source: 'expedient.com'
    },
    {
      text: "Frustration with Highspot and limited satisfaction with Brainshark's updates.",
      source: 'expedient.com'
    }
  ],
  desiredOutcomes: [
    {
      text: 'Reduce seller ramp time while increasing readiness tracking.',
      source: 'expedient.com'
    },
    {
      text: 'Consolidate LMS and CMS into a single, scalable platform.',
      source: 'expedient.com'
    },
    {
      text: 'Tie enablement execution to forecasting accuracy and pipeline acceleration.',
      source: 'expedient.com'
    },
    {
      text: 'Enable competency progression tracking across A/B/C seller categories.',
      source: 'expedient.com'
    },
    {
      text: 'Establish scalable partner enablement and certification programs.',
      source: 'expedient.com'
    },
    {
      text: 'Seamless Salesforce integration for clean data flow.',
      source: 'expedient.com'
    },
    {
      text: 'AI-driven readiness insights aligned with Sandler call philosophy.',
      source: 'expedient.com'
    }
  ],
  valueAlignment: [
    {
      buyerPriority: 'Consolidate LMS & CMS.',
      source: 'Mindtickle <> Expedient Dis...',
      keyKPI: 'System efficiency.',
      kpiSource: 'expedient.com',
      sellerValue: 'Mindtickle unifies content, learning, and seller readiness in one platform.',
      sellerSource: 'expedient.com'
    },
    {
      buyerPriority: 'Improve seller readiness & ramp.',
      source: 'Mindtickle <> Expedient Dis...',
      keyKPI: 'Ramp time reduction.',
      kpiSource: 'expedient.com',
      sellerValue: 'Readiness Index and competency tracking streamline onboarding.',
      sellerSource: 'expedient.com'
    },
    {
      buyerPriority: 'Forecasting accuracy.',
      source: 'Mindtickle <> Expedient Dis...',
      keyKPI: 'Improved forecast accuracy.',
      kpiSource: 'expedient.com',
      sellerValue: 'Ties enablement efforts to pipeline and forecasting metrics via SFDC integration.',
      sellerSource: 'expedient.com'
    },
    {
      buyerPriority: 'Partner enablement.',
      source: 'Mindtickle <> Expedient Dis...',
      keyKPI: 'Partner ramp and certification.',
      kpiSource: 'expedient.com',
      sellerValue: 'Provides scalable partner tracking for partner ecosystem.',
      sellerSource: 'expedient.com'
    },
    {
      buyerPriority: 'AI-driven readiness.',
      source: 'Mindtickle <> Expedient Dis...',
      keyKPI: 'AI-aligned insights.',
      kpiSource: 'expedient.com',
      sellerValue: "Mindtickle's AI functionalities align with Sandler and leadership's vision.",
      sellerSource: 'expedient.com'
    }
  ]
};
