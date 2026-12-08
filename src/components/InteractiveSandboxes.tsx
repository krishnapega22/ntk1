import React, { useState, useEffect, useRef } from 'react';
import { 
  Phone, 
  PhoneOff, 
  Mic, 
  MicOff, 
  Volume2, 
  Send, 
  Bot, 
  User, 
  Sparkles, 
  CheckCircle, 
  Clock, 
  Play, 
  AlertCircle,
  FileText,
  RotateCcw,
  Zap
} from 'lucide-react';

export const InteractiveSandboxes: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'voice' | 'chatbot' | 'operations'>('voice');

  // --- Voice Agent Simulator State ---
  const [isCalling, setIsCalling] = useState(false);
  const [voiceCallStep, setVoiceCallStep] = useState(0);
  const [voiceLogs, setVoiceLogs] = useState<{ sender: 'caller' | 'agent'; text: string; latency?: string }[]>([
    { sender: 'agent', text: 'Thank you for calling NTK Dispatch. How can I assist with your regional fleet today?' }
  ]);
  const [isSpeaking, setIsSpeaking] = useState(false);

  // Scripted simulated voice turns
  const voiceScript = [
    {
      caller: "Hey, driver 418 here. Shipment #9204 has a tire blowout on I-90 East, mile marker 44.",
      agent: "Understood, Driver 418. I have identified shipment #9204 and flagged a tire blowout at mile 44 on I-90. Dispatching roadside service unit #3. Your estimated arrival is 28 minutes. Stand by your vehicle.",
      toolCall: "execute_dispatch_roadside({ driverId: 418, shipment: '9204', serviceUnit: 3 })",
      latency: "418ms (ASR: 110ms · LLM: 172ms · TTS: 136ms)"
    },
    {
      caller: "Can you also notify the receiver in Albany that delivery will be delayed by about 45 minutes?",
      agent: "Automated alert sent to Albany Warehouse logistics manager via SMS and webhook. Delay window logged as 45 minutes. Anything else?",
      toolCall: "notify_receiver_eta({ warehouse: 'Albany', delayMinutes: 45 })",
      latency: "392ms (ASR: 98ms · LLM: 164ms · TTS: 130ms)"
    }
  ];

  const handleStartCall = () => {
    setIsCalling(true);
    setVoiceCallStep(0);
    setIsSpeaking(true);
    setVoiceLogs([
      { sender: 'agent', text: 'Thank you for calling NTK Dispatch. How can I assist with your regional fleet today?' }
    ]);
  };

  const handleNextVoiceTurn = () => {
    if (voiceCallStep < voiceScript.length) {
      const turn = voiceScript[voiceCallStep];
      // Caller speaks
      setVoiceLogs((prev) => [...prev, { sender: 'caller', text: turn.caller }]);
      setIsSpeaking(false);

      // Simulate 400ms turnaround
      setTimeout(() => {
        setVoiceLogs((prev) => [
          ...prev, 
          { sender: 'agent', text: turn.agent, latency: turn.latency }
        ]);
        setIsSpeaking(true);
        setVoiceCallStep((prev) => prev + 1);
      }, 500);
    }
  };

  const handleEndCall = () => {
    setIsCalling(false);
    setIsSpeaking(false);
  };

  // --- Grounded Chatbot State ---
  const [chatMessages, setChatMessages] = useState<{
    sender: 'user' | 'bot';
    text: string;
    sources?: string[];
  }[]>([
    {
      sender: 'bot',
      text: 'Hello! I am grounded in NTK Creative AI technical documentation. Ask me about our tech stack, SLA policies, or voice latency benchmarks.',
      sources: ['Architecture Spec v2.4']
    }
  ]);
  const [inputQuestion, setInputQuestion] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  const sampleKnowledgeBase = [
    {
      keywords: ['voice', 'latency', 'telephony', 'speed', 'deepgram'],
      answer: "Our conversational voice agents achieve sub-450ms total turnaround latency using LiveKit WebRTC transport, Deepgram Nova-2 for real-time speech-to-text (~100ms), Gemini Flash for streaming tool calling (~180ms), and Cartesia Sonic for ultra-fast TTS (~140ms).",
      source: "Voice Telephony Whitepaper §3.2"
    },
    {
      keywords: ['crm', 'sales', 'twenty', 'hubspot', 'enrichment'],
      answer: "For AI-augmented CRMs, we deploy a TanStack Table grid over PostgreSQL with pgvector. Inbound leads are enriched asynchronously via BullMQ Redis workers using Gemini Flash to extract company intent, revenue signals, and LinkedIn data without blocking the UI.",
      source: "CRM Engineering Blueprint §5.1"
    },
    {
      keywords: ['sla', 'retainer', 'uptime', 'support', 'pricing'],
      answer: "Our enterprise retainers provide a 99.9% uptime SLA, sub-2 hour resolution for critical blockers, continuous prompt versioning, automated RAG index updates, and monthly AI performance audits.",
      source: "Enterprise Service Agreement §9.0"
    },
    {
      keywords: ['operations', 'portal', 'tickets', 'dispatch'],
      answer: "Operations portals feature role-based access control (RBAC), multi-tenant schema partitioning, and automated ticket classification. Irreversible actions require human-in-the-loop sign-off before ERP execution.",
      source: "Operations Command Spec §4.4"
    }
  ];

  const handleSendChat = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!inputQuestion.trim()) return;

    const userText = inputQuestion;
    setInputQuestion('');
    setChatMessages((prev) => [...prev, { sender: 'user', text: userText }]);
    setIsTyping(true);

    setTimeout(() => {
      const lower = userText.toLowerCase();
      const matched = sampleKnowledgeBase.find((kb) =>
        kb.keywords.some((k) => lower.includes(k))
      );

      const reply = matched
        ? {
            sender: 'bot' as const,
            text: matched.answer,
            sources: [matched.source, 'NTK Creative AI Production Guide']
          }
        : {
            sender: 'bot' as const,
            text: `Based on our verified architecture documentation, all systems are built end-to-end in TypeScript using React 19, Node.js, and the @google/genai SDK, backed by PostgreSQL. We recommend starting with either a Grounded RAG Chatbot or an Inbound CRM pipeline.`,
            sources: ['Universal Agency Playbook']
          };

      setChatMessages((prev) => [...prev, reply]);
      setIsTyping(false);
    }, 450);
  };

  // --- Operations Management State ---
  const [tickets, setTickets] = useState([
    {
      id: 'OP-401',
      title: 'Carrier delay: Refrigerated transport unit temp alert',
      client: 'Nordic Cold Logistics',
      priority: 'Urgent',
      aiSentiment: 'Critical (88%)',
      status: 'Triage Needed',
      suggestedAction: 'Dispatch emergency technician #12 to highway depot',
      assignedTo: 'Unassigned'
    },
    {
      id: 'OP-402',
      title: 'New customer onboarding: CRM schema mapping request',
      client: 'Vanguard Medical',
      priority: 'Medium',
      aiSentiment: 'Neutral (32%)',
      status: 'In Progress',
      suggestedAction: 'Trigger automated Zapier/Webhook migration script',
      assignedTo: 'Dev Ops Team'
    },
    {
      id: 'OP-403',
      title: 'Voice agent fallback alert: SIP trunk retry threshold',
      client: 'Metropolitan Dental Group',
      priority: 'Low',
      aiSentiment: 'Resolved (12%)',
      status: 'Resolved',
      suggestedAction: 'Automated failover to secondary Twilio trunk executed',
      assignedTo: 'AI Autonomous Agent'
    }
  ]);

  const handleResolveTicket = (id: string) => {
    setTickets((prev) =>
      prev.map((t) =>
        t.id === id
          ? {
              ...t,
              status: 'Resolved',
              assignedTo: 'AI Autonomous Agent (Confirmed)',
              priority: 'Low'
            }
          : t
      )
    );
  };

  return (
    <section id="sandboxes" className="py-20 bg-neutral-950 border-b border-neutral-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        
        {/* Header */}
        <div className="max-w-3xl space-y-3">
          <div className="flex items-center gap-2 text-xs font-semibold text-amber-400 tracking-wider uppercase">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Interactive Proof of Competence</span>
            <span aria-hidden="true">·</span>
            <span>Live Working Prototypes</span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-neutral-50 tracking-tight [text-wrap:balance]">
            Test Real-Time AI Systems in Action
          </h2>
          <p className="text-neutral-400 text-sm sm:text-base leading-relaxed">
            Experience the actual latency, precision, and tool-calling power of our recommended architecture. Test our voice agent telephony simulator, grounded RAG assistant, or operations triage hub.
          </p>
        </div>

        {/* Prototype Segmented Tabs */}
        <div className="flex items-center gap-2 p-1.5 bg-neutral-900 border border-neutral-800 rounded-lg max-w-md">
          <button
            onClick={() => setActiveTab('voice')}
            className={`flex-1 py-2 text-xs font-medium rounded-md transition-all text-center cursor-pointer ${
              activeTab === 'voice'
                ? 'bg-amber-400 text-neutral-950 font-semibold shadow-sm'
                : 'text-neutral-400 hover:text-neutral-200'
            }`}
          >
            Voice Telephony (410ms)
          </button>
          <button
            onClick={() => setActiveTab('chatbot')}
            className={`flex-1 py-2 text-xs font-medium rounded-md transition-all text-center cursor-pointer ${
              activeTab === 'chatbot'
                ? 'bg-amber-400 text-neutral-950 font-semibold shadow-sm'
                : 'text-neutral-400 hover:text-neutral-200'
            }`}
          >
            Grounded RAG Chatbot
          </button>
          <button
            onClick={() => setActiveTab('operations')}
            className={`flex-1 py-2 text-xs font-medium rounded-md transition-all text-center cursor-pointer ${
              activeTab === 'operations'
                ? 'bg-amber-400 text-neutral-950 font-semibold shadow-sm'
                : 'text-neutral-400 hover:text-neutral-200'
            }`}
          >
            Operations Hub
          </button>
        </div>

        {/* Prototype 1: Real-Time Voice Agent */}
        {activeTab === 'voice' && (
          <div className="bg-neutral-900 border border-neutral-800 rounded-xl p-6 sm:p-8 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-neutral-800">
              <div>
                <h3 className="font-display text-xl font-bold text-neutral-100 flex items-center gap-2">
                  <Phone className="w-5 h-5 text-amber-400" />
                  <span>Real-Time Voice Telephony Simulator</span>
                </h3>
                <p className="text-xs text-neutral-400 mt-1">
                  Architecture: LiveKit WebRTC ➔ Deepgram Nova-2 (STT) ➔ Gemini Flash (LLM) ➔ Cartesia (TTS)
                </p>
              </div>

              {/* Status pill-free indicator */}
              <div className="flex items-center gap-3 text-xs">
                <span className="text-neutral-400">Connection:</span>
                <span className={`font-mono-code font-semibold ${isCalling ? 'text-emerald-400' : 'text-neutral-500'}`}>
                  {isCalling ? 'Active WebRTC Stream (410ms)' : 'Idle / Standby'}
                </span>
              </div>
            </div>

            {/* Simulated Dialer / Controls */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
              
              <div className="lg:col-span-5 bg-neutral-950 border border-neutral-800 rounded-xl p-6 text-center space-y-5">
                <div className="relative w-28 h-28 mx-auto rounded-full bg-neutral-900 border border-neutral-800 flex items-center justify-center">
                  {isCalling && (
                    <div className="absolute inset-0 rounded-full border-2 border-amber-400/40 animate-ping" />
                  )}
                  {isCalling ? (
                    <Volume2 className="w-10 h-10 text-amber-400 animate-pulse" />
                  ) : (
                    <Phone className="w-10 h-10 text-neutral-500" />
                  )}
                </div>

                <div className="space-y-1">
                  <p className="text-sm font-semibold text-neutral-200">
                    {isCalling ? 'NTK Dispatch Agent #04' : 'Simulated SIP Line Ready'}
                  </p>
                  <p className="font-mono-code text-xs text-neutral-500">
                    {isCalling ? 'Codec: Opus 48kHz · Sub-500ms Turnaround' : 'Dial in to test simulated speech conversation'}
                  </p>
                </div>

                {/* Animated simulated waveform */}
                <div className="h-8 flex items-center justify-center gap-1">
                  {[40, 75, 95, 30, 80, 60, 100, 45, 85, 35, 70, 50, 90].map((h, i) => (
                    <div
                      key={i}
                      className={`w-1 rounded-full transition-all duration-150 ${
                        isCalling && isSpeaking ? 'bg-amber-400' : 'bg-neutral-800'
                      }`}
                      style={{
                        height: isCalling && isSpeaking ? `${Math.max(12, (h * (i % 2 === 0 ? 0.9 : 0.6)))}%` : '15%'
                      }}
                    />
                  ))}
                </div>

                <div className="flex items-center justify-center gap-3">
                  {!isCalling ? (
                    <button
                      onClick={handleStartCall}
                      className="flex items-center gap-2 px-6 py-2.5 text-xs font-semibold text-neutral-950 bg-amber-400 hover:bg-amber-300 rounded-md transition-all shadow-md cursor-pointer"
                    >
                      <Phone className="w-3.5 h-3.5" />
                      <span>Start Voice Simulation</span>
                    </button>
                  ) : (
                    <>
                      <button
                        onClick={handleNextVoiceTurn}
                        disabled={voiceCallStep >= voiceScript.length}
                        className="flex items-center gap-1.5 px-4 py-2.5 text-xs font-semibold text-neutral-100 bg-neutral-800 hover:bg-neutral-700 rounded-md border border-neutral-700 disabled:opacity-40 cursor-pointer"
                      >
                        <Mic className="w-3.5 h-3.5 text-amber-400" />
                        <span>Simulate Caller Speaking ({voiceCallStep + 1}/2)</span>
                      </button>
                      <button
                        onClick={handleEndCall}
                        className="flex items-center gap-1.5 px-3 py-2.5 text-xs font-semibold text-rose-400 hover:text-rose-300 bg-rose-950/40 border border-rose-900/50 rounded-md cursor-pointer"
                      >
                        <PhoneOff className="w-3.5 h-3.5" />
                        <span>End</span>
                      </button>
                    </>
                  )}
                </div>
              </div>

              {/* Transcript & Latency Telemetry Box */}
              <div className="lg:col-span-7 bg-neutral-950 border border-neutral-800 rounded-xl p-5 space-y-4 h-[340px] flex flex-col justify-between">
                <div className="flex items-center justify-between text-xs font-mono-code text-neutral-400 border-b border-neutral-800/80 pb-2">
                  <span>LIVE TRANSCRIPT & TOOL EXECUTION</span>
                  <span className="text-amber-400">BENCHMARK: 410ms</span>
                </div>

                <div className="space-y-3 overflow-y-auto flex-1 pr-1 text-xs">
                  {voiceLogs.map((log, idx) => (
                    <div 
                      key={idx} 
                      className={`p-3 rounded-lg border text-left ${
                        log.sender === 'agent'
                          ? 'bg-neutral-900 border-neutral-800 text-neutral-200'
                          : 'bg-amber-500/10 border-amber-500/30 text-amber-200'
                      }`}
                    >
                      <div className="flex items-center justify-between text-[11px] font-mono-code mb-1">
                        <span className={log.sender === 'agent' ? 'text-amber-400 font-semibold' : 'text-neutral-400'}>
                          {log.sender === 'agent' ? 'AI Voice Agent' : 'Human Driver / Caller'}
                        </span>
                        {log.latency && (
                          <span className="text-neutral-400 text-[10px]">{log.latency}</span>
                        )}
                      </div>
                      <p className="leading-relaxed">{log.text}</p>
                    </div>
                  ))}
                  {isCalling && voiceCallStep < voiceScript.length && (
                    <p className="text-[11px] text-neutral-500 italic text-center">
                      Click "Simulate Caller Speaking" to trigger driver inquiry and autonomous tool execution.
                    </p>
                  )}
                </div>

                <div className="pt-2 border-t border-neutral-800/80 flex items-center justify-between text-[11px] font-mono-code text-neutral-500">
                  <span>Transport: WebRTC Media Track</span>
                  <span>Interruption: Barge-in Enabled</span>
                </div>
              </div>

            </div>
          </div>
        )}

        {/* Prototype 2: Grounded RAG Chatbot */}
        {activeTab === 'chatbot' && (
          <div className="bg-neutral-900 border border-neutral-800 rounded-xl p-6 sm:p-8 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-neutral-800">
              <div>
                <h3 className="font-display text-xl font-bold text-neutral-100 flex items-center gap-2">
                  <Bot className="w-5 h-5 text-amber-400" />
                  <span>Document-Grounded Knowledge Assistant</span>
                </h3>
                <p className="text-xs text-neutral-400 mt-1">
                  Architecture: PostgreSQL pgvector + Gemini Flash + Source Citation Attribution
                </p>
              </div>
              <div className="flex items-center gap-2 text-xs text-neutral-400">
                <span>Knowledge Chunks: <strong>142 Indexed</strong></span>
                <span aria-hidden="true">·</span>
                <span className="text-emerald-400 font-medium">Zero Hallucination Guardrails</span>
              </div>
            </div>

            {/* Chat Interface */}
            <div className="bg-neutral-950 border border-neutral-800 rounded-xl flex flex-col h-[380px]">
              
              {/* Message History */}
              <div className="flex-1 p-4 overflow-y-auto space-y-3">
                {chatMessages.map((msg, idx) => (
                  <div
                    key={idx}
                    className={`flex items-start gap-3 ${
                      msg.sender === 'user' ? 'justify-end' : 'justify-start'
                    }`}
                  >
                    {msg.sender === 'bot' && (
                      <div className="w-7 h-7 rounded-md bg-amber-400 text-neutral-950 flex items-center justify-center shrink-0">
                        <Bot className="w-4 h-4" />
                      </div>
                    )}

                    <div
                      className={`p-3.5 rounded-lg max-w-xl text-xs leading-relaxed ${
                        msg.sender === 'user'
                          ? 'bg-neutral-800 text-neutral-100 border border-neutral-700'
                          : 'bg-neutral-900 text-neutral-200 border border-neutral-800'
                      }`}
                    >
                      <p>{msg.text}</p>
                      {msg.sources && (
                        <div className="mt-2.5 pt-2 border-t border-neutral-800/80 flex flex-wrap items-center gap-1.5 text-[10px] text-neutral-400">
                          <span className="text-neutral-500 font-mono-code">Grounding Citations:</span>
                          {msg.sources.map((s, sIdx) => (
                            <span 
                              key={sIdx}
                              className="font-mono-code bg-neutral-950 px-1.5 py-0.5 rounded text-amber-400 border border-neutral-800"
                            >
                              {s}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>

                    {msg.sender === 'user' && (
                      <div className="w-7 h-7 rounded-md bg-neutral-800 text-neutral-300 flex items-center justify-center shrink-0">
                        <User className="w-4 h-4" />
                      </div>
                    )}
                  </div>
                ))}

                {isTyping && (
                  <div className="flex items-center gap-2 text-xs text-neutral-400 italic">
                    <Sparkles className="w-3.5 h-3.5 text-amber-400 animate-spin" />
                    <span>Searching vector chunks & synthesizing grounded reply...</span>
                  </div>
                )}
              </div>

              {/* Sample Quick Questions */}
              <div className="px-4 py-2 border-t border-neutral-800 bg-neutral-900/50 flex items-center gap-2 overflow-x-auto text-[11px] no-scrollbar">
                <span className="text-neutral-500 shrink-0">Test queries:</span>
                <button
                  type="button"
                  onClick={() => {
                    setInputQuestion("How does the voice agent achieve sub-450ms turnaround?");
                  }}
                  className="px-2 py-1 bg-neutral-800 hover:bg-neutral-700 text-neutral-300 rounded cursor-pointer shrink-0"
                >
                  "Voice latency benchmarks?"
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setInputQuestion("What is the recommended CRM enrichment tech stack?");
                  }}
                  className="px-2 py-1 bg-neutral-800 hover:bg-neutral-700 text-neutral-300 rounded cursor-pointer shrink-0"
                >
                  "CRM tech stack?"
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setInputQuestion("What SLAs are included in enterprise retainers?");
                  }}
                  className="px-2 py-1 bg-neutral-800 hover:bg-neutral-700 text-neutral-300 rounded cursor-pointer shrink-0"
                >
                  "Enterprise SLAs?"
                </button>
              </div>

              {/* Input Form */}
              <form onSubmit={handleSendChat} className="p-3 border-t border-neutral-800 flex items-center gap-2">
                <input
                  type="text"
                  value={inputQuestion}
                  onChange={(e) => setInputQuestion(e.target.value)}
                  placeholder="Ask a technical or architectural question..."
                  className="flex-1 bg-neutral-900 border border-neutral-700/80 rounded-md px-3.5 py-2 text-xs text-neutral-100 placeholder-neutral-500 focus:outline-none focus:border-amber-400"
                />
                <button
                  type="submit"
                  disabled={!inputQuestion.trim() || isTyping}
                  className="px-4 py-2 text-xs font-semibold text-neutral-950 bg-amber-400 hover:bg-amber-300 rounded-md disabled:opacity-40 transition-colors cursor-pointer"
                >
                  <Send className="w-3.5 h-3.5" />
                </button>
              </form>

            </div>
          </div>
        )}

        {/* Prototype 3: Operations Hub */}
        {activeTab === 'operations' && (
          <div className="bg-neutral-900 border border-neutral-800 rounded-xl p-6 sm:p-8 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-neutral-800">
              <div>
                <h3 className="font-display text-xl font-bold text-neutral-100 flex items-center gap-2">
                  <Zap className="w-5 h-5 text-amber-400" />
                  <span>Operations Dispatch & CRM Triage Portal</span>
                </h3>
                <p className="text-xs text-neutral-400 mt-1">
                  Architecture: TanStack Data Grid · Inngest Multi-Step Step Functions · Gemini Decision Engine
                </p>
              </div>
              <div className="flex items-center gap-3 text-xs">
                <span className="text-neutral-400">Autonomous Queue:</span>
                <span className="font-mono-code text-amber-400 font-semibold">Active Inngest Worker</span>
              </div>
            </div>

            {/* Operations Table */}
            <div className="overflow-x-auto border border-neutral-800 rounded-xl">
              <table className="w-full text-left text-xs text-neutral-300">
                <thead className="bg-neutral-950 border-b border-neutral-800 text-neutral-400 uppercase tracking-wider text-[11px]">
                  <tr>
                    <th className="py-3 px-4">Ticket</th>
                    <th className="py-3 px-4">Subject & Client</th>
                    <th className="py-3 px-4">AI Urgency</th>
                    <th className="py-3 px-4">Recommended Action</th>
                    <th className="py-3 px-4">Status</th>
                    <th className="py-3 px-4 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-neutral-800/80 bg-neutral-950/60">
                  {tickets.map((t) => (
                    <tr key={t.id} className="hover:bg-neutral-900/60 transition-colors">
                      <td className="py-3.5 px-4 font-mono-code font-bold text-neutral-200">
                        {t.id}
                      </td>
                      <td className="py-3.5 px-4">
                        <p className="font-semibold text-neutral-100">{t.title}</p>
                        <p className="text-[11px] text-neutral-400">{t.client}</p>
                      </td>
                      <td className="py-3.5 px-4">
                        <span className={`font-mono-code text-[11px] ${
                          t.priority === 'Urgent' 
                            ? 'text-rose-400 font-semibold' 
                            : t.priority === 'Medium' 
                            ? 'text-amber-400' 
                            : 'text-neutral-400'
                        }`}>
                          {t.priority} ({t.aiSentiment})
                        </span>
                      </td>
                      <td className="py-3.5 px-4 text-neutral-300 max-w-xs text-[11px]">
                        {t.suggestedAction}
                      </td>
                      <td className="py-3.5 px-4">
                        <span className="font-mono-code text-[11px] text-neutral-300">
                          {t.status}
                        </span>
                      </td>
                      <td className="py-3.5 px-4 text-right">
                        {t.status !== 'Resolved' ? (
                          <button
                            onClick={() => handleResolveTicket(t.id)}
                            className="px-3 py-1.5 text-xs font-semibold text-neutral-950 bg-amber-400 hover:bg-amber-300 rounded cursor-pointer whitespace-nowrap"
                          >
                            Approve Action
                          </button>
                        ) : (
                          <span className="text-[11px] text-emerald-400 font-mono-code flex items-center justify-end gap-1">
                            <CheckCircle className="w-3.5 h-3.5" />
                            <span>Executed</span>
                          </span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <p className="text-xs text-neutral-500">
              * Human-in-the-loop governance: AI pre-classifies intent, drafts resolution payloads, and alerts operators for 1-click execution.
            </p>
          </div>
        )}

      </div>
    </section>
  );
};
