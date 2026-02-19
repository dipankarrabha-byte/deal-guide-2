export interface Stakeholder {
  id: string;
  name: string;
  title: string;
  role: string;
  avatar: string;
  color: string;
  location?: string;
  email?: string;
  linkedIn?: string;
  tags?: string[];
  preference?: string;
  dealOneLiner?: string;
  activity?: {
    percentage: number;
    lastActivity: {
      date: string;
      action: string;
      description: string;
    };
  };
  professionalSummary?: string;
  influenceAndDecision?: {
    whyTheyMatter: string;
    keyPoints: string[];
  };
  decisionChain?: Array<{ name: string; title: string }>;
  buyerPreference?: {
    currentStance: string;
    keyDrivers: string[];
    whyNotCompetitor?: {
      competitor: string;
      reasons: string[];
    };
  };
  rolesResponsibilities?: string[];
  painPoints?: Array<{ text: string; source: string }>;
  desiredOutcomes?: Array<{ text: string; source: string }>;
  conversationStarters?: Array<{ text: string; source: string }>;
  dos?: Array<{ text: string; source: string }>;
  donts?: Array<{ text: string; source: string }>;
  lastEngagement?: {
    date: string;
    description: string;
    source: string;
  };
}

export const stakeholdersData: Stakeholder[] = [
  {
    id: 'sarah-chen',
    name: 'Sarah Chen',
    title: 'VP of Sales Operations',
    role: 'Economic buyer, Decision maker, Champion',
    avatar: 'SC',
    color: 'bg-blue-500',
    location: 'San Diego, United States',
    email: 'sarah.chen@techflow.com',
    linkedIn: 'linkedin.com/in/sarah-chen',
    tags: ['Economic buyer', 'Decision maker', 'Champion', 'High influence', 'High activity'],
    preference: 'Salesforce',
    dealOneLiner: 'Primary champion with budget authority but leaning toward Salesforce due to migration risk concerns',
    activity: {
      percentage: 20,
      lastActivity: {
        date: 'Jan 2, 2025',
        action: 'Acme <> Aviato Demo Call',
        description: 'Discussed Q1 implementation timeline and expressed concerns about Salesforce integration complexity.'
      }
    },
    professionalSummary: '15+ years leading sales operations and technology transformations at high-growth SaaS companies. Previously VP of Sales Ops at Acme Corp where she oversaw a $50M revenue operations platform migration. Known industry thought leader who speaks at SalesOps Summit and contributes to major sales tech publications.',
    influenceAndDecision: {
      whyTheyMatter: 'Primary champion driving evaluation. Previously led sales ops transformation at a major tech company. Strong advocate for our platform but concerned about migration complexity from Salesforce.',
      keyPoints: [
        'Has direct budget authority for sales technology stack ($2M+ annual spend).',
        'Strong internal credibility from successful past platform migrations.',
        'Actively evangelizing our solution to C-suite and broader sales leadership team.',
        'Key blocker is her concern about data migration complexity from Salesforce - needs detailed migration plan and support commitment.'
      ]
    },
    decisionChain: [
      { name: 'Sarah Chen', title: 'VP of Sales Operations' },
      { name: 'James Wilson', title: 'VP of Finance' },
      { name: 'David Martinez', title: 'Chief Revenue Officer' }
    ],
    buyerPreference: {
      currentStance: 'Leaning towards competitor Salesforce',
      keyDrivers: [
        'Perceived lower migration risk with Salesforce - already familiar with ecosystem and data structure.',
        'Strong existing relationship with Salesforce account team who have been very responsive.',
        'Concern about our platform\'s ability to handle complex custom workflows they\'ve built over 5+ years.',
        'Salesforce offering aggressive renewal discount (40% off) to retain them as customer.',
        'Our solution requires more upfront configuration work despite long-term benefits.'
      ],
      whyNotCompetitor: {
        competitor: 'Mindtickle',
        reasons: [
          'Perceived higher migration risk with Salesforce - already familiar with ecosystem and data structure.',
          'Strong existing relationship with Salesforce account team who have been very responsive.',
          'Concern about our platform\'s ability to handle complex custom workflows they\'ve built over 5+ years.'
        ]
      }
    },
    rolesResponsibilities: [
      'Oversee all sales operations including CRM, analytics, forecasting, and territory planning.',
      'Own sales technology stack evaluation and vendor management.',
      'Define and track sales productivity metrics and KPIs.',
      'Partner with Sales, Finance, and IT on revenue operations initiatives.',
      'Manage team of 8 sales operations analysts and specialists.'
    ],
    painPoints: [
      { text: 'Current Salesforce setup requires excessive manual data entry and reconciliation across multiple systems.', source: 'linkedin.com' },
      { text: 'Sales team spending 10+ hours per week on administrative tasks instead of selling.', source: 'Discovery Call' },
      { text: 'Limited visibility into pipeline health and forecast accuracy causing missed quarterly targets.', source: 'Demo Call' },
      { text: 'Integration gaps between CRM and other sales tools leading to data inconsistencies.', source: 'linkedin.com' }
    ],
    desiredOutcomes: [
      { text: 'Reduce administrative burden on sales team by 50% through automation.', source: 'linkedin.com' },
      { text: 'Achieve 95%+ forecast accuracy with real-time pipeline visibility.', source: 'Business Case Review' },
      { text: 'Seamless integration across all sales tools with single source of truth for customer data.', source: 'Discovery Call' },
      { text: 'Lower total cost of ownership by 30% while improving functionality.', source: 'Demo Call' }
    ],
    conversationStarters: [
      { text: 'Ask about the specific custom workflows she\'s most concerned about migrating - offer to do a technical deep-dive with her team.', source: 'mindtickle.com' },
      { text: 'Reference her successful platform migration at Acme Corp and ask what factors made that project successful.', source: 'linkedin.com' },
      { text: 'Discuss the long-term TCO analysis comparing our solution vs. Salesforce renewal, including hidden costs of customizations.', source: 'mindtickle.com' },
      { text: 'Inquire about her Q2 timeline and offer a detailed migration roadmap with risk mitigation strategies.', source: 'Discovery Session' }
    ],
    dos: [
      { text: 'Lead with data and concrete ROI examples - she\'s analytically driven.', source: 'mindtickle.com' },
      { text: 'Acknowledge the Salesforce discount and address it head-on with long-term value analysis.', source: 'Demo Call' },
      { text: 'Provide detailed migration plan with clear milestones and success metrics.', source: 'Business Case Review' },
      { text: 'Involve your technical team early to build confidence in handling complex workflows.', source: 'mindtickle.com' }
    ],
    donts: [
      { text: 'Don\'t dismiss her migration concerns as trivial - they\'re legitimate and career-impacting.', source: 'Demo Call' },
      { text: 'Avoid aggressive sales tactics - she values consultative partnerships.', source: 'Discovery Call' },
      { text: 'Don\'t badmouth Salesforce - she has a long relationship with them.', source: 'linkedin.com' },
      { text: 'Never promise features or timelines you can\'t deliver - credibility is everything.', source: 'mindtickle.com' }
    ],
    lastEngagement: {
      date: 'Jan 2, 2025',
      description: 'attended demo call focused on Q1 implementation timeline. Expressed concerns about Salesforce integration complexity and data migration risks.',
      source: 'Chorus.ai'
    }
  },
  {
    id: 'ben-gallo',
    name: 'Ben Gallo',
    title: 'VP of Revenue Acceleration',
    role: 'Decision maker',
    avatar: 'BG',
    color: 'bg-red-500',
    location: 'Austin, United States',
    email: 'ben.gallo@techflow.com',
    linkedIn: 'linkedin.com/in/ben-gallo',
    tags: ['Economic buyer', 'Decision maker', 'High influence', 'High activity'],
    preference: 'Mindtickle',
    dealOneLiner: 'Strong Mindtickle supporter focused on AI coaching capabilities and data-driven sales enablement',
    activity: {
      percentage: 15,
      lastActivity: {
        date: 'Jan 4, 2025',
        action: 'Product Demo Review',
        description: 'Reviewed AI coaching capabilities and conversation intelligence features. Very impressed with analytics depth.'
      }
    },
    professionalSummary: '12+ years in revenue enablement and sales acceleration. Previously Head of Sales Enablement at Scale Ventures where he built award-winning onboarding programs. Recognized for implementing data-driven coaching methodologies that improved win rates by 35%. Regular contributor to Revenue Enablement Society.',
    influenceAndDecision: {
      whyTheyMatter: 'Key influencer with strong voice in technology decisions. Focused on sales team productivity and performance metrics. Strong advocate for our solution based on AI coaching capabilities.',
      keyPoints: [
        'Direct oversight of all revenue enablement initiatives and training programs.',
        'Trusted advisor to CRO on sales productivity and technology investments.',
        'Champions data-driven decision making and loves our analytics capabilities.',
        'Primary concern is ensuring smooth adoption by sales team - needs strong change management support.'
      ]
    },
    decisionChain: [
      { name: 'Ben Gallo', title: 'VP of Revenue Acceleration' },
      { name: 'Sarah Chen', title: 'VP of Sales Operations' },
      { name: 'David Martinez', title: 'Chief Revenue Officer' }
    ],
    buyerPreference: {
      currentStance: 'Strong supporter of Mindtickle',
      keyDrivers: [
        'Impressed by integrated AI coaching and conversation intelligence - competitors require multiple tools.',
        'Analytics and reporting capabilities exceed current Salesforce functionality.',
        'Our platform aligns with his vision for data-driven sales coaching.',
        'Strong reference calls from similar companies who saw measurable performance improvements.',
        'Believes long-term value justifies migration effort.'
      ],
      whyNotCompetitor: {
        competitor: 'Salesforce',
        reasons: [
          'Salesforce lacks integrated coaching and conversation intelligence capabilities.',
          'Current Salesforce setup requires too many point solutions and integrations.',
          'Limited analytics depth compared to our comprehensive performance tracking.'
        ]
      }
    },
    rolesResponsibilities: [
      'Oversee all revenue enablement programs including onboarding, ongoing training, and coaching.',
      'Define sales readiness standards and performance metrics.',
      'Manage relationships with sales enablement technology vendors.',
      'Partner with sales leadership to identify skill gaps and development opportunities.',
      'Report on enablement impact and ROI to executive team.'
    ],
    painPoints: [
      { text: 'Lack of visibility into which training content actually drives revenue outcomes.', source: 'linkedin.com' },
      { text: 'Sales managers spending too much time on manual coaching instead of strategic activities.', source: 'Demo Call' },
      { text: 'Difficult to scale personalized coaching across 200+ person sales organization.', source: 'Discovery Session' },
      { text: 'No way to correlate conversation quality with deal outcomes.', source: 'linkedin.com' }
    ],
    desiredOutcomes: [
      { text: 'Increase sales rep ramp time by 40% through better onboarding and just-in-time training.', source: 'Demo Call' },
      { text: 'Improve win rates by 25% through AI-powered coaching and conversation intelligence.', source: 'Business Case Review' },
      { text: 'Give managers data-driven insights to focus coaching on highest-impact behaviors.', source: 'linkedin.com' },
      { text: 'Create culture of continuous learning with measurable performance improvements.', source: 'Discovery Session' }
    ],
    conversationStarters: [
      { text: 'Ask about his successful enablement program at Scale Ventures and what made it effective.', source: 'linkedin.com' },
      { text: 'Discuss how our AI coaching engine identifies top performer behaviors and scales them across the team.', source: 'mindtickle.com' },
      { text: 'Share case studies showing measurable impact on ramp time and win rates from similar companies.', source: 'mindtickle.com' },
      { text: 'Explore his vision for the future of sales enablement and how technology enables it.', source: 'linkedin.com' }
    ],
    dos: [
      { text: 'Lead with data and ROI examples - he\'s metrics-driven and values measurable outcomes.', source: 'Demo Call' },
      { text: 'Demonstrate AI coaching capabilities live - this is his top priority feature.', source: 'mindtickle.com' },
      { text: 'Connect him with similar enablement leaders who have successfully implemented our platform.', source: 'mindtickle.com' },
      { text: 'Show how we can integrate with their existing tools to minimize disruption.', source: 'Discovery Session' }
    ],
    donts: [
      { text: 'Don\'t oversell features without showing concrete results and proof points.', source: 'Demo Call' },
      { text: 'Avoid dismissing his concerns about sales team adoption - it\'s a legitimate priority.', source: 'Business Case Review' },
      { text: 'Don\'t ignore change management - he needs a clear adoption strategy.', source: 'mindtickle.com' }
    ],
    lastEngagement: {
      date: 'Jan 4, 2025',
      description: 'attended product demo focused on AI coaching and conversation intelligence features. Asked detailed questions about analytics capabilities and integration options.',
      source: 'Chorus.ai'
    }
  },
  {
    id: 'james-michigan',
    name: 'James Michigan',
    title: 'Lead Learning Specialist',
    role: 'Low influence',
    avatar: 'J',
    color: 'bg-teal-500',
    location: 'San Diego, United States',
    email: 'james.michigan@techflow.com',
    linkedIn: 'linkedin.com/in/james-michigan',
    tags: ['User buyer', 'Low influence', 'Low activity'],
    preference: 'Neutral',
    dealOneLiner: 'Primary platform user concerned about content migration timeline and authoring tool usability',
    activity: {
      percentage: 8,
      lastActivity: {
        date: 'Dec 28, 2024',
        action: 'Platform Walkthrough',
        description: 'Completed hands-on platform walkthrough focused on content creation and course building features.'
      }
    },
    professionalSummary: '8+ years in learning and development with focus on sales training. Previously Instructional Designer at TechStart Inc. Expertise in adult learning principles and curriculum design. Passionate about creating engaging learning experiences that drive behavior change.',
    influenceAndDecision: {
      whyTheyMatter: 'Primary user of the platform who will build and manage all training content. His adoption and satisfaction critical for day-to-day success. Limited influence on purchase decision but can raise implementation concerns.',
      keyPoints: [
        'Will be hands-on platform administrator creating courses, assessments, and learning paths.',
        'Reports to Ben Gallo and provides feedback on platform usability and effectiveness.',
        'Concerned about ease of content migration from current system.',
        'Wants intuitive authoring tools and strong content management capabilities.'
      ]
    },
    decisionChain: [
      { name: 'James Michigan', title: 'Lead Learning Specialist' },
      { name: 'Ben Gallo', title: 'VP of Revenue Acceleration' },
      { name: 'Sarah Chen', title: 'VP of Sales Operations' }
    ],
    buyerPreference: {
      currentStance: 'Cautiously optimistic about change',
      keyDrivers: [
        'Likes our content authoring tools and finds them more intuitive than current system.',
        'Appreciates mobile-first design for sales team accessibility.',
        'Excited about AI-powered content recommendations and personalization.',
        'Concerned about time required to migrate existing content library.',
        'Wants comprehensive training and support during implementation.'
      ]
    },
    rolesResponsibilities: [
      'Design and develop all sales training content including onboarding, product training, and skills development.',
      'Create assessments, quizzes, and certification programs.',
      'Manage content library and ensure materials stay current.',
      'Analyze learner engagement data and optimize content effectiveness.',
      'Provide training and support to sales managers on coaching tools.'
    ],
    painPoints: [
      { text: 'Current content authoring tools are clunky and time-consuming to use.', source: 'Discovery Session' },
      { text: 'Difficult to track which training content is actually being consumed by sales team.', source: 'Platform Walkthrough' },
      { text: 'No way to personalize learning paths based on individual rep needs and performance.', source: 'linkedin.com' },
      { text: 'Limited mobile experience means reps don\'t engage with training content on-the-go.', source: 'Discovery Session' }
    ],
    desiredOutcomes: [
      { text: 'Reduce content creation time by 50% with better authoring tools and templates.', source: 'Platform Walkthrough' },
      { text: 'Increase training completion rates to 90%+ with more engaging, mobile-friendly content.', source: 'Discovery Session' },
      { text: 'Get clear analytics on content effectiveness and learner engagement patterns.', source: 'linkedin.com' },
      { text: 'Seamlessly migrate existing content library without starting from scratch.', source: 'Platform Walkthrough' }
    ],
    conversationStarters: [
      { text: 'Ask about the types of training content he creates most frequently and show relevant templates.', source: 'mindtickle.com' },
      { text: 'Discuss content migration process and tools we provide to make it seamless.', source: 'mindtickle.com' },
      { text: 'Show examples of AI-powered personalization and how it improves engagement.', source: 'Platform Walkthrough' },
      { text: 'Explore his vision for ideal learning experience and map to platform capabilities.', source: 'Discovery Session' }
    ],
    dos: [
      { text: 'Give him hands-on time with content authoring tools - he needs to feel confident using them.', source: 'mindtickle.com' },
      { text: 'Provide clear content migration plan with timeline and resource requirements.', source: 'Platform Walkthrough' },
      { text: 'Show analytics and reporting features that will make his job easier.', source: 'Discovery Session' },
      { text: 'Commit to comprehensive training and ongoing support during implementation.', source: 'mindtickle.com' }
    ],
    donts: [
      { text: 'Don\'t minimize his content migration concerns - this is his biggest worry.', source: 'Platform Walkthrough' },
      { text: 'Avoid overwhelming him with advanced features - focus on his core use cases first.', source: 'Discovery Session' },
      { text: 'Don\'t promise migration timeline you can\'t deliver - credibility is essential.', source: 'mindtickle.com' }
    ],
    lastEngagement: {
      date: 'Dec 28, 2024',
      description: 'completed detailed platform walkthrough focused on content authoring and management features. Asked about content migration process and timeline.',
      source: 'Mindtickle.com'
    }
  },
  {
    id: 'david-martinez',
    name: 'David Martinez',
    title: 'Chief Revenue Officer',
    role: 'Final decision maker',
    avatar: 'DM',
    color: 'bg-red-600',
    location: 'San Diego, United States',
    email: 'david.martinez@techflow.com',
    linkedIn: 'linkedin.com/in/david-martinez',
    tags: ['Final approver', 'Economic buyer', 'High influence', 'Medium activity'],
    preference: 'Neutral',
    dealOneLiner: 'Final approver focused on revenue impact and ROI, wants to see clear path to 25% win rate improvement',
    activity: {
      percentage: 12,
      lastActivity: {
        date: 'Jan 5, 2025',
        action: 'Executive Business Review',
        description: 'Reviewed business case and asked tough questions about ROI timeline and competitive differentiation.'
      }
    },
    professionalSummary: '20+ years in revenue leadership at enterprise SaaS companies. Previously CRO at CloudScale where he drove $100M to $500M revenue growth. Known for data-driven decision making and focus on measurable outcomes. Has final approval on all major sales technology investments.',
    influenceAndDecision: {
      whyTheyMatter: 'Final decision maker with complete authority over all revenue technology investments. Must sign off on business case and ROI projections. Focused on measurable impact to sales productivity and win rates.',
      keyPoints: [
        'Has ultimate veto power on all sales technology decisions.',
        'Requires clear ROI projections with specific performance metrics and timelines.',
        'Trusts Sarah Chen and Ben Gallo but wants to validate their recommendations independently.',
        'Concerned about implementation risk during critical growth period.'
      ]
    },
    decisionChain: [
      { name: 'David Martinez', title: 'Chief Revenue Officer' }
    ],
    buyerPreference: {
      currentStance: 'Neutral - evaluating options based on business case',
      keyDrivers: [
        'Must see clear path to 25% win rate improvement and measurable productivity gains.',
        'Concerned about disruption to sales team during Q1 ramp.',
        'Wants proof that migration risk is manageable with detailed project plan.',
        'Evaluating long-term strategic value vs. short-term Salesforce discount.',
        'Needs board-level approval - presentation must be airtight.'
      ]
    },
    rolesResponsibilities: [
      'Set revenue strategy and own all sales, customer success, and revenue operations functions.',
      'Final approval on sales technology stack and major vendor decisions.',
      'Define revenue targets and hold leadership team accountable to performance metrics.',
      'Present quarterly business reviews to board of directors.',
      'Partner with CEO and CFO on growth strategy and resource allocation.'
    ],
    painPoints: [
      { text: 'Sales team not hitting aggressive growth targets - need 40% YoY revenue increase.', source: 'Executive Business Review' },
      { text: 'Current tools not providing visibility into what\'s working and what\'s not.', source: 'linkedin.com' },
      { text: 'Win rates declining due to increased competition and longer sales cycles.', source: 'Executive Business Review' },
      { text: 'Sales team spending too much time on non-selling activities.', source: 'linkedin.com' }
    ],
    desiredOutcomes: [
      { text: 'Achieve 25% improvement in win rates within 6 months of implementation.', source: 'Executive Business Review' },
      { text: 'Increase sales team productivity by 30% through better tools and training.', source: 'Executive Business Review' },
      { text: 'Improve forecast accuracy to build board confidence in revenue projections.', source: 'linkedin.com' },
      { text: 'Create competitive advantage through superior sales enablement capabilities.', source: 'Executive Business Review' }
    ],
    conversationStarters: [
      { text: 'Discuss his successful revenue transformation at CloudScale and what made it work.', source: 'linkedin.com' },
      { text: 'Present clear ROI model with conservative assumptions and measurable milestones.', source: 'mindtickle.com' },
      { text: 'Share case studies from similar-sized companies showing specific performance improvements.', source: 'mindtickle.com' },
      { text: 'Address implementation risk head-on with detailed project plan and risk mitigation.', source: 'Executive Business Review' }
    ],
    dos: [
      { text: 'Lead with business outcomes and ROI - avoid technical details.', source: 'mindtickle.com' },
      { text: 'Show clear path to his 25% win rate improvement goal with supporting data.', source: 'Executive Business Review' },
      { text: 'Acknowledge the Salesforce discount and explain long-term strategic value.', source: 'mindtickle.com' },
      { text: 'Provide board-ready presentation with conservative projections.', source: 'Executive Business Review' }
    ],
    donts: [
      { text: 'Don\'t oversell or make promises you can\'t keep - he\'ll verify everything.', source: 'Executive Business Review' },
      { text: 'Avoid getting into feature wars with Salesforce - focus on outcomes.', source: 'mindtickle.com' },
      { text: 'Don\'t dismiss his concerns about implementation timing and risk.', source: 'Executive Business Review' },
      { text: 'Never skip the details on ROI calculations - he\'ll dig deep.', source: 'linkedin.com' }
    ],
    lastEngagement: {
      date: 'Jan 5, 2025',
      description: 'attended executive business review. Asked detailed questions about ROI timeline, competitive differentiation, and implementation risk mitigation strategies.',
      source: 'Chorus.ai'
    }
  },
  {
    id: 'jennifer-lopez',
    name: 'Jennifer Lopez',
    title: 'VP of Finance',
    role: 'Budget approver',
    avatar: 'JL',
    color: 'bg-orange-600',
    location: 'San Diego, United States',
    email: 'jennifer.lopez@techflow.com',
    linkedIn: 'linkedin.com/in/jennifer-lopez',
    tags: ['Budget approver', 'Economic buyer', 'High influence', 'Low activity'],
    preference: 'Salesforce',
    dealOneLiner: 'Concerned about upfront investment and prefers Salesforce due to lower perceived financial risk',
    activity: {
      percentage: 5,
      lastActivity: {
        date: 'Dec 20, 2024',
        action: 'Pricing Review',
        description: 'Reviewed pricing proposal and raised concerns about Year 1 costs vs. Salesforce renewal.'
      }
    },
    professionalSummary: '15+ years in finance leadership with expertise in SaaS economics. Focused on maximizing ROI and minimizing financial risk. Has veto power on major technology investments and prefers proven solutions with predictable costs.',
    influenceAndDecision: {
      whyTheyMatter: 'Controls budget approval and has veto power on major investments. Focused on financial risk mitigation and predictable ROI. Prefers lower upfront costs and proven vendors.',
      keyPoints: [
        'Must approve all technology investments over $100K annually.',
        'Concerned about Year 1 implementation costs and resource requirements.',
        'Prefers Salesforce due to existing vendor relationship and lower perceived risk.',
        'Needs detailed financial model showing payback period and cash flow impact.'
      ]
    },
    decisionChain: [
      { name: 'Jennifer Lopez', title: 'VP of Finance' },
      { name: 'David Martinez', title: 'Chief Revenue Officer' }
    ],
    buyerPreference: {
      currentStance: 'Prefers Salesforce renewal due to lower financial risk',
      keyDrivers: [
        'Salesforce renewal is 40% cheaper in Year 1 vs. our solution.',
        'Concerned about hidden implementation costs and resource requirements.',
        'Prefers predictable costs with existing vendors vs. unknowns with new platform.',
        'Worried about budget overruns during implementation.',
        'Wants conservative financial projections with clear payback period.'
      ]
    },
    rolesResponsibilities: [
      'Manage all financial planning, budgeting, and forecasting for the organization.',
      'Approve major capital expenditures and technology investments.',
      'Ensure financial compliance and risk management.',
      'Partner with executive team on strategic financial planning.',
      'Report financial performance to board and investors.'
    ],
    painPoints: [
      { text: 'Department budgets under pressure - need to justify every major expenditure.', source: 'Pricing Review' },
      { text: 'Technology spending increasing faster than revenue growth.', source: 'linkedin.com' },
      { text: 'Difficult to quantify ROI of sales enablement investments.', source: 'Pricing Review' },
      { text: 'Past platform implementations have gone over budget and timeline.', source: 'linkedin.com' }
    ],
    desiredOutcomes: [
      { text: 'Clear ROI with payback period of 12 months or less.', source: 'Pricing Review' },
      { text: 'Predictable costs with no budget surprises during implementation.', source: 'Pricing Review' },
      { text: 'Detailed financial model showing impact on department P&L.', source: 'linkedin.com' },
      { text: 'Risk mitigation plan addressing potential cost overruns.', source: 'Pricing Review' }
    ],
    conversationStarters: [
      { text: 'Present detailed TCO analysis comparing Year 1, Year 2, and 3-year costs vs. Salesforce.', source: 'mindtickle.com' },
      { text: 'Share customer case studies showing actual vs. projected implementation costs.', source: 'mindtickle.com' },
      { text: 'Discuss financial risk mitigation strategies and implementation guarantees.', source: 'Pricing Review' },
      { text: 'Provide clear ROI model with conservative assumptions and sensitivity analysis.', source: 'mindtickle.com' }
    ],
    dos: [
      { text: 'Lead with financial metrics - payback period, NPV, and cash flow impact.', source: 'mindtickle.com' },
      { text: 'Acknowledge the Salesforce discount and explain long-term financial benefits.', source: 'Pricing Review' },
      { text: 'Provide detailed cost breakdown with no hidden fees or surprises.', source: 'mindtickle.com' },
      { text: 'Offer implementation guarantees or risk-sharing arrangements.', source: 'Pricing Review' }
    ],
    donts: [
      { text: 'Don\'t minimize her cost concerns - they\'re legitimate and data-driven.', source: 'Pricing Review' },
      { text: 'Avoid vague ROI promises - she needs specific numbers and timelines.', source: 'mindtickle.com' },
      { text: 'Don\'t ignore Year 1 cost differences - address them head-on.', source: 'Pricing Review' },
      { text: 'Never present optimistic financial projections without conservative scenarios.', source: 'linkedin.com' }
    ],
    lastEngagement: {
      date: 'Dec 20, 2024',
      description: 'reviewed pricing proposal. Raised concerns about Year 1 costs compared to Salesforce renewal and requested detailed TCO analysis.',
      source: 'Salesforce.com'
    }
  },
  {
    id: 'mark-stevens',
    name: 'Mark Stevens',
    title: 'Director of IT',
    role: 'Technical evaluator',
    avatar: 'MS',
    color: 'bg-slate-600',
    location: 'Austin, United States',
    email: 'mark.stevens@techflow.com',
    linkedIn: 'linkedin.com/in/mark-stevens',
    tags: ['Technical buyer', 'Medium influence', 'Medium activity'],
    preference: 'Mindtickle',
    dealOneLiner: 'Impressed by API capabilities and integration options, concerns about data migration complexity',
    activity: {
      percentage: 18,
      lastActivity: {
        date: 'Jan 3, 2025',
        action: 'Technical Deep Dive',
        description: 'Reviewed API documentation, security architecture, and integration capabilities. Asked about SSO setup.'
      }
    },
    professionalSummary: '12+ years in IT leadership managing enterprise software implementations. Previously at TechCorp where he led multiple platform migrations. Known for thorough technical evaluation and focus on security and scalability.',
    influenceAndDecision: {
      whyTheyMatter: 'Responsible for technical evaluation and implementation planning. Must approve security, scalability, and integration architecture. Can block deal if technical requirements not met.',
      keyPoints: [
        'Owns technical due diligence and architecture review.',
        'Impressed by API capabilities and integration flexibility.',
        'Concerned about data migration complexity and timeline.',
        'Needs detailed implementation plan with resource requirements.'
      ]
    },
    decisionChain: [
      { name: 'Mark Stevens', title: 'Director of IT' },
      { name: 'Sarah Chen', title: 'VP of Sales Operations' }
    ],
    buyerPreference: {
      currentStance: 'Supports Mindtickle based on technical capabilities',
      keyDrivers: [
        'Modern API architecture with comprehensive integration options.',
        'Better scalability and performance than current Salesforce setup.',
        'Strong security posture with SOC2 and ISO certifications.',
        'Impressed by technical support team and documentation quality.',
        'Concerned about data migration but confident it\'s manageable with proper planning.'
      ]
    },
    rolesResponsibilities: [
      'Oversee all enterprise IT infrastructure and applications.',
      'Lead technical evaluations for major software purchases.',
      'Manage vendor relationships and contract negotiations.',
      'Ensure security compliance and data protection.',
      'Plan and execute technology implementations and migrations.'
    ],
    painPoints: [
      { text: 'Current Salesforce implementation has poor performance and scalability issues.', source: 'Technical Deep Dive' },
      { text: 'Limited integration options forcing custom development work.', source: 'linkedin.com' },
      { text: 'Difficult to get support from Salesforce on technical issues.', source: 'Technical Deep Dive' },
      { text: 'Data silos across multiple systems creating inconsistencies.', source: 'linkedin.com' }
    ],
    desiredOutcomes: [
      { text: 'Modern API-first architecture enabling seamless integrations.', source: 'Technical Deep Dive' },
      { text: 'Scalable platform that can support 5x user growth without performance issues.', source: 'linkedin.com' },
      { text: 'Strong security controls and compliance certifications.', source: 'Technical Deep Dive' },
      { text: 'Smooth data migration with zero data loss or corruption.', source: 'Technical Deep Dive' }
    ],
    conversationStarters: [
      { text: 'Discuss API architecture and integration patterns in detail.', source: 'mindtickle.com' },
      { text: 'Review data migration methodology and success metrics from similar customers.', source: 'mindtickle.com' },
      { text: 'Talk about his experience at TechCorp and lessons learned from past migrations.', source: 'linkedin.com' },
      { text: 'Explore security architecture and compliance certifications.', source: 'Technical Deep Dive' }
    ],
    dos: [
      { text: 'Provide detailed technical documentation and architecture diagrams.', source: 'mindtickle.com' },
      { text: 'Involve technical architects early to build confidence in implementation.', source: 'Technical Deep Dive' },
      { text: 'Show concrete data migration plan with validation checkpoints.', source: 'mindtickle.com' },
      { text: 'Demonstrate API capabilities and integration patterns with live examples.', source: 'Technical Deep Dive' }
    ],
    donts: [
      { text: 'Don\'t minimize data migration complexity - it\'s a legitimate concern.', source: 'Technical Deep Dive' },
      { text: 'Avoid marketing speak - he wants technical depth and specifics.', source: 'mindtickle.com' },
      { text: 'Don\'t promise integration capabilities without showing documentation.', source: 'Technical Deep Dive' },
      { text: 'Never skip security and compliance discussions - they\'re critical.', source: 'linkedin.com' }
    ],
    lastEngagement: {
      date: 'Jan 3, 2025',
      description: 'completed technical deep dive reviewing API documentation, security architecture, and integration capabilities. Asked detailed questions about SSO setup and data migration process.',
      source: 'Zoom.us'
    }
  },
  {
    id: 'lisa-wang',
    name: 'Lisa Wang',
    title: 'Information Security Manager',
    role: 'Security evaluator',
    avatar: 'LW',
    color: 'bg-slate-500',
    location: 'Remote, United States',
    email: 'lisa.wang@techflow.com',
    linkedIn: 'linkedin.com/in/lisa-wang',
    tags: ['Security evaluator', 'Medium influence', 'Low activity'],
    preference: 'Neutral',
    dealOneLiner: 'Needs to complete security questionnaire and review data privacy controls before approval',
    activity: {
      percentage: 6,
      lastActivity: {
        date: 'Dec 18, 2024',
        action: 'Security Questionnaire',
        description: 'Received initial security documentation. Pending completion of full security review.'
      }
    },
    professionalSummary: '10+ years in information security with focus on SaaS vendor risk management. Certified CISSP and CISM. Responsible for reviewing all third-party applications for security compliance and data protection.',
    influenceAndDecision: {
      whyTheyMatter: 'Security gatekeeper who can block deal if compliance requirements not met. Must complete security questionnaire and vendor risk assessment before approval.',
      keyPoints: [
        'Reviews all third-party applications for security compliance.',
        'Focused on data privacy, encryption, and access controls.',
        'Needs SOC2 Type II and ISO 27001 certifications.',
        'Will complete thorough vendor risk assessment before approval.'
      ]
    },
    decisionChain: [
      { name: 'Lisa Wang', title: 'Information Security Manager' },
      { name: 'Mark Stevens', title: 'Director of IT' }
    ],
    buyerPreference: {
      currentStance: 'Neutral pending security review completion',
      keyDrivers: [
        'Must complete full security questionnaire and documentation review.',
        'Needs to verify SOC2 Type II and ISO 27001 certifications.',
        'Wants detailed information on data encryption, access controls, and incident response.',
        'Concerned about data residency and GDPR compliance.',
        'Will conduct penetration testing before final approval.'
      ]
    },
    rolesResponsibilities: [
      'Lead security reviews for all third-party software and vendors.',
      'Define and enforce security policies and compliance standards.',
      'Manage vendor risk assessment program.',
      'Respond to security incidents and coordinate remediation.',
      'Report security posture to executive team and audit committee.'
    ],
    painPoints: [
      { text: 'Backlog of vendor security reviews creating bottlenecks for business initiatives.', source: 'linkedin.com' },
      { text: 'Difficult to get complete security documentation from vendors.', source: 'Security Questionnaire' },
      { text: 'Growing number of SaaS applications increasing security risk surface area.', source: 'linkedin.com' },
      { text: 'Need to balance security requirements with business agility.', source: 'Security Questionnaire' }
    ],
    desiredOutcomes: [
      { text: 'Complete security review with no critical findings or gaps.', source: 'Security Questionnaire' },
      { text: 'Strong data encryption at rest and in transit.', source: 'linkedin.com' },
      { text: 'Comprehensive audit logging and monitoring capabilities.', source: 'Security Questionnaire' },
      { text: 'Clear incident response and business continuity plans.', source: 'linkedin.com' }
    ],
    conversationStarters: [
      { text: 'Review security architecture and compliance certifications in detail.', source: 'mindtickle.com' },
      { text: 'Discuss data encryption methods and key management practices.', source: 'mindtickle.com' },
      { text: 'Walk through incident response procedures and SLAs.', source: 'Security Questionnaire' },
      { text: 'Explain data residency options and GDPR compliance approach.', source: 'mindtickle.com' }
    ],
    dos: [
      { text: 'Provide complete security documentation upfront to avoid delays.', source: 'mindtickle.com' },
      { text: 'Be transparent about any past security incidents and remediation.', source: 'Security Questionnaire' },
      { text: 'Offer to schedule technical security review with engineering team.', source: 'mindtickle.com' },
      { text: 'Show audit reports and compliance certifications.', source: 'Security Questionnaire' }
    ],
    donts: [
      { text: 'Don\'t rush her security review - thoroughness is more important than speed.', source: 'Security Questionnaire' },
      { text: 'Avoid vague security claims - she needs specifics and documentation.', source: 'mindtickle.com' },
      { text: 'Don\'t hide any security limitations or gaps - transparency is critical.', source: 'linkedin.com' },
      { text: 'Never pressure her to approve before she\'s comfortable with security posture.', source: 'Security Questionnaire' }
    ],
    lastEngagement: {
      date: 'Dec 18, 2024',
      description: 'received initial security documentation. Still pending completion of full security review and questionnaire.',
      source: 'Email'
    }
  },
  {
    id: 'michael-rodriguez',
    name: 'Michael Rodriguez',
    title: 'Senior Sales Manager',
    role: 'Influencer',
    avatar: 'MR',
    color: 'bg-blue-600',
    location: 'San Diego, United States',
    email: 'michael.rodriguez@techflow.com',
    linkedIn: 'linkedin.com/in/michael-rodriguez',
    tags: ['Influencer', 'Medium influence', 'High activity'],
    preference: 'Mindtickle',
    dealOneLiner: 'Strong advocate for change, excited about coaching tools to help develop his team',
    activity: {
      percentage: 22,
      lastActivity: {
        date: 'Jan 6, 2025',
        action: 'Manager Demo Session',
        description: 'Participated in coaching tools demo. Very enthusiastic about call recording and AI feedback features.'
      }
    },
    professionalSummary: '8+ years in sales management leading high-performing teams. Consistently exceeds quota and is recognized as top performer. Eager to adopt new tools that will help him scale coaching efforts across his team.',
    influenceAndDecision: {
      whyTheyMatter: 'Top performing sales manager with strong influence on team adoption. His endorsement critical for change management success. Excited about coaching tools to develop his team.',
      keyPoints: [
        'Leads highest-performing sales team in the organization.',
        'Strong advocate for new coaching and enablement tools.',
        'Team looks to him as role model - his adoption will drive team buy-in.',
        'Focused on scaling his coaching approach across broader organization.'
      ]
    },
    decisionChain: [
      { name: 'Michael Rodriguez', title: 'Senior Sales Manager' },
      { name: 'Ben Gallo', title: 'VP of Revenue Acceleration' }
    ],
    buyerPreference: {
      currentStance: 'Strong supporter of Mindtickle',
      keyDrivers: [
        'Excited about AI coaching tools to help him scale his coaching efforts.',
        'Call recording and feedback features will save him significant time.',
        'Believes better tools will help him develop his team faster.',
        'Wants to maintain competitive advantage as top-performing manager.',
        'Sees opportunity to share best practices across organization.'
      ]
    },
    rolesResponsibilities: [
      'Lead team of 12 sales representatives covering enterprise segment.',
      'Coach and develop team members to improve performance.',
      'Own team quota and drive consistent overachievement.',
      'Participate in sales process improvement initiatives.',
      'Mentor other sales managers on coaching best practices.'
    ],
    painPoints: [
      { text: 'Not enough time to provide personalized coaching to all team members.', source: 'Manager Demo Session' },
      { text: 'Difficult to identify coaching opportunities from call recordings manually.', source: 'linkedin.com' },
      { text: 'Can\'t scale his coaching approach as team grows.', source: 'Manager Demo Session' },
      { text: 'Limited visibility into team\'s daily activities and performance.', source: 'linkedin.com' }
    ],
    desiredOutcomes: [
      { text: 'AI-powered call analysis to identify coaching opportunities automatically.', source: 'Manager Demo Session' },
      { text: 'Reduce time spent on coaching admin by 60% with better tools.', source: 'linkedin.com' },
      { text: 'Help team members improve faster with data-driven feedback.', source: 'Manager Demo Session' },
      { text: 'Scale his coaching methodology across broader organization.', source: 'linkedin.com' }
    ],
    conversationStarters: [
      { text: 'Ask about his coaching approach and what makes his team so successful.', source: 'linkedin.com' },
      { text: 'Demonstrate AI coaching features and how they identify improvement opportunities.', source: 'mindtickle.com' },
      { text: 'Discuss how he can use platform to scale his methods to other managers.', source: 'mindtickle.com' },
      { text: 'Show call recording and feedback workflow in detail.', source: 'Manager Demo Session' }
    ],
    dos: [
      { text: 'Give him early access to beta features - he loves being on cutting edge.', source: 'mindtickle.com' },
      { text: 'Show how his best practices can be captured and shared across organization.', source: 'Manager Demo Session' },
      { text: 'Demonstrate AI coaching engine with real call examples.', source: 'mindtickle.com' },
      { text: 'Position him as change champion and early adopter for rollout.', source: 'Manager Demo Session' }
    ],
    donts: [
      { text: 'Don\'t oversell - he\'s already convinced and wants to help drive adoption.', source: 'Manager Demo Session' },
      { text: 'Avoid treating him like typical user - he\'s a power user and innovator.', source: 'linkedin.com' },
      { text: 'Don\'t ignore his team\'s feedback - they\'re key stakeholders too.', source: 'mindtickle.com' },
      { text: 'Never delay his access to platform - he wants to start immediately.', source: 'Manager Demo Session' }
    ],
    lastEngagement: {
      date: 'Jan 6, 2025',
      description: 'participated in manager demo session focused on coaching tools. Very enthusiastic about call recording and AI feedback features. Volunteered to be early adopter.',
      source: 'Zoom.us'
    }
  },
  {
    id: 'emma-thompson',
    name: 'Emma Thompson',
    title: 'Sales Manager',
    role: 'User buyer',
    avatar: 'ET',
    color: 'bg-blue-500',
    location: 'Austin, United States',
    email: 'emma.thompson@techflow.com',
    linkedIn: 'linkedin.com/in/emma-thompson',
    tags: ['User buyer', 'Medium influence', 'Medium activity'],
    preference: 'Neutral',
    dealOneLiner: 'Concerned about team adoption and learning curve, wants to ensure smooth transition',
    activity: {
      percentage: 14,
      lastActivity: {
        date: 'Dec 30, 2024',
        action: 'Team Impact Review',
        description: 'Discussed change management and training plans. Asked about timeline for team rollout.'
      }
    },
    professionalSummary: '6+ years in sales management with focus on team development. Known for building strong team culture and coaching. Concerned about disrupting team momentum with new platform during busy Q1.',
    influenceAndDecision: {
      whyTheyMatter: 'Sales manager responsible for team adoption and success. Her concerns about change management and team impact need to be addressed for smooth rollout.',
      keyPoints: [
        'Manages team of 8 sales representatives in mid-market segment.',
        'Strong focus on team culture and morale.',
        'Concerned about learning curve and team disruption during Q1 ramp.',
        'Needs reassurance about training and support during transition.'
      ]
    },
    decisionChain: [
      { name: 'Emma Thompson', title: 'Sales Manager' },
      { name: 'Ben Gallo', title: 'VP of Revenue Acceleration' }
    ],
    buyerPreference: {
      currentStance: 'Cautiously supportive but concerned about timing',
      keyDrivers: [
        'Sees long-term value but worried about short-term disruption.',
        'Concerned about team learning curve during busy Q1 period.',
        'Wants comprehensive training and support plan.',
        'Needs reassurance that team won\'t lose productivity during transition.',
        'Prefers phased rollout rather than big bang approach.'
      ]
    },
    rolesResponsibilities: [
      'Lead team of 8 mid-market sales representatives.',
      'Coach team members and conduct regular one-on-ones.',
      'Own team quota and forecast accuracy.',
      'Drive team adoption of new tools and processes.',
      'Report on team performance and coaching activities.'
    ],
    painPoints: [
      { text: 'Team already overwhelmed with Q1 targets and quotas.', source: 'Team Impact Review' },
      { text: 'Concerned about productivity dip during platform transition.', source: 'linkedin.com' },
      { text: 'Past tool rollouts have been disruptive and poorly supported.', source: 'Team Impact Review' },
      { text: 'Limited time to learn new tools while managing team and quota.', source: 'linkedin.com' }
    ],
    desiredOutcomes: [
      { text: 'Smooth transition with minimal team disruption and productivity loss.', source: 'Team Impact Review' },
      { text: 'Comprehensive training program for her and her team.', source: 'linkedin.com' },
      { text: 'Phased rollout approach allowing team to learn gradually.', source: 'Team Impact Review' },
      { text: 'Strong support during transition period with dedicated resources.', source: 'linkedin.com' }
    ],
    conversationStarters: [
      { text: 'Discuss change management approach and training timeline in detail.', source: 'mindtickle.com' },
      { text: 'Share success stories from similar managers who transitioned smoothly.', source: 'mindtickle.com' },
      { text: 'Explore phased rollout options that minimize disruption.', source: 'Team Impact Review' },
      { text: 'Ask about her team\'s specific concerns and address them directly.', source: 'linkedin.com' }
    ],
    dos: [
      { text: 'Acknowledge her concerns about timing and disruption - they\'re legitimate.', source: 'Team Impact Review' },
      { text: 'Provide detailed training plan with clear timeline and resources.', source: 'mindtickle.com' },
      { text: 'Offer to meet with her team to address questions and concerns.', source: 'Team Impact Review' },
      { text: 'Show examples of phased rollout approaches used successfully.', source: 'mindtickle.com' }
    ],
    donts: [
      { text: 'Don\'t dismiss her concerns about Q1 timing - it\'s a real business issue.', source: 'Team Impact Review' },
      { text: 'Avoid promising zero productivity impact - be realistic about learning curve.', source: 'linkedin.com' },
      { text: 'Don\'t force aggressive timeline - work with her on realistic rollout plan.', source: 'Team Impact Review' },
      { text: 'Never ignore her team\'s feedback - they\'re the end users.', source: 'mindtickle.com' }
    ],
    lastEngagement: {
      date: 'Dec 30, 2024',
      description: 'discussed change management and training plans. Asked about timeline for team rollout and expressed concerns about Q1 disruption.',
      source: 'Zoom.us'
    }
  },
  {
    id: 'robert-kim',
    name: 'Robert Kim',
    title: 'Head of Procurement',
    role: 'Blocker',
    avatar: 'RK',
    color: 'bg-yellow-700',
    location: 'San Diego, United States',
    email: 'robert.kim@techflow.com',
    linkedIn: 'linkedin.com/in/robert-kim',
    tags: ['Procurement', 'Low influence', 'Low activity'],
    preference: 'Salesforce',
    dealOneLiner: 'Pushing for Salesforce renewal to avoid vendor onboarding process and leverage existing relationship',
    activity: {
      percentage: 4,
      lastActivity: {
        date: 'Dec 15, 2024',
        action: 'Vendor Review',
        description: 'Raised concerns about vendor onboarding timeline and contract terms.'
      }
    },
    professionalSummary: '10+ years in procurement focused on vendor management and cost optimization. Prefers working with existing vendors to minimize administrative overhead. Known for being process-driven and risk-averse.',
    influenceAndDecision: {
      whyTheyMatter: 'Manages vendor onboarding and contract negotiation process. Can slow down deal with procurement requirements. Prefers existing vendors to avoid administrative work.',
      keyPoints: [
        'Oversees all vendor onboarding and contract negotiations.',
        'Prefers Salesforce renewal to avoid new vendor onboarding process.',
        'Focused on minimizing procurement administrative overhead.',
        'Can add 2-3 weeks to timeline with vendor onboarding requirements.'
      ]
    },
    decisionChain: [
      { name: 'Robert Kim', title: 'Head of Procurement' },
      { name: 'Jennifer Lopez', title: 'VP of Finance' }
    ],
    buyerPreference: {
      currentStance: 'Prefers Salesforce renewal to avoid vendor onboarding',
      keyDrivers: [
        'New vendor onboarding requires significant administrative work.',
        'Salesforce already approved vendor with established relationship.',
        'Concerned about contract negotiation timeline and legal review.',
        'Prefers predictable renewal process over new vendor setup.',
        'Wants standard contract terms without extensive customization.'
      ]
    },
    rolesResponsibilities: [
      'Manage all vendor relationships and contract negotiations.',
      'Oversee vendor onboarding and approval process.',
      'Ensure compliance with procurement policies and procedures.',
      'Optimize vendor costs and contract terms.',
      'Report on vendor performance and cost savings.'
    ],
    painPoints: [
      { text: 'Backlog of vendor onboarding requests creating bottlenecks.', source: 'Vendor Review' },
      { text: 'New vendor onboarding takes 4-6 weeks on average.', source: 'linkedin.com' },
      { text: 'Legal review of contracts often delays deals.', source: 'Vendor Review' },
      { text: 'Growing vendor count increasing administrative overhead.', source: 'linkedin.com' }
    ],
    desiredOutcomes: [
      { text: 'Streamlined vendor onboarding with minimal administrative work.', source: 'Vendor Review' },
      { text: 'Standard contract terms that don\'t require extensive legal review.', source: 'linkedin.com' },
      { text: 'Clear timeline for vendor approval process.', source: 'Vendor Review' },
      { text: 'Favorable payment terms and pricing structure.', source: 'linkedin.com' }
    ],
    conversationStarters: [
      { text: 'Discuss vendor onboarding process and timeline expectations.', source: 'mindtickle.com' },
      { text: 'Review standard contract terms and flexibility on customization.', source: 'mindtickle.com' },
      { text: 'Ask about his vendor evaluation criteria and approval process.', source: 'Vendor Review' },
      { text: 'Explain how you can streamline onboarding to minimize his work.', source: 'mindtickle.com' }
    ],
    dos: [
      { text: 'Provide all vendor onboarding documentation upfront.', source: 'mindtickle.com' },
      { text: 'Use standard contract terms to avoid lengthy legal review.', source: 'Vendor Review' },
      { text: 'Work with his timeline and process requirements.', source: 'mindtickle.com' },
      { text: 'Be responsive to questions and requests for information.', source: 'Vendor Review' }
    ],
    donts: [
      { text: 'Don\'t rush his procurement process - it will backfire.', source: 'Vendor Review' },
      { text: 'Avoid requesting custom contract terms that require legal review.', source: 'linkedin.com' },
      { text: 'Don\'t bypass him to pressure other stakeholders - it will create resistance.', source: 'mindtickle.com' },
      { text: 'Never provide incomplete documentation - it will delay the process.', source: 'Vendor Review' }
    ],
    lastEngagement: {
      date: 'Dec 15, 2024',
      description: 'raised concerns about vendor onboarding timeline and contract terms during vendor review meeting.',
      source: 'Email'
    }
  },
  {
    id: 'amanda-foster',
    name: 'Amanda Foster',
    title: 'Senior Sales Representative',
    role: 'End user',
    avatar: 'AF',
    color: 'bg-teal-500',
    location: 'San Diego, United States',
    email: 'amanda.foster@techflow.com',
    linkedIn: 'linkedin.com/in/amanda-foster',
    tags: ['End user', 'Low influence', 'Low activity'],
    preference: 'Mindtickle',
    dealOneLiner: 'Enthusiastic about mobile learning and personalized coaching features',
    activity: {
      percentage: 10,
      lastActivity: {
        date: 'Dec 22, 2024',
        action: 'User Testing Session',
        description: 'Tested mobile app and provided feedback on learning experience. Very positive response.'
      }
    },
    professionalSummary: '4+ years in sales with strong track record. Member of Presidents Club. Actively seeks out professional development opportunities and excited about better training tools.',
    influenceAndDecision: {
      whyTheyMatter: 'Top performing rep whose feedback influences team adoption. Enthusiastic early adopter who can help drive change. Her success story will convince other reps.',
      keyPoints: [
        'Consistently exceeds quota and recognized as top performer.',
        'Actively seeks professional development and learning opportunities.',
        'Excited about mobile learning and personalized coaching features.',
        'Can serve as champion for platform adoption among sales team.'
      ]
    },
    decisionChain: [
      { name: 'Amanda Foster', title: 'Senior Sales Representative' },
      { name: 'Michael Rodriguez', title: 'Senior Sales Manager' }
    ],
    buyerPreference: {
      currentStance: 'Enthusiastic supporter of Mindtickle',
      keyDrivers: [
        'Loves mobile learning features for on-the-go training.',
        'Excited about personalized coaching and skill development.',
        'Believes better tools will help her maintain competitive edge.',
        'Appreciates modern, intuitive user interface.',
        'Wants continuous learning opportunities to advance career.'
      ]
    },
    rolesResponsibilities: [
      'Manage enterprise sales opportunities from prospecting to close.',
      'Build relationships with key stakeholders and champions.',
      'Consistently exceed quarterly quota targets.',
      'Mentor junior sales reps on best practices.',
      'Participate in product training and enablement programs.'
    ],
    painPoints: [
      { text: 'Current training content is desktop-only and difficult to access on-the-go.', source: 'User Testing Session' },
      { text: 'Training programs are one-size-fits-all and not personalized to her needs.', source: 'linkedin.com' },
      { text: 'Limited feedback and coaching on her sales calls.', source: 'User Testing Session' },
      { text: 'Difficult to find relevant training content when she needs it.', source: 'linkedin.com' }
    ],
    desiredOutcomes: [
      { text: 'Mobile-first learning experience for training on-the-go.', source: 'User Testing Session' },
      { text: 'Personalized learning paths based on her role and skill gaps.', source: 'linkedin.com' },
      { text: 'AI-powered coaching feedback to continuously improve.', source: 'User Testing Session' },
      { text: 'Easy access to just-in-time training content during deals.', source: 'linkedin.com' }
    ],
    conversationStarters: [
      { text: 'Ask about her learning preferences and how she likes to develop skills.', source: 'mindtickle.com' },
      { text: 'Demonstrate mobile app and personalized learning features.', source: 'mindtickle.com' },
      { text: 'Discuss how AI coaching can help her maintain Presidents Club status.', source: 'User Testing Session' },
      { text: 'Show how she can access training content during active deals.', source: 'mindtickle.com' }
    ],
    dos: [
      { text: 'Let her test mobile app extensively - she\'ll be your best advocate.', source: 'mindtickle.com' },
      { text: 'Show personalized learning paths and skill development features.', source: 'User Testing Session' },
      { text: 'Position her as early adopter and success story for other reps.', source: 'mindtickle.com' },
      { text: 'Get her feedback and incorporate into rollout planning.', source: 'User Testing Session' }
    ],
    donts: [
      { text: 'Don\'t treat her like typical user - she\'s a power user and innovator.', source: 'User Testing Session' },
      { text: 'Avoid delaying her access - she wants to start using immediately.', source: 'mindtickle.com' },
      { text: 'Don\'t ignore her feature requests - she represents power user segment.', source: 'linkedin.com' },
      { text: 'Never underestimate her influence on team adoption.', source: 'User Testing Session' }
    ],
    lastEngagement: {
      date: 'Dec 22, 2024',
      description: 'tested mobile app and provided feedback on learning experience. Very positive response and volunteered to be early adopter.',
      source: 'Mindtickle.com'
    }
  },
  {
    id: 'tom-bradley',
    name: 'Tom Bradley',
    title: 'Sales Representative',
    role: 'End user',
    avatar: 'TB',
    color: 'bg-teal-600',
    location: 'Austin, United States',
    email: 'tom.bradley@techflow.com',
    linkedIn: 'linkedin.com/in/tom-bradley',
    tags: ['End user', 'Low influence', 'Low activity'],
    preference: 'Neutral',
    dealOneLiner: 'Skeptical about yet another platform change, wants proof it will actually help him sell',
    activity: {
      percentage: 3,
      lastActivity: {
        date: 'Dec 10, 2024',
        action: 'Feedback Survey',
        description: 'Completed survey about current training challenges. Expressed fatigue with platform changes.'
      }
    },
    professionalSummary: '3+ years in sales with mixed performance. Skeptical of new tools and processes. Needs to see clear value proposition and minimal disruption to daily workflow.',
    influenceAndDecision: {
      whyTheyMatter: 'Represents skeptical user segment that needs to be won over. His concerns about change fatigue reflect broader team sentiment that must be addressed.',
      keyPoints: [
        'Struggled with past platform changes and tool fatigue.',
        'Skeptical about value of new tools and training programs.',
        'Needs to see clear benefit and minimal disruption to workflow.',
        'His concerns reflect broader sentiment among struggling reps.'
      ]
    },
    decisionChain: [
      { name: 'Tom Bradley', title: 'Sales Representative' },
      { name: 'Emma Thompson', title: 'Sales Manager' }
    ],
    buyerPreference: {
      currentStance: 'Skeptical but open to proof',
      keyDrivers: [
        'Needs to see clear proof that platform will help him sell more.',
        'Concerned about time investment required to learn new system.',
        'Wants assurance that training will be relevant and practical.',
        'Prefers minimal disruption to current workflow and processes.',
        'Will adopt if he sees peers succeeding with the platform.'
      ]
    },
    rolesResponsibilities: [
      'Manage mid-market sales opportunities.',
      'Prospect for new business and qualify leads.',
      'Work toward quarterly quota targets.',
      'Participate in team meetings and training sessions.',
      'Use CRM and sales tools for daily activities.'
    ],
    painPoints: [
      { text: 'Overwhelmed by constant tool and process changes.', source: 'Feedback Survey' },
      { text: 'Past training programs haven\'t helped improve performance.', source: 'linkedin.com' },
      { text: 'Struggling to hit quota and feels unsupported.', source: 'Feedback Survey' },
      { text: 'Limited time for training while managing active pipeline.', source: 'linkedin.com' }
    ],
    desiredOutcomes: [
      { text: 'Clear proof that platform will help him hit quota.', source: 'Feedback Survey' },
      { text: 'Minimal time investment to get up to speed.', source: 'linkedin.com' },
      { text: 'Practical training that directly improves sales skills.', source: 'Feedback Survey' },
      { text: 'Support from manager during transition period.', source: 'linkedin.com' }
    ],
    conversationStarters: [
      { text: 'Ask about his biggest challenges in hitting quota and how platform can help.', source: 'mindtickle.com' },
      { text: 'Show specific features that address his pain points directly.', source: 'mindtickle.com' },
      { text: 'Discuss quick wins he can achieve in first 30 days.', source: 'Feedback Survey' },
      { text: 'Share success stories from reps with similar challenges.', source: 'mindtickle.com' }
    ],
    dos: [
      { text: 'Acknowledge his skepticism and tool fatigue - it\'s valid.', source: 'Feedback Survey' },
      { text: 'Show concrete examples of how platform helps reps hit quota.', source: 'mindtickle.com' },
      { text: 'Focus on quick wins and immediate practical benefits.', source: 'Feedback Survey' },
      { text: 'Ensure his manager provides support during transition.', source: 'mindtickle.com' }
    ],
    donts: [
      { text: 'Don\'t oversell features - he\'s heard it all before.', source: 'Feedback Survey' },
      { text: 'Avoid lengthy training programs - he wants quick practical value.', source: 'linkedin.com' },
      { text: 'Don\'t ignore his concerns about change fatigue.', source: 'Feedback Survey' },
      { text: 'Never force adoption - let him see peers succeeding first.', source: 'mindtickle.com' }
    ],
    lastEngagement: {
      date: 'Dec 10, 2024',
      description: 'completed feedback survey about current training challenges. Expressed fatigue with platform changes and skepticism about new tools.',
      source: 'SurveyMonkey'
    }
  },
];
