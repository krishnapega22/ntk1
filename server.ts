import 'dotenv/config';
import express from 'express';
import type { Request, Response } from 'express';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT || 3000);
const INQUIRY_RECIPIENT = (process.env.INQUIRY_TO_EMAIL || 'ntkcreativeai@gmail.com').trim();
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

interface InquiryPayload {
  name: string;
  email: string;
  company: string;
  phone: string;
  primaryArea: string;
  timeline: string;
  brief: string;
}

const FOCUS_AREA_LABELS: Record<string, string> = {
  'web-apps': 'Custom AI Web Applications',
  'crm': 'AI-Augmented CRM & Pipeline Systems',
  'operations': 'Operations Management Portals & Dispatch',
  'seo': 'Programmatic SEO Engines & Graphs',
  'microsites': 'High-Converting Microsites & Funnels',
  'voice-agents': 'Real-Time Conversational Voice AI Telephony',
  'chatbots': 'Document-Grounded Support Chatbots (RAG)',
};

// Simple in-memory rate limiter (10 inquiries per 15 minutes per IP)
const rateLimitWindowMs = 15 * 60 * 1000;
const maxRequestsPerWindow = 10;
const ipRequests = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const timestamps = (ipRequests.get(ip) || []).filter((ts) => now - ts < rateLimitWindowMs);
  if (timestamps.length >= maxRequestsPerWindow) {
    ipRequests.set(ip, timestamps);
    return true;
  }
  timestamps.push(now);
  ipRequests.set(ip, timestamps);
  return false;
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function sanitizeField(value: unknown, maxLength: number): string {
  if (typeof value !== 'string') return '';
  return value.trim().slice(0, maxLength);
}

async function deliverViaResend(inquiry: InquiryPayload): Promise<void> {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  if (!apiKey) {
    throw new Error('RESEND_API_KEY not set');
  }

  const envFrom = process.env.RESEND_FROM_EMAIL?.trim();
  const isUnverifiableConsumerDomain = envFrom ? /@(gmail|yahoo|hotmail|outlook)\.com\b/i.test(envFrom) : false;
  const fromAddress =
    envFrom && !isUnverifiableConsumerDomain
      ? envFrom
      : 'NTK Creative AI <inquiries@ntkcreativeai.com>';
  const areaLabel = FOCUS_AREA_LABELS[inquiry.primaryArea] || inquiry.primaryArea;

  const response = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      from: fromAddress,
      to: [INQUIRY_RECIPIENT],
      reply_to: inquiry.email,
      subject: `[NTK Creative AI Inquiry] ${inquiry.company} — ${areaLabel}`,
      text: [
        `New Project Discovery Inquiry`,
        ``,
        `Name: ${inquiry.name}`,
        `Email: ${inquiry.email}`,
        `Company: ${inquiry.company}`,
        `Phone: ${inquiry.phone || 'Not provided'}`,
        `Primary Focus Area: ${areaLabel}`,
        `Target Deployment Window: ${inquiry.timeline}`,
        ``,
        `Project Brief:`,
        inquiry.brief || 'Not provided',
      ].join('\n'),
      html: `
        <div style="font-family: Arial, sans-serif; color: #171717; max-width: 640px;">
          <h2 style="margin-bottom: 16px;">New NTK Creative AI Discovery Inquiry</h2>
          <table style="border-collapse: collapse; width: 100%; margin-bottom: 16px;">
            <tr><td style="padding: 6px 0; font-weight: bold; width: 180px;">Full Name</td><td style="padding: 6px 0;">${escapeHtml(inquiry.name)}</td></tr>
            <tr><td style="padding: 6px 0; font-weight: bold;">Work Email</td><td style="padding: 6px 0;"><a href="mailto:${escapeHtml(inquiry.email)}">${escapeHtml(inquiry.email)}</a></td></tr>
            <tr><td style="padding: 6px 0; font-weight: bold;">Company</td><td style="padding: 6px 0;">${escapeHtml(inquiry.company)}</td></tr>
            <tr><td style="padding: 6px 0; font-weight: bold;">Phone</td><td style="padding: 6px 0;">${escapeHtml(inquiry.phone || 'Not provided')}</td></tr>
            <tr><td style="padding: 6px 0; font-weight: bold;">Primary Focus Area</td><td style="padding: 6px 0;">${escapeHtml(areaLabel)}</td></tr>
            <tr><td style="padding: 6px 0; font-weight: bold;">Deployment Window</td><td style="padding: 6px 0;">${escapeHtml(inquiry.timeline)}</td></tr>
          </table>
          <div style="padding: 12px; background: #f5f5f5; border-radius: 6px;">
            <div style="font-weight: bold; margin-bottom: 6px;">Project Brief</div>
            <div style="white-space: pre-wrap;">${escapeHtml(inquiry.brief || 'Not provided')}</div>
          </div>
        </div>
      `,
    }),
  });

  if (!response.ok) {
    const rawText = await response.text().catch(() => '');
    let parsedMessage = rawText;
    try {
      const parsed = JSON.parse(rawText) as { message?: string };
      if (parsed?.message) parsedMessage = parsed.message;
    } catch {
      // keep rawText
    }
    throw new Error(`Resend (${response.status}): ${parsedMessage}`);
  }
}

async function startServer() {
  const app = express();
  app.set('trust proxy', true);
  app.use(express.json({ limit: '32kb' }));

  app.post('/api/inquiry', async (req: Request, res: Response) => {
    const clientIp = req.ip || 'unknown';
    if (isRateLimited(clientIp)) {
      return res.status(429).json({
        ok: false,
        error: 'Too many inquiry requests. Please wait a few minutes and try again.',
      });
    }

    const body = (req.body && typeof req.body === 'object' ? req.body : {}) as Record<string, unknown>;
    const inquiry: InquiryPayload = {
      name: sanitizeField(body.name, 120),
      email: sanitizeField(body.email, 200),
      company: sanitizeField(body.company, 160),
      phone: sanitizeField(body.phone, 40),
      primaryArea: sanitizeField(body.primaryArea, 60) || 'web-apps',
      timeline: sanitizeField(body.timeline, 60) || 'Within 30 days',
      brief: sanitizeField(body.brief, 4000),
    };

    if (!inquiry.name || !inquiry.email || !EMAIL_REGEX.test(inquiry.email) || !inquiry.company) {
      return res.status(400).json({
        ok: false,
        error: 'Please provide your full name, a valid work email, and company name.',
      });
    }

    if (!process.env.RESEND_API_KEY?.trim()) {
      return res.status(503).json({
        ok: false,
        configured: false,
        recipient: INQUIRY_RECIPIENT,
        error: 'Resend email delivery is not configured yet on the server.',
      });
    }

    try {
      await deliverViaResend(inquiry);
      return res.status(200).json({
        ok: true,
        delivered: true,
        recipient: INQUIRY_RECIPIENT,
      });
    } catch (err) {
      const detail = err instanceof Error ? err.message : 'Unknown error';
      console.error('Failed to send inquiry email via Resend:', detail);
      return res.status(502).json({
        ok: false,
        configured: true,
        recipient: INQUIRY_RECIPIENT,
        error: 'Unable to send email automatically right now. Please use the direct email option below.',
      });
    }
  });

  if (process.env.NODE_ENV === 'production') {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('/{*splat}', (_req: Request, res: Response) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  } else {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`NTK Creative AI server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
