import React from 'react';
import { ArrowUpRight, CheckCircle, ExternalLink, Activity, PhoneCall, Bot, Layout, Database, Workflow, Search } from 'lucide-react';
import { FOCUS_AREA_SERVICES } from '../data/servicesData';
import { FocusAreaId } from '../types/agency';
import operationsImg from '../assets/images/operations_portal_preview_1791461266347.jpg';
import voiceImg from '../assets/images/voice_agent_telephony_1791461279120.jpg';

interface ServicesBentoProps {
  onSelectService: (id: FocusAreaId) => void;
  onOpenBooking: () => void;
}

export const ServicesBento: React.FC<ServicesBentoProps> = ({ onSelectService, onOpenBooking }) => {
  return (
    <section id="capabilities" className="py-20 bg-neutral-950 border-b border-neutral-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Section Header */}
        <div className="max-w-3xl space-y-3">
          <div className="flex items-center gap-2 text-xs font-semibold text-amber-400 tracking-wider uppercase">
            <span>Specialized Capabilities</span>
            <span aria-hidden="true">·</span>
            <span>7 Core Practice Areas</span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-neutral-50 tracking-tight [text-wrap:balance]">
            Engineering High-Performance Business Software
          </h2>
          <p className="text-neutral-400 text-sm sm:text-base leading-relaxed">
            We don’t build disposable toys or generic chatbot wrappers. We engineer high-durability software systems across the seven foundational pillars of modern business operations.
          </p>
        </div>

        {/* Bento Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-5">
          
          {/* Card 1: Operations Management Portals (Marquee Featured col-span-7) */}
          <div className="lg:col-span-7 bg-neutral-900 border border-neutral-800 rounded-xl overflow-hidden flex flex-col justify-between group hover:border-neutral-700 transition-colors">
            <div className="p-6 sm:p-8 space-y-4">
              <div className="flex items-center justify-between text-xs text-neutral-400">
                <span className="font-mono-code text-amber-400">01. Practice Area</span>
                <span>Enterprise Complexity</span>
              </div>
              <h3 className="font-display text-2xl font-bold text-neutral-50">
                Operations Management Portals & Dispatch
              </h3>
              <p className="text-sm text-neutral-300 leading-relaxed max-w-xl">
                Internal operations command centers with AI ticket categorization, dynamic staff dispatch, automated multi-step workflows, and real-time inventory synchronization.
              </p>
              
              {/* ROI Metric Highlight */}
              <div className="p-3 bg-neutral-950/80 rounded-lg border border-neutral-800 text-xs text-neutral-300 flex items-center justify-between">
                <span>Verified Impact: <strong>63% faster incident resolution</strong></span>
                <span className="font-mono-code text-amber-400">Zero dropped tasks</span>
              </div>
            </div>

            {/* Visual preview */}
            <div className="px-6 sm:px-8 pb-6">
              <div className="relative rounded-lg overflow-hidden border border-neutral-800 h-48 sm:h-56">
                <img
                  src={operationsImg}
                  alt="Operations management portal workstation interface"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-neutral-950/20 to-transparent" />
                <div className="absolute bottom-3 left-3 text-[11px] font-mono-code text-neutral-300 bg-neutral-900/80 px-2.5 py-1 rounded border border-neutral-700">
                  React 19 · TanStack · Inngest · Cloud Run
                </div>
              </div>
            </div>
          </div>

          {/* Card 2: Real-Time Voice Agents (Marquee Featured col-span-5) */}
          <div className="lg:col-span-5 bg-neutral-900 border border-neutral-800 rounded-xl overflow-hidden flex flex-col justify-between group hover:border-neutral-700 transition-colors">
            <div className="p-6 sm:p-8 space-y-4">
              <div className="flex items-center justify-between text-xs text-neutral-400">
                <span className="font-mono-code text-amber-400">02. Practice Area</span>
                <span>Sub-500ms Latency</span>
              </div>
              <h3 className="font-display text-2xl font-bold text-neutral-50">
                Real-Time Voice AI Telephony
              </h3>
              <p className="text-sm text-neutral-300 leading-relaxed">
                Autonomous voice agents for phone reception, live appointment booking, and emergency triage with natural conversational cadence and instant interruption recovery.
              </p>

              <div className="p-3 bg-neutral-950/80 rounded-lg border border-neutral-800 text-xs text-neutral-300">
                <span>Impact: <strong>94% after-hours capture</strong> with 410ms average latency</span>
              </div>
            </div>

            <div className="px-6 sm:px-8 pb-6">
              <div className="relative rounded-lg overflow-hidden border border-neutral-800 h-48 sm:h-56">
                <img
                  src={voiceImg}
                  alt="Acoustic soundwave hardware visualization"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-neutral-950/20 to-transparent" />
                <div className="absolute bottom-3 left-3 text-[11px] font-mono-code text-neutral-300 bg-neutral-900/80 px-2.5 py-1 rounded border border-neutral-700">
                  LiveKit WebRTC · Deepgram · Gemini Flash
                </div>
              </div>
            </div>
          </div>

          {/* Card 3: Custom AI Web Apps (col-span-4) */}
          <div className="lg:col-span-4 bg-neutral-900 border border-neutral-800 rounded-xl p-6 sm:p-7 space-y-4 hover:border-neutral-700 transition-colors">
            <div className="flex items-center justify-between text-xs text-neutral-400">
              <span className="font-mono-code text-amber-400">03. Web Apps</span>
              <span>Full-Stack</span>
            </div>
            <h4 className="font-display text-xl font-bold text-neutral-50">
              Custom AI Web Applications
            </h4>
            <p className="text-xs text-neutral-300 leading-relaxed">
              Bespoke SaaS products and customer portals with token-streaming LLM workflows, optimistic UI, multi-tenant auth, and type-safe database schemas.
            </p>
            <div className="pt-2 border-t border-neutral-800 space-y-1.5 text-xs text-neutral-400">
              <p className="text-amber-400 font-mono-code text-[11px]">Stack: Next.js 15 / React · Drizzle · Gemini SDK</p>
              <p>Delivery: 10-14 days to production MVP</p>
            </div>
            <button
              onClick={() => onSelectService('web-apps')}
              className="text-xs text-amber-400 hover:text-amber-300 font-medium inline-flex items-center gap-1 cursor-pointer pt-2"
            >
              <span>View Architecture Specs</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Card 4: AI-Augmented CRM Systems (col-span-4) */}
          <div className="lg:col-span-4 bg-neutral-900 border border-neutral-800 rounded-xl p-6 sm:p-7 space-y-4 hover:border-neutral-700 transition-colors">
            <div className="flex items-center justify-between text-xs text-neutral-400">
              <span className="font-mono-code text-amber-400">04. Sales & CRM</span>
              <span>Pipeline Automation</span>
            </div>
            <h4 className="font-display text-xl font-bold text-neutral-50">
              AI-Augmented CRM Systems
            </h4>
            <p className="text-xs text-neutral-300 leading-relaxed">
              Autonomous contact enrichment, meeting transcript structuring, and keyboard-first deal management grids that save reps 8+ hours of data entry every week.
            </p>
            <div className="pt-2 border-t border-neutral-800 space-y-1.5 text-xs text-neutral-400">
              <p className="text-sky-400 font-mono-code text-[11px]">Stack: TanStack Table · BullMQ · pgvector</p>
              <p>Impact: 8.5 hrs saved per rep / week</p>
            </div>
            <button
              onClick={() => onSelectService('crm')}
              className="text-xs text-amber-400 hover:text-amber-300 font-medium inline-flex items-center gap-1 cursor-pointer pt-2"
            >
              <span>View Architecture Specs</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Card 5: Intelligent Chatbots & RAG (col-span-4) */}
          <div className="lg:col-span-4 bg-neutral-900 border border-neutral-800 rounded-xl p-6 sm:p-7 space-y-4 hover:border-neutral-700 transition-colors">
            <div className="flex items-center justify-between text-xs text-neutral-400">
              <span className="font-mono-code text-amber-400">05. Support & RAG</span>
              <span>Grounded Knowledge</span>
            </div>
            <h4 className="font-display text-xl font-bold text-neutral-50">
              Grounded Enterprise Chatbots
            </h4>
            <p className="text-xs text-neutral-300 leading-relaxed">
              Zero-hallucination support assistants trained strictly on your documentation, catalogs, and policies with clickable citation links and live CRM qualification.
            </p>
            <div className="pt-2 border-t border-neutral-800 space-y-1.5 text-xs text-neutral-400">
              <p className="text-emerald-400 font-mono-code text-[11px]">Stack: SSE Stream · PostgreSQL + pgvector · Zod</p>
              <p>Impact: 71% autonomous question resolution</p>
            </div>
            <button
              onClick={() => onSelectService('chatbots')}
              className="text-xs text-amber-400 hover:text-amber-300 font-medium inline-flex items-center gap-1 cursor-pointer pt-2"
            >
              <span>View Architecture Specs</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Card 6: AI Programmatic SEO (col-span-6) */}
          <div className="lg:col-span-6 bg-neutral-900 border border-neutral-800 rounded-xl p-6 sm:p-7 space-y-4 hover:border-neutral-700 transition-colors">
            <div className="flex items-center justify-between text-xs text-neutral-400">
              <span className="font-mono-code text-amber-400">06. Search Growth</span>
              <span>Programmatic SEO</span>
            </div>
            <h4 className="font-display text-xl font-bold text-neutral-50">
              Programmatic SEO & Knowledge Graphs
            </h4>
            <p className="text-xs text-neutral-300 leading-relaxed">
              High-intent programmatic search systems generating 500+ structured URLs backed by proprietary comparison databases, Schema.org entities, and 100/100 Lighthouse performance.
            </p>
            <div className="pt-2 border-t border-neutral-800 space-y-1.5 text-xs text-neutral-400">
              <p className="text-amber-400 font-mono-code text-[11px]">Stack: Astro 5 / Next.js SSG · Schema-DTS · Cloudflare Edge</p>
              <p>Impact: +210% organic search impressions in 90 days</p>
            </div>
            <button
              onClick={() => onSelectService('seo')}
              className="text-xs text-amber-400 hover:text-amber-300 font-medium inline-flex items-center gap-1 cursor-pointer pt-2"
            >
              <span>View Architecture Specs</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Card 7: High-Converting Microsites (col-span-6) */}
          <div className="lg:col-span-6 bg-neutral-900 border border-neutral-800 rounded-xl p-6 sm:p-7 space-y-4 hover:border-neutral-700 transition-colors">
            <div className="flex items-center justify-between text-xs text-neutral-400">
              <span className="font-mono-code text-amber-400">07. Microsites</span>
              <span>Conversion Funnels</span>
            </div>
            <h4 className="font-display text-xl font-bold text-neutral-50">
              High-Converting Microsites & Calculators
            </h4>
            <p className="text-xs text-neutral-300 leading-relaxed">
              Hyper-focused campaign pages and interactive ROI calculators designed to turn cold traffic into high-intent inbound inquiries in under 48 hours.
            </p>
            <div className="pt-2 border-t border-neutral-800 space-y-1.5 text-xs text-neutral-400">
              <p className="text-purple-400 font-mono-code text-[11px]">Stack: React 19 · Tailwind v4 · Motion · Resend API</p>
              <p>Impact: 22.8% average landing conversion rate</p>
            </div>
            <button
              onClick={() => onSelectService('microsites')}
              className="text-xs text-amber-400 hover:text-amber-300 font-medium inline-flex items-center gap-1 cursor-pointer pt-2"
            >
              <span>View Architecture Specs</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>

        </div>

      </div>
    </section>
  );
};
