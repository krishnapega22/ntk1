import { TechStackRecommendation, RoadmapPhase } from '../types/agency';

export const TECH_STACK_RECOMMENDATIONS: TechStackRecommendation[] = [
  {
    focusAreaId: 'web-apps',
    name: 'Full-Stack AI Web Applications',
    tagline: 'Production-ready web apps with embedded intelligence, real-time UI, and streaming LLM responses.',
    starterDifficulty: 'Intermediate',
    timeToFirstMvp: '10 to 14 days',
    recommendedStack: {
      frontend: ['Next.js 15 (App Router) or Vite + React 19', 'Tailwind CSS v4', 'Motion (Framer Motion)', 'TanStack Query'],
      backend: ['Node.js (TypeScript) / Express or Next.js Server Actions', 'FastAPI (Python) if heavy ML logic required'],
      aiAndModels: ['@google/genai SDK (Gemini 2.5 Flash / Pro)', 'Vercel AI SDK (ai/react streaming)', 'Structured Outputs / Function Calling'],
      databaseAndStorage: ['PostgreSQL (via Supabase or Neon)', 'Drizzle ORM or Prisma', 'Redis / Upstash for rate-limiting'],
      infrastructure: ['Cloud Run (GCP) or Vercel', 'Docker', 'GitHub Actions CI/CD']
    },
    whyThisStack: 'Next.js or React + Vite with Tailwind enables rapid prototyping without UI debt. The modern Gemini TypeScript SDK (@google/genai) and Vercel AI SDK provide instant token streaming with zero WebSocket boilerplate. PostgreSQL with Drizzle ORM provides rock-solid schema safety with negligible cold start latency.',
    tradeOffs: [
      'Next.js Server Actions simplify client-server communication, but long-running tasks (>60s) require an asynchronous worker queue.',
      'TypeScript on both frontend and backend reduces cognitive load; only adopt Python/FastAPI if the client requires niche data science libraries (PyTorch, Pandas).'
    ],
    starterChecklist: [
      'Step 1: Set up Next.js / Vite starter with strict TypeScript and Tailwind.',
      'Step 2: Wire up Supabase / PostgreSQL with Drizzle schema migrations for Auth and Users.',
      'Step 3: Integrate @google/genai with streaming text and structured JSON schema outputs.',
      'Step 4: Implement optimistic UI updates with TanStack Query and error boundary toasts.'
    ],
    architectureOverview: 'Client Browser ➔ Next.js / Vite Edge ➔ Node / Server Route ➔ Gemini Flash API (streaming) + PostgreSQL (Drizzle) ➔ Optimistic UI feedback.',
    topLibraries: [
      { name: '@google/genai', purpose: 'Official modern TypeScript SDK for Gemini models with structured JSON and tool calling', npmPackage: '@google/genai' },
      { name: 'ai', purpose: 'Vercel AI SDK for React streaming hooks (useChat, useCompletion)', npmPackage: 'ai' },
      { name: 'drizzle-orm', purpose: 'Lightweight, type-safe SQL ORM with near-zero bundle size', npmPackage: 'drizzle-orm' },
      { name: 'lucide-react', purpose: 'Lightweight accessible icon toolkit', npmPackage: 'lucide-react' }
    ]
  },
  {
    focusAreaId: 'crm',
    name: 'AI-Augmented CRM & Pipeline Systems',
    tagline: 'Custom CRM extensions, automated lead enrichment, meeting summarization, and deal velocity tracking.',
    starterDifficulty: 'Intermediate',
    timeToFirstMvp: '2 to 3 weeks',
    recommendedStack: {
      frontend: ['React 19 + TanStack Table (virtualized data grids)', 'Shadcn/UI or Tailwind CSS', 'Recharts for pipeline metrics'],
      backend: ['Node.js / Express or Hono REST API', 'BullMQ with Redis for background sync jobs'],
      aiAndModels: ['Gemini 2.5 Flash for rapid lead qualification & email drafting', 'Text embeddings (text-embedding-004) for semantic account search'],
      databaseAndStorage: ['PostgreSQL with pgvector for account semantic similarity', 'Supabase Auth with Row-Level Security (RLS)'],
      infrastructure: ['Cloud Run or Render', 'Upstash Redis', 'Webhook ingress with Svix or standard HMAC validation']
    },
    whyThisStack: 'CRMs live and die by database performance and real-time synchronization. Pairing PostgreSQL (with pgvector) and BullMQ allows asynchronous email enrichment, meeting transcription processing, and contact scoring without freezing the front-office table views.',
    tradeOffs: [
      'Building a CRM from scratch takes effort. Starting with an open-core foundation like Twenty CRM or Medusa/Supabase templates cuts client delivery time by 60%.',
      'Row-level security (RLS) is essential for multi-rep access control.'
    ],
    starterChecklist: [
      'Step 1: Define database schema: Accounts, Contacts, Deals, Activities, AuditLog.',
      'Step 2: Build high-density data grid using TanStack Table with inline editing and keyboard navigation.',
      'Step 3: Implement an automated enrichment worker: when a lead enters, AI extracts company details, LinkedIn data, and scores intent 1-100.',
      'Step 4: Add meeting transcript ingestion pipeline to auto-generate CRM note bullets and next steps.'
    ],
    architectureOverview: 'Inbound Webhook ➔ BullMQ Worker ➔ Gemini Lead Extraction ➔ PostgreSQL (Contacts & Deals) ➔ Live TanStack Grid with Rep Notifications.',
    topLibraries: [
      { name: '@tanstack/react-table', purpose: 'Headless, lightning-fast table engine for 10,000+ CRM rows', npmPackage: '@tanstack/react-table' },
      { name: 'bullmq', purpose: 'Robust Redis-backed message queue for background enrichment and mail sync', npmPackage: 'bullmq' },
      { name: 'pgvector', purpose: 'Vector similarity search inside standard PostgreSQL for similar-client retrieval' }
    ]
  },
  {
    focusAreaId: 'operations',
    name: 'Operations Management Portals & ERPs',
    tagline: 'Internal workflow automation, ticket dispatch, human-in-the-loop approvals, and logistics dashboards.',
    starterDifficulty: 'Advanced',
    timeToFirstMvp: '3 to 4 weeks',
    recommendedStack: {
      frontend: ['React 19 with Vite', 'Tailwind CSS', 'Kanban / Drag-and-drop (@dnd-kit/core)', 'TanStack Table'],
      backend: ['Node.js TypeScript server with Express / Hono or Python FastAPI', 'Temporal.io or Inngest for resilient multi-step workflows'],
      aiAndModels: ['Gemini 2.5 Flash for automated ticket classification & triage', 'Function Calling for automated ERP ERP/inventory actions'],
      databaseAndStorage: ['PostgreSQL with multi-tenant schema partitioning', 'S3-compatible object storage (Google Cloud Storage / Cloudflare R2)'],
      infrastructure: ['Docker containerized deployment on Cloud Run or AWS ECS', 'PostgreSQL Managed Cloud SQL']
    },
    whyThisStack: 'Operations portals demand guaranteed execution (no dropped tickets or duplicate orders) and multi-role permission hierarchies (Admin, Dispatcher, Operator, Field Tech). Inngest or Temporal ensures multi-step AI workflows can retry safely on 3rd-party API hiccups.',
    tradeOffs: [
      'Never allow AI to trigger irreversible business actions (like executing refunds or deleting records) without human approval nodes.',
      'Multi-tenant schemas require strict organization-scoped query wrappers.'
    ],
    starterChecklist: [
      'Step 1: Set up role-based access control (RBAC) with hierarchical permissions (Admin, Manager, Staff).',
      'Step 2: Build operational Kanban board with live status states and SLA breach timers.',
      'Step 3: Connect webhook feeds from customer touchpoints (tickets, forms, ERP webhooks).',
      'Step 4: Create AI triage agent: categorizes urgency, drafts resolution responses, and flags anomalies.'
    ],
    architectureOverview: 'Operations Event Trigger ➔ Workflow Orchestrator (Inngest) ➔ AI Decision Logic ➔ Human Approval Step ➔ ERP Action Execution.',
    topLibraries: [
      { name: '@dnd-kit/core', purpose: 'Accessible, modular drag-and-drop primitives for kanban operations dispatch', npmPackage: '@dnd-kit/core' },
      { name: 'inngest', purpose: 'Serverless durable event orchestration and step functions with built-in retries', npmPackage: 'inngest' },
      { name: 'zod', purpose: 'TypeScript-first schema validation ensuring reliable data across operation boundaries', npmPackage: 'zod' }
    ]
  },
  {
    focusAreaId: 'seo',
    name: 'AI-Powered Programmatic SEO Engines',
    tagline: 'High-intent programmatic landing pages, automated entity linking, dynamic JSON-LD schema, and keyword clustering.',
    starterDifficulty: 'Beginner',
    timeToFirstMvp: '7 to 10 days',
    recommendedStack: {
      frontend: ['Next.js 15 (SSG / Incremental Static Regeneration) or Astro 5', 'Tailwind CSS v4', 'Minimal client JavaScript'],
      backend: ['Node.js static generation build scripts', 'Headless CMS (Sanity / Strapi) or Flat Markdown / Supabase'],
      aiAndModels: ['Gemini 2.5 Pro for deep entity research & content structuring', 'Gemini Flash for high-speed meta title & description generation'],
      databaseAndStorage: ['SQLite / Supabase / PostgreSQL storing structured topical entity databases', 'Edge CDN (Cloudflare)'],
      infrastructure: ['Cloudflare Pages, Vercel, or GCP Cloud Storage + Cloud CDN']
    },
    whyThisStack: 'Astro or Next.js with SSG/ISR delivers near-perfect 100/100 Lighthouse performance scores. Search engines heavily penalize slow AI-generated pages; static edge generation with structured schema markup (JSON-LD) guarantees maximum indexing velocity.',
    tradeOffs: [
      'Avoid pure auto-generated generic text spam. Google algorithm updates penalize thin AI content. Ground all pages in proprietary structured datasets (e.g. pricing comparisons, regional directory data, benchmarks).',
      'Ensure strict canonical URL tags and sitemap index pagination.'
    ],
    starterChecklist: [
      'Step 1: Build proprietary programmatic database (e.g., 500 cities x 20 service offerings).',
      'Step 2: Set up Astro / Next.js dynamic routing: `/services/[category]/[city]`.',
      'Step 3: Implement automated Schema.org structured data (Organization, LocalBusiness, FAQPage).',
      'Step 4: Generate automated XML sitemaps partitioned into 5,000-URL batches.'
    ],
    architectureOverview: 'Structured Entity DB ➔ AI Content Synthesis & Fact-Check ➔ Static Site Generation (Astro/Next.js) ➔ Cloudflare Edge CDN ➔ 100/100 PageSpeed.',
    topLibraries: [
      { name: 'astro', purpose: 'Zero-JS-by-default framework delivering raw HTML speeds for maximum search indexation', npmPackage: 'astro' },
      { name: 'schema-dts', purpose: 'TypeScript definitions for Schema.org JSON-LD structured data', npmPackage: 'schema-dts' },
      { name: 'sitemap', purpose: 'Fast programmatic XML sitemap generator with multi-index support', npmPackage: 'sitemap' }
    ]
  },
  {
    focusAreaId: 'microsites',
    name: 'High-Converting AI Microsites & Funnels',
    tagline: 'Hyper-focused campaign landing pages, interactive calculators, product drops, and instant lead capture.',
    starterDifficulty: 'Beginner',
    timeToFirstMvp: '5 to 7 days',
    recommendedStack: {
      frontend: ['Vite + React 19 or Next.js', 'Tailwind CSS v4', 'Motion for micro-interactions', 'Canvas Confetti'],
      backend: ['Edge API Routes (Hono / Cloudflare Workers or Express)', 'Resend or Postmark for transactional email notifications'],
      aiAndModels: ['Gemini Flash for dynamic visitor personalization & interactive ROI calculators'],
      databaseAndStorage: ['Supabase / Neon for instant lead capture table', 'Local storage for friction-free session caching'],
      infrastructure: ['Cloud Run, Vercel, or Cloudflare Pages', 'Custom domain management with automated SSL']
    },
    whyThisStack: 'Microsites must load under 800ms and deliver an unmistakable proposition. Vite + React or Next.js with Tailwind allows rapid client turnaround (launch in 48-72 hours) while maintaining pristine aesthetic discipline and flawless mobile responsiveness.',
    tradeOffs: [
      'Keep third-party tracking scripts minimal to protect Core Web Vitals (LCP < 1.2s, CLS 0).',
      'Lead capture forms should require 3 fields max on step 1 to maintain 18%+ conversion rates.'
    ],
    starterChecklist: [
      'Step 1: Create a reusable agency design system with high-contrast typography and verified color harmonies.',
      'Step 2: Build conversion-optimized interactive calculators (e.g. "Calculate your AI savings").',
      'Step 3: Connect lead forms to automated webhook pipelines (Slack alert + CRM push + client email confirmation).',
      'Step 4: Implement A/B headline split testing.'
    ],
    architectureOverview: 'Targeted Traffic ➔ Ultra-Fast Edge Microsite ➔ Interactive Calculator ➔ Instant Lead Capture API ➔ Real-time SMS/Slack Alert.',
    topLibraries: [
      { name: 'motion', purpose: 'Silky smooth entrance animations and micro-interactions', npmPackage: 'motion' },
      { name: 'canvas-confetti', purpose: 'Subtle celebration triggers on lead submission', npmPackage: 'canvas-confetti' },
      { name: 'resend', purpose: 'Modern developer-first email delivery API for instant lead notifications', npmPackage: 'resend' }
    ]
  },
  {
    focusAreaId: 'voice-agents',
    name: 'Real-Time Conversational Voice Agents',
    tagline: 'Sub-500ms voice bots for inbound customer service, appointment scheduling, outbound qualification, and phone dispatch.',
    starterDifficulty: 'Advanced',
    timeToFirstMvp: '2 to 3 weeks',
    recommendedStack: {
      frontend: ['React 19 client with Web Audio API & WebRTC audio streaming', 'Live audio visualizer waveforms', 'Status indicators'],
      backend: ['Node.js or Python WebSocket / WebRTC media server', 'LiveKit or Daily.co for low-latency audio transport', 'Twilio for SIP telephony / phone trunks'],
      aiAndModels: ['ASR: Deepgram Nova-2 (fastest speech-to-text, ~100ms latency)', 'Brain: Gemini 2.5 Flash with streaming tool calling', 'TTS: Cartesia Sonic or ElevenLabs Flash (~120ms latency)'],
      databaseAndStorage: ['PostgreSQL for call logs, full audio recordings, and transcript summaries'],
      infrastructure: ['WebRTC Gateway (LiveKit Cloud or self-hosted on Fly.io / GCP)', 'Twilio SIP Trunking']
    },
    whyThisStack: 'Human conversation requires sub-600ms total turnaround latency. Chaining Deepgram Nova-2 (STT) + Gemini Flash (Streaming LLM) + Cartesia (TTS) over WebRTC achieves 400-500ms response times, eliminating the awkward pauses of older voice bots.',
    tradeOffs: [
      'WebRTC audio transport is mandatory; standard HTTP polling will feel robotically laggy.',
      'Always implement interruption handling (barge-in): when the user starts speaking, immediately cancel the active audio playback buffer.'
    ],
    starterChecklist: [
      'Step 1: Set up a LiveKit or Daily WebRTC audio room with microphone capture.',
      'Step 2: Stream PCM audio chunks to Deepgram Nova-2 WebSocket for live transcription.',
      'Step 3: Stream partial transcripts to Gemini Flash with structured system prompt and function calling definitions.',
      'Step 4: Stream LLM text tokens into Cartesia / ElevenLabs streaming TTS and return audio to the client speaker.',
      'Step 5: Connect Twilio SIP trunk to bridge real phone numbers to your WebRTC server.'
    ],
    architectureOverview: 'Caller Phone / Mic ➔ Twilio SIP / WebRTC ➔ Deepgram (120ms) ➔ Gemini Flash (180ms) ➔ Cartesia TTS (140ms) ➔ Total Turnaround ~440ms.',
    topLibraries: [
      { name: 'livekit-client', purpose: 'Ultra-low-latency WebRTC client for browser and mobile audio streams', npmPackage: 'livekit-client' },
      { name: '@deepgram/sdk', purpose: 'Real-time WebSocket streaming audio transcription', npmPackage: '@deepgram/sdk' },
      { name: 'twilio', purpose: 'Programmable voice and telephony integration for inbound phone routing', npmPackage: 'twilio' }
    ]
  },
  {
    focusAreaId: 'chatbots',
    name: 'Intelligent Grounded Chatbots & RAG Systems',
    tagline: 'Enterprise support agents, internal knowledge assistants, and omnichannel sales bots grounded in client documentation.',
    starterDifficulty: 'Intermediate',
    timeToFirstMvp: '7 to 14 days',
    recommendedStack: {
      frontend: ['React 19 embeddable chat widget (shadow DOM or iframe)', 'Tailwind CSS', 'Markdown renderer with code syntax highlighting'],
      backend: ['Node.js Express / Next.js API Routes with SSE (Server-Sent Events) streaming', 'FastAPI if complex embeddings chunking required'],
      aiAndModels: ['Gemini 2.5 Flash for conversational reasoning', 'Gemini text-embedding-004 for vector search', 'Function Calling for CRM booking'],
      databaseAndStorage: ['PostgreSQL with pgvector for hybrid search (dense embeddings + BM25 keyword matching)', 'Supabase or Pinecone'],
      infrastructure: ['Cloud Run, Vercel, or AWS ECS', 'Redis for conversation memory & session state']
    },
    whyThisStack: 'Clients don\'t want generic chatbots that hallucinate; they want assistants strictly grounded in their PDFs, product catalogs, and help center docs. Hybrid search (pgvector + keyword ranking) ensures precise citations and zero hallucinated policies.',
    tradeOffs: [
      'Pure vector search fails on specific keyword queries (e.g. part numbers or phone numbers). Always use hybrid search (vector + full-text search).',
      'Package the chat client as a standalone embeddable bundle `<script src="..."></script>` so clients can paste it on Shopify, WordPress, or custom web apps in 30 seconds.'
    ],
    starterChecklist: [
      'Step 1: Build ingestion pipeline: upload PDF/Docx/HTML, chunk text (500 tokens with 50-token overlap), and compute embeddings.',
      'Step 2: Store chunks in PostgreSQL with pgvector cosine distance index (`HNSW`).',
      'Step 3: On user question, embed query, retrieve top 4 relevant chunks, and pass to Gemini Flash with strict grounding instructions.',
      'Step 4: Enable tool calling for scheduling (Calendly webhook) or escalating to human support.'
    ],
    architectureOverview: 'User Query ➔ Hybrid Vector/FullText Search ➔ Relevant Chunk Injection ➔ Gemini Flash Reasoning ➔ SSE Token Stream with Citations.',
    topLibraries: [
      { name: '@google/genai', purpose: 'Official TypeScript SDK for Gemini model inference and vector embedding generation', npmPackage: '@google/genai' },
      { name: 'langchain', purpose: 'Document loaders, text splitters, and RAG retrieval abstractions', npmPackage: 'langchain' },
      { name: 'marked', purpose: 'Fast markdown parser for rendering rich chatbot responses with tables and lists', npmPackage: 'marked' }
    ]
  }
];

