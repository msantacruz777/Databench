import type { IncomingMessage, ServerResponse } from 'node:http';

const DEFAULT_RECIPIENT_EMAIL = 'msantacruz@databench.co';
const MAX_BODY_BYTES = 16 * 1024;

// Best-effort per-IP rate limiting for warm serverless instances (15 requests per 15 minutes)
const RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000;
const RATE_LIMIT_MAX = 15;
const rateLimitMap = new Map<string, number[]>();

type VercelRequest = IncomingMessage & {
  body?: unknown;
  ip?: string;
};

type VercelResponse = ServerResponse & {
  status?: (code: number) => VercelResponse;
  json?: (body: unknown) => void;
};

function sendJson(res: VercelResponse, statusCode: number, payload: Record<string, unknown>): void {
  if (typeof res.status === 'function' && typeof res.json === 'function') {
    res.status(statusCode).json(payload);
    return;
  }
  res.statusCode = statusCode;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.end(JSON.stringify(payload));
}

function getClientIp(req: VercelRequest): string {
  const forwarded = req.headers['x-forwarded-for'];
  if (typeof forwarded === 'string' && forwarded.trim()) {
    return forwarded.split(',')[0].trim();
  }
  if (Array.isArray(forwarded) && forwarded[0]) {
    return forwarded[0].split(',')[0].trim();
  }
  const realIp = req.headers['x-real-ip'];
  if (typeof realIp === 'string' && realIp.trim()) {
    return realIp.trim();
  }
  return req.ip || req.socket?.remoteAddress || 'unknown';
}

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const timestamps = (rateLimitMap.get(ip) || []).filter(
    (ts) => now - ts < RATE_LIMIT_WINDOW_MS
  );
  if (timestamps.length >= RATE_LIMIT_MAX) {
    rateLimitMap.set(ip, timestamps);
    return true;
  }
  timestamps.push(now);
  rateLimitMap.set(ip, timestamps);
  return false;
}

async function parseJsonBody(req: VercelRequest): Promise<Record<string, unknown>> {
  if (req.body && typeof req.body === 'object' && !Buffer.isBuffer(req.body)) {
    return req.body as Record<string, unknown>;
  }
  if (typeof req.body === 'string') {
    const parsed = JSON.parse(req.body);
    return parsed && typeof parsed === 'object' ? (parsed as Record<string, unknown>) : {};
  }

  const chunks: Buffer[] = [];
  let totalBytes = 0;

  for await (const chunk of req) {
    const buf = Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk);
    totalBytes += buf.length;
    if (totalBytes > MAX_BODY_BYTES) {
      const err = new Error('Payload too large') as Error & { statusCode?: number };
      err.statusCode = 413;
      throw err;
    }
    chunks.push(buf);
  }

  const raw = Buffer.concat(chunks).toString('utf8').trim();
  if (!raw) return {};

  const parsed = JSON.parse(raw);
  return parsed && typeof parsed === 'object' ? (parsed as Record<string, unknown>) : {};
}

