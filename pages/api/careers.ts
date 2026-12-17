import type {NextApiRequest, NextApiResponse} from 'next';
import {validateApplication} from '../../lib/application';
import {applicationEmail} from '../../lib/application-email';
import {findJob, resumeLimitMB} from '../../lib/careers';
import {allowInquiry, deliverMail, mailSettings} from '../../lib/mail-delivery';

export const config = {api: {bodyParser: false}};

// Keep uploads in memory, including requests sent without a Content-Length.
async function readApplication(req: NextApiRequest, contentType: string, limit: number) {
  if (Number(req.headers['content-length']) > limit) return;
  let size = 0;
  const buffers: Buffer[] = [];
  for await (const chunk of req) {
    size += chunk.length;
    if (size > limit) return;
    buffers.push(chunk);
  }
  return new Response(Buffer.concat(buffers), {headers: {'Content-Type': contentType}}).formData();
}

// Inspect the file itself before forwarding it. Never use an uploaded filename or path.
function looksLikePdf(file: Buffer) {
  const text = file.toString('latin1');
  if (!/^%PDF-(1\.[0-7]|2\.0)\s/.test(text)) return false;
  const trailer = /startxref\s+(\d{1,10})\s+%%EOF\s*$/.exec(text.slice(-1024));
  if (!trailer) return false;
  const offset = Number(trailer[1]);
  // PDFs may use a cross-reference table or a cross-reference stream.
  const index = text.slice(offset, offset + 1024);
  if (!/^xref\b/.test(index) && !/^\d{1,10}\s+\d{1,5}\s+obj\b[\s\S]*\/Type\s*\/XRef\b/.test(index)) return false;
  return /\/Type\s*\/(?:Page|ObjStm)\b/.test(text) && !/\/(?:JavaScript|JS|Launch|EmbeddedFile|Encrypt)\b/i.test(text);
}

export default async function careers(req: NextApiRequest, res: NextApiResponse) {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).end();
  }
  const site = req.headers['sec-fetch-site'];
  if (site && site !== 'same-origin') return res.status(403).end();
  const type = req.headers['content-type'] || '';
  if (!/^multipart\/form-data\s*;/i.test(type)) return res.status(415).end();
  const limit = resumeLimitMB();
  let form: FormData | undefined;
  try {
    form = await readApplication(req, type, limit * 1024 * 1024 + 65536);
  } catch {
    return res.status(400).json({ok: false});
  }
  if (!form) return res.status(413).json({ok: false});
  const {data, resume, errors} = validateApplication(form, limit);
  const job = data && findJob(data.job);
  if (!job || !data || !resume) return res.status(400).json({ok: false, errors});
  const pdf = Buffer.from(await resume.arrayBuffer());
  if (!looksLikePdf(pdf)) {
    return res.status(400).json({ok: false, errors: {resume: 'Upload a valid PDF without passwords, scripts or embedded files.'}});
  }
  const settings = mailSettings('careers');
  if (!settings) return res.status(503).json({ok: false});
  if (!allowInquiry(data.email)) {
    res.setHeader('Retry-After', '600');
    return res.status(429).json({ok: false});
  }
  try {
    const {message, reference} = await applicationEmail(data, job, pdf);
    if (await deliverMail(settings, data.email, message)) return res.status(200).json({ok: true, reference});
  } catch {
    console.error('Application delivery failed');
  }
  return res.status(502).json({ok: false});
}
