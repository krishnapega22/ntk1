import React from 'react';
import { Mail } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-neutral-950 border-t border-neutral-800 text-neutral-400 text-xs py-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          
          {/* Brand Column */}
          <div className="md:col-span-5 space-y-3">
            <a 
              href="#" 
              className="font-display text-xl font-bold tracking-tight text-neutral-100 hover:text-amber-400 transition-colors inline-block"
              aria-label="NTK Creative AI Homepage"
            >
              <span>NTK Creative </span>
              <span className="text-amber-400">AI</span>
            </a>
            <p className="text-xs text-neutral-400 max-w-sm leading-relaxed">
              Systems agency and creative technology collective. We architect and deploy high-reliability full-stack AI web applications, CRM engines, operations management portals, real-time voice agents, and programmatic SEO platforms.
            </p>
            <p className="text-[11px] text-neutral-500 font-mono-code pt-1">
              San Francisco, CA · Global Remote Deployments
            </p>
            <div className="pt-1">
              <a
                href="mailto:ntkcreativeai@gmail.com"
                className="inline-flex items-center gap-1.5 text-xs text-neutral-300 hover:text-amber-400 transition-colors font-mono-code"
              >
                <Mail className="w-3.5 h-3.5 text-amber-400" />
                <span>ntkcreativeai@gmail.com</span>
              </a>
            </div>
          </div>

          {/* Navigation Mirror Column */}
          <div className="md:col-span-3 space-y-2.5">
            <p className="text-xs font-semibold text-neutral-200 uppercase tracking-wider">Practice Areas</p>
            <ul className="space-y-1.5 text-xs text-neutral-400">
              <li><a href="#capabilities" className="hover:text-amber-400 transition-colors">Operations Management Portals</a></li>
              <li><a href="#capabilities" className="hover:text-amber-400 transition-colors">Real-Time Voice AI Telephony</a></li>
              <li><a href="#capabilities" className="hover:text-amber-400 transition-colors">Full-Stack AI Web Apps</a></li>
              <li><a href="#capabilities" className="hover:text-amber-400 transition-colors">AI-Augmented CRM Systems</a></li>
              <li><a href="#capabilities" className="hover:text-amber-400 transition-colors">Grounded Support Chatbots (RAG)</a></li>
              <li><a href="#capabilities" className="hover:text-amber-400 transition-colors">Programmatic SEO Engines</a></li>
              <li><a href="#capabilities" className="hover:text-amber-400 transition-colors">High-Converting Microsites</a></li>
            </ul>
          </div>

          {/* Architecture & Playbooks Column */}
          <div className="md:col-span-4 space-y-2.5">
            <p className="text-xs font-semibold text-neutral-200 uppercase tracking-wider">Engineering Resources</p>
            <ul className="space-y-1.5 text-xs text-neutral-400">
              <li><a href="#tech-stack" className="hover:text-amber-400 transition-colors">Production Tech Stack Blueprints</a></li>
              <li><a href="#roadmap" className="hover:text-amber-400 transition-colors">4-Phase Agency Launch Roadmap</a></li>
              <li><a href="#sandboxes" className="hover:text-amber-400 transition-colors">Interactive Voice & RAG Sandboxes</a></li>
              <li><a href="#estimator" className="hover:text-amber-400 transition-colors">Interactive Scope Configurator</a></li>
              <li><a href="#case-studies" className="hover:text-amber-400 transition-colors">Client Case Studies & Benchmarks</a></li>
              <li><a href="#contact" className="hover:text-amber-400 transition-colors">Schedule Discovery Session</a></li>
            </ul>
          </div>

        </div>

        {/* Quiet Bottom Legal Notice */}
        <div className="pt-8 border-t border-neutral-800/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-neutral-500">
          <p>© {new Date().getFullYear()} NTK Creative AI. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <a href="#privacy" className="hover:text-neutral-400 transition-colors">Privacy Governance</a>
            <span aria-hidden="true">·</span>
            <a href="#terms" className="hover:text-neutral-400 transition-colors">Terms of Service</a>
            <span aria-hidden="true">·</span>
            <a href="#security" className="hover:text-neutral-400 transition-colors">Security & IP Transfer</a>
          </div>
        </div>

      </div>
    </footer>
  );
};
