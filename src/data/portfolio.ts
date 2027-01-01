export interface Project {
  slug: string;
  title: string;
  shortTitle: string;
  category: 'B2B web app' | 'B2B mobile & tablet' | 'B2C app' | 'Concept';
  filterGroup: 'B2B SaaS' | 'AI' | 'B2C' | 'Concept';
  year: string;
  dateLabel: string;
  tagline: string;
  client: string;
  role: string;
  duration: string;
  deliverables: string;
  tools: string;
  impactLine: string;
  image: string;
  mediumUrl: string;
  brief: string;
  made: string[];
  result: string;
}

export const ROLE_TITLES = [
  'AI-First Product Designer',
  'UI/UX Designer',
  'Product Designer',
] as const;

export const SITE = {
  brand: 'MSK-DESIGNS',
  fullName: 'Sandeep Kumar Mavuri',
  avatar: '/images/avatar.jpeg',
  email: 'sandeepkumarmavuri@gmail.com',
  resumeUrl:
    'https://drive.google.com/file/d/1VHNgcQeeNG66pRImpfs4UxXOwicOO6mQ/view?usp=drivesdk',
  availability: 'Open to work',
  social: [
    { label: 'LinkedIn', url: 'https://www.linkedin.com/in/sandeep-kumar-product-designer/' },
    { label: 'Medium', url: 'https://medium.com/@sandeepkumarmavuri' },
    { label: 'Behance', url: 'https://www.behance.net/84b08ae7' },
  ],
};

export const PROJECTS: Project[] = [
  {
    slug: 'ai-forms',
    title: 'AI Forms: simplifying JavaScript formulas for non-technical teams',
    shortTitle: 'AI Forms',
    category: 'B2B web app',
    filterGroup: 'AI',
    year: '2026',
    dateLabel: 'Feb 2026',
    tagline: 'Turning plain English prompts into conditional logic and formulas inside a B2B form builder.',
    client: 'Smart Food Safe',
    role: 'AI-First Product Designer',
    duration: '2 months',
    deliverables: 'Co-pilot flow, prompt UX, builder UI',
    tools: 'Figma, Framer, Claude Code',
    impactLine: '60% faster creation, 40% higher completion',
    image: '/images/ai-forms.png',
    mediumUrl:
      'https://medium.com/@sandeepkumarmavuri/how-to-design-complex-logic-without-making-your-users-cry-fe8a02e32d42',
    brief:
      'Operations managers needed conditional calculations and validation rules in their forms without writing JavaScript. The legacy builder forced them into raw syntax fields, which led to drop-offs and constant support tickets.',
    made: [
      'Designed a Forms Co-Pilot that turns plain English instructions into validated rules and formulas.',
      'Replaced nested syntax inputs with readable logic blocks, live preview states, and clear error checks.',
      'Added a review step so users can inspect, adjust, or regenerate logic before publishing.',
    ],
    result:
      'Average form creation time dropped by 60% and task completion climbed by 40%, letting non-technical teams build complex forms without engineering help.',
  },
  {
    slug: 'food-safety-audit',
    title: 'Redesigning a food safety auditing app for field teams',
    shortTitle: 'Food Safety Audit',
    category: 'B2B mobile & tablet',
    filterGroup: 'B2B SaaS',
    year: '2026',
    dateLabel: 'May 2026',
    tagline: 'UX audit and redesign of mobile and tablet compliance checklists across 17 product modules.',
    client: 'Smart Food Safe',
    role: 'UI/UX Designer',
    duration: '2 months',
    deliverables: 'UX audit, IA, user flows, UI redesign, design system',
    tools: 'Figma, Lucide',
    impactLine: '17 modules audited, 15% faster learnability',
    image: '/images/food-safety.png',
    mediumUrl:
      'https://medium.com/@sandeepkumarmavuri/redesigning-auditing-mobile-and-tablet-apps-user-experience-for-food-safety-compliance-1b55d8677638?postPublishedType=repub',
    brief:
      'Auditors on tablets and phones spent too much time scrolling through long compliance checklists with unclear hierarchy and inconsistent controls across modules.',
    made: [
      'Audited core mobile and tablet journeys to find friction in checklist navigation and evidence capture.',
      'Rebuilt the information architecture with section progress, quick navigation, and field-friendly touch targets.',
      'Standardized typography, button states, and icons across all 17 product areas.',
    ],
    result:
      'Cut excessive scrolling during live audits, lowered user errors, and improved learnability by 15% through unified iconography.',
  },
  {
    slug: 'tripwise',
    title: 'TripWise: clearer safety signals in transportation apps',
    shortTitle: 'TripWise',
    category: 'B2C app',
    filterGroup: 'B2C',
    year: '2025',
    dateLabel: 'Sept 2025',
    tagline: 'A calm, scannable way for riders to read real safety context before getting in a car.',
    client: 'Personal case study',
    role: 'Product Designer',
    duration: '2 months',
    deliverables: 'Research, user flows, mobile UI prototype',
    tools: 'Figma',
    impactLine: 'Transparent pre-ride safety scorecard',
    image: '/images/tripwise.png',
    mediumUrl:
      'https://medium.com/@sandeepkumarmavuri/transportation-app-named-tripwise-b5c431e0ceaa',
    brief:
      'Most ride apps show a driver star rating and nothing else. Riders traveling late or in unfamiliar neighborhoods had no practical way to read safety context before boarding.',
    made: [
      'Researched what makes commuters feel confident during evening and unfamiliar rides.',
      'Designed an at-a-glance safety scorecard covering route checks, driver verification, and live sharing.',
      'Built a high-contrast mobile UI meant to be read quickly while moving.',
    ],
    result:
      'Produced a complete B2C case study showing how calm, concrete safety cues build rider trust without creating anxiety.',
  },
  {
    slug: 'google-docs-templates',
    title: 'Fixing the blank page problem in Google Docs',
    shortTitle: 'Docs Marketplace',
    category: 'Concept',
    filterGroup: 'Concept',
    year: '2026',
    dateLabel: 'Jan 2026',
    tagline: 'An in-Docs template marketplace that turns hours of formatting into a three-click flow.',
    client: 'Personal concept',
    role: 'Product Designer',
    duration: '1 month',
    deliverables: 'Product concept, marketplace UX, UI flows',
    tools: 'Figma, Figma Make, Claude',
    impactLine: '3-click discovery, 3+ hours saved weekly',
    image: '/images/docs-marketplace.png',
    mediumUrl:
      'https://medium.com/@sandeepkumarmavuri/solving-the-scary-blank-page-problem-for-google-docs-4edcc7ba2c5d?postPublishedType=repub',
    brief:
      'Starting from a blank document slows most people down. Buying third-party templates meant leaving Google Docs, downloading messy files, and re-uploading them manually.',
    made: [
      'Designed a 3-click browsing flow with X-Ray Preview so users can inspect page structure upfront.',
      'Mapped an instant "Use Template" button connected straight to Google Drive.',
      'Created a 60-second setup flow for template creators to list their work.',
    ],
    result:
      'Showed how embedded template discovery removes formatting friction and saves everyday writers over 3 hours a week.',
  },
];

