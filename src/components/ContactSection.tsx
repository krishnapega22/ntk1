import React, { useEffect, useState } from 'react';
import { Send, CheckCircle2, Calendar, Mail, Building, User, Phone, AlertCircle, ExternalLink, Loader2 } from 'lucide-react';
import { FocusAreaId } from '../types/agency';

const RECIPIENT_EMAIL = 'ntkcreativeai@gmail.com';

const AREA_LABELS: Record<string, string> = {
  'web-apps': 'Custom AI Web Applications',
  'crm': 'AI-Augmented CRM & Pipeline Systems',
  'operations': 'Operations Management Portals & Dispatch',
  'seo': 'Programmatic SEO Engines & Graphs',
  'microsites': 'High-Converting Microsites & Funnels',
  'voice-agents': 'Real-Time Conversational Voice AI Telephony',
  'chatbots': 'Document-Grounded Support Chatbots (RAG)',
};

interface ContactSectionProps {
  initialService?: FocusAreaId;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ initialService }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    phone: '',
    primaryArea: initialService || 'web-apps',
    timeline: 'Within 30 days',
    brief: '',
  });

  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [fallbackMailtoUrl, setFallbackMailtoUrl] = useState<string | null>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    if (initialService) {
      setFormData((prev) => ({ ...prev, primaryArea: initialService }));
    }
  }, [initialService]);

  const validate = () => {
    const errs: Record<string, string> = {};
    if (!formData.name.trim()) errs.name = 'Full name is required';
    if (!formData.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      errs.email = 'A valid work email is required';
    }
    if (!formData.company.trim()) errs.company = 'Company name is required';
    return errs;
  };

  const buildMailtoUrl = () => {
    const areaLabel = AREA_LABELS[formData.primaryArea] || formData.primaryArea;
    const subject = `[NTK Creative AI Inquiry] ${formData.company.trim()} — ${areaLabel}`;
    const body = [
      `Full Name: ${formData.name.trim()}`,
      `Work Email: ${formData.email.trim()}`,
      `Company: ${formData.company.trim()}`,
      `Phone: ${formData.phone.trim() || 'Not provided'}`,
      `Primary Focus Area: ${areaLabel}`,
      `Deployment Window: ${formData.timeline}`,
      '',
      'Project Brief:',
      formData.brief.trim() || 'Not provided',
    ].join('\n');

    return `mailto:${RECIPIENT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }

    setErrors({});
    setSubmitError(null);
    setFallbackMailtoUrl(null);
    setSubmitting(true);

    try {
      const response = await fetch('/api/inquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      const result = await response.json().catch(() => ({}));

      if (response.ok && result.ok) {
        setSubmitted(true);
      } else {
        setSubmitError(
          result.error ||
            'Automatic email delivery is unavailable right now. You can send your inquiry directly below.'
        );
        setFallbackMailtoUrl(buildMailtoUrl());
      }
    } catch {
      setSubmitError(
        'Could not reach the inquiry server. You can send your inquiry directly using your email app below.'
      );
      setFallbackMailtoUrl(buildMailtoUrl());
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-20 bg-neutral-950 border-b border-neutral-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Direct Agency Contact & Expectation Setting */}
          <div className="lg:col-span-5 space-y-6">
            <div className="flex items-center gap-2 text-xs font-semibold text-amber-400 tracking-wider uppercase">
              <span>Direct Discovery</span>
              <span aria-hidden="true">·</span>
              <span>Engineering Scoping Call</span>
            </div>

            <h2 className="font-display text-3xl sm:text-4xl font-bold text-neutral-50 tracking-tight [text-wrap:balance]">
              Let’s Architect Your Next AI Software System
            </h2>

            <p className="text-neutral-400 text-sm sm:text-base leading-relaxed">
              Schedule a 30-minute technical discovery session directly with our lead solution architect. We will evaluate your workflow, review your data structures, and present a verified implementation blueprint.
            </p>

            <div className="p-5 bg-neutral-900 border border-neutral-800 rounded-xl space-y-4 text-xs text-neutral-300">
              <h4 className="font-semibold text-neutral-100 flex items-center gap-2">
                <Calendar className="w-4 h-4 text-amber-400" />
                <span>What Happens on the Discovery Call:</span>
              </h4>
              <ul className="space-y-2.5">
                <li className="flex items-start gap-2">
                  <span className="text-amber-400 font-bold">1.</span>
                  <span><strong>Deep-Dive Architecture Audit:</strong> Review of your existing CRM, database, or manual workflow bottlenecks.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-amber-400 font-bold">2.</span>
                  <span><strong>Feasibility & Model Selection:</strong> Determining whether Gemini Flash, Voice WebRTC, or custom RAG best fits your ROI constraints.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-amber-400 font-bold">3.</span>
                  <span><strong>Exact Fixed-Cost & Timeline Proposal:</strong> Delivered within 24 business hours of the call.</span>
                </li>
              </ul>
            </div>

            <div className="space-y-2 text-xs text-neutral-400">
              <p>
                Direct Inquiries:{' '}
                <a
                  href={`mailto:${RECIPIENT_EMAIL}`}
                  className="text-neutral-200 hover:text-amber-400 transition-colors font-mono-code"
                >
                  {RECIPIENT_EMAIL}
                </a>
              </p>
              <p>Offices: <span className="text-neutral-200">San Francisco, CA · Remote Engineering Worldwide</span></p>
            </div>
          </div>

          {/* Right Column: Intake Form / Confirmed State */}
          <div className="lg:col-span-7 bg-neutral-900 border border-neutral-800 rounded-xl p-6 sm:p-8">
            {submitted ? (
              <div className="text-center py-12 space-y-4">
                <div className="w-14 h-14 bg-amber-400/10 text-amber-400 rounded-full flex items-center justify-center mx-auto border border-amber-400/30">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="font-display text-2xl font-bold text-neutral-100">
                  Discovery Request Sent
                </h3>
                <p className="text-sm text-neutral-300 max-w-md mx-auto leading-relaxed">
                  Thank you, <strong>{formData.name}</strong>. Your inquiry for <strong>{formData.company}</strong> has been sent to <span className="font-mono-code text-amber-300">{RECIPIENT_EMAIL}</span>. We will email your confirmation to <strong>{formData.email}</strong> within 4 business hours.
                </p>
                <div className="pt-4">
                  <button
                    onClick={() => {
                      setSubmitted(false);
                      setFormData({
                        name: '',
                        email: '',
                        company: '',
                        phone: '',
                        primaryArea: 'web-apps',
                        timeline: 'Within 30 days',
                        brief: '',
                      });
                    }}
                    className="px-4 py-2 text-xs font-medium text-neutral-400 hover:text-neutral-200 border border-neutral-800 rounded-md cursor-pointer"
                  >
                    Submit Another Inquiry
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="border-b border-neutral-800 pb-3">
                  <h3 className="font-display text-xl font-bold text-neutral-100">
                    Project Scoping Questionnaire
                  </h3>
                  <p className="text-xs text-neutral-400 mt-0.5">
                    No spam, no aggressive salespeople. Straight to the engineers.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  
                  {/* Name */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-neutral-300 flex items-center gap-1.5">
                      <User className="w-3.5 h-3.5 text-neutral-500" />
                      <span>Full Name *</span>
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="e.g. Alex Henderson"
                      className={`w-full bg-neutral-950 border rounded-md px-3.5 py-2 text-xs text-neutral-100 focus:outline-none focus:border-amber-400 ${
                        errors.name ? 'border-rose-500' : 'border-neutral-800'
                      }`}
                    />
                    {errors.name && <p className="text-[11px] text-rose-400">{errors.name}</p>}
                  </div>

                  {/* Email */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-neutral-300 flex items-center gap-1.5">
                      <Mail className="w-3.5 h-3.5 text-neutral-500" />
                      <span>Work Email *</span>
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="alex@company.com"
                      className={`w-full bg-neutral-950 border rounded-md px-3.5 py-2 text-xs text-neutral-100 focus:outline-none focus:border-amber-400 ${
                        errors.email ? 'border-rose-500' : 'border-neutral-800'
                      }`}
                    />
                    {errors.email && <p className="text-[11px] text-rose-400">{errors.email}</p>}
                  </div>

                  {/* Company */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-neutral-300 flex items-center gap-1.5">
                      <Building className="w-3.5 h-3.5 text-neutral-500" />
                      <span>Company Name *</span>
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.company}
                      onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                      placeholder="e.g. Acme Logistics Corp"
                      className={`w-full bg-neutral-950 border rounded-md px-3.5 py-2 text-xs text-neutral-100 focus:outline-none focus:border-amber-400 ${
                        errors.company ? 'border-rose-500' : 'border-neutral-800'
                      }`}
                    />
                    {errors.company && <p className="text-[11px] text-rose-400">{errors.company}</p>}
                  </div>

                  {/* Phone */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-neutral-300 flex items-center gap-1.5">
                      <Phone className="w-3.5 h-3.5 text-neutral-500" />
                      <span>Phone / Mobile (Optional)</span>
                    </label>
                    <input
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="+1 (555) 019-2834"
                      className="w-full bg-neutral-950 border border-neutral-800 rounded-md px-3.5 py-2 text-xs text-neutral-100 focus:outline-none focus:border-amber-400"
                    />
                  </div>

                </div>

                {/* Primary Focus Area Selection */}
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-neutral-300">
                    Primary Area of Focus:
                  </label>
                  <select
                    value={formData.primaryArea}
                    onChange={(e) => setFormData({ ...formData, primaryArea: e.target.value as FocusAreaId })}
                    className="w-full bg-neutral-950 border border-neutral-800 rounded-md px-3.5 py-2 text-xs text-neutral-100 focus:outline-none focus:border-amber-400 cursor-pointer"
                  >
                    <option value="web-apps">Custom AI Web Applications</option>
                    <option value="crm">AI-Augmented CRM & Pipeline Systems</option>
                    <option value="operations">Operations Management Portals & Dispatch</option>
                    <option value="seo">Programmatic SEO Engines & Graphs</option>
                    <option value="microsites">High-Converting Microsites & Funnels</option>
                    <option value="voice-agents">Real-Time Conversational Voice AI Telephony</option>
                    <option value="chatbots">Document-Grounded Support Chatbots (RAG)</option>
                  </select>
                </div>

                {/* Timeline Urgency */}
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-neutral-300">
                    Target Deployment Window:
                  </label>
                  <div className="grid grid-cols-3 gap-2">
                    {['Immediate (1-2 weeks)', 'Within 30 days', 'Quarterly Planning'].map((t) => (
                      <button
                        type="button"
                        key={t}
                        onClick={() => setFormData({ ...formData, timeline: t })}
                        className={`py-2 px-2 text-xs rounded border text-center transition-all cursor-pointer ${
                          formData.timeline === t
                            ? 'bg-neutral-950 border-amber-400 text-amber-300 font-semibold'
                            : 'bg-neutral-950/60 border-neutral-800 text-neutral-400 hover:text-neutral-200'
                        }`}
                      >
                        {t}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Project Brief */}
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-neutral-300">
                    Brief System Description & Goals:
                  </label>
                  <textarea
                    rows={3}
                    value={formData.brief}
                    onChange={(e) => setFormData({ ...formData, brief: e.target.value })}
                    placeholder="Describe your current bottleneck, existing database/CRM, and what success looks like in production..."
                    className="w-full bg-neutral-950 border border-neutral-800 rounded-md px-3.5 py-2 text-xs text-neutral-100 focus:outline-none focus:border-amber-400"
                  />
                </div>

                {submitError && (
                  <div className="p-4 bg-rose-950/40 border border-rose-500/40 rounded-lg space-y-3">
                    <div className="flex items-start gap-2.5 text-xs text-rose-200">
                      <AlertCircle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
                      <span>{submitError}</span>
                    </div>
                    {fallbackMailtoUrl && (
                      <a
                        href={fallbackMailtoUrl}
                        className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-neutral-950 bg-amber-400 hover:bg-amber-300 rounded-md transition-colors"
                      >
                        <Mail className="w-3.5 h-3.5" />
                        <span>Send via Email App to {RECIPIENT_EMAIL}</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    )}
                  </div>
                )}

                {/* Submit */}
                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full flex items-center justify-center gap-2 px-6 py-3.5 text-xs font-semibold text-neutral-950 bg-amber-400 hover:bg-amber-300 disabled:opacity-60 disabled:cursor-not-allowed rounded-md transition-all shadow-md active:scale-98 cursor-pointer"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="w-3.5 h-3.5 animate-spin" />
                      <span>Sending Inquiry...</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-3.5 h-3.5" />
                      <span>Submit Discovery Request & Secure Architecture Review</span>
                    </>
                  )}
                </button>

              </form>
            )}
          </div>

        </div>

      </div>
    </section>
  );
};
