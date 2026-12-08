import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ServicesBento } from './components/ServicesBento';
import { TechStackGuide } from './components/TechStackGuide';
import { HowToStartRoadmap } from './components/HowToStartRoadmap';
import { InteractiveSandboxes } from './components/InteractiveSandboxes';
import { ProjectEstimator } from './components/ProjectEstimator';
import { CaseStudiesSection } from './components/CaseStudiesSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { FocusAreaId } from './types/agency';

export default function App() {
  const [selectedServiceForIntake, setSelectedServiceForIntake] = useState<FocusAreaId>('web-apps');

  const scrollToContact = (areaId?: FocusAreaId) => {
    if (areaId) {
      setSelectedServiceForIntake(areaId);
    }
    const contactElem = document.getElementById('contact');
    if (contactElem) {
      contactElem.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-neutral-950 text-neutral-100 flex flex-col font-sans selection:bg-amber-400 selection:text-neutral-950">
      
      {/* Top Bar Contract compliant Navigation */}
      <Navbar 
        onOpenBooking={() => scrollToContact()}
        activeSection="home"
        setActiveSection={() => {}}
      />

      <main className="flex-1">
        {/* Hero Section */}
        <HeroSection 
          onExploreStack={() => scrollToSection('tech-stack')}
          onLaunchScope={() => scrollToSection('estimator')}
        />

        {/* 7 Practice Areas Bento Grid */}
        <ServicesBento 
          onSelectService={(id) => {
            setSelectedServiceForIntake(id);
            scrollToSection('tech-stack');
          }}
          onOpenBooking={() => scrollToContact()}
        />

        {/* Detailed Tech Stack Architectural Blueprints for all 7 focus areas */}
        <TechStackGuide 
          onOpenBooking={() => scrollToContact()}
        />

        {/* Interactive Where to Start & How to Start 4-Phase Roadmap */}
        <HowToStartRoadmap />

        {/* Working Live Prototypes: Voice Agent (410ms), Grounded RAG Chatbot, Operations Hub */}
        <InteractiveSandboxes />

        {/* Interactive Scope & Architecture Configurator */}
        <ProjectEstimator 
          onOpenBooking={() => scrollToContact()}
        />

        {/* Quantified Case Studies & Benchmarks */}
        <CaseStudiesSection />

        {/* Direct Discovery Intake Form */}
        <ContactSection 
          initialService={selectedServiceForIntake}
        />
      </main>

      {/* Quiet Compliant Footer */}
      <Footer />

    </div>
  );
}
