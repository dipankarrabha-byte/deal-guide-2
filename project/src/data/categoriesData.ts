import { Users, Target, CheckCircle, DollarSign, Shield, TrendingUp } from 'lucide-react';

export interface Action {
  id: string;
  text: string;
  date: string;
  category: string;
  priority?: 'CRITICAL' | 'HIGH' | 'MEDIUM';
  healthImpact: number;
  details?: string;
}

export interface Category {
  id: string;
  name: string;
  icon: any;
  score: number;
  maxPoints: number;
  weight: number;
  status: 'healthy' | 'at-risk' | 'blocked';
  description: string;
  currentState: string[];
  nextActions: Action[];
  actionCount: number;
}

export const categories: Category[] = [
  {
    id: 'stakeholders',
    name: 'Account & Stakeholder Coverage',
    icon: Users,
    score: 55,
    maxPoints: 100,
    weight: 20,
    status: 'at-risk',
    description: 'Single-threaded with IT Manager. Economic buyer not engaged.',
    currentState: [
      'Primary contact: Sarah Chen (IT Manager) - engaged but lacks budget authority',
      'Economic buyer (VP Finance) not yet identified or engaged in conversations',
      'Missing key roles: Procurement lead, Legal counsel, Security officer',
      'Single-threaded relationship creates risk if Sarah leaves or deprioritizes',
    ],
    nextActions: [
      {
        id: 'stakeholders-1',
        text: 'Request intro to VP Finance through Sarah',
        date: 'Feb 12',
        category: 'Stakeholders',
        healthImpact: 4,
        details: 'Send an email to Sarah Chen requesting an introduction to the VP Finance. Frame the request around discussing how the proposed solution aligns with financial reporting goals and ROI metrics. Emphasize that engaging the economic buyer early will help ensure budget alignment and accelerate the decision process. Suggest a brief 30-minute exploratory call to understand their priorities and concerns.',
      },
      {
        id: 'stakeholders-2',
        text: 'Map complete buying committee',
        date: 'Feb 14',
        category: 'Stakeholders',
        healthImpact: 2,
        details: 'Work with Sarah to identify all stakeholders involved in the purchase decision, including Procurement, Legal, Security, and IT leadership. Create an organization chart showing reporting relationships and decision-making authority. Document each stakeholder\'s role in the buying process, their priorities, concerns, and level of influence. This mapping will help you develop a multi-threaded engagement strategy and reduce single-point-of-failure risk.',
      },
      {
        id: 'stakeholders-3',
        text: 'Establish second champion relationship',
        date: 'Feb 18',
        category: 'Stakeholders',
        healthImpact: 2,
        details: 'Identify and engage a secondary champion within the Finance or Analytics team who can advocate for the solution alongside Sarah. Look for someone who is directly impacted by the current manual reporting pain points and would benefit from the time savings. Schedule a value-focused conversation to understand their specific needs and demonstrate how the solution addresses their daily challenges. Building a second champion creates redundancy and strengthens internal advocacy.',
      },
    ],
    actionCount: 3,
  },
  {
    id: 'value-alignment',
    name: 'Problem & Value Alignment',
    icon: Target,
    score: 82,
    maxPoints: 100,
    weight: 10,
    status: 'healthy',
    description: 'Clear pain around manual reporting. Success metrics defined (30% time savings).',
    currentState: [
      'Clear pain articulated: Manual reporting processes consuming 15+ hours/week per analyst',
      'Business impact quantified: $180K annual cost in labor, plus delayed decision-making',
      'Success metrics defined: 30% time savings, 48-hour reduction in report turnaround',
      'Internal alignment confirmed across IT and Finance on problem urgency',
    ],
    nextActions: [
      {
        id: 'value-1',
        text: 'Document ROI in mutual success plan',
        date: 'Feb 14',
        category: 'Value Alignment',
        healthImpact: 2,
        details: 'Create a collaborative mutual success plan document that quantifies the expected ROI based on their stated goals: 30% time savings across 15+ hours per analyst per week, translating to $180K in annual labor cost savings and 48-hour reduction in report turnaround time. Include implementation milestones, success metrics, and a 90-day value realization timeline. Share this document with Sarah and request her input to ensure alignment on expectations and build joint accountability for success.',
      },
      {
        id: 'value-2',
        text: 'Share relevant case study',
        date: 'Feb 13',
        category: 'Value Alignment',
        healthImpact: 2,
        details: 'Identify and share a case study from a similar mid-market company in the professional services or financial sector that achieved significant reporting automation success with your solution. Focus on quantifiable outcomes that mirror their pain points: reduction in manual reporting time, improved data accuracy, faster decision-making cycles. Highlight the implementation timeline and any challenges overcome during deployment to build confidence in your execution capabilities.',
      },
    ],
    actionCount: 2,
  },
  {
    id: 'solution-fit',
    name: 'Solution Fit & Proof',
    icon: CheckCircle,
    score: 78,
    maxPoints: 100,
    weight: 10,
    status: 'healthy',
    description: 'Demo completed with positive feedback. Integration feasibility confirmed.',
    currentState: [
      'Product demo completed with IT and 2 finance analysts - positive feedback on UI/UX',
      'Technical integration confirmed feasible with existing Salesforce and NetSuite systems',
      'Data migration path validated - estimated 2-week implementation timeline acceptable',
      'Gap identified: Custom reporting templates needed for quarterly board reports',
    ],
    nextActions: [
      {
        id: 'solution-1',
        text: 'Schedule technical deep-dive session',
        date: 'Feb 17',
        category: 'Solution Fit',
        healthImpact: 2,
        details: 'Coordinate a 90-minute technical deep-dive session with the IT team, Solutions Engineering, and key Finance stakeholders to walk through integration architecture, data flow, and security protocols. Focus on addressing the identified gap around custom reporting templates for quarterly board reports. Bring pre-built templates that can be customized to their specific board reporting requirements. Use this session to validate the 2-week implementation timeline and confirm technical feasibility of integrations with Salesforce and NetSuite.',
      },
      {
        id: 'solution-2',
        text: 'Provide sandbox environment',
        date: 'Feb 15',
        category: 'Solution Fit',
        healthImpact: 2,
        details: 'Set up a dedicated sandbox environment pre-populated with sample data that mirrors their reporting use cases. Include examples of standard financial reports, analytics dashboards, and the custom board report templates. Provide login credentials to Sarah and the Finance analysts who attended the demo, along with a self-guided exploration guide highlighting key features they expressed interest in. Schedule a 30-minute walkthrough call to answer questions and gather feedback on their hands-on experience.',
      },
    ],
    actionCount: 2,
  },
  {
    id: 'commercial-readiness',
    name: 'Commercial Readiness',
    icon: DollarSign,
    score: 35,
    maxPoints: 100,
    weight: 25,
    status: 'blocked',
    description: 'No confirmed budget owner. FY26 budget allocation unclear.',
    currentState: [
      'No confirmed budget owner identified - Sarah claims "budget exists" but cannot provide details',
      'FY26 budget allocation unclear - fiscal year starts April 1, timing is tight',
      'Procurement process unknown - no visibility into approval workflow or timelines',
      'Pricing feedback: Sticker shock on enterprise tier, considering professional tier instead',
    ],
    nextActions: [
      {
        id: 'commercial-1',
        text: 'Confirm budget ownership with VP Finance',
        date: 'Feb 14',
        category: 'Budget & Procurement',
        priority: 'CRITICAL',
        healthImpact: 6,
        details: 'This is critical to deal progression. Request an introduction from Sarah to the VP Finance to confirm budget ownership and FY26 allocation. During the meeting, validate that funds are earmarked for this initiative, understand any competing budget priorities, and align on the budget approval process and timeline. With fiscal year starting April 1, timing is tight. Ask specific questions: Is budget allocated? What approval threshold applies? Who are final approvers? Document clear answers to de-risk the commercial path forward.',
      },
      {
        id: 'commercial-2',
        text: 'Map procurement approval workflow',
        date: 'Feb 15',
        category: 'Budget & Procurement',
        healthImpact: 2,
        details: 'Schedule a conversation with Procurement to understand their vendor approval process, standard timelines, required documentation, and approval authorities. Document each step in the procurement workflow, typical review duration, and any potential bottlenecks. Ask about preferred contract terms, payment schedules, and any specific compliance requirements. Understanding this workflow will help you provide accurate close timeline estimates and identify potential delays early so you can mitigate them proactively.',
      },
      {
        id: 'commercial-3',
        text: 'Align pricing to fiscal year planning',
        date: 'Feb 16',
        category: 'Budget & Procurement',
        healthImpact: 2,
        details: 'Address the pricing concern by preparing alternative pricing options that align with their FY26 budget cycle and address the "sticker shock" on enterprise tier. Develop a proposal for the professional tier with a clear upgrade path to enterprise tier as their needs grow. Consider offering flexible payment terms that spread costs across fiscal quarters. Prepare a cost-benefit analysis showing how even the professional tier delivers positive ROI within 6 months based on the quantified time savings. Frame pricing as an investment with measurable returns rather than a cost.',
      },
    ],
    actionCount: 3,
  },
  {
    id: 'risk-clearance',
    name: 'Risk & Objection Clearance',
    icon: Shield,
    score: 48,
    maxPoints: 100,
    weight: 20,
    status: 'at-risk',
    description: 'Security review not started. Data residency questions raised.',
    currentState: [
      'Security review not started - will add 3-4 weeks to timeline if delayed',
      'Data residency questions raised - customer wants data stored in US region only',
      'Compliance requirements unclear - need to confirm SOC 2, GDPR coverage',
      'Previous vendor experience: Bad implementation with competitor 2 years ago creating skepticism',
    ],
    nextActions: [
      {
        id: 'risk-1',
        text: 'Initiate security questionnaire',
        date: 'Feb 11',
        category: 'Risk Clearance',
        priority: 'HIGH',
        healthImpact: 4,
        details: 'Start the security review process immediately to avoid adding 3-4 weeks to the timeline. Work with Sarah to identify the Security team contact and proactively send them your standard security questionnaire responses, security architecture documentation, and penetration test results. Offer to schedule a security deep-dive session with their CISO or Security team to walk through your security controls, incident response procedures, and ongoing security monitoring. The faster you initiate this process, the sooner you can identify and address any concerns or blockers.',
      },
      {
        id: 'risk-2',
        text: 'Address data residency concerns',
        date: 'Feb 13',
        category: 'Risk Clearance',
        healthImpact: 2,
        details: 'Prepare a detailed response to the data residency requirement for US-only data storage. Provide documentation showing your infrastructure setup, confirm that their data will be stored exclusively in US-based data centers, and explain data replication and backup policies. If applicable, provide information about regional compliance certifications (FedRAMP, StateRAMP, etc.). Address any cross-border data transfer concerns and explain how you ensure data sovereignty. Consider offering a contractual commitment to US-only data residency if that provides additional assurance.',
      },
      {
        id: 'risk-3',
        text: 'Share compliance documentation',
        date: 'Feb 14',
        category: 'Risk Clearance',
        healthImpact: 2,
        details: 'Compile and share a comprehensive compliance package including SOC 2 Type II report, GDPR compliance documentation, and any other relevant certifications (ISO 27001, HIPAA, etc.). Include a compliance matrix mapping their requirements to your certifications and controls. Given their bad experience with a competitor\'s implementation 2 years ago, proactively address what went wrong in typical implementations and how your implementation methodology differs. Share customer references who had successful implementations, particularly those who had similar concerns or challenging requirements.',
      },
    ],
    actionCount: 3,
  },
  {
    id: 'momentum',
    name: 'Momentum & Process Control',
    icon: TrendingUp,
    score: 62,
    maxPoints: 100,
    weight: 15,
    status: 'at-risk',
    description: 'Decision date not set. Next steps unclear.',
    currentState: [
      'Decision timeline vague - "hoping by end of Q1" but no formal deadline set',
      'No scheduled follow-up meeting - last meeting was 2 weeks ago, no next steps defined',
      'Champion responsiveness declining - Sarah taking 3-4 days to respond to emails',
      'Competing priorities: Customer implementing new CRM simultaneously, dividing attention',
    ],
    nextActions: [
      {
        id: 'momentum-1',
        text: 'Schedule decision meeting with full buying committee',
        date: 'Feb 18',
        category: 'Momentum',
        priority: 'HIGH',
        healthImpact: 3,
        details: 'Convert the vague "hoping by end of Q1" timeline into a concrete decision meeting. Work with Sarah to schedule a decision review meeting with the full buying committee including VP Finance, IT leadership, and other key stakeholders. Position this as a "go/no-go decision meeting" where all stakeholders can voice concerns, ask final questions, and commit to a decision. Send a pre-read document 3 days before the meeting summarizing the business case, ROI, technical validation results, and addressing all known concerns. A scheduled decision meeting creates urgency and accountability.',
      },
      {
        id: 'momentum-2',
        text: 'Establish weekly check-in cadence',
        date: 'Feb 12',
        category: 'Momentum',
        healthImpact: 2,
        details: 'Address the declining responsiveness by establishing a predictable weekly check-in cadence with Sarah. Propose a recurring 30-minute call every Tuesday or Wednesday to review progress, address questions, and align on next steps. Keep the agenda focused and time-boxed to respect her competing priorities with the CRM implementation. Use these calls to maintain momentum, identify and resolve blockers quickly, and ensure the deal stays top-of-mind. Consistent touchpoints prevent deals from stalling and demonstrate your commitment to partnership.',
      },
      {
        id: 'momentum-3',
        text: 'Create mutual action plan with dates',
        date: 'Feb 14',
        category: 'Momentum',
        healthImpact: 1,
        details: 'Develop a mutual action plan (MAP) document that outlines all remaining steps to close, with specific dates, owners, and success criteria for each task. Include actions for both your team and theirs (security review, procurement approval, contract review, etc.). Share this in an editable format (Google Doc or shared workspace) so Sarah can add their internal milestones and dates. The MAP creates transparency, shared accountability, and helps both teams stay aligned on the path to close. Review and update it during your weekly check-ins to track progress and adjust timelines as needed.',
      },
    ],
    actionCount: 3,
  },
];

export const getAllActions = (): Action[] => {
  return categories.flatMap((cat) => cat.nextActions);
};

export const getCategoryById = (id: string): Category | undefined => {
  return categories.find((cat) => cat.id === id);
};

export const getCategoryStats = () => {
  const healthy = categories.filter((cat) => cat.status === 'healthy').length;
  const atRisk = categories.filter((cat) => cat.status === 'at-risk').length;
  const blocked = categories.filter((cat) => cat.status === 'blocked').length;

  return { healthy, atRisk, blocked };
};
