import 'dotenv/config';
import path from 'path';
import express, { type Request, type Response, type NextFunction } from 'express';
import nodemailer from 'nodemailer';

const LEAD_RECIPIENT_EMAIL = 'msantacruz@databench.co';
const PORT = Number(process.env.PORT || 3000);
const isProduction = process.env.NODE_ENV === 'production';

// Basic per-IP rate limiting (sliding window: 15 requests per 15 minutes)
const RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000;
const RATE_LIMIT_MAX = 15;
const rateLimitMap = new Map<string, number[]>();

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

function readEnv(name: string): string {
  return (process.env[name] || '').trim().replace(/^['"]|['"]$/g, '');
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

  const explicitFrom =
    readEnv('RESEND_FROM') || readEnv('SMTP_FROM') || readEnv('EMAIL_FROM');

  const defaultFrom = looksLikeResend
    ? 'Data Bench Discovery <discovery@databench.co>'
    : smtpUser.includes('@')
      ? `"Data Bench" <${smtpUser}>`
      : 'Data Bench Discovery <onboarding@resend.dev>';

  const fromAddress = explicitFrom || defaultFrom;
  const recipientEmail =
    readEnv('RESEND_TO') ||
    readEnv('LEAD_RECIPIENT_EMAIL') ||
    LEAD_RECIPIENT_EMAIL;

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
    recipientEmail,
  };
}

function isEmailProviderConfigured(): boolean {
  return getEmailConfig().provider !== null;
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

    // If custom sender domain isn't verified yet in Resend, retry with Resend's verified onboarding sender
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
        'Email delivery requires verifying databench.co in Resend (https://resend.com/domains) or configuring a verified SMTP server.';
    }
    throw err;
  }

  const err = new Error('Email provider not configured') as Error & { code?: string };
  err.code = 'EMAIL_NOT_CONFIGURED';
  throw err;
}

async function startServer() {
  const app = express();
  app.set('trust proxy', true);
  app.use(express.json({ limit: '16kb' }));

  app.get('/api/health', (_req: Request, res: Response) => {
    const cfg = getEmailConfig();
    res.json({
      ok: true,
      emailConfigured: cfg.provider !== null,
      provider: cfg.provider,
    });
  });

  app.post('/api/discovery-lead', async (req: Request, res: Response) => {
    const clientIp = req.ip || req.socket.remoteAddress || 'unknown';
    if (isRateLimited(clientIp)) {
      res.status(429).json({
        ok: false,
        error: 'Too many requests. Please wait a few minutes and try again.',
      });
      return;
    }

    const body = req.body && typeof req.body === 'object' ? req.body : {};

    // Silent honeypot drop for automated bots
    if (typeof body.website === 'string' && body.website.trim().length > 0) {
      res.status(200).json({ ok: true });
      return;
    }

    const name = cleanString(body.name, 120);
    const company = cleanString(body.company, 150);
    const email = cleanString(body.email, 180);
    const country = cleanString(body.country, 100);
    const message = cleanString(body.message, 3000);
    const source = cleanString(body.source, 40) || 'dicovery';

    if (!name) {
      res.status(400).json({ ok: false, error: 'Please enter your name.' });
      return;
    }

    if (!email || !isValidEmail(email)) {
      res.status(400).json({ ok: false, error: 'Please enter a valid work email.' });
      return;
    }

    if (!message || message.length < 2) {
      res.status(400).json({ ok: false, error: 'Please tell us a little about your goals.' });
      return;
    }

    if (!isEmailProviderConfigured()) {
      res.status(503).json({
        ok: false,
        code: 'EMAIL_NOT_CONFIGURED',
        error:
          'Email delivery is not configured on the server yet. Please configure RESEND_API_KEY or SMTP credentials.',
      });
      return;
    }

    try {
      await sendLeadEmail({ name, company, email, country, message, source });
      res.status(200).json({
        ok: true,
        message: 'Discovery request delivered.',
      });
    } catch (error) {
      console.error('Failed to send discovery lead email:', error);
      const typedErr = error as { userMessage?: string };
      res.status(502).json({
        ok: false,
        error:
          typedErr?.userMessage ||
          'We could not send that just now. Please try once more.',
      });
    }
  });

  if (!isProduction) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true, allowedHosts: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(process.cwd(), 'dist');
    app.use(express.static(distDir));
    app.use((req: Request, res: Response, next: NextFunction) => {
      if (req.method !== 'GET' || req.path.startsWith('/api/')) {
        next();
        return;
      }
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Fatal server startup error:', err);
  process.exit(1);
});
