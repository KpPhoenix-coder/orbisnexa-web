import type {NextApiRequest, NextApiResponse} from 'next';
import {allowInquiry, deliverMail, mailSettings} from '../../lib/mail-delivery';
import {validateInquiry} from '../../lib/inquiry';
import {inquiryEmail} from '../../lib/inquiry-email';

export const config = {api: {bodyParser: {sizeLimit: '32kb'}}};

export default async function inquiry(req: NextApiRequest, res: NextApiResponse) {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).end();
  }
  const site = req.headers['sec-fetch-site'];
  if (site && site !== 'same-origin') return res.status(403).end();
  if (req.headers['content-type']?.split(';')[0].trim().toLowerCase() !== 'application/json') {
    return res.status(415).end();
  }

  const {data, errors} = validateInquiry(req.body);
  if (!data) return res.status(400).json({ok: false, errors});
  const settings = mailSettings();
  if (!settings) return res.status(503).json({ok: false});
  if (!allowInquiry(data.email)) {
    res.setHeader('Retry-After', '600');
    return res.status(429).json({ok: false});
  }

  try {
    const delivered = await deliverMail(settings, data.email, await inquiryEmail(data));
    if (!delivered) return res.status(502).json({ok: false});
    return res.status(200).json({ok: true});
  } catch (error) {
    // Leave addresses, message content and provider responses out of logs.
    const code = (error as NodeJS.ErrnoException)?.code;
    console.error('Inquiry delivery failed', code && /^[A-Z_]+$/.test(code) ? code : 'SMTP');
    return res.status(502).json({ok: false});
  }
}