function readEnv(name: string): string {
  return (process.env[name] || '').trim().replace(/^['"]|['"]$/g, '');
}

function cleanString(value: unknown, maxLength: number): string {
  if (typeof value !== 'string') return '';
  return value.trim().slice(0, maxLength);
}

function stripHeaderBreaks(value: string): string {
  return value.replace(/[\r\n]+/g, ' ').trim();
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email);
}

interface ResolvedEmailConfig {
  provider: 'resend' | 'smtp' | null;
  resendApiKey: string;
  smtpHost: string;
  smtpPort: number;
  smtpSecure: boolean;
  smtpUser: string;
  smtpPass: string;
  fromAddress: string;
  explicitFrom: boolean;
  recipientEmail: string;
}

function getEmailConfig(): ResolvedEmailConfig {
  const requestedService = (
    readEnv('EMAIL_SERVICE') || readEnv('EMAIL_PROVIDER')
  ).toLowerCase();

  const rawResendKey = readEnv('RESEND_API_KEY') || readEnv('EMAIL_API_KEY');
  const rawSmtpHost = readEnv('SMTP_HOST');
  const rawSmtpUser = readEnv('SMTP_USER');
  const rawSmtpPass = readEnv('SMTP_PASS');

  const looksLikeResend =
    requestedService === 'resend' ||
    Boolean(rawResendKey) ||
    rawSmtpUser.toLowerCase() === 'resend' ||
    rawSmtpHost.toLowerCase() === 'smtp.resend.com';

  const resendApiKey = rawResendKey || (looksLikeResend ? rawSmtpPass : '');
  const smtpHost = rawSmtpHost || (looksLikeResend ? 'smtp.resend.com' : '');
  const smtpUser = rawSmtpUser || (looksLikeResend ? 'resend' : '');
  const smtpPass = rawSmtpPass || (looksLikeResend ? rawResendKey : '');

  const defaultPort = smtpHost === 'smtp.resend.com' ? 465 : 587;
  const smtpPort = Number(readEnv('SMTP_PORT') || defaultPort);
  const smtpSecureEnv = readEnv('SMTP_SECURE').toLowerCase();
  const smtpSecure =
    smtpSecureEnv === 'true' ||
    (smtpSecureEnv !== 'false' && smtpPort === 465);

  const explicitFromValue =
    readEnv('RESEND_FROM') || readEnv('SMTP_FROM') || readEnv('EMAIL_FROM');

  const defaultFrom = looksLikeResend
    ? 'Data Bench Discovery <discovery@databench.co>'
    : smtpUser.includes('@')
      ? `"Data Bench" <${smtpUser}>`
      : 'Data Bench Discovery <onboarding@resend.dev>';

  const fromAddress = explicitFromValue || defaultFrom;

  const recipientEmail =
    readEnv('RESEND_TO') ||
    readEnv('LEAD_RECIPIENT_EMAIL') ||
    DEFAULT_RECIPIENT_EMAIL;

  let provider: 'resend' | 'smtp' | null = null;
  if (requestedService === 'smtp' && smtpHost && smtpUser && smtpPass) {
    provider = 'smtp';
  } else if (looksLikeResend && resendApiKey) {
    provider = 'resend';
  } else if (smtpHost && smtpUser && smtpPass) {
    provider = 'smtp';
  }

  return {
    provider,
    resendApiKey,
    smtpHost,
    smtpPort,
    smtpSecure,
    smtpUser,
    smtpPass,
    fromAddress,
    explicitFrom: Boolean(explicitFromValue),
    recipientEmail,
  };
}

interface LeadEmailPayload {
  name: string;
  company: string;
  email: string;
  country: string;
  message: string;
  source: string;
}

async function sendLeadEmail(lead: LeadEmailPayload): Promise<void> {
  const safeSubjectName = stripHeaderBreaks(lead.name);
  const safeSubjectCompany = stripHeaderBreaks(lead.company);
  const safeReplyTo = stripHeaderBreaks(lead.email);

  const subject = safeSubjectCompany
    ? `New Discovery Request from ${safeSubjectName} (${safeSubjectCompany}) — Data Bench`
    : `New Discovery Request from ${safeSubjectName} — Data Bench`;

  const textBody = [
    'New Discovery Request from Data Bench',
    '-------------------------------------',
    `Name: ${lead.name}`,
    `Company: ${lead.company || 'Not provided'}`,
    `Work Email: ${lead.email}`,
    `Country: ${lead.country || 'Not provided'}`,
    `Source Path: /${lead.source}`,
    '',
    'Message:',
    lead.message,
  ].join('\n');

  const htmlBody = `
    <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; color: #10172d; max-width: 600px; margin: 0 auto; padding: 24px; border: 1px solid #dce6f1; border-radius: 12px; background-color: #ffffff;">
      <p style="font-size: 11px; letter-spacing: 0.14em; text-transform: uppercase; color: #1f9e83; font-weight: 700; margin: 0 0 8px;">
        Data Bench · Discovery Lead
      </p>
      <h2 style="font-size: 22px; color: #10172d; margin: 0 0 20px;">
        New Discovery Call Request
      </h2>
      <table style="width: 100%; border-collapse: collapse; margin-bottom: 20px; font-size: 14px;">
        <tr>
          <td style="padding: 8px 0; color: #55718f; width: 130px; font-weight: 600;">Name</td>
          <td style="padding: 8px 0; color: #10172d;">${escapeHtml(lead.name)}</td>
        </tr>
        <tr>
          <td style="padding: 8px 0; color: #55718f; font-weight: 600;">Company</td>
          <td style="padding: 8px 0; color: #10172d;">${escapeHtml(lead.company || 'Not provided')}</td>
        </tr>
        <tr>
          <td style="padding: 8px 0; color: #55718f; font-weight: 600;">Work Email</td>
          <td style="padding: 8px 0; color: #10172d;"><a href="mailto:${escapeHtml(lead.email)}" style="color: #1169ed;">${escapeHtml(lead.email)}</a></td>
        </tr>
        <tr>
          <td style="padding: 8px 0; color: #55718f; font-weight: 600;">Country</td>
          <td style="padding: 8px 0; color: #10172d;">${escapeHtml(lead.country || 'Not provided')}</td>
        </tr>
        <tr>
          <td style="padding: 8px 0; color: #55718f; font-weight: 600;">Source</td>
          <td style="padding: 8px 0; color: #10172d;">/${escapeHtml(lead.source)}</td>
        </tr>
      </table>
      <div style="padding: 16px; background-color: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px;">
        <p style="font-size: 12px; text-transform: uppercase; letter-spacing: 0.08em; color: #55718f; font-weight: 700; margin: 0 0 8px;">
          Message
        </p>
        <p style="font-size: 14px; line-height: 1.6; color: #10172d; margin: 0; white-space: pre-wrap;">${escapeHtml(lead.message)}</p>
      </div>
    </div>
  `;

  const cfg = getEmailConfig();
  const defaultSandboxFrom = 'Data Bench Discovery <onboarding@resend.dev>';

  const sendViaResend = async (fromAddress: string) => {
    return fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${cfg.resendApiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: fromAddress,
        to: [cfg.recipientEmail],
        reply_to: safeReplyTo,
        subject,
        html: htmlBody,
        text: textBody,
      }),
    });
  };

  let resendFailureMessage: string | null = null;

  if (cfg.provider === 'resend' && cfg.resendApiKey) {
    let resendRes = await sendViaResend(cfg.fromAddress);
    let errorText = resendRes.ok
      ? ''
      : await resendRes.text().catch(() => 'Unknown Resend error');

    // If custom/default databench.co sender isn't verified yet in Resend, retry with Resend's sandbox sender
    if (
      !resendRes.ok &&
      resendRes.status === 403 &&
      cfg.fromAddress !== defaultSandboxFrom &&
      errorText.toLowerCase().includes('not verified')
    ) {
      resendRes = await sendViaResend(defaultSandboxFrom);
      errorText = resendRes.ok
        ? ''
        : await resendRes.text().catch(() => 'Unknown Resend error');
    }

    if (resendRes.ok) {
      return;
    }

    resendFailureMessage = `Resend API error (${resendRes.status}): ${errorText}`;
    console.warn(resendFailureMessage);
  }

  if (cfg.smtpHost && cfg.smtpUser && cfg.smtpPass) {
    const { default: nodemailer } = await import('nodemailer');
    const transporter = nodemailer.createTransport({
      host: cfg.smtpHost,
      port: cfg.smtpPort,
      secure: cfg.smtpSecure,
      auth: {
        user: cfg.smtpUser,
        pass: cfg.smtpPass,
      },
    });

    try {
      await transporter.sendMail({
        from: cfg.fromAddress,
        to: cfg.recipientEmail,
        replyTo: safeReplyTo,
        subject,
        text: textBody,
        html: htmlBody,
      });
      return;
    } catch (smtpError) {
      const msg = smtpError instanceof Error ? smtpError.message : String(smtpError);
      if (cfg.fromAddress !== defaultSandboxFrom && msg.toLowerCase().includes('not verified')) {
        await transporter.sendMail({
          from: defaultSandboxFrom,
          to: cfg.recipientEmail,
          replyTo: safeReplyTo,
          subject,
          text: textBody,
          html: htmlBody,
        });
        return;
      }
      throw smtpError;
    }
  }

  if (resendFailureMessage) {
    const err = new Error(resendFailureMessage) as Error & {
      code?: string;
      userMessage?: string;
    };
    if (resendFailureMessage.includes('403')) {
      err.code = 'RESEND_DOMAIN_UNVERIFIED';
      err.userMessage =
        'Resend requires verifying databench.co in Resend (https://resend.com/domains) or using a verified sender for this recipient.';
    }
    throw err;
  }

  const err = new Error('Email provider not configured') as Error & { code?: string };
  err.code = 'EMAIL_NOT_CONFIGURED';
  throw err;
}