export const CAPABILITIES = [
  {
    number: '01',
    title: 'AI-First Product Design',
    shortLabel: 'AI-First UX',
    description:
      'Turning messy prompts and complex rules into approachable co-pilots and structured workflows that non-technical teams actually trust.',
  },
  {
    number: '02',
    title: 'B2B Workflows & IA',
    shortLabel: 'Workflows & IA',
    description:
      'Auditing data-heavy SaaS modules to simplify user flows, trim unnecessary steps, and cut down errors on dense operational screens.',
  },
  {
    number: '03',
    title: 'UI Systems & Redesign',
    shortLabel: 'UI Systems',
    description:
      'Refreshing legacy tools with practical design systems, consistent icon sets, readable type, and clean handoff specs for engineers.',
  },
  {
    number: '04',
    title: 'Framer & Prototyping',
    shortLabel: 'Prototyping',
    description:
      'Going straight from Figma to working prototypes using Framer, Claude Code, and AntiGravity AI so teams can test real behavior early.',
  },
];

export const TOOLS_MARQUEE = [
  'Smart Food Safe',
  'ConnectFor',
  'Figma',
  'Framer',
  'Claude Code',
  'AntiGravity AI',
  'Lucide',
  'Design Systems',
  'AI Co-Pilots',
];

export const PROCESS_STEPS = [
  {
    number: '01',
    label: 'Audit',
    title: 'Look closely before drawing',
    description:
      'Talk to the people using the tool, walk through the current flow, and write down every bottleneck before opening Figma.',
  },
  {
    number: '02',
    label: 'Structure',
    title: 'Untangle the logic first',
    description:
      'Turn conditional rules, permissions, and edge cases into plain language and simple flows engineers can build without guessing.',
  },
  {
    number: '03',
    label: 'Prototype',
    title: 'Build fast with AI tools',
    description:
      'Combine Figma with AI co-pilots and code prototypes so stakeholders click through real states instead of debating static slides.',
  },
  {
    number: '04',
    label: 'Ship',
    title: 'Measure what changed',
    description:
      'Document every component cleanly and track real outcomes like faster task completion, fewer errors, and less dev rework.',
  },
];

export const HABITS = [
  {
    title: 'Logic before pixels',
    description:
      'Visual polish cannot rescue a confusing workflow. I untangle the underlying rules and information architecture first.',
  },
  {
    title: 'AI as a practical tool',
    description:
      'I design AI-native product flows and use AI tools in my own workflow to test more ideas and reach working prototypes sooner.',
  },
  {
    title: 'Systems over one-offs',
    description:
      'From unifying icons across 17 modules to setting up reusable components, I prefer patterns teams can maintain long term.',
  },
];