export const HOW_TO_START_ROADMAP: RoadmapPhase[] = [
  {
    phaseNumber: 1,
    title: 'Foundation & Core Tech Stack Standardization',
    subtitle: 'Weeks 1 - 2: Eliminate tooling paralysis and establish your production repository blueprint',
    duration: 'Week 1 to 2',
    objective: 'Select ONE primary tech stack and build your agency landing page with working interactive demos.',
    steps: [
      {
        title: 'Lock In Your Core Agency Stack',
        description: 'Standardize on TypeScript end-to-end: React 19 / Next.js for frontend, Node.js + Express / Next.js API routes for backend, PostgreSQL (via Supabase or Neon) with Drizzle ORM, and the official @google/genai SDK. Avoid jumping across 5 different frameworks.',
        deliverables: ['Production-ready monorepo or standard starter template', 'Configured ESLint, Prettier, and TypeScript configs', 'Reusable authentication and database migration scaffolding'],
        toolsToUse: ['Next.js / Vite', 'PostgreSQL (Supabase)', 'Drizzle ORM', '@google/genai']
      },
      {
        title: 'Launch Your Agency Portal with Proof of Competence',
        description: 'Do not launch with a vague one-page brochure. Feature interactive prototypes (like a working Voice Agent simulator or Chatbot sandbox) that prove you can build software, not just talk about it.',
        deliverables: ['High-contrast, professional landing page', 'Interactive tech stack blueprint explorer', 'Validated discovery booking and intake form'],
        toolsToUse: ['Tailwind CSS v4', 'Motion', 'Vercel / Cloud Run', 'Resend']
      }
    ]
  },
  {
    phaseNumber: 2,
    title: 'The "Hero MVP" for Pilot Clients',
    subtitle: 'Weeks 3 - 5: Land 1-2 initial clients and deliver high-velocity, high-impact solutions',
    duration: 'Week 3 to 5',
    objective: 'Deliver your first real-world AI implementation in a narrow, high-ROI vertical.',
    steps: [
      {
        title: 'Pick One High-Pain Entry Service',
        description: 'Start with either: (A) Grounded Support Chatbot for e-commerce / SaaS, or (B) Inbound Lead Capture & CRM Workflow for local businesses or professional service firms. These have the shortest sales cycle and fastest implementation time (1 to 2 weeks).',
        deliverables: ['Grounded document ingestion pipeline', 'Embeddable widget script for client websites', 'Automated email/Slack notification webhook on lead qualification'],
        toolsToUse: ['PostgreSQL + pgvector', 'Gemini 2.5 Flash', 'BullMQ', 'Tailwind Widget']
      },
      {
        title: 'Conduct High-Touch Onboarding & Gather Concrete Metrics',
        description: 'Measure before vs after: "Reduced initial response time from 4 hours to 15 seconds" or "Captured 38 qualified leads in week 1". Concrete metrics become your irreversible social proof.',
        deliverables: ['Client KPI dashboard', 'Video testimonial or quantified case study writeup', 'Reference architecture documentation'],
        toolsToUse: ['PostHog / Mixpanel', 'Loom', 'Google Analytics']
      }
    ]
  },
  {
    phaseNumber: 3,
    title: 'Productization & Multi-Service Expansion',
    subtitle: 'Weeks 6 - 10: Package your code into reusable modules across all 7 focus areas',
    duration: 'Week 6 to 10',
    objective: 'Transition from bespoke one-off builds into modular productized service packages with predictable margins.',
    steps: [
      {
        title: 'Build Reusable Blueprints for All 7 Focus Areas',
        description: 'Package your internal libraries: Web App boilerplate with auth & billing, Voice Agent WebRTC skeleton with Twilio bridging, Operations Management Kanban template with multi-tenant RBAC, and Programmatic SEO generator script.',
        deliverables: ['Internal Agency Starter Kit repository', 'Pre-configured Docker containers for Cloud Run deployment', 'Shared component library for enterprise dashboards'],
        toolsToUse: ['Docker', 'LiveKit / Deepgram', 'Astro / Next.js', 'TanStack Table']
      },
      {
        title: 'Publish Programmatic Microsites for Inbound Lead Flow',
        description: 'Dogfood your own SEO and Microsite capabilities: deploy 10-20 targeted landing pages addressing specific niches (e.g. "AI Operations Portal for Logistics", "Voice Agent Booking for Dental Clinics").',
        deliverables: ['Niche landing pages with high conversion copy', 'Automated discovery calendar booking', 'Automated proposal generator'],
        toolsToUse: ['Astro', 'Programmatic Schema.org', 'Cloudflare Pages']
      }
    ]
  },
  {
    phaseNumber: 4,
    title: 'Retainer Scalability & SLA Contracts',
    subtitle: 'Weeks 11+: Build recurring monthly revenue with continuous AI optimization',
    duration: 'Ongoing',
    objective: 'Lock in recurring monthly revenue (MRR) through ongoing AI fine-tuning, latency optimization, and infrastructure maintenance.',
    steps: [
      {
        title: 'Structure Value-Driven Monthly Retainers',
        description: 'Charge ongoing retainers ($1,500 - $6,000/mo) for: Prompt versioning & accuracy testing, RAG knowledge base updates, API rate-limit monitoring, database scaling, and monthly AI ROI review reports.',
        deliverables: ['Standard SLA contract template (99.9% uptime, <2hr response for critical bugs)', 'Automated monitoring alerts (Sentry + Langfuse)', 'Monthly executive performance report'],
        toolsToUse: ['Langfuse / Helicone', 'Sentry', 'Cloud Monitoring']
      },
      {
        title: 'Expand into Enterprise Operations & Full Custom Web Apps',
        description: 'Leverage your proven track record to bid on $25,000 - $75,000 enterprise custom software projects: proprietary operations portals, legacy CRM modernization, and end-to-end multi-agent automation systems.',
        deliverables: ['Enterprise security compliance audit checklist', 'SOC2 / HIPAA readiness documentation for AI data handling', 'Dedicated client sandbox environments'],
        toolsToUse: ['GCP Cloud Run', 'Terraform / Pulumi', 'PostgreSQL Cloud SQL']
      }
    ]
  }
];
