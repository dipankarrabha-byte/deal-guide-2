export interface Competitor {
  id: string;
  name: string;
  status?: string;
  logo: string;
  color: string;
  description?: string;
  competingProducts?: string[];
  threatLevel?: 'High' | 'Medium' | 'Low';
  competitiveSummary?: string;
  dealOneLiner?: string;
  strengths?: Array<{ text: string; source: string }>;
  weaknesses?: Array<{ text: string; source: string }>;
  howToWin?: Array<{ text: string; source: string }>;
  objectionsResponses?: Array<{ objection: string; response: string; source: string }>;
  trapSettingQuestions?: Array<{ audience: string; questions: Array<{ text: string; source: string }> }>;
  wonOpportunities?: Array<{ company: string; amount: string }>;
  displacedOpportunities?: Array<{ company: string; amount: string }>;
}

export const competitorsData: Competitor[] = [
  {
    id: 'brainshark',
    name: 'Brainshark',
    status: 'Primary',
    logo: 'BN',
    color: 'bg-red-500',
    description: 'Brainshark is the incumbent LMS, positioned around enablement and recently added AI functionalities. However, it does not solve Expedient\'s challenges around fragmented systems, limited insight into seller readiness, and lack of scalable partner enablement workflows.',
    competingProducts: ['AI Roleplay', 'Sales Training', 'Sales Content Management'],
    threatLevel: 'High',
    competitiveSummary: 'Current incumbent. Does not solve Expedient\'s core challenges: fragmented systems, limited seller readiness insights, and scalable partner enablement. Recent Bigtincan acquisition adds integration complexity and technical debt.',
    dealOneLiner: 'Incumbent LMS with acquisition challenges and technical debt preventing unified enablement',
    strengths: [
      { text: 'Bigtincan, which acquired Brainshark in Aug 2021, is one the few publicly listed companies in the Sales Enablement space. Listed on the Australian Securities Exchange.', source: 'brainshark.com' },
      { text: 'Long history of content creation tools - specifically voice over slides.', source: 'brainshark.com' },
      { text: 'Partner enablement via guestbook sign-in.', source: 'brainshark.com' },
      { text: 'Many users report liking the new UI, which was revamped in August 2022, though many others still view it as kludgy and outdated.', source: 'brainshark.com' },
      { text: 'They are telling a good story around AI.', source: 'brainshark.com' }
    ],
    weaknesses: [
      { text: 'Bigtincan is fighting off being acquired for the second time in a 6-months period. In May 2023, it rejected a $485 million takeover bid by US private equity firm, Siris Capital. It then made an earlier bid in December 2022.', source: 'brainshark.com' },
      { text: 'Not integrated with Bigtincan. Lost a lot of talent with the acquisition. Old code base with technical debt.', source: 'brainshark.com' },
      { text: 'Old technology, even with their updated UI (Aug. 2022), backend has still meant a kludgey overall experience.', source: 'Clearbit' },
      { text: 'Better-known for voice-over-PPT than readiness.', source: 'Zoominfo' },
      { text: 'Lack of services: Though they offer implementation services, "they...did not offer much in the way of strategic value or insight."', source: 'brainshark.com' },
      { text: 'Missing reinforcement, coaching, and conversation intelligence. ...', source: '' }
    ],
    howToWin: [
      { text: 'Complete readiness story.', source: 'brainshark.com' },
      { text: 'Organic growth, single platform, fully integrated.', source: 'brainshark.com' },
      { text: 'Ties readiness to business outcomes, not training completion.', source: 'brainshark.com' },
      { text: 'Larger development organization.', source: 'brainshark.com' },
      { text: 'CaaS, PS services organizations offer more in the way of best practices, recommendations and thought leadership.', source: 'brainshark.com' }
    ],
    objectionsResponses: [
      {
        objection: 'Brainshark\'s content creation is a big difference maker for us',
        response: 'We love that content creation is important to you. We offer a robust offering around content through CaaS, our dedicated team of instructional designers and graphic designers. You can put a library of ready-made sales course content, templates to get you up and running faster, and even dedicated resources who can be an extension to your team.',
        source: 'brainshark.com'
      },
      {
        objection: 'Brainshark\'s content creation is a big difference maker for us',
        response: 'It\'s true that Brainshark is now a part of BTC, but BTC does not have a strong history of delivering an integrated solution. Ask your rep when the integration will be complete. Mindtickle offers a unified platform that includes training, coaching, content management, conversation intelligence and analytics--far more integrated than Brainshark and Bigtincan. Their engineering team is likely much smaller than ours which is at 400 people.',
        source: 'brainshark.com'
      }
    ],
    trapSettingQuestions: [
      {
        audience: 'For sales enablement leaders',
        questions: [
          { text: 'How do you improve win rates using Brainshark? MT does it with AI role-plays and DSRs.', source: 'brainshark.com' },
          { text: 'How do you prove the ROI of your program? MT can help you do it with the Readiness Index.', source: 'brainshark.com' },
          { text: 'How many solutions are you using for training, coaching, content management, DSRs, conversation intelligence, and analytics?', source: 'brainshark.com' },
          { text: 'Have you considered the savings you can get from one unified and integrated solution that does it all?', source: 'brainshark.com' }
        ]
      },
      {
        audience: 'For sales managers',
        questions: [
          { text: 'How do you enable your sellers to practice their pitch and objection handling conversations?', source: 'brainshark.com' },
          { text: 'Do your managers coach with Brainshark? How do they know what "good" looks like?', source: 'brainshark.com' },
          { text: 'When reps miss their number, how easy is it to identify why? Do you use Brainshark to help you win this?', source: 'brainshark.com' },
          { text: 'How do you observe sales behaviors in the field?', source: 'brainshark.com' }
        ]
      }
    ],
    wonOpportunities: [
      { company: 'Guardian Insurance', amount: '$174k' },
      { company: 'World Wide Technology', amount: '$247k' },
      { company: 'Vericast', amount: '$504k' },
      { company: 'Okta', amount: '$202k' },
      { company: 'Data Axle', amount: '$114k' },
      { company: 'Pegasystems', amount: '$101k' },
      { company: 'ChowNow', amount: '$62k' },
      { company: 'Siteimprove', amount: '$37k' },
      { company: 'Unravel Data', amount: '' },
      { company: 'Collective Health', amount: '' },
      { company: 'Lonza Bioscience', amount: '' },
      { company: 'Workiz', amount: '' },
      { company: 'Tenable', amount: '' }
    ],
    displacedOpportunities: [
      { company: 'LinkedIn', amount: '$1,285,224' },
      { company: 'Alliance Consumer Group', amount: '$29k' },
      { company: 'Russell Investments', amount: '$70k' },
      { company: 'DataDog', amount: '$28k' },
      { company: 'ServiceNow', amount: '$672k' },
      { company: 'Veraffi', amount: '$82k' },
      { company: 'Cisco', amount: '$543k' },
      { company: 'LexisNexis', amount: '$153k' },
      { company: 'Alphasense', amount: '$228k' }
    ]
  },
  {
    id: 'highspot',
    name: 'Highspot',
    logo: '◉',
    color: 'bg-blue-500',
    description: 'Highspot is a sales enablement platform focused on content management and seller engagement.',
    competingProducts: ['AI Roleplay', 'Sales Training', 'Sales Content Management'],
    threatLevel: 'Medium',
    competitiveSummary: 'Strong on content management but lacks readiness measurement and coaching capabilities needed for Expedient\'s seller readiness goals. No conversation intelligence or integrated analytics.',
    dealOneLiner: 'Content-focused platform missing readiness measurement and AI coaching capabilities',
    strengths: [
      { text: 'Strong content management capabilities with advanced search and recommendations', source: 'highspot.com' },
      { text: 'Excellent analytics and insights into content effectiveness', source: 'highspot.com' },
      { text: 'Good integration with CRM systems', source: 'highspot.com' },
      { text: 'User-friendly interface with mobile support', source: 'highspot.com' }
    ],
    weaknesses: [
      { text: 'Primarily focused on content management, lacking comprehensive readiness features', source: 'highspot.com' },
      { text: 'Limited AI-powered coaching and practice capabilities', source: 'highspot.com' },
      { text: 'Does not offer conversation intelligence', source: 'highspot.com' },
      { text: 'Higher price point for full feature set', source: 'highspot.com' }
    ],
    howToWin: [
      { text: 'Emphasize our complete readiness platform vs. their content-focused approach', source: 'highspot.com' },
      { text: 'Showcase AI roleplay and coaching capabilities they lack', source: 'highspot.com' },
      { text: 'Demonstrate integrated conversation intelligence', source: 'highspot.com' }
    ]
  },
  {
    id: 'allego',
    name: 'Allego',
    logo: 'al',
    color: 'bg-orange-500',
    description: 'Allego is a modern sales enablement and readiness platform.',
    competingProducts: ['AI Roleplay', 'Sales Training', 'Sales Content Management'],
    threatLevel: 'Medium',
    competitiveSummary: 'Video-first platform with limited analytics depth. Smaller market presence and less mature AI capabilities compared to what Expedient needs for comprehensive readiness tracking and partner enablement at scale.',
    dealOneLiner: 'Video-first platform with less mature AI and limited enterprise analytics depth',
    strengths: [
      { text: 'Video-based learning and coaching platform', source: 'allego.com' },
      { text: 'Good mobile experience for field reps', source: 'allego.com' },
      { text: 'Peer-to-peer learning capabilities', source: 'allego.com' },
      { text: 'Conversation intelligence features', source: 'allego.com' }
    ],
    weaknesses: [
      { text: 'Limited analytics and reporting compared to enterprise solutions', source: 'allego.com' },
      { text: 'Smaller customer base and market presence', source: 'allego.com' },
      { text: 'Less comprehensive content management', source: 'allego.com' },
      { text: 'AI capabilities are newer and less mature', source: 'allego.com' }
    ],
    howToWin: [
      { text: 'Highlight our broader platform with integrated learning, coaching, and content', source: 'allego.com' },
      { text: 'Demonstrate superior analytics and readiness scoring', source: 'allego.com' },
      { text: 'Showcase larger customer base and proven enterprise scalability', source: 'allego.com' }
    ]
  }
];