export const EXPERIENCE = [
  {
    period: 'Oct 2025 – Jun 2026',
    role: 'UI/UX Designer (Full-time)',
    company: 'Smart Food Safe',
    link: 'https://smartfoodsafe.com/',
    highlights: [
      'Cut form-creation time 60% by designing an AI-powered form builder that converts plain-English prompts into complex JavaScript-logic forms.',
      'Lifted task completion 40% by simplifying technical form-building flows into a guided, low-friction interface.',
      'Accelerated content creation 5× by designing an AI course builder that auto-generates lessons and grading systems.',
      'Reduced new-user learning time ~15% by unifying icons and UI patterns across 17 product modules.',
    ],
  },
  {
    period: 'Apr 2025 – Sep 2025',
    role: 'UI/UX Designer Intern',
    company: 'Smart Food Safe',
    link: 'https://smartfoodsafe.com/',
    highlights: [
      'Improved task-completion efficiency ~25% by auditing UX across 17 B2B SaaS modules and resolving high-friction usability bottlenecks.',
      'Cut development rework ~20% by standardizing UI components and writing clear handoff documentation.',
      'Reduced cognitive load across the product by applying consistent UX patterns and a shared component library.',
    ],
  },
  {
    period: 'Nov 2024 – Mar 2025',
    role: 'UI/UX Designer (Freelance)',
    company: 'Independent · Remote',
    link: '',
    highlights: [
      'Massive time savings: drastically reduced checklist scrolling so auditors finish inspections faster across the factory floor.',
      'Reduced error rates with clearer typography and standardized compliance buttons.',
      'Elevated brand perception by modernizing a legacy tool into a clean enterprise product for B2B sales.',
    ],
  },
  {
    period: 'May 2024 – Aug 2024',
    role: 'UX/UI Designer Intern',
    company: 'ConnectFor',
    link: 'https://www.connectfor.org/',
    highlights: [
      'Shipped a responsive web platform end-to-end across 8 core pages, including the donation flow and service directory.',
      'Cut design-approval time 30% by aligning stakeholders early with low-fidelity wireframes and prototypes.',
      'Delivered fully responsive experiences across mobile, tablet, and desktop.',
    ],
  },
  {
    period: 'Dec 2023 – May 2024',
    role: 'Frontend Developer Intern',
    company: 'Marolix Technology Solutions Pvt Ltd',
    link: 'https://www.linkedin.com/company/14405589/',
    highlights: [
      'Built responsive web pages in HTML, CSS, JavaScript, and Bootstrap as part of a 5-person team shipping a live startup platform.',
      'Learned frontend constraints firsthand—forming the foundation of implementation-aware product design.',
    ],
  },
];

export const EDUCATION = [
  {
    period: 'May 2024 – Oct 2024',
    degree: 'Professional UX/UI Designing Bootcamp',
    school: 'DesignBoat UI/UX School',
    description:
      'Hands-on bootcamp focused on usability, user research, information architecture, wireframing, prototyping, and UI design.',
  },
  {
    period: 'Jun 2018 – May 2022',
    degree: 'Bachelor of Technology — Computer Science',
    school: 'Godavari Institute of Engineering and Technology',
    description:
      'Grade: 7.27 · Foundations in OOP, HTML, CSS, JavaScript, and software engineering fundamentals.',
  },
  {
    period: '2016 – 2018',
    degree: 'Intermediate, M.P.C',
    school: 'Tirumala Junior College',
    description: 'Grade: 8.2',
  },
  {
    period: '2015 – 2016',
    degree: 'SSC',
    school: 'Bhashyam College of Education',
    description: 'Grade: 7.2',
  },
];

export const FAQS = [
  {
    q: 'Are you open to full-time roles or freelance?',
    a: 'Yes. I am open to full-time AI-First Product Designer, Product Designer, or UI/UX Designer roles, plus select freelance engagements.',
  },
  {
    q: 'What does AI-first product design mean in practice?',
    a: 'Both designing AI-assisted user flows—like turning plain English into JavaScript form rules—and using tools such as Claude Code and AntiGravity AI to prototype and test ideas quickly.',
  },
  {
    q: 'Can you design and build in Framer?',
    a: 'Yes. Alongside Figma design systems and product flows, I build responsive Framer sites with clean CMS structures and smooth interactions.',
  },
  {
    q: 'How do you usually collaborate with engineers?',
    a: 'My computer science background helps me write clearer specs, account for edge cases early, and prototype directly in code when static screens fall short.',
  },
  {
    q: 'Which tools do you use day to day?',
    a: 'Figma for UX flows and systems, Framer for shipping sites, Claude Code and AntiGravity AI for interactive prototyping, and Lucide for icons.',
  },
];
