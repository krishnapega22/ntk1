import React from 'react';
import { ArrowRight, Sparkles, Layers, Cpu, CheckCircle2 } from 'lucide-react';
import heroImage from '../assets/images/hero_ai_agency_hq_1791461247525.jpg';

interface HeroSectionProps {
  onExploreStack: () => void;
  onLaunchScope: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onExploreStack, onLaunchScope }) => {
  return (
    <section className="relative pt-12 pb-20 md:pt-16 md:pb-28 overflow-hidden border-b border-neutral-800">
      {/* Background ambient lighting */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-sky-500/10 blur-[130px] pointer-events-none rounded-full" />
      <div className="absolute top-10 right-1/4 w-96 h-96 bg-amber-500/10 blur-[130px] pointer-events-none rounded-full" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Proposition & Strategy */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Unboxed Metadata kicker (Zero-Pill discipline) */}
            <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-neutral-400">
              <span className="text-amber-400 font-semibold">NTK Creative AI</span>
              <span aria-hidden="true" className="text-neutral-600">·</span>
              <span>AI Solutions & Creative Technology</span>
              <span aria-hidden="true" className="text-neutral-600">·</span>
              <span>Real Business Impact</span>
            </div>

            {/* Display Headline */}
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-neutral-50 leading-[1.08] [text-wrap:balance]">
              We build intelligent software systems that run modern businesses.
            </h1>

            {/* Value Proposition Body */}
            <p className="text-base sm:text-lg text-neutral-300 leading-relaxed max-w-2xl">
              At <strong>NTK Creative AI</strong>, we engineer full-stack web applications, autonomous CRM pipelines, operations management portals, real-time voice agents, and programmatic SEO engines. Designed to convert, automate, and scale with zero technical debt.
            </p>

            {/* Primary Action Zone */}
            <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <button
                onClick={onExploreStack}
                className="flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold text-neutral-950 bg-amber-400 hover:bg-amber-300 rounded-md transition-all shadow-md active:scale-95 cursor-pointer whitespace-nowrap"
              >
                <span>Explore Tech Stack Blueprints</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                onClick={onLaunchScope}
                className="flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-medium text-neutral-200 hover:text-white bg-neutral-900 hover:bg-neutral-800 border border-neutral-700/80 rounded-md transition-colors cursor-pointer whitespace-nowrap"
              >
                <span>Configure Project Scope</span>
              </button>
            </div>

            {/* Quantitative Trust Markers (Claim adjacent) */}
            <div className="pt-6 border-t border-neutral-800/80 grid grid-cols-3 gap-6 text-left">
              <div>
                <p className="font-mono-code text-2xl font-bold text-neutral-100 tabular-nums">14 Days</p>
                <p className="text-xs text-neutral-400 mt-0.5">Average MVP Delivery</p>
              </div>
              <div>
                <p className="font-mono-code text-2xl font-bold text-neutral-100 tabular-nums">410ms</p>
                <p className="text-xs text-neutral-400 mt-0.5">Voice Latency Benchmark</p>
              </div>
              <div>
                <p className="font-mono-code text-2xl font-bold text-neutral-100 tabular-nums">100%</p>
                <p className="text-xs text-neutral-400 mt-0.5">TypeScript & Verified Schema</p>
              </div>
            </div>

          </div>

          {/* Right Column: Hero Visual Studio Workstation Presence */}
          <div className="lg:col-span-5">
            <div className="relative rounded-xl overflow-hidden border border-neutral-800 bg-neutral-900 shadow-2xl group">
              <img
                src={heroImage}
                alt="NTK Creative AI Engineering Studio and high-performance operations workstation"
                className="w-full h-[360px] sm:h-[420px] object-cover transition-transform duration-700 group-hover:scale-105"
                referrerPolicy="no-referrer"
                loading="eager"
              />
              
              {/* Subtle Gradient Scrim with Real Content Details */}
              <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-neutral-950/40 to-transparent" />
              
              <div className="absolute bottom-0 inset-x-0 p-5 space-y-2">
                <div className="flex items-center justify-between text-xs font-mono-code text-neutral-400">
                  <span className="text-amber-400 font-medium">NTK Architecture Core</span>
                  <span>React 19 · Node · Gemini SDK</span>
                </div>
                <p className="text-sm font-semibold text-neutral-100">
                  Bespoke AI Engineering for Mid-Market & High-Growth Scaleups
                </p>
                <p className="text-xs text-neutral-400 leading-relaxed">
                  Engineered with zero technical debt, modular micro-services, and deterministic LLM guardrails.
                </p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
