export type FrameTone = 'problem' | 'solution' | 'neutral';

export interface CaseFrame {
  caption: string;
  src: string;
  alt: string;
  tone: FrameTone;
  splitTitle?: string;
  splitBody?: string;
}

export interface CaseSubsection {
  id: string;
  label: string;
  heading: string;
  body: string;
  frames: CaseFrame[];
}

export interface CaseSection {
  id: string;
  eyebrow: string;
  heading: string;
  body: string;
  frames?: CaseFrame[];
  subsections?: CaseSubsection[];
  bullets?: { label: string; value: string }[];
  reflections?: { title: string; body: string }[];
}

export interface CaseStudyDetail {
  slug: string;
  title: string;
  coverImage: string;
  coverAlt: string;
  meta: { label: string; value: string }[];
  prototypeUrl?: string;
  prototypeLabel?: string;
  mediumUrl: string;
  sections: CaseSection[];
}

export const CASE_STUDIES: Record<string, CaseStudyDetail> = {
  'ai-forms': {
    slug: 'ai-forms',
    title: 'How to design complex logic without making users cry',
    coverImage: '/images/cases/ai-forms/01-hero.png',
    coverAlt: 'AI Forms builder with Form Co-Pilot sidebar and plain English formula translation',
    meta: [
      { label: 'Role', value: 'UX/UI Designer' },
      { label: 'Timeline', value: '2 months' },
      { label: 'Scope', value: 'AI Co-Pilot · B2B Web App · Figma, Notion' },
    ],
    mediumUrl:
      'https://medium.com/@sandeepkumarmavuri/how-to-design-complex-logic-without-making-your-users-cry-fe8a02e32d42',
    sections: [
      {
        id: 'overview',
        eyebrow: 'Overview',
        heading: 'Turning natural language into deterministic B2B form logic',
        body: 'Non-technical teams in HR, Sales, and Operations know their business rules by heart—like adding risk points for non-US vendors or showing conditional pricing. Yet legacy form builders forced them into code-like JavaScript formulas, creating weeks of IT bottlenecks.',
        bullets: [
          { label: 'Build time', value: '12 min (95% faster)' },
          { label: 'Formula errors', value: '2% of forms (9× accuracy)' },
          { label: 'Support tickets', value: '8 / week (82% fewer)' },
        ],
      },
      {
        id: 'problem',
        eyebrow: 'The problem',
        heading: 'Meet "Busy Brenda" and the formula wall',
        body: 'Operations managers like Brenda understand rules such as "If company size is above 100, show premium pricing." The gap was never business logic—it was forcing everyday people to translate intent into syntax.',
        frames: [
          {
            caption: 'Problem: Translating plain business rules into JavaScript formulas',
            src: '/images/cases/ai-forms/00-problem-legacy.jpg',
            alt: 'Legacy blank AI Forms builder with Elements and Logic tabs before AI Co-Pilot',
            tone: 'problem',
          },
        ],
      },
      {
        id: 'solution',
        eyebrow: 'The solution',
        heading: 'A Co-Pilot sidebar that edits forms right beside you',
        body: 'Instead of burying AI inside a separate modal, I placed a conversational sidebar beside the live drag-and-drop canvas so users watch every field, style, and formula appear in real time.',
        subsections: [
          {
            id: 'magic-prompt',
            label: '01 / Magic Prompt',
            heading: 'Prompt multi-step forms and hidden rules in plain English',
            body: 'Users describe the workflow once—like adding +10 Risk Score for non-US vendors—and the Co-Pilot generates both the visible fields and the underlying calculated logic.',
            frames: [
              {
                caption: 'Solution: Natural language prompt to structured form logic',
                src: '/images/cases/ai-forms/02-magic-prompt.png',
                alt: 'Magic Prompt generating a vendor onboarding form',
                tone: 'solution',
              },
            ],
          },
          {
            id: 'direct-manipulation',
            label: '02 / Direct Manipulation',
            heading: 'AI builds directly on the canvas—no copy-pasting',
            body: 'Rather than spitting out advice text, the Co-Pilot directly inserts fields, adjusts colors, and wires formulas while keeping every manual control unlocked.',
            frames: [
              {
                caption: 'Solution: Direct manipulation on the live form canvas',
                src: '/images/cases/ai-forms/03-direct-manipulation.png',
                alt: 'AI directly modifying fields, colors, and formulas',
                tone: 'solution',
              },
            ],
          },
          {
            id: 'layman-mode',
            label: '03 / Formula Preview',
            heading: 'Eliminating math phobia with Layman Mode',
            body: 'Every generated formula ships with a plain-English translation card directly inside the chat panel, so users verify what the rule actually does before publishing.',
            frames: [
              {
                caption: 'Solution: Plain-English formula translation alongside code',
                src: '/images/cases/ai-forms/04-formula-preview.png',
                alt: 'Formula preview card showing plain English translation',
                tone: 'solution',
              },
            ],
          },
        ],
      },
      {
        id: 'decisions',
        eyebrow: 'Key decisions',
        heading: 'Designing for trust, control, and blank-page speed',
        body: 'Two interaction decisions kept users feeling in charge rather than replaced by automation.',
        frames: [
          {
            caption: 'Undo over Edit',
            src: '/images/cases/ai-forms/06-undo.png',
            alt: 'Prominent Revert AI Changes undo control',
            tone: 'neutral',
            splitTitle: 'Why "Undo" over "Edit"?',
            splitBody:
              'A prominent "Revert AI Changes" button lowers anxiety immediately—teams experiment freely because every AI edit is one click from safe rollback.',
          },
          {
            caption: 'Starter Ideas',
            src: '/images/cases/ai-forms/07-suggestions.png',
            alt: 'Industry-specific starter suggestions solving blank page paralysis',
            tone: 'neutral',
            splitTitle: 'Smart industry suggestions',
            splitBody:
              'Context-aware starter prompts (like Tax Calculation fields) break blank-page paralysis for first-time builders without cluttering the toolbar.',
          },
        ],
      },
      {
        id: 'reflection',
        eyebrow: 'Reflection',
        heading: 'What stuck with me after shipping',
        body: '',
        reflections: [
          {
            title: 'Explainability beats cleverness',
            body: 'Showing a plain-English translation next to the generated formula built more trust than hiding the logic completely.',
          },
          {
            title: 'Always leave an escape hatch',
            body: 'Keeping manual drag-and-drop and a one-click Undo right beside AI let power users and beginners share the same workspace.',
          },
        ],
      },
    ],
  },

  'food-safety-audit': {
    slug: 'food-safety-audit',
    title: 'Solving core usability gaps in a food safety auditing app',
    coverImage: '/images/cases/food-safety/01-hero.png',
    coverAlt: 'Food Safety Audit UX Case Study banner',
    meta: [
      { label: 'Role', value: 'UI/UX Designer' },
      { label: 'Timeline', value: '5 months' },
      { label: 'Scope', value: 'Mobile & Tablet Redesign · Figma, Notion' },
    ],
    mediumUrl:
      'https://medium.com/@sandeepkumarmavuri/redesigning-auditing-mobile-and-tablet-apps-user-experience-for-food-safety-compliance-1b55d8677638',
    sections: [
      {
        id: 'overview',
        eyebrow: 'Overview',
        heading: 'Clearing friction from 50-point factory floor audits',
        body: 'Quality assurance inspectors walk active factory floors holding tablets and phones. The legacy Smart Audit interface buried questions beneath giant reference photos, cryptic single-letter buttons, and inconsistent navigation.',
        bullets: [
          { label: 'Time savings', value: 'Less scrolling on floor audits' },
          { label: 'Error rates', value: 'Clearer standardized inputs' },
          { label: 'Brand perception', value: 'Modernized for B2B sales' },
        ],
      },
      {
        id: 'research',
        eyebrow: 'Research & insights',
        heading: 'Listening before redrawing a single checklist',
        body: 'Structured user research and a stakeholder interview with the CEO surfaced one huge surprise: massive reference photos were rarely needed by experienced inspectors, yet they dominated every screen.',
        frames: [
          {
            caption: 'Process: Audit, stakeholder Q&A, IA, and UI redesign',
            src: '/images/cases/food-safety/02-process.png',
            alt: 'Design process diagram for Food Safety Audit redesign',
            tone: 'neutral',
          },
          {
            caption: 'User persona: Field QA Inspector on mobile & tablet',
            src: '/images/cases/food-safety/03-persona.png',
            alt: 'User persona for food safety compliance auditor',
            tone: 'neutral',
          },
        ],
      },
      {
        id: 'problems',
        eyebrow: 'Existing gaps',
        heading: 'Three usability bottlenecks slowing inspections',
        body: 'Oversized reference images caused scroll fatigue, cryptic single-letter response pills (C, M, Mi) triggered hesitation, and variable question lengths broke scannability.',
        frames: [
          {
            caption: 'Problem 1: Oversized images pushing checklist questions off screen',
            src: '/images/cases/food-safety/04-problem-1.png',
            alt: 'Existing UI usability gap analysis showing oversized images',
            tone: 'problem',
          },
          {
            caption: 'Problem 2: Cryptic single-letter response buttons and hidden actions',
            src: '/images/cases/food-safety/05-problem-2.png',
            alt: 'Existing UI usability gap analysis showing button confusion',
            tone: 'problem',
          },
        ],
      },
      {
        id: 'solution',
        eyebrow: 'Solution',
        heading: 'Thumbnails, readable buttons, and visible controls',
        body: 'Every change focused on answering compliance questions accurately while standing on a busy factory floor.',
        frames: [
          {
            caption: 'Solution: Thumbnail previews, standardized responses & clear navigation',
            src: '/images/cases/food-safety/06-solution.png',
            alt: 'Redesigned food safety audit screen with thumbnail images and standardized inputs',
            tone: 'solution',
          },
        ],
      },
      {
        id: 'reflection',
        eyebrow: 'Reflection',
        heading: 'What I learned from enterprise UX',
        body: '',
        reflections: [
          {
            title: 'Question legacy hierarchy',
            body: 'Asking the CEO which elements mattered most saved space instantly—turning oversized backup photos into tap-to-zoom thumbnails.',
          },
          {
            title: 'Clarity beats brevity in compliance',
            body: 'Replacing cryptic C / M / Mi shortcuts with full, standardized labels lowered hesitation and compliance risk.',
          },
        ],
      },
    ],
  },

  tripwise: {
    slug: 'tripwise',
    title: 'TripWise: enhancing safety in transportation apps',
    coverImage: '/images/cases/tripwise/01-hero.png',
    coverAlt: 'TripWise transportation app safety system banner',
    meta: [
      { label: 'Role', value: 'Product Designer' },
      { label: 'Timeline', value: 'Team of 3 · Jan 2025' },
      { label: 'Scope', value: 'B2C Mobile App · Research & UI' },
    ],
    mediumUrl:
      'https://medium.com/@sandeepkumarmavuri/transportation-app-named-tripwise-b5c431e0ceaa',
    sections: [
      {
        id: 'overview',
        eyebrow: 'Overview',
        heading: 'More than a driver star rating',
        body: 'TripWise is an AI-assisted electric-vehicle ride app prompted by real passenger safety concerns in India—giving commuters transparent verification, route monitoring, and discreet SOS triggers right from the home screen.',
      },
      {
        id: 'research',
        eyebrow: 'Research & process',
        heading: 'Interviews with 12+ everyday commuters',
        body: 'Qualitative interviews revealed that riders—especially women traveling late or between cities—felt uneasy about weak driver verification, exposed residential pickup pins, and obvious panic buttons that feel risky to tap in front of a driver.',
        frames: [
          {
            caption: 'Design process: Research to high-contrast mobile UI',
            src: '/images/cases/tripwise/02-process.png',
            alt: 'TripWise design process',
            tone: 'neutral',
          },
          {
            caption: 'Qualitative user research: 12+ interviews on rider trust',
            src: '/images/cases/tripwise/03-research.png',
            alt: 'TripWise qualitative research findings',
            tone: 'problem',
          },
        ],
      },
      {
        id: 'solution',
        eyebrow: 'The solution',
        heading: 'Calm, layered safety built into every ride',
        body: 'Surfacing Driver Trust Scores, Preferred Drivers, optional nearby public pickup points, an AI Safety Shield for route deviations, and discreet long-hold or voice-activated ("Help me") SOS triggers.',
        frames: [
          {
            caption: 'Solution: TripWise home screen with upfront trust signals',
            src: '/images/cases/tripwise/04-home-screen.png',
            alt: 'TripWise home screen UI',
            tone: 'solution',
          },
          {
            caption: 'Solution: Active ride safety shield & discreet SOS actions',
            src: '/images/cases/tripwise/05-safety-screen.png',
            alt: 'TripWise safety feature screen',
            tone: 'solution',
          },
        ],
      },
      {
        id: 'impact',
        eyebrow: 'Projected impact',
        heading: 'Visualizing safer rides over time',
        body: 'Because TripWise is a concept case study, the chart below illustrates the projected safety trend targeted by continuous verification and discreet alert flows.',
        frames: [
          {
            caption: 'Illustrative projection: Safety features vs. incident rates',
            src: '/images/cases/tripwise/06-impact-chart.png',
            alt: 'Illustrative impact chart for safety features',
            tone: 'neutral',
          },
        ],
      },
      {
        id: 'reflection',
        eyebrow: 'Reflection',
        heading: 'Takeaways from designing for safety',
        body: '',
        reflections: [
          {
            title: 'Design for tense moments',
            body: 'Safety controls need to work discreetly without drawing attention—long-hold, hardware buttons, and voice triggers matter more than loud red banners.',
          },
          {
            title: 'Trust is built before boarding',
            body: 'Letting riders pick preferred drivers and nearby public pickup points solves anxiety before a car even arrives.',
          },
        ],
      },
    ],
  },

  'google-docs-templates': {
    slug: 'google-docs-templates',
    title: 'Solving the "scary blank page" problem for Google Docs',
    coverImage: '/images/cases/docs/01-hero.png',
    coverAlt: 'Google Docs Templates Marketplace concept banner',
    meta: [
      { label: 'Role', value: 'UX/UI Designer' },
      { label: 'Timeline', value: 'Concept · Feb 2026' },
      { label: 'Scope', value: 'Marketplace UX · Figma Make' },
    ],
    prototypeUrl:
      'https://www.figma.com/make/WAJ6581V4sm6ST7lK55NFm/Templates-Marketplace-Design?fullscreen=1&t=b0Adiaq99W5MRA6o-1',
    prototypeLabel: 'Open Figma prototype',
    mediumUrl:
      'https://medium.com/@sandeepkumarmavuri/solving-the-scary-blank-page-problem-for-google-docs-4edcc7ba2c5d',
    sections: [
      {
        id: 'overview',
        eyebrow: 'Overview',
        heading: 'Turning 45 minutes of formatting into a 30-second start',
        body: 'Starting from a blank Google Doc stops millions of people before they write a single sentence. Buying templates elsewhere meant juggling external sites, confusing email links, and manual Drive uploads.',
        bullets: [
          { label: 'Time saved', value: '3+ hours / week' },
          { label: 'User friction', value: '7 steps → 2 steps (80% less)' },
          { label: 'Error rate', value: '15% → under 1%' },
        ],
      },
      {
        id: 'decisions',
        eyebrow: 'Key decisions',
        heading: 'Three decisions that remove every extra click',
        body: 'Buyers abandon template setup if it takes more than 3 clicks—and trust collapses when they cannot inspect quality before paying.',
        frames: [
          {
            caption: 'Decision A: Instant "Use Template"',
            src: '/images/cases/docs/02-instant-use.png',
            alt: 'Instant Use Template button connected to Google Drive',
            tone: 'solution',
            splitTitle: 'Instant "Use Template" inside Docs',
            splitBody:
              'Connects straight to Google Drive so selecting a template opens a ready-to-edit copy immediately—no external downloads or zip links.',
          },
          {
            caption: 'Decision B: X-Ray Live Preview',
            src: '/images/cases/docs/03-xray-preview.png',
            alt: 'X-Ray live scrollable preview window',
            tone: 'neutral',
            splitTitle: 'Scrollable "X-Ray" preview',
            splitBody:
              'Replaces tiny static thumbnails with an inspectable live document view so buyers trust spacing, headings, and layout before purchasing.',
          },
          {
            caption: 'Decision C: 60-Second Seller Shop',
            src: '/images/cases/docs/04-seller-shop.png',
            alt: 'One-click seller shop flow for template creators',
            tone: 'solution',
            splitTitle: '60-second shop for creators',
            splitBody:
              'Lets teachers, consultants, and students publish polished templates with an auto-generated store page in a single flow.',
          },
        ],
      },
      {
        id: 'screens',
        eyebrow: 'Additional screens',
        heading: 'Complete marketplace exploration',
        body: 'Additional discovery, filtering, and creator management screens designed to keep the full ecosystem cohesive with Google Docs.',
        frames: [
          {
            caption: 'Supporting marketplace views & creator flows',
            src: '/images/cases/docs/05-other-screens.png',
            alt: 'Additional Google Docs Templates Marketplace screens',
            tone: 'neutral',
          },
        ],
      },
      {
        id: 'reflection',
        eyebrow: 'Reflection',
        heading: 'Small friction kills great products',
        body: '',
        reflections: [
          {
            title: 'Meet users inside the tool they already open',
            body: 'Embedding the marketplace directly inside Google Docs removes the context switch that breaks most template workflows.',
          },
          {
            title: 'Preview builds trust faster than reviews',
            body: 'Seeing real page structure before clicking buy removes hesitation better than star ratings alone.',
          },
        ],
      },
    ],
  },
};
