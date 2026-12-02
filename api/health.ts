import type { IncomingMessage, ServerResponse } from 'node:http';

type VercelResponse = ServerResponse & {
  status?: (code: number) => VercelResponse;
  json?: (body: unknown) => void;
};

export default function handler(_req: IncomingMessage, res: VercelResponse): void {
  const requestedService = (
    process.env.EMAIL_SERVICE ||
    process.env.EMAIL_PROVIDER ||
    ''
  )
    .trim()
    .toLowerCase();

  const rawResendKey = (process.env.RESEND_API_KEY || '').trim();
  const rawSmtpHost = (process.env.SMTP_HOST || '').trim();
  const rawSmtpUser = (process.env.SMTP_USER || '').trim();
  const rawSmtpPass = (process.env.SMTP_PASS || '').trim();

  const looksLikeResend =
    requestedService === 'resend' ||
    Boolean(rawResendKey) ||
    rawSmtpUser.toLowerCase() === 'resend' ||
    rawSmtpHost.toLowerCase() === 'smtp.resend.com';

  const resendApiKey = rawResendKey || (looksLikeResend ? rawSmtpPass : '');

  let provider: 'resend' | 'smtp' | null = null;
  if (requestedService === 'smtp' && rawSmtpHost && rawSmtpUser && rawSmtpPass) {
    provider = 'smtp';
  } else if (looksLikeResend && resendApiKey) {
    provider = 'resend';
  } else if (rawSmtpHost && rawSmtpUser && rawSmtpPass) {
    provider = 'smtp';
  }

  const payload = {
    ok: true,
    emailConfigured: provider !== null,
    provider,
  };

  if (typeof res.status === 'function' && typeof res.json === 'function') {
    res.status(200).json(payload);
    return;
  }
  res.statusCode = 200;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.end(JSON.stringify(payload));
}
