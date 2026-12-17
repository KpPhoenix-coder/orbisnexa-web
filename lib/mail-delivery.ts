import {createHash} from 'node:crypto';
import nodemailer from 'nodemailer';
import {isMailbox} from './inquiry';

export function mailSettings(kind: 'inquiry' | 'careers' = 'inquiry') {
  const env = process.env;
  // Keep credentials and the recipient together when using a MAIL_* configuration.
  const useMail = !env.SMTP_HOST?.trim() && !!env.MAIL_HOST?.trim();
  if (useMail && env.MAIL_MAILER && env.MAIL_MAILER !== 'smtp') return;
  const host = (useMail ? env.MAIL_HOST : env.SMTP_HOST)?.trim();
  const port = Number(useMail ? env.MAIL_PORT : env.SMTP_PORT);
  const mode = (useMail ? env.MAIL_ENCRYPTION : env.SMTP_SECURE)?.trim().toLowerCase();
  const user = (useMail ? env.MAIL_USERNAME : env.SMTP_USER)?.trim();
  const password = useMail ? env.MAIL_PASSWORD : env.SMTP_PASS;
  const pass = host === 'smtp.gmail.com' ? password?.replace(/ /g, '') : password;
  const from = (useMail ? env.MAIL_FROM_ADDRESS : env.SMTP_FROM)?.trim();
  const fromName = (useMail ? env.MAIL_FROM_NAME : env.SMTP_FROM_NAME)?.trim() || 'OrbisNest Website';
  const to = (kind === 'careers' ? env.CAREERS_TO : useMail ? env.ERROR_REPORT_EMAIL : env.INQUIRY_TO)?.trim();
  if (!host || !Number.isInteger(port) || port < 1 || port > 65535 ||
      (mode && !['true', 'false', 'ssl', 'tls', 'starttls'].includes(mode)) || !user || !pass ||
      !from || !isMailbox(from) || /[\r\n]/.test(fromName) || !to || !isMailbox(to)) return;

  const secure = mode ? mode === 'true' || mode === 'ssl' : port === 465;
  return {
    from, fromName, to,
    smtp: {
      host, port, secure, requireTLS: !secure,
      auth: {user, pass}, disableFileAccess: true, disableUrlAccess: true,
      connectionTimeout: 10000, greetingTimeout: 10000, socketTimeout: 15000,
    },
  };
}

// A bounded per-process safeguard. Use host-level rate limits across replicas.
const attempts: {key: string; expires: number}[] = [];
export function allowInquiry(email: string) {
  const now = Date.now();
  while (attempts.length && attempts[0].expires <= now) attempts.shift();
  const key = createHash('sha256').update(email.toLowerCase()).digest('hex');
  if (attempts.length >= 30 || attempts.filter(item => item.key === key).length >= 3) return false;
  attempts.push({key, expires: now + 10 * 60 * 1000});
  return true;
}


export async function deliverMail(
  settings: NonNullable<ReturnType<typeof mailSettings>>,
  replyTo: string,
  message: {subject: string; text: string; html: string; attachments?: {filename: string; content: Buffer; contentType: string}[]},
) {
  const transport = nodemailer.createTransport(settings.smtp);
  const result = await transport.sendMail({
    ...message,
    from: {name: settings.fromName, address: settings.from},
    to: settings.to,
    envelope: {from: settings.from, to: [settings.to]},
    replyTo,
  });
  return result.accepted.length === 1;
}
