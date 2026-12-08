import { FocusAreaService } from '../types/agency';

export const FOCUS_AREA_SERVICES: FocusAreaService[] = [
  {
    id: 'web-apps',
    title: 'Custom AI Web Applications',
    subtitle: 'End-to-End Bespoke Software',
    description: 'Bespoke web applications engineered with integrated generative intelligence, streaming interfaces, robust authentication, and persistent databases. From concept to production in weeks.',
    keyDeliverables: [
      'Full-stack TypeScript architecture (Next.js/React + Node)',
      'Sub-second streaming LLM interactions with structured JSON parsing',
      'Multi-tenant authentication, RBAC, and secure session management',
      'Production deployment on GCP Cloud Run with automated CI/CD'
    ],
    idealClients: ['Tech Startups building AI-first SaaS', 'Mid-market businesses modernizing legacy web portals', 'Founders launching rapid MVP products'],
    roiMetric: '14-day average delivery from specification to production deployment',
    recommendedStackSummary: 'React 19 / Next.js · TypeScript · @google/genai SDK · PostgreSQL / Drizzle · Cloud Run',
    complexity: 'High'
  },
  {
    id: 'crm',
    title: 'AI-Augmented CRM Systems',
    subtitle: 'High-Velocity Sales & Pipeline Automation',
    description: 'Custom CRM extensions and pipeline engines that automatically enrich incoming leads, transcribe and summarize client meetings into CRM fields, and prioritize accounts by buying signals.',
    keyDeliverables: [
      'Instant lead enrichment from public data and company domains',
      'Automated meeting transcript extraction into deal updates',
      'High-density keyboard-first pipeline view using TanStack Table',
      'Bi-directional sync with HubSpot, Salesforce, or custom PostgreSQL'
    ],
    idealClients: ['B2B Sales teams drowning in manual CRM data entry', 'Professional services & agencies managing high deal velocity'],
    roiMetric: '8.5 hours saved per sales representative every week in manual logging',
    recommendedStackSummary: 'React TanStack Table · Node.js · BullMQ · PostgreSQL + pgvector · Gemini Flash',
    complexity: 'High'
  },
  {
    id: 'operations',
    title: 'Operations Management Portals',
    subtitle: 'Internal Workflow Engines & Dispatch',
    description: 'Centralized operations hubs that coordinate complex business processes, route customer tickets, manage equipment or field workers, and integrate human approvals with agentic AI.',
    keyDeliverables: [
      'Interactive operational Kanban & dispatch board with live status states',
      'AI triage agent automatically categorizing urgency and assigning personnel',
      'Audit log tracking every human decision and automated agent action',
      'Integration with ERPs, inventory databases, and communication channels'
    ],
    idealClients: ['Logistics, field services, and supply chain operators', 'Agencies handling high-volume client deliverables', 'Healthcare & clinical operations'],
    roiMetric: '63% faster incident resolution and zero lost customer service tickets',
    recommendedStackSummary: 'React 19 · Vite · Inngest / Temporal · PostgreSQL · Gemini Structured Outputs',
    complexity: 'Enterprise'
  },
  {
    id: 'seo',
    title: 'AI Programmatic SEO Engines',
    subtitle: 'Search Authority & Automated Content Graphs',
    description: 'Engineered programmatic SEO architectures that generate hundreds of high-value, structured search landing pages backed by proprietary datasets, Schema.org entities, and flawless Core Web Vitals.',
    keyDeliverables: [
      'Programmatic routing system generating 500+ targeted landing URLs',
      'Deep Schema.org JSON-LD structured data for rich search snippet eligibility',
      'Sub-800ms Time-to-First-Byte with static site edge caching',
      'Automated XML sitemap generation and indexing verification'
    ],
    idealClients: ['Marketplaces, directory platforms, and national multi-location service providers', 'SaaS companies targeting long-tail intent keywords'],
    roiMetric: '+210% organic search impressions and 3.4x indexed keyword growth',
    recommendedStackSummary: 'Astro 5 / Next.js SSG · Cloudflare Pages · Schema.org JSON-LD · Gemini Pro research',
    complexity: 'Medium'
  },
  {
    id: 'microsites',
    title: 'High-Converting Microsites',
    subtitle: 'Performance Funnels & Campaign Drops',
    description: 'Laser-focused microsites and landing funnels built with unyielding performance discipline. Designed to turn paid or direct traffic into qualified appointments and verified customer leads.',
    keyDeliverables: [
      'Lighthouse 100/100 performance with zero layout shift (CLS 0)',
      'Interactive ROI calculators and dynamic qualification questionnaires',
      'Multi-step frictionless lead capture with instant CRM and Slack alerts',
      'Automated transactional email confirmations sent via Resend'
    ],
    idealClients: ['Product launches, webinar campaigns, and high-ticket service agency offerings', 'Private equity portfolios launching spin-off initiatives'],
    roiMetric: '22.8% average conversion rate on cold paid inbound traffic',
    recommendedStackSummary: 'Vite · React 19 · Tailwind CSS v4 · Motion · Resend API',
    complexity: 'Medium'
  },
  {
    id: 'voice-agents',
    title: 'Real-Time Voice AI Agents',
    subtitle: 'Sub-500ms Conversational Telephony',
    description: 'Next-generation voice agents that speak and listen with human naturalness. Handles inbound reception, booking calls, after-hours triage, and outbound qualification over real phone lines.',
    keyDeliverables: [
      'Sub-500ms total turnaround latency over WebRTC and SIP telephone trunks',
      'Instant interruption and barge-in handling (stops speaking when user speaks)',
      'Automated tool execution: books calendar slots, looks up customer records',
      'Complete call transcript recording and post-call CRM sync'
    ],
    idealClients: ['Clinics, dental practices, and salons with high phone call volumes', 'Home service contractors (HVAC, plumbing, electrical)', 'After-hours emergency dispatchers'],
    roiMetric: '94% after-hours call capture rate with zero missed client opportunities',
    recommendedStackSummary: 'LiveKit WebRTC · Deepgram Nova-2 · Gemini Flash · Cartesia / ElevenLabs · Twilio',
    complexity: 'Enterprise'
  },
  {
    id: 'chatbots',
    title: 'Grounded Enterprise Chatbots',
    subtitle: 'Document-Trained RAG Assistants',
    description: 'Zero-hallucination intelligent conversational assistants strictly grounded in your company knowledge base, product documentation, policies, and ticketing systems.',
    keyDeliverables: [
      'Hybrid vector + full-text search retrieval with source citation links',
      'Embeddable one-line JavaScript widget compatible with any CMS or web framework',
      'Guardrails preventing prompt injection and out-of-scope replies',
      'Automated human escalation trigger when visitor sentiment requires staff'
    ],
    idealClients: ['E-commerce stores with large technical catalogs', 'SaaS products handling tier-1 customer inquiries', 'Internal enterprise teams managing extensive SOPs'],
    roiMetric: '71% autonomous resolution of recurring customer questions',
    recommendedStackSummary: 'React Widget · Node SSE Streaming · PostgreSQL + pgvector · Gemini Flash RAG',
    complexity: 'Medium'
  }
];

