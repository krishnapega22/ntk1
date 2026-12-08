import React, { useState } from 'react';
import { CheckCircle2, Circle, ArrowRight, Download, Check, Sparkles, Compass } from 'lucide-react';
import { HOW_TO_START_ROADMAP } from '../data/techStackData';

export const HowToStartRoadmap: React.FC = () => {
  const [completedSteps, setCompletedSteps] = useState<Record<string, boolean>>({
    '0-0': true, // default first step completed for demo
  });
  const [activePhaseIndex, setActivePhaseIndex] = useState(0);
  const [showExportModal, setShowExportModal] = useState(false);
  const [copied, setCopied] = useState(false);

  const toggleStep = (stepKey: string) => {
    setCompletedSteps((prev) => ({
      ...prev,
      [stepKey]: !prev[stepKey],
    }));
  };

  const totalSteps = HOW_TO_START_ROADMAP.reduce(
    (acc, phase) => acc + phase.steps.length,
    0
  );
  const completedCount = Object.values(completedSteps).filter(Boolean).length;
  const progressPercent = Math.round((completedCount / totalSteps) * 100);

  const generateBlueprintMarkdown = () => {
    return `# AI Agency Blueprint & Execution Plan
Generated for AI Agency Operations (Web Apps, CRM, Operations, SEO, Microsites, Voice Agents, Chatbots)

## Core Recommendations
- Primary Language: TypeScript across Frontend & Backend
- Frontend: Next.js 15 / React 19 + Tailwind CSS v4
- Backend: Node.js (Express / Hono) + BullMQ queue orchestration
- AI Layer: @google/genai SDK (Gemini 2.5 Flash / Pro) + Streaming SSE
- Database: PostgreSQL (Supabase / Neon) + Drizzle ORM + pgvector
- Voice Engine: LiveKit WebRTC + Deepgram Nova-2 + Cartesia / ElevenLabs (<500ms latency)

## 4-Phase Agency Launch Milestones
${HOW_TO_START_ROADMAP.map(
  (phase) => `
### Phase ${phase.phaseNumber}: ${phase.title} (${phase.duration})
${phase.objective}
${phase.steps
  .map(
    (s) => `- [ ] ${s.title}: ${s.description}\n  Deliverables: ${s.deliverables.join(', ')}`
  )
  .join('\n')}
`
).join('\n')}

---
Created with NTK Creative AI Architecture Studio
`;
  };

  const handleCopyBlueprint = () => {
    navigator.clipboard.writeText(generateBlueprintMarkdown());
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="roadmap" className="py-20 bg-neutral-950 border-b border-neutral-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-neutral-800">
          <div className="max-w-3xl space-y-3">
            <div className="flex items-center gap-2 text-xs font-semibold text-amber-400 tracking-wider uppercase">
              <Compass className="w-3.5 h-3.5" />
              <span>Agency Playbook</span>
              <span aria-hidden="true">·</span>
              <span>Where to Start & How to Scale</span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-neutral-50 tracking-tight [text-wrap:balance]">
              Your Step-by-Step AI Agency Roadmap
            </h2>
            <p className="text-neutral-400 text-sm sm:text-base leading-relaxed">
              Don’t get stuck in tutorial hell or over-engineer 10 tools at once. Follow this battle-tested 4-phase rollout to take your agency from zero to recurring monthly retainers.
            </p>
          </div>

          {/* Readiness Tracker Card */}
          <div className="p-4 bg-neutral-900 border border-neutral-800 rounded-xl space-y-2 shrink-0 md:w-72">
            <div className="flex items-center justify-between text-xs">
              <span className="text-neutral-400 font-medium">Agency Launch Readiness</span>
              <span className="font-mono-code font-bold text-amber-400 tabular-nums">{progressPercent}%</span>
            </div>
            <div className="w-full bg-neutral-800 h-2 rounded-full overflow-hidden">
              <div 
                className="bg-amber-400 h-full transition-all duration-300"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
            <div className="flex items-center justify-between text-[11px] text-neutral-500 pt-1">
              <span>{completedCount} of {totalSteps} milestones checked</span>
              <button 
                onClick={() => setShowExportModal(true)}
                className="text-amber-400 hover:text-amber-300 underline font-medium cursor-pointer"
              >
                Export Plan
              </button>
            </div>
          </div>
        </div>

        {/* Phase Selector Tabs */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {HOW_TO_START_ROADMAP.map((phase, idx) => {
            const isActive = idx === activePhaseIndex;
            return (
              <button
                key={phase.phaseNumber}
                onClick={() => setActivePhaseIndex(idx)}
                className={`p-4 rounded-xl border text-left transition-all cursor-pointer ${
                  isActive
                    ? 'bg-neutral-900 border-amber-400/80 shadow-md ring-1 ring-amber-400/30'
                    : 'bg-neutral-950 border-neutral-800 hover:border-neutral-700 hover:bg-neutral-900/40'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-mono-code font-semibold text-amber-400">
                    Phase 0{phase.phaseNumber}
                  </span>
                  <span className="text-[11px] text-neutral-500 font-mono-code">
                    {phase.duration}
                  </span>
                </div>
                <h4 className="text-sm font-semibold text-neutral-100 line-clamp-1">
                  {phase.title}
                </h4>
                <p className="text-xs text-neutral-400 mt-1 line-clamp-2">
                  {phase.objective}
                </p>
              </button>
            );
          })}
        </div>

        {/* Active Phase Deep Breakdown */}
        {(() => {
          const currentPhase = HOW_TO_START_ROADMAP[activePhaseIndex];
          return (
            <div className="bg-neutral-900/80 border border-neutral-800 rounded-xl p-6 sm:p-8 space-y-8">
              
              <div className="border-b border-neutral-800 pb-5 space-y-1">
                <div className="flex items-center gap-2 text-xs font-mono-code text-neutral-400">
                  <span className="text-amber-400 font-semibold">Phase {currentPhase.phaseNumber}</span>
                  <span aria-hidden="true">·</span>
                  <span>{currentPhase.duration}</span>
                </div>
                <h3 className="font-display text-2xl font-bold text-neutral-50">
                  {currentPhase.title}
                </h3>
                <p className="text-sm text-neutral-300">
                  {currentPhase.subtitle}
                </p>
              </div>

              {/* Steps inside the phase */}
              <div className="space-y-6">
                {currentPhase.steps.map((step, stepIdx) => {
                  const stepKey = `${activePhaseIndex}-${stepIdx}`;
                  const isDone = Boolean(completedSteps[stepKey]);

                  return (
                    <div 
                      key={stepIdx}
                      className={`p-5 rounded-lg border transition-all ${
                        isDone 
                          ? 'bg-neutral-950/80 border-amber-400/40' 
                          : 'bg-neutral-950 border-neutral-800'
                      }`}
                    >
                      <div className="flex items-start gap-4">
                        <button
                          onClick={() => toggleStep(stepKey)}
                          className="mt-0.5 text-neutral-400 hover:text-amber-400 cursor-pointer transition-colors shrink-0"
                          title={isDone ? 'Mark as incomplete' : 'Mark as complete'}
                        >
                          {isDone ? (
                            <CheckCircle2 className="w-5 h-5 text-amber-400" />
                          ) : (
                            <Circle className="w-5 h-5 text-neutral-600" />
                          )}
                        </button>

                        <div className="space-y-3 flex-1">
                          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                            <h4 className={`text-base font-semibold ${isDone ? 'text-neutral-200 line-through decoration-amber-400/60' : 'text-neutral-100'}`}>
                              {step.title}
                            </h4>
                            <div className="flex items-center gap-1.5 flex-wrap">
                              {step.toolsToUse.map((tool, tIdx) => (
                                <span 
                                  key={tIdx} 
                                  className="text-[11px] font-mono-code text-neutral-400 bg-neutral-900 border border-neutral-800 px-2 py-0.5 rounded"
                                >
                                  {tool}
                                </span>
                              ))}
                            </div>
                          </div>

                          <p className="text-xs sm:text-sm text-neutral-300 leading-relaxed">
                            {step.description}
                          </p>

                          {/* Deliverables Checklist */}
                          <div className="pt-2 border-t border-neutral-800/80 space-y-1.5">
                            <p className="text-[11px] font-semibold text-neutral-400 uppercase tracking-wider">
                              Tangible Deliverables:
                            </p>
                            <ul className="grid grid-cols-1 md:grid-cols-2 gap-2 text-xs text-neutral-300">
                              {step.deliverables.map((deliv, dIdx) => (
                                <li key={dIdx} className="flex items-center gap-2">
                                  <span className="text-amber-400 font-bold shrink-0">✓</span>
                                  <span>{deliv}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Navigation between phases */}
              <div className="pt-4 flex items-center justify-between border-t border-neutral-800">
                <button
                  disabled={activePhaseIndex === 0}
                  onClick={() => setActivePhaseIndex((prev) => Math.max(0, prev - 1))}
                  className="px-4 py-2 text-xs font-medium text-neutral-400 hover:text-neutral-200 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
                >
                  ← Previous Phase
                </button>
                <button
                  disabled={activePhaseIndex === HOW_TO_START_ROADMAP.length - 1}
                  onClick={() => setActivePhaseIndex((prev) => Math.min(HOW_TO_START_ROADMAP.length - 1, prev + 1))}
                  className="px-4 py-2 text-xs font-semibold text-neutral-950 bg-amber-400 hover:bg-amber-300 rounded-md disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer flex items-center gap-1.5"
                >
                  <span>Next Phase</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>

            </div>
          );
        })()}

      </div>

      {/* Export Plan Modal */}
      {showExportModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <div className="bg-neutral-900 border border-neutral-800 rounded-xl max-w-2xl w-full p-6 space-y-4 shadow-2xl">
            <div className="flex items-center justify-between pb-3 border-b border-neutral-800">
              <h3 className="font-display text-lg font-bold text-neutral-100">
                Export Agency Starter Blueprint
              </h3>
              <button
                onClick={() => setShowExportModal(false)}
                className="text-neutral-400 hover:text-neutral-100 text-sm cursor-pointer"
              >
                ✕
              </button>
            </div>
            <p className="text-xs text-neutral-400">
              Copy this markdown blueprint into your Notion, Obsidian, or repository README to guide your agency development:
            </p>
            <pre className="p-3 bg-neutral-950 border border-neutral-800 rounded-md text-xs font-mono-code text-neutral-300 max-h-72 overflow-y-auto whitespace-pre-wrap">
              {generateBlueprintMarkdown()}
            </pre>
            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                onClick={() => setShowExportModal(false)}
                className="px-4 py-2 text-xs text-neutral-400 hover:text-neutral-200 cursor-pointer"
              >
                Close
              </button>
              <button
                onClick={handleCopyBlueprint}
                className="flex items-center gap-2 px-4 py-2 text-xs font-semibold text-neutral-950 bg-amber-400 hover:bg-amber-300 rounded-md cursor-pointer"
              >
                {copied ? <Check className="w-3.5 h-3.5" /> : <Download className="w-3.5 h-3.5" />}
                <span>{copied ? 'Copied to Clipboard' : 'Copy Markdown'}</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
