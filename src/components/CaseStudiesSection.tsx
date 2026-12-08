import React from 'react';
import { CASE_STUDIES } from '../data/servicesData';
import { ArrowUpRight, CheckCircle2 } from 'lucide-react';

export const CaseStudiesSection: React.FC = () => {
  return (
    <section id="case-studies" className="py-20 bg-neutral-950 border-b border-neutral-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Section Header */}
        <div className="max-w-3xl space-y-3">
          <div className="flex items-center gap-2 text-xs font-semibold text-amber-400 tracking-wider uppercase">
            <span>Verified Deployments</span>
            <span aria-hidden="true">·</span>
            <span>Quantified Impact</span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-neutral-50 tracking-tight [text-wrap:balance]">
            Proven Engineering in High-Stakes Environments
          </h2>
          <p className="text-neutral-400 text-sm sm:text-base leading-relaxed">
            Real software systems delivering measurable efficiency gains, zero data hallucinations, and high customer capture rates across logistics, financial advisory, and commercial contracting.
          </p>
        </div>

        {/* Case Studies Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {CASE_STUDIES.map((cs) => (
            <div 
              key={cs.id}
              className="bg-neutral-900 border border-neutral-800 rounded-xl p-6 flex flex-col justify-between hover:border-neutral-700 transition-colors"
            >
              <div className="space-y-5">
                
                {/* Header */}
                <div className="space-y-1">
                  <div className="flex items-center justify-between text-xs text-neutral-400">
                    <span className="font-mono-code text-amber-400">{cs.industry}</span>
                    <span>{cs.serviceCategory}</span>
                  </div>
                  <h3 className="font-display text-xl font-bold text-neutral-100">
                    {cs.clientName}
                  </h3>
                </div>

                {/* Challenge & Solution */}
                <div className="space-y-3 text-xs leading-relaxed text-neutral-300">
                  <div>
                    <strong className="text-neutral-400 block mb-0.5">The Operational Challenge:</strong>
                    <p>{cs.challenge}</p>
                  </div>
                  <div>
                    <strong className="text-neutral-400 block mb-0.5">Engineered Solution:</strong>
                    <p>{cs.solution}</p>
                  </div>
                </div>

                {/* Stack Used */}
                <div className="pt-2 border-t border-neutral-800 space-y-1.5">
                  <span className="text-[11px] font-semibold text-neutral-400 uppercase tracking-wider">
                    Verified Tech Stack:
                  </span>
                  <div className="flex flex-wrap gap-1">
                    {cs.techStackUsed.map((t, idx) => (
                      <span 
                        key={idx}
                        className="text-[10px] font-mono-code bg-neutral-950 text-neutral-300 px-2 py-0.5 rounded border border-neutral-800"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

              </div>

              {/* Quantified Outcome Metrics */}
              <div className="mt-6 pt-4 border-t border-neutral-800 grid grid-cols-3 gap-2 text-center bg-neutral-950/60 p-3 rounded-lg">
                {cs.metrics.map((m, mIdx) => (
                  <div key={mIdx}>
                    <p className="font-mono-code text-base font-bold text-amber-400 tabular-nums">
                      {m.value}
                    </p>
                    <p className="text-[10px] text-neutral-400 line-clamp-2 mt-0.5">
                      {m.label}
                    </p>
                  </div>
                ))}
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
