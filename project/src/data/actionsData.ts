export interface ActionDetails {
  context: string;
  actionSteps: string[];
  stakeholders: string[];
  successCriteria: string;
}

export interface Action {
  id: number;
  title: string;
  description: string;
  createdDate: string;
  dueDate?: string;
  priority: 'Urgent' | 'Important';
  type: string;
  isOverdue: boolean;
  hasLink?: boolean;
  hasAttachment?: boolean;
  impactsHealthScore?: boolean;
  impactsMomentum?: boolean;
  impactsEngagement?: boolean;
  impactsRiskScore?: boolean;
  healthImpact: number;
  details: ActionDetails;
}

export const actionsData: Action[] = [
  {
    id: 1,
    title: 'Validate SCORM compliance',
    description: 'SCORM concerns could stall or disqualify the deal.',
    createdDate: 'Created on Jun 10',
    dueDate: 'Overdue since Jul 12',
    priority: 'Urgent',
    type: 'Objection',
    isOverdue: true,
    hasLink: true,
    impactsHealthScore: true,
    impactsMomentum: true,
    impactsRiskScore: true,
    healthImpact: 3,
    details: {
      context: 'Kathryn raised concerns about losing SCORM compliance training capability if they migrate to our platform. This is blocking POC progression.',
      actionSteps: [
        'Schedule technical deep-dive with Solutions Engineering team',
        'Prepare SCORM compliance documentation and certification proof',
        'Review competitor SCORM capabilities (Brainshark, Allego)',
        'Create demo of SCORM content playback in our platform'
      ],
      stakeholders: ['Kathryn Macrina (VP)', 'Solutions Engineering Team', 'Compliance Lead'],
      successCriteria: 'Technical validation completed and documented, objection resolved with champion'
    }
  },
  {
    id: 2,
    title: 'Send follow-up email to Kathryn confirming VOC alignment, addressing SCORM concern, and restating readiness for sign-off by July 3rd.',
    description: 'Maintain deal momentum and stakeholder engagement.',
    createdDate: 'Created on Jun 10',
    dueDate: 'Due by Aug 28',
    priority: 'Urgent',
    type: 'Stakeholder',
    isOverdue: true,
    hasLink: true,
    hasAttachment: true,
    impactsMomentum: true,
    impactsEngagement: true,
    healthImpact: 5,
    details: {
      context: 'Need to maintain momentum after Jun 10 demo and address outstanding concerns before C-level decision on July 3.',
      actionSteps: [
        'Reference specific VOC insights discussed in last meeting',
        'Include SCORM technical validation timeline',
        'Attach ROI calculation worksheet',
        'Confirm next steps for business case presentation'
      ],
      stakeholders: ['Kathryn Macrina (VP)', 'C-level Decision Makers'],
      successCriteria: 'Email sent by Aug 28, response received confirming alignment'
    }
  },
  {
    id: 3,
    title: 'Handle objection: Can your platform handle SCORM, or will we lose compliance training capability?',
    description: 'Removes a key technical objection that could delay POC progression.',
    createdDate: 'Created on Jun 10',
    dueDate: 'Due by Jun 25',
    priority: 'Urgent',
    type: 'Objection',
    isOverdue: true,
    hasAttachment: true,
    impactsHealthScore: true,
    impactsRiskScore: true,
    healthImpact: 3,
    details: {
      context: 'Expedient currently uses Brainshark for SCORM-compliant compliance training. Migration concerns around maintaining this capability.',
      actionSteps: [
        'Provide SCORM 1.2 and 2004 compliance certification documentation',
        'Demonstrate SCORM content import and tracking capabilities',
        'Share case studies of customers who migrated SCORM content',
        'Offer migration support and testing for their existing SCORM content'
      ],
      stakeholders: ['Kathryn Macrina (VP)', 'Compliance Team', 'Learning & Development'],
      successCriteria: 'Technical objection resolved, migration path documented'
    }
  },
  {
    id: 4,
    title: 'Handle objection: Do you have hard ROI numbers to justify the investment?',
    description: 'Without hard numbers, Kathryn cannot progress budget discussions internally.',
    createdDate: 'Created on Jun 10',
    dueDate: 'Due by Jun 27',
    priority: 'Urgent',
    type: 'Objection',
    isOverdue: true,
    hasAttachment: true,
    impactsHealthScore: true,
    impactsMomentum: true,
    healthImpact: 3,
    details: {
      context: 'Budget approval requires quantified ROI metrics. Current pain point: 2+ year seller ramp time and fragmented systems.',
      actionSteps: [
        'Calculate cost of 2+ year ramp time vs. target reduction to 6-9 months',
        'Quantify savings from platform consolidation (Brainshark + Mediafly)',
        'Estimate productivity gains from unified enablement platform',
        'Project revenue impact of faster time-to-productivity'
      ],
      stakeholders: ['Kathryn Macrina (VP)', 'Finance Team', 'Sales Leadership'],
      successCriteria: 'ROI model delivered showing 300%+ ROI within 18 months'
    }
  },
  {
    id: 12,
    title: 'Secure executive sponsor commitment to mitigate champion departure risk',
    description: 'Deal at risk if Kathryn leaves before contract signature.',
    createdDate: 'Created on Jun 12',
    dueDate: 'Overdue since Jul 1',
    priority: 'Urgent',
    type: 'Risk mitigation',
    isOverdue: true,
    hasLink: true,
    impactsHealthScore: true,
    impactsEngagement: true,
    impactsRiskScore: true,
    healthImpact: 4,
    details: {
      context: 'Intelligence suggests Kathryn may be exploring external opportunities. If she leaves before deal closes, we lose our primary champion and deal momentum could stall indefinitely.',
      actionSteps: [
        'Engage C-level executive sponsor to establish direct relationship',
        'Document all deal progress and value proposition in shared repository',
        'Identify and build relationships with secondary champions',
        'Accelerate decision timeline to minimize exposure window',
        'Create transition plan in case of champion departure'
      ],
      stakeholders: ['Kathryn Macrina (VP)', 'C-level Executive Sponsor', 'VP Revenue Acceleration', 'Sales Leadership'],
      successCriteria: 'Executive sponsor engaged, backup champions identified, deal timeline accelerated'
    }
  },
  {
    id: 5,
    title: 'Confirm internal alignment with SC for technical validation on Salesforce integration timeline and partner enablement support options.',
    description: 'Ensure technical validation readiness.',
    createdDate: 'Created on Jun 10',
    priority: 'Important',
    type: 'Process',
    isOverdue: false,
    impactsMomentum: true,
    healthImpact: 3,
    details: {
      context: 'Expedient needs clarity on Salesforce CRM integration capabilities and partner certification program support.',
      actionSteps: [
        'Schedule alignment call with Solutions Consulting team',
        'Review Salesforce integration documentation and timeline',
        'Prepare partner enablement program overview',
        'Confirm technical resources for POC support'
      ],
      stakeholders: ['Solutions Consulting', 'Salesforce Admin (Expedient)', 'Partner Enablement Lead'],
      successCriteria: 'Technical validation plan confirmed, integration timeline communicated'
    }
  },
  {
    id: 6,
    title: 'Schedule executive sponsor call with VP Revenue Acceleration to address Allego preference',
    description: 'VP Revenue Acceleration may prefer Allego over our solution.',
    createdDate: 'Created on Jun 15',
    dueDate: 'Due by Aug 30',
    priority: 'Important',
    type: 'Competition',
    isOverdue: false,
    hasLink: true,
    impactsHealthScore: true,
    impactsEngagement: true,
    impactsRiskScore: true,
    healthImpact: 4,
    details: {
      context: 'Competitor intelligence suggests VP Revenue Acceleration has existing relationship with Allego. Need executive engagement.',
      actionSteps: [
        'Research VP Revenue Acceleration background and priorities',
        'Prepare competitive differentiation against Allego',
        'Schedule executive sponsor to executive call',
        'Develop custom value proposition for Revenue Acceleration team'
      ],
      stakeholders: ['VP Revenue Acceleration', 'Executive Sponsor', 'Kathryn Macrina (VP)'],
      successCriteria: 'Executive call completed, preference concerns addressed'
    }
  },
  {
    id: 7,
    title: 'Develop and deliver comprehensive business case presentation for C-level decision',
    description: 'C-level decision expected July 3 requires compelling business case.',
    createdDate: 'Created on Jun 18',
    dueDate: 'Due by Jul 1',
    priority: 'Important',
    type: 'Process',
    isOverdue: false,
    hasAttachment: true,
    impactsMomentum: true,
    impactsEngagement: true,
    healthImpact: 4,
    details: {
      context: 'Decision timeline confirmed for July 3. Need complete business case covering ROI, technical validation, and strategic alignment.',
      actionSteps: [
        'Compile all ROI metrics and cost savings analysis',
        'Include SCORM compliance validation results',
        'Add competitive comparison and differentiation',
        'Create executive summary with clear recommendation'
      ],
      stakeholders: ['C-level Decision Makers', 'Kathryn Macrina (VP)', 'Finance'],
      successCriteria: 'Business case approved and presented to C-level by July 3'
    }
  },
  {
    id: 8,
    title: 'Map out legal review requirements for contract approval process',
    description: 'Contract approval path is currently unclear and could delay close.',
    createdDate: 'Created on Jun 20',
    priority: 'Important',
    type: 'Process',
    isOverdue: false,
    healthImpact: 3,
    details: {
      context: 'Paper process and legal review requirements not fully understood. Need to identify approval chain and timeline.',
      actionSteps: [
        'Identify legal stakeholders and procurement contacts',
        'Understand standard contract review timeline',
        'Prepare redlines for security and compliance requirements',
        'Confirm signature authority and approval levels'
      ],
      stakeholders: ['Legal Team', 'Procurement', 'Kathryn Macrina (VP)'],
      successCriteria: 'Contract approval process mapped, timeline confirmed'
    }
  },
  {
    id: 9,
    title: 'Prepare security and compliance documentation package for IT review',
    description: 'IT security team requires comprehensive documentation before approval.',
    createdDate: 'Created on Jun 22',
    dueDate: 'Due by Jul 5',
    priority: 'Important',
    type: 'Process',
    isOverdue: false,
    healthImpact: 3,
    details: {
      context: 'IT and security teams need to validate our platform meets their security standards and compliance requirements before they can approve the deal.',
      actionSteps: [
        'Compile SOC 2 Type II and ISO 27001 certifications',
        'Prepare data privacy and GDPR compliance documentation',
        'Create infrastructure security architecture overview',
        'Schedule security deep-dive session with IT security team'
      ],
      stakeholders: ['IT Security Team', 'Chief Information Security Officer', 'Compliance Team'],
      successCriteria: 'Security documentation approved, IT security sign-off received'
    }
  },
  {
    id: 10,
    title: 'Develop migration and implementation plan with detailed timeline',
    description: 'Clear migration path needed to address implementation risk concerns.',
    createdDate: 'Created on Jun 23',
    priority: 'Important',
    type: 'Process',
    isOverdue: false,
    healthImpact: 3,
    details: {
      context: 'Stakeholders are concerned about the complexity and timeline of migrating from their current tools (Brainshark, Mediafly) to our platform.',
      actionSteps: [
        'Create phase-by-phase migration roadmap',
        'Estimate time to migrate existing content and users',
        'Identify resource requirements for implementation',
        'Prepare change management and training plan'
      ],
      stakeholders: ['Implementation Team', 'Kathryn Macrina (VP)', 'IT Team'],
      successCriteria: 'Migration plan approved with clear timeline and resource allocation'
    }
  },
  {
    id: 11,
    title: 'Engage with Finance team to understand budget cycle and approval process',
    description: 'Budget approval timing and process needs clarification.',
    createdDate: 'Created on Jun 24',
    priority: 'Important',
    type: 'Stakeholder',
    isOverdue: false,
    impactsEngagement: true,
    healthImpact: 3,
    details: {
      context: 'Understanding the budget approval cycle will help us align our timeline and ensure we hit the right approval windows.',
      actionSteps: [
        'Schedule meeting with Finance stakeholder',
        'Understand Q3/Q4 budget allocation process',
        'Identify any budget freeze periods',
        'Confirm approval thresholds and required sign-offs'
      ],
      stakeholders: ['Finance Team', 'CFO', 'Kathryn Macrina (VP)'],
      successCriteria: 'Budget approval process understood, timeline aligned with approval windows'
    }
  },
];

export const getCriticalActionsCount = () => {
  return actionsData.filter(action => action.priority === 'Urgent').length;
};
