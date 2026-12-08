const INQUIRY_RECIPIENT = (process.env.INQUIRY_TO_EMAIL || 'ntkcreativeai@gmail.com').trim();
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const FOCUS_AREA_LABELS: Record<string, string> = {
  'web-apps': 'Custom AI Web Applications',
  'crm': 'AI-Augmented CRM & Pipeline Systems',
  'operations': 'Operations Management Portals & Dispatch',
  'seo': 'Programmatic SEO Engines & Graphs',
  'microsites': 'High-Converting Microsites & Funnels',
  'voice-agents': 'Real-Time Conversational Voice AI Telephony',
  'chatbots': 'Document-Grounded Support Chatbots (RAG)',
};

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

function jsonResponse(payload: Record<string, unknown>, status: number): Response {
  return new Response(JSON.stringify(payload), {
    status,
    headers: { 'Content-Type': 'application/json' },
  });
}

export async function POST(request: Request): Promise<Response> {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  if (!apiKey) {
    return jsonResponse(
      {
        ok: false,
        configured: false,
        recipient: INQUIRY_RECIPIENT,
        error: 'Resend email delivery is not configured yet on the server.',
      },
      503
    );
  }

  let body: Record<string, unknown> = {};
  try {
    const rawText = await request.text();
    if (rawText.length > 32 * 1024) {
      return jsonResponse({ ok: false, error: 'Payload too large.' }, 413);
    }
    const parsed = JSON.parse(rawText);
    if (parsed && typeof parsed === 'object') {
      body = parsed as Record<string, unknown>;
    }
  } catch {
    return jsonResponse({ ok: false, error: 'Invalid request body.' }, 400);
  }

  const name = sanitizeField(body.name, 120);
  const email = sanitizeField(body.email, 200);
  const company = sanitizeField(body.company, 160);
  const phone = sanitizeField(body.phone, 40);
  const primaryArea = sanitizeField(body.primaryArea, 60) || 'web-apps';
  const timeline = sanitizeField(body.timeline, 60) || 'Within 30 days';
  const brief = sanitizeField(body.brief, 4000);

  if (!name || !email || !EMAIL_REGEX.test(email) || !company) {
    return jsonResponse(
      {
        ok: false,
        error: 'Please provide your full name, a valid work email, and company name.',
      },
      400
    );
  }

  const envFrom = process.env.RESEND_FROM_EMAIL?.trim();
  const isUnverifiableConsumerDomain = envFrom
    ? /@(gmail|yahoo|hotmail|outlook)\.com\b/i.test(envFrom)
    : false;
  const fromAddress =
    envFrom && !isUnverifiableConsumerDomain
      ? envFrom
      : 'NTK Creative AI <inquiries@ntkcreativeai.com>';
  const areaLabel = FOCUS_AREA_LABELS[primaryArea] || primaryArea;

  try {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: fromAddress,
        to: [INQUIRY_RECIPIENT],
        reply_to: email,
        subject: `[NTK Creative AI Inquiry] ${company} — ${areaLabel}`,
        text: [
          'New Project Discovery Inquiry',
          '',
          `Name: ${name}`,
          `Email: ${email}`,
          `Company: ${company}`,
          `Phone: ${phone || 'Not provided'}`,
          `Primary Focus Area: ${areaLabel}`,
          `Target Deployment Window: ${timeline}`,
          '',
          'Project Brief:',
          brief || 'Not provided',
        ].join('\n'),
        html: `
          <div style="font-family: Arial, sans-serif; color: #171717; max-width: 640px;">
            <h2 style="margin-bottom: 16px;">New NTK Creative AI Discovery Inquiry</h2>
            <table style="border-collapse: collapse; width: 100%; margin-bottom: 16px;">
              <tr><td style="padding: 6px 0; font-weight: bold; width: 180px;">Full Name</td><td style="padding: 6px 0;">${escapeHtml(name)}</td></tr>
              <tr><td style="padding: 6px 0; font-weight: bold;">Work Email</td><td style="padding: 6px 0;"><a href="mailto:${escapeHtml(email)}">${escapeHtml(email)}</a></td></tr>
              <tr><td style="padding: 6px 0; font-weight: bold;">Company</td><td style="padding: 6px 0;">${escapeHtml(company)}</td></tr>
              <tr><td style="padding: 6px 0; font-weight: bold;">Phone</td><td style="padding: 6px 0;">${escapeHtml(phone || 'Not provided')}</td></tr>
              <tr><td style="padding: 6px 0; font-weight: bold;">Primary Focus Area</td><td style="padding: 6px 0;">${escapeHtml(areaLabel)}</td></tr>
              <tr><td style="padding: 6px 0; font-weight: bold;">Deployment Window</td><td style="padding: 6px 0;">${escapeHtml(timeline)}</td></tr>
            </table>
            <div style="padding: 12px; background: #f5f5f5; border-radius: 6px;">
              <div style="font-weight: bold; margin-bottom: 6px;">Project Brief</div>
              <div style="white-space: pre-wrap;">${escapeHtml(brief || 'Not provided')}</div>
            </div>
          </div>
        `,
      }),
    });

    if (!response.ok) {
      const rawText = await response.text().catch(() => '');
      console.error('Resend API error:', response.status, rawText);
      return jsonResponse(
        {
          ok: false,
          configured: true,
          recipient: INQUIRY_RECIPIENT,
          error: 'Unable to send email automatically right now. Please use the direct email option below.',
        },
        502
      );
    }

    return jsonResponse(
      {
        ok: true,
        delivered: true,
        recipient: INQUIRY_RECIPIENT,
      },
      200
    );
  } catch (err) {
    console.error('Failed to send inquiry email via Resend:', err);
    return jsonResponse(
      {
        ok: false,
        configured: true,
        recipient: INQUIRY_RECIPIENT,
        error: 'Unable to send email automatically right now. Please use the direct email option below.',
      },
      502
    );
  }
}
