import React, { useState } from 'react';
import { FocusAreaId } from '../types/agency';
import { Check, ArrowRight, Calculator, Sliders, Layers, Clock, ShieldCheck, Download } from 'lucide-react';

interface ProjectEstimatorProps {
  onOpenBooking: () => void;
}

export const ProjectEstimator: React.FC<ProjectEstimatorProps> = ({ onOpenBooking }) => {
  const [selectedAreas, setSelectedAreas] = useState<FocusAreaId[]>(['web-apps', 'chatbots']);
  const [scale, setScale] = useState<'startup' | 'sme' | 'enterprise'>('sme');
  const [selectedIntegrations, setSelectedIntegrations] = useState<string[]>(['PostgreSQL', 'Slack', 'CRM Sync']);
  const [timeline, setTimeline] = useState<'rush' | 'standard'>('standard');
  const [needVoice, setNeedVoice] = useState(false);

  const availableAreas: { id: FocusAreaId; name: string; baseWeeks: number }[] = [
    { id: 'web-apps', name: 'Full-Stack Web App', baseWeeks: 2 },
    { id: 'crm', name: 'CRM & Pipeline Automation', baseWeeks: 2.5 },
    { id: 'operations', name: 'Operations Portal & Dispatch', baseWeeks: 3.5 },
    { id: 'seo', name: 'Programmatic SEO Engine', baseWeeks: 1.5 },
    { id: 'microsites', name: 'High-Converting Microsite', baseWeeks: 1 },
    { id: 'voice-agents', name: 'Real-Time Voice AI Telephony', baseWeeks: 3 },
    { id: 'chatbots', name: 'Document-Grounded Chatbot (RAG)', baseWeeks: 1.5 },
  ];

  const integrationOptions = [
    'PostgreSQL / Supabase',
    'HubSpot / Salesforce Sync',
    'Slack & Teams Alerts',
    'Stripe Billing',
    'Twilio SIP Telephony',
    'Google Workspace APIs'
  ];

  const toggleArea = (id: FocusAreaId) => {
    if (selectedAreas.includes(id)) {
      if (selectedAreas.length > 1) {
        setSelectedAreas(selectedAreas.filter((item) => item !== id));
      }
    } else {
      setSelectedAreas([...selectedAreas, id]);
    }
  };

  const toggleIntegration = (name: string) => {
    if (selectedIntegrations.includes(name)) {
      setSelectedIntegrations(selectedIntegrations.filter((i) => i !== name));
    } else {
      setSelectedIntegrations([...selectedIntegrations, name]);
    }
  };

  // Calculate estimated timeline & architecture BOM
  const calculateEstimate = () => {
    let weeks = selectedAreas.reduce((sum, areaId) => {
      const match = availableAreas.find((a) => a.id === areaId);
      return sum + (match ? match.baseWeeks : 2);
    }, 0);

    // Concurrency discount (building related modules concurrently)
    if (selectedAreas.length >= 3) weeks *= 0.75;
    if (selectedAreas.length >= 5) weeks *= 0.65;

    if (scale === 'enterprise') weeks *= 1.4;
    if (timeline === 'rush') weeks *= 0.8;

    const roundedWeeks = Math.max(1.5, Math.round(weeks * 10) / 10);
    return {
      weeks: roundedWeeks,
      deliveryDays: Math.round(roundedWeeks * 7),
    };
  };

  const estimate = calculateEstimate();

  return (
    <section id="estimator" className="py-20 bg-neutral-950 border-b border-neutral-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Header */}
        <div className="max-w-3xl space-y-3">
          <div className="flex items-center gap-2 text-xs font-semibold text-amber-400 tracking-wider uppercase">
            <Sliders className="w-3.5 h-3.5" />
            <span>Interactive Scope Builder</span>
            <span aria-hidden="true">·</span>
            <span>Architecture Estimator</span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-neutral-50 tracking-tight [text-wrap:balance]">
            Configure Your AI Solution Architecture
          </h2>
          <p className="text-neutral-400 text-sm sm:text-base leading-relaxed">
            Select your desired focus areas, organizational scale, and third-party integrations to instantly receive an engineered architectural bill-of-materials and delivery timeline.
          </p>
        </div>

        {/* 2-Column Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Controls Column (col-span-7) */}
          <div className="lg:col-span-7 space-y-8 bg-neutral-900 border border-neutral-800 rounded-xl p-6 sm:p-8">
            
            {/* 1. Focus Areas Multi-Select */}
            <div className="space-y-3">
              <label className="text-xs font-semibold text-neutral-200 uppercase tracking-wider block">
                1. Select Focus Capabilities (Multi-select)
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {availableAreas.map((area) => {
                  const isChecked = selectedAreas.includes(area.id);
                  return (
                    <button
                      type="button"
                      key={area.id}
                      onClick={() => toggleArea(area.id)}
                      className={`p-3 rounded-lg border text-left text-xs transition-all flex items-center justify-between cursor-pointer ${
                        isChecked
                          ? 'bg-neutral-950 border-amber-400 text-neutral-100 font-medium ring-1 ring-amber-400/20'
                          : 'bg-neutral-950/60 border-neutral-800 text-neutral-400 hover:border-neutral-700'
                      }`}
                    >
                      <span>{area.name}</span>
                      <div className={`w-4 h-4 rounded flex items-center justify-center shrink-0 ${
                        isChecked ? 'bg-amber-400 text-neutral-950' : 'border border-neutral-700'
                      }`}>
                        {isChecked && <Check className="w-3 h-3 stroke-[3]" />}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 2. Scale Selector */}
            <div className="space-y-3">
              <label className="text-xs font-semibold text-neutral-200 uppercase tracking-wider block">
                2. Deployment & Organization Scale
              </label>
              <div className="grid grid-cols-3 gap-3">
                {[
                  { id: 'startup', label: 'Seed / Startup', desc: 'Fast MVP, Single-Tenant' },
                  { id: 'sme', label: 'Growth / Mid-Market', desc: 'Multi-Role, Dedicated DB' },
                  { id: 'enterprise', label: 'Enterprise / Scale', desc: 'Strict RBAC, Audit Log' }
                ].map((tier) => (
                  <button
                    type="button"
                    key={tier.id}
                    onClick={() => setScale(tier.id as any)}
                    className={`p-3 rounded-lg border text-left transition-all cursor-pointer ${
                      scale === tier.id
                        ? 'bg-neutral-950 border-amber-400 text-neutral-100 font-semibold'
                        : 'bg-neutral-950/60 border-neutral-800 text-neutral-400 hover:border-neutral-700'
                    }`}
                  >
                    <p className="text-xs font-semibold text-neutral-200">{tier.label}</p>
                    <p className="text-[11px] text-neutral-400 mt-0.5">{tier.desc}</p>
                  </button>
                ))}
              </div>
            </div>

            {/* 3. Essential Integrations */}
            <div className="space-y-3">
              <label className="text-xs font-semibold text-neutral-200 uppercase tracking-wider block">
                3. Third-Party Connectors & Ecosystem
              </label>
              <div className="flex flex-wrap gap-2">
                {integrationOptions.map((integ) => {
                  const active = selectedIntegrations.includes(integ);
                  return (
                    <button
                      type="button"
                      key={integ}
                      onClick={() => toggleIntegration(integ)}
                      className={`px-3 py-1.5 rounded-md text-xs transition-colors cursor-pointer ${
                        active
                          ? 'bg-neutral-800 text-amber-400 border border-amber-400/50 font-medium'
                          : 'bg-neutral-950 border border-neutral-800 text-neutral-400 hover:text-neutral-200'
                      }`}
                    >
                      {integ}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 4. Timeline Urgency */}
            <div className="space-y-3">
              <label className="text-xs font-semibold text-neutral-200 uppercase tracking-wider block">
                4. Delivery Velocity
              </label>
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setTimeline('standard')}
                  className={`flex-1 py-2 text-xs font-medium rounded-md border text-center cursor-pointer ${
                    timeline === 'standard'
                      ? 'bg-neutral-950 border-amber-400 text-amber-300 font-semibold'
                      : 'bg-neutral-950/60 border-neutral-800 text-neutral-400'
                  }`}
                >
                  Standard Sprint Velocity (2-week cadence)
                </button>
                <button
                  type="button"
                  onClick={() => setTimeline('rush')}
                  className={`flex-1 py-2 text-xs font-medium rounded-md border text-center cursor-pointer ${
                    timeline === 'rush'
                      ? 'bg-neutral-950 border-amber-400 text-amber-300 font-semibold'
                      : 'bg-neutral-950/60 border-neutral-800 text-neutral-400'
                  }`}
                >
                  Accelerated Sprint (Dedicated Pair Devs)
                </button>
              </div>
            </div>

          </div>

          {/* Architecture Estimate Summary (col-span-5) */}
          <div className="lg:col-span-5 bg-neutral-900 border border-neutral-800 rounded-xl p-6 sm:p-8 space-y-6 lg:sticky lg:top-24">
            <div className="border-b border-neutral-800 pb-4 space-y-1">
              <span className="text-xs font-mono-code text-amber-400">ENGINEERING PROPOSAL SUMMARY</span>
              <h3 className="font-display text-xl font-bold text-neutral-100">
                Generated Architecture Blueprint
              </h3>
            </div>

            {/* Key Metrics */}
            <div className="grid grid-cols-2 gap-4">
              <div className="p-3.5 bg-neutral-950 border border-neutral-800 rounded-lg">
                <p className="text-[11px] text-neutral-400 font-medium">Estimated Delivery</p>
                <p className="font-mono-code text-2xl font-bold text-neutral-100 mt-1 tabular-nums">
                  {estimate.weeks} <span className="text-sm font-normal text-neutral-400">Weeks</span>
                </p>
                <p className="text-[10px] text-amber-400 mt-0.5">~{estimate.deliveryDays} business days to production</p>
              </div>

              <div className="p-3.5 bg-neutral-950 border border-neutral-800 rounded-lg">
                <p className="text-[11px] text-neutral-400 font-medium">Scope Complexity</p>
                <p className="font-mono-code text-2xl font-bold text-neutral-100 mt-1 capitalize">
                  {selectedAreas.length <= 2 ? 'Focused' : selectedAreas.length <= 4 ? 'Multi-System' : 'Full Suite'}
                </p>
                <p className="text-[10px] text-neutral-400 mt-0.5">{selectedAreas.length} core services</p>
              </div>
            </div>

            {/* Bill of Materials (BOM) */}
            <div className="space-y-2.5 text-xs">
              <p className="font-semibold text-neutral-300 uppercase tracking-wider text-[11px]">
                Recommended Technology Stack:
              </p>
              <ul className="space-y-2 bg-neutral-950 p-4 rounded-lg border border-neutral-800/80 text-neutral-300">
                <li className="flex items-start gap-2">
                  <span className="text-amber-400 font-bold">›</span>
                  <span><strong>Core Framework:</strong> React 19 / Next.js 15 + TypeScript</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-amber-400 font-bold">›</span>
                  <span><strong>Inference Layer:</strong> @google/genai SDK (Gemini Flash & Pro)</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-amber-400 font-bold">›</span>
                  <span><strong>Database & Persistence:</strong> PostgreSQL + Drizzle ORM + pgvector</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-amber-400 font-bold">›</span>
                  <span><strong>Asynchronous Jobs:</strong> BullMQ / Inngest multi-step orchestrator</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-amber-400 font-bold">›</span>
                  <span><strong>Deployment:</strong> Containerized GCP Cloud Run + Cloudflare Edge</span>
                </li>
              </ul>
            </div>

            {/* Included Guarantees */}
            <div className="space-y-1.5 text-xs text-neutral-400">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>100% Client Codebase Ownership & IP Transfer</span>
              </div>
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Zero-Pill WCAG AA Accessible Responsive UI</span>
              </div>
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>30-Day Post-Launch Hypercare Warranty Included</span>
              </div>
            </div>

            {/* Action CTA */}
            <div className="pt-2">
              <button
                onClick={onOpenBooking}
                className="w-full flex items-center justify-center gap-2 px-5 py-3 text-xs font-semibold text-neutral-950 bg-amber-400 hover:bg-amber-300 rounded-md transition-all shadow-md active:scale-98 cursor-pointer"
              >
                <span>Book Architecture Discovery Call</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