export interface CaseStudy {
  id: string;
  clientName: string;
  industry: string;
  serviceCategory: string;
  challenge: string;
  solution: string;
  techStackUsed: string[];
  metrics: { value: string; label: string }[];
}

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'apex-logistics',
    clientName: 'Apex Dispatch Global',
    industry: 'Freight & Regional Logistics',
    serviceCategory: 'Operations Portal + Voice Agent',
    challenge: 'Dispatchers spent 30+ hours weekly manually answering carrier check-in calls and re-entering shipment updates across three disjointed spreadsheets.',
    solution: 'Engineered an automated voice agent connected to an operations triage portal. Drivers call in, speak shipment numbers, and the voice agent updates cargo status and flags delays in real-time.',
    techStackUsed: ['LiveKit WebRTC', 'Deepgram Nova-2', 'Gemini Flash', 'React TanStack Grid', 'PostgreSQL Cloud SQL'],
    metrics: [
      { value: '410ms', label: 'Average voice response latency' },
      { value: '78%', label: 'Reduction in dispatcher phone workload' },
      { value: '1,420+', label: 'Autonomous carrier calls handled monthly' }
    ]
  },
  {
    id: 'cortex-saas',
    clientName: 'Kallisto Financial Services',
    industry: 'FinTech & Wealth Advisory',
    serviceCategory: 'CRM Automation & Document Chatbot',
    challenge: 'Advisors were overwhelmed sorting through 40-page investment prospectuses and manually entering client net-worth details into Salesforce.',
    solution: 'Built a private grounded document assistant and CRM webhook engine that parses incoming PDF disclosures, extracts financial ratios, and updates advisory pipeline records.',
    techStackUsed: ['Next.js 15', 'PostgreSQL + pgvector', '@google/genai SDK', 'BullMQ Queue', 'Tailwind CSS'],
    metrics: [
      { value: '92%', label: 'Extraction accuracy across complex financial tables' },
      { value: '14 hrs', label: 'Saved per advisor each week' },
      { value: '100%', label: 'Source attribution with clickable PDF page citations' }
    ]
  },
  {
    id: 'strata-roofing',
    clientName: 'Strata Building Systems',
    industry: 'Commercial Construction & Contracting',
    serviceCategory: 'Programmatic SEO & Funnel Microsites',
    challenge: 'Relied solely on expensive paid search ads costing over $140 per click with low landing page conversion rates.',
    solution: 'Designed an ultra-fast programmatic landing system covering 120 regional service corridors with localized pricing estimators and instant SMS dispatch.',
    techStackUsed: ['Astro 5', 'Schema.org JSON-LD', 'Cloudflare Edge', 'Resend API', 'PostgreSQL'],
    metrics: [
      { value: '+340%', label: 'Organic inbound qualified quote requests' },
      { value: '$48,000', label: 'Saved in monthly Google Search Ad spend' },
      { value: '0.42s', label: 'Largest Contentful Paint (LCP) speed' }
    ]
  }
];
