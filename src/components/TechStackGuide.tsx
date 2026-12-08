import React, { useState } from 'react';
import { 
  Code2, 
  Database, 
  Cpu, 
  Server, 
  Cloud, 
  Check, 
  AlertTriangle, 
  ArrowRight, 
  ExternalLink,
  Layers,
  Sparkles,
  Terminal
} from 'lucide-react';
import { TECH_STACK_RECOMMENDATIONS } from '../data/techStackData';
import { FocusAreaId } from '../types/agency';

interface TechStackGuideProps {
  onOpenBooking: () => void;
}

export const TechStackGuide: React.FC<TechStackGuideProps> = ({ onOpenBooking }) => {
  const [selectedAreaId, setSelectedAreaId] = useState<FocusAreaId>('web-apps');

  const currentRecommendation = TECH_STACK_RECOMMENDATIONS.find(
    (item) => item.focusAreaId === selectedAreaId
  ) || TECH_STACK_RECOMMENDATIONS[0];

  return (
    <section id="tech-stack" className="py-20 bg-neutral-950 border-b border-neutral-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Section Header */}
        <div className="max-w-3xl space-y-3">
          <div className="flex items-center gap-2 text-xs font-semibold text-amber-400 tracking-wider uppercase">
            <span>Engineering Architecture</span>
            <span aria-hidden="true">·</span>
            <span>Recommended Production Stacks</span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-neutral-50 tracking-tight [text-wrap:balance]">
            Recommended Tech Stacks for All 7 AI Focus Areas
          </h2>
          <p className="text-neutral-400 text-base leading-relaxed">
            Selecting the wrong stack results in rewrite costs, latency bottlenecks, and broken client contracts. Here is the battle-tested blueprint we recommend for each domain.
          </p>
        </div>

        {/* Interactive Segmented Selector Tabs (Interactive filter control, compliant with Zero-Pill discipline) */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-2 p-1.5 bg-neutral-900 border border-neutral-800 rounded-lg no-scrollbar">
          {TECH_STACK_RECOMMENDATIONS.map((rec) => {
            const isActive = rec.focusAreaId === selectedAreaId;
            return (
              <button
                key={rec.focusAreaId}
                onClick={() => setSelectedAreaId(rec.focusAreaId)}
                className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer shrink-0 ${
                  isActive
                    ? 'bg-amber-400 text-neutral-950 font-semibold shadow-sm'
                    : 'text-neutral-400 hover:text-neutral-200 hover:bg-neutral-800/60'
                }`}
              >
                {rec.name.split(' ')[0]} {rec.name.split(' ')[1] || ''}
              </button>
            );
          })}
        </div>

        {/* Active Domain Deep-Dive Container */}
        <div className="bg-neutral-900/90 border border-neutral-800 rounded-xl p-6 sm:p-8 space-y-8">
          
          {/* Header of Active Domain */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-neutral-800">
            <div>
              <div className="flex items-center gap-3 text-xs text-neutral-400 mb-1">
                <span>Domain Focus: <strong className="text-neutral-200">{currentRecommendation.name}</strong></span>
                <span aria-hidden="true">·</span>
                <span>MVP Timeline: <strong className="text-amber-400">{currentRecommendation.timeToFirstMvp}</strong></span>
                <span aria-hidden="true">·</span>
                <span>Complexity: <strong className="text-neutral-200">{currentRecommendation.starterDifficulty}</strong></span>
              </div>
              <h3 className="font-display text-2xl font-bold text-neutral-100">
                {currentRecommendation.name}
              </h3>
              <p className="text-sm text-neutral-300 mt-1 max-w-2xl">
                {currentRecommendation.tagline}
              </p>
            </div>
            <button
              onClick={onOpenBooking}
              className="self-start md:self-auto flex items-center gap-2 px-4 py-2 text-xs font-semibold text-neutral-950 bg-amber-400 hover:bg-amber-300 rounded-md transition-colors whitespace-nowrap cursor-pointer"
            >
              <span>Build This Solution</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* 5-Pillar Architecture Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            
            {/* Frontend */}
            <div className="p-4 bg-neutral-950/80 border border-neutral-800/80 rounded-lg space-y-2.5">
              <div className="flex items-center gap-2 text-xs font-semibold text-neutral-200">
                <Code2 className="w-4 h-4 text-amber-400" />
                <span>Frontend Layer</span>
              </div>
              <ul className="space-y-1.5 text-xs text-neutral-300">
                {currentRecommendation.recommendedStack.frontend.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-1.5">
                    <span className="text-amber-400 font-bold">›</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Backend */}
            <div className="p-4 bg-neutral-950/80 border border-neutral-800/80 rounded-lg space-y-2.5">
              <div className="flex items-center gap-2 text-xs font-semibold text-neutral-200">
                <Server className="w-4 h-4 text-sky-400" />
                <span>Backend & Orchestration</span>
              </div>
              <ul className="space-y-1.5 text-xs text-neutral-300">
                {currentRecommendation.recommendedStack.backend.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-1.5">
                    <span className="text-sky-400 font-bold">›</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* AI & Models */}
            <div className="p-4 bg-neutral-950/80 border border-neutral-800/80 rounded-lg space-y-2.5">
              <div className="flex items-center gap-2 text-xs font-semibold text-neutral-200">
                <Cpu className="w-4 h-4 text-emerald-400" />
                <span>AI Models & Inference</span>
              </div>
              <ul className="space-y-1.5 text-xs text-neutral-300">
                {currentRecommendation.recommendedStack.aiAndModels.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-1.5">
                    <span className="text-emerald-400 font-bold">›</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Database & Storage */}
            <div className="p-4 bg-neutral-950/80 border border-neutral-800/80 rounded-lg space-y-2.5">
              <div className="flex items-center gap-2 text-xs font-semibold text-neutral-200">
                <Database className="w-4 h-4 text-purple-400" />
                <span>Database & Vector Store</span>
              </div>
              <ul className="space-y-1.5 text-xs text-neutral-300">
                {currentRecommendation.recommendedStack.databaseAndStorage.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-1.5">
                    <span className="text-purple-400 font-bold">›</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Infrastructure & Deployment */}
            <div className="p-4 bg-neutral-950/80 border border-neutral-800/80 rounded-lg space-y-2.5 md:col-span-2 lg:col-span-2">
              <div className="flex items-center gap-2 text-xs font-semibold text-neutral-200">
                <Cloud className="w-4 h-4 text-rose-400" />
                <span>Cloud & Deployment Infrastructure</span>
              </div>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-neutral-300">
                {currentRecommendation.recommendedStack.infrastructure.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-1.5">
                    <span className="text-rose-400 font-bold">›</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

          </div>

          {/* Architecture Dataflow Box */}
          <div className="p-4 bg-neutral-950 border border-neutral-800 rounded-lg space-y-2">
            <div className="flex items-center gap-2 text-xs font-mono-code text-neutral-400 uppercase tracking-wider">
              <Terminal className="w-3.5 h-3.5 text-amber-400" />
              <span>Production Dataflow Path</span>
            </div>
            <p className="font-mono-code text-xs text-amber-300/90 leading-relaxed bg-neutral-900/80 p-3 rounded border border-neutral-800">
              {currentRecommendation.architectureOverview}
            </p>
          </div>

          {/* Why This Stack Wins + Trade-offs */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 pt-2">
            
            {/* Why This Stack */}
            <div className="md:col-span-7 space-y-3">
              <h4 className="text-sm font-semibold text-neutral-200 flex items-center gap-2">
                <Check className="w-4 h-4 text-amber-400" />
                <span>Engineering Rationale (Why this stack wins)</span>
              </h4>
              <p className="text-xs sm:text-sm text-neutral-300 leading-relaxed">
                {currentRecommendation.whyThisStack}
              </p>

              {/* Curated Top Libraries */}
              <div className="pt-3 space-y-2">
                <p className="text-xs font-semibold text-neutral-400 uppercase tracking-wider">Core Verified Libraries:</p>
                <div className="space-y-1.5">
                  {currentRecommendation.topLibraries.map((lib, idx) => (
                    <div key={idx} className="flex items-baseline justify-between text-xs p-2 bg-neutral-950/60 rounded border border-neutral-800/60">
                      <code className="text-amber-400 font-mono-code">{lib.name}</code>
                      <span className="text-neutral-400 text-[11px] truncate max-w-xs">{lib.purpose}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Traps & Trade-offs to Avoid */}
            <div className="md:col-span-5 space-y-3 p-4 bg-amber-500/5 border border-amber-500/20 rounded-lg">
              <h4 className="text-sm font-semibold text-amber-400 flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 text-amber-400" />
                <span>Known Traps & Trade-Offs</span>
              </h4>
              <ul className="space-y-2.5 text-xs text-neutral-300 leading-relaxed">
                {currentRecommendation.tradeOffs.map((to, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="text-amber-400 font-bold shrink-0 mt-0.5">•</span>
                    <span>{to}</span>
                  </li>
                ))}
              </ul>
            </div>

          </div>

          {/* 4-Step Starter Implementation Checklist */}
          <div className="pt-4 border-t border-neutral-800 space-y-3">
            <h4 className="text-sm font-semibold text-neutral-200">
              Immediate Implementation Steps (How to start):
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {currentRecommendation.starterChecklist.map((step, idx) => (
                <div key={idx} className="p-3 bg-neutral-950/60 border border-neutral-800 rounded-md text-xs text-neutral-300 flex items-start gap-2.5">
                  <span className="font-mono-code text-amber-400 font-bold shrink-0">{idx + 1}.</span>
                  <span>{step.replace(/^Step \d+:\s*/, '')}</span>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Global Tech Stack Comparison Matrix Table */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-display text-xl font-bold text-neutral-100">
              Universal Tech Stack Quick-Reference Matrix
            </h3>
            <span className="text-xs text-neutral-500 hidden sm:inline">TypeScript End-to-End Recommended</span>
          </div>

          <div className="overflow-x-auto border border-neutral-800 rounded-xl">
            <table className="w-full text-left text-xs text-neutral-300">
              <thead className="bg-neutral-900 border-b border-neutral-800 text-neutral-400 font-semibold uppercase tracking-wider text-[11px]">
                <tr>
                  <th className="py-3 px-4">Focus Area</th>
                  <th className="py-3 px-4">Frontend</th>
                  <th className="py-3 px-4">Backend & Queues</th>
                  <th className="py-3 px-4">AI / Inference</th>
                  <th className="py-3 px-4">Database</th>
                  <th className="py-3 px-4">Time to MVP</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-800/80 bg-neutral-950">
                {TECH_STACK_RECOMMENDATIONS.map((row) => (
                  <tr 
                    key={row.focusAreaId} 
                    className="hover:bg-neutral-900/50 transition-colors cursor-pointer"
                    onClick={() => setSelectedAreaId(row.focusAreaId)}
                  >
                    <td className="py-3 px-4 font-semibold text-neutral-100 whitespace-nowrap">
                      {row.name}
                    </td>
                    <td className="py-3 px-4 text-neutral-300">
                      {row.recommendedStack.frontend[0]}
                    </td>
                    <td className="py-3 px-4 text-neutral-300">
                      {row.recommendedStack.backend[0]}
                    </td>
                    <td className="py-3 px-4 text-amber-400 font-medium">
                      {row.recommendedStack.aiAndModels[0]}
                    </td>
                    <td className="py-3 px-4 text-neutral-300">
                      {row.recommendedStack.databaseAndStorage[0]}
                    </td>
                    <td className="py-3 px-4 font-mono-code text-neutral-400 tabular-nums whitespace-nowrap">
                      {row.timeToFirstMvp}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

      </div>
    </section>
  );
};
