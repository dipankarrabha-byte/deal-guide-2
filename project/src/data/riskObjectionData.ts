export interface ObjectionItem {
  title: string;
  source: string;
  sellerResponse: string;
  responseSource: string;
}

export interface RiskObjectionDetails {
  objections: ObjectionItem[];
}

export const riskObjectionDetails: RiskObjectionDetails = {
  objections: [
    {
      title: 'SCORM compliance & integration',
      source: 'Mindtickle <> Expedient Discovery...',
      sellerResponse: "Clarified Mindtickle's support for SCORM ingestion and tracking.",
      responseSource: 'Mindtickle <> Expedient Discovery...',
    },
    {
      title: 'Timing & Brainshark renewal',
      source: 'Mindtickle <> Expedient Discovery...',
      sellerResponse: 'Confirmed ability to migrate SCORM content or leverage CaaS to manage compliance content.',
      responseSource: 'Mindtickle <> Expedient Discovery...',
    },
  ],
};