export default async function handler(req: VercelRequest, res: VercelResponse): Promise<void> {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    sendJson(res, 405, { ok: false, error: 'Method not allowed.' });
    return;
  }

  const clientIp = getClientIp(req);
  if (isRateLimited(clientIp)) {
    sendJson(res, 429, {
      ok: false,
      error: 'Too many requests. Please wait a few minutes and try again.',
    });
    return;
  }

  let body: Record<string, unknown>;
  try {
    body = await parseJsonBody(req);
  } catch (err) {
    const statusCode = (err as { statusCode?: number })?.statusCode === 413 ? 413 : 400;
    sendJson(res, statusCode, {
      ok: false,
      error: statusCode === 413 ? 'Request payload is too large.' : 'Invalid request payload.',
    });
    return;
  }

  // Silent honeypot drop for automated bots
  if (typeof body.website === 'string' && body.website.trim().length > 0) {
    sendJson(res, 200, { ok: true });
    return;
  }

  const name = cleanString(body.name, 120);
  const company = cleanString(body.company, 150);
  const email = cleanString(body.email, 180);
  const country = cleanString(body.country, 100);
  const message = cleanString(body.message, 3000);
  const source = cleanString(body.source, 40) || 'discovery';

  if (!name) {
    sendJson(res, 400, { ok: false, error: 'Please enter your name.' });
    return;
  }

  if (!email || !isValidEmail(email)) {
    sendJson(res, 400, { ok: false, error: 'Please enter a valid work email.' });
    return;
  }

  if (!message || message.length < 2) {
    sendJson(res, 400, { ok: false, error: 'Please tell us a little about your goals.' });
    return;
  }

  const cfg = getEmailConfig();
  if (!cfg.provider) {
    sendJson(res, 503, {
      ok: false,
      code: 'EMAIL_NOT_CONFIGURED',
      error:
        'Email delivery is not configured on the server yet. Please configure RESEND_API_KEY or SMTP credentials.',
    });
    return;
  }

  try {
    await sendLeadEmail({ name, company, email, country, message, source });
    sendJson(res, 200, {
      ok: true,
      message: 'Discovery request delivered.',
    });
  } catch (error) {
    console.error('Failed to send discovery lead email:', error);
    const typedErr = error as { userMessage?: string };
    sendJson(res, 502, {
      ok: false,
      error:
        typedErr?.userMessage ||
        'We could not send that just now. Please try once more.',
    });
  }
}
