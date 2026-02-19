export interface MethodologyElement {
  element: string;
  status: string;
  notes: string;
}

export const momentumDetails = {
  salesMethodologyCoverage: [
    {
      element: 'Metrics',
      status: '3 - Identified specific metrics but lacking customer\'s full agreement on their impact.',
      notes: 'ROI target: 2.5x within 18 months through reduced ramp time and improved seller productivity'
    },
    {
      element: 'Economic Buyer',
      status: '4 - EB is in agreement with the terms of the deal and shows interest in proceeding.',
      notes: 'Kathryn Macrina (VP Enablement) - Confirmed economic buyer with $90-100K budget signals'
    },
    {
      element: 'Decision Criteria',
      status: '2 - Decision criteria is mostly understood but not documented or formally agreed upon.',
      notes: 'SCORM compliance requirement, unified LMS/CMS platform consolidation, and Salesforce integration capability'
    },
    {
      element: 'Decision Process',
      status: '3 - Good understanding of the decision process, though some details may be missing.',
      notes: 'Kathryn leading evaluation, needs CRO (Ben) approval for final decision by July 3'
    },
    {
      element: 'Paper Process',
      status: '1 - Unknown or not started.',
      notes: 'Business case submitted, awaiting final budget approvals and contract negotiation'
    },
    {
      element: 'Identify Pain',
      status: '2 - General pain identified but lacks connection to our specific capabilities.',
      notes: 'Status quo impact: Continued 2-year ramp time costing $200K+ annually in lost productivity'
    },
    {
      element: 'Champion',
      status: '5 - Champion is highly committed, actively selling internally on our behalf, with a clear plan to support our win.',
      notes: 'Kathryn Macrina actively championing internally, strong advocate for Mindtickle solution'
    },
    {
      element: 'Competition',
      status: '3 - Competitive landscape well understood, with strategies actively undermining competitors\' efforts and positioning us as the preferred provider.',
      notes: 'Allego preferred by VP Revenue Acceleration, Brainshark up for renewal with dissatisfaction expressed'
    }
  ]
};
