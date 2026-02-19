export interface ScoreCriteria {
  covered: string[];
  stillNeeded: string[];
}

export const categoryScoreCriteria: Record<string, ScoreCriteria> = {
  'stakeholders': {
    covered: [
      'Primary champion identified and engaged',
      'Regular communication established with IT team'
    ],
    stillNeeded: [
      'Economic buyer access and engagement',
      'Multi-threading with additional stakeholders',
      'Complete buying committee mapped',
      'Procurement and legal contacts identified'
    ]
  },
  'value-alignment': {
    covered: [
      'Pain points clearly articulated and documented',
      'Business impact quantified ($180K annual cost)',
      'Success metrics defined and agreed',
      'Cross-functional alignment on urgency'
    ],
    stillNeeded: [
      'Executive-level validation of business case',
      'Formal ROI documentation signed off'
    ]
  },
  'solution-fit': {
    covered: [
      'Product demo completed successfully',
      'Technical integration feasibility confirmed',
      'Data migration path validated',
      'Implementation timeline agreed'
    ],
    stillNeeded: [
      'Custom reporting requirements addressed',
      'Hands-on proof of concept/pilot',
      'Broader team validation beyond initial stakeholders'
    ]
  },
  'commercial-readiness': {
    covered: [
      'Initial budget conversation initiated'
    ],
    stillNeeded: [
      'Budget owner confirmed and engaged',
      'Budget amount and timing validated',
      'Procurement process mapped and understood',
      'Pricing aligned to budget constraints',
      'Approval workflow and timeline confirmed'
    ]
  },
  'risk-clearance': {
    covered: [
      'Security and compliance requirements identified',
      'Data residency concerns surfaced early'
    ],
    stillNeeded: [
      'Security review initiated and in progress',
      'Data residency documentation provided',
      'Legal review process started',
      'GDPR DPA reviewed and approved',
      'All compliance objections cleared'
    ]
  },
  'momentum': {
    covered: [
      'Initial meetings and demo completed',
      'Communication channel established'
    ],
    stillNeeded: [
      'Regular meeting cadence established (weekly/bi-weekly)',
      'Buyer-initiated follow-ups and engagement',
      'Clear next steps with dates and owners',
      'Mutual close plan agreed and documented',
      'Forward momentum without gaps'
    ]
  }
};
