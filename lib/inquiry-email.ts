import {randomBytes} from 'node:crypto';
import parsePhoneNumber from 'libphonenumber-js/max';
import {hireLabel} from './hiring';
import type {Inquiry} from './inquiry';
import {absoluteUrl, companyName} from './site-config';

function escapeHtml(value: string) {
  return value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
}

// Check only the configured public asset. A missing logo must never prevent delivery.
let logoCheck: {expires: number; url?: string} | undefined;
async function headerLogo() {
  if (logoCheck && Date.now() < logoCheck.expires) return logoCheck.url;
  const src = process.env.INQUIRY_LOGO_URL?.trim() || absoluteUrl('/email-logo.png');
  if (!src) return;
  let url: string | undefined;
  try {
    const logo = new URL(src);
    if (logo.protocol !== 'https:' || logo.username || logo.password ||
        /(^|\.)localhost$|^127\.|^\[::1\]$/.test(logo.hostname)) return;
    const response = await fetch(logo.href, {
      method: 'HEAD', redirect: 'error', signal: AbortSignal.timeout(1500),
    });
    if (response.ok && /^image\/(png|jpeg|gif)\b/i.test(response.headers.get('content-type') || '')) {
      url = logo.href;
    }
  } catch {
    // Use the text wordmark while the site is offline or awaiting DNS.
  }
  logoCheck = {expires: Date.now() + 5 * 60_000, url};
  return url;
}

export async function inquiryEmail(data: Inquiry) {
  const hiring = data.service === hireLabel;
  const title = hiring ? 'New developer inquiry' : 'New project inquiry';
  const details = hiring ? 'Team requirements' : 'Project details';
  const reference = 'ON-' + randomBytes(4).toString('hex').toUpperCase();
  const subject = `OrbisNest | ${data.service} inquiry [${reference}]`;
  const replyTo = 'mailto:' + encodeURIComponent(data.email).replace('%40', '@') +
    '?subject=' + encodeURIComponent('Re: ' + subject);
  const rows: [string, string, string?][] = [
    ['Name', data.name],
    ['Work email', data.email, replyTo],
  ];
  if (data.phone) {
    rows.push(['Phone', parsePhoneNumber(data.phone)?.formatInternational() || data.phone, 'tel:' + data.phone]);
  }
  if (hiring) {
    rows.push(
      ['Role or skill', data.expertise || 'Help me choose'],
      ['Team size', data.teamSize || 'To discuss'],
      ['Engagement model', data.engagement || 'Help me choose'],
      ['Preferred start', data.preferredStart || 'Flexible'],
    );
  } else {
    rows.push(['Service', data.service], ['Engagement', data.engagement || 'Help me choose']);
  }
  return brandedEmail({
    subject, title, reference, rows, details, message: data.project,
    caption: hiring ? 'OrbisNest developer hiring form' : 'OrbisNest website contact form',
    replyTo, email: data.email,
  });
}

type Message = {
  subject: string; title: string; reference: string; caption: string;
  rows: [string, string, string?][]; details: string; message: string;
  replyTo: string; email: string; application?: boolean;
};

export async function brandedEmail({subject, title, reference, caption, rows, details, message, replyTo, email, application}: Message) {
  const received = new Date();
  const date = received.toLocaleDateString('en-GB', {
    timeZone: 'Asia/Kolkata', day: 'numeric', month: 'short', year: 'numeric',
  });
  const time = received.toLocaleTimeString('en-IN', {
    timeZone: 'Asia/Kolkata', hour: 'numeric', minute: '2-digit', hour12: true,
  }) + ' IST';

  const text = [
    companyName, title, date + ', ' + time, '',
    ...rows.map(([label, value]) => label + ': ' + value),
    '', details, message, '', 'Reply to ' + email,
    'Reference: ' + reference,
  ].join('\n');

  const logo = await headerLogo();
  const brand = logo
    ? `<img src="${escapeHtml(logo)}" width="168" height="56" alt="OrbisNest" style="display:block;width:168px;max-width:100%;height:auto;border:0;font-size:20px;font-weight:700;color:#071d49">`
    : `<strong style="font:italic 900 28px/42px 'Arial Black',Arial,sans-serif;letter-spacing:-1.4px;white-space:nowrap;color:#071d49">Orbis<span style="color:#f4511e">Nest</span></strong>`;
  const fields = rows.map(([label, value, href]) => `
    <tr>
      <th scope="row" align="left" valign="top" style="width:32%;padding:13px 10px 13px 0;border-bottom:1px solid #e5eaf2;color:#52617b;font-size:14px;line-height:21px;font-weight:400">${label}</th>
      <td valign="top" style="padding:13px 0;border-bottom:1px solid #e5eaf2;color:#0b2045;font-size:15px;line-height:21px;font-weight:600;word-break:break-word;overflow-wrap:anywhere">
        ${href ? `<a href="${escapeHtml(href)}" style="color:#154d85;text-decoration:underline;overflow-wrap:anywhere">${escapeHtml(value)}</a>` : escapeHtml(value)}
      </td>
    </tr>`).join('');

  // Tables and inline styles keep the base layout usable without media-query support.
  const html = `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width,initial-scale=1">
  <meta name="color-scheme" content="light">
  <title>${escapeHtml(subject)}</title>
  <style>
    @media only screen and (max-width:500px) {
      .outer {padding:10px 6px !important}
      .inset {padding-left:18px !important;padding-right:18px !important}
      .wordmark {width:46% !important}
      .wordmark strong {font-size:22px !important}
      .headline {font-size:24px !important;line-height:30px !important}
      .fields th,.fields td {display:block !important;width:100% !important}
      .fields th {border:0 !important;padding:12px 0 3px !important;font-size:13px !important}
      .fields td {padding:0 0 12px !important}
      .reference {font-size:11px !important;letter-spacing:0 !important}
    }
  </style>
</head>
<body style="margin:0;padding:0;background-color:#f2f5fa;color:#0b2045;font-family:Arial,Helvetica,sans-serif">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" bgcolor="#f2f5fa">
    <tr><td align="center" class="outer" style="padding:28px 12px">
      <!--[if mso]><table role="presentation" width="600" cellpadding="0" cellspacing="0"><tr><td><![endif]-->
      <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" bgcolor="#ffffff" style="max-width:600px;table-layout:fixed;border:1px solid #dce4ef;border-radius:18px;overflow:hidden;background-color:#ffffff;font-family:Arial,Helvetica,sans-serif">
        <tr><td class="inset" style="padding:14px 30px">
          <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0">
            <tr>
              <td class="wordmark" width="168">${brand}</td>
              <td align="right" style="font-size:13px;line-height:20px;color:#586982">
                <strong style="color:#152b4f">${date}</strong><br>${time}
              </td>
            </tr>
          </table>
        </td></tr>
        <tr><td class="inset" bgcolor="#0a2047" style="padding:23px 32px 24px;background-color:#0a2047;background-image:linear-gradient(110deg,#0a1b3d,#143969)">
          <div style="color:#ffae79;font-size:11px;line-height:16px;letter-spacing:1.6px;font-weight:bold">${escapeHtml(caption)}</div>
          <h1 class="headline" style="margin:6px 0 0;color:#ffffff;font-size:29px;line-height:36px;letter-spacing:-0.7px">${escapeHtml(title)}<span style="color:#ff783a">.</span></h1>
        </td></tr>
        <tr><td class="inset" style="padding:10px 32px 28px">
          <table class="fields" aria-label="${application ? 'Application' : 'Inquiry'} details" width="100%" cellspacing="0" cellpadding="0" border="0" style="table-layout:fixed;border-collapse:collapse">${fields}</table>
          <h2 style="margin:23px 0 11px;font-size:17px;line-height:22px;font-weight:700;color:#0b2045">${escapeHtml(details)}</h2>
          <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="table-layout:fixed">
            <tr><td bgcolor="#f5f8fc" style="border-left:3px solid #ff692c;border-radius:0 10px 10px 0;padding:16px 18px;color:#2e4567;font-size:15px;line-height:24px;word-break:break-word;overflow-wrap:anywhere">${escapeHtml(message).replace(/\r\n?|\n/g, '<br>')}</td></tr>
          </table>
          <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0">
            <tr>
              <td style="padding:22px 16px 0 0;font-size:13px;line-height:19px;color:#52617b">
                ${application ? `<a href="${escapeHtml(replyTo)}" style="display:inline-block;background-color:#0b2045;color:white;text-decoration:none;border-radius:25px;padding:12px 18px;font-weight:bold">Reply to candidate</a>` : 'Use <strong style="color:#19355c">Reply</strong> to respond to the visitor’s work email.'}
              </td>
              <td align="right" style="padding-top:22px;color:#63748d;font-size:12px;line-height:17px;white-space:nowrap">Reference<br><strong class="reference" style="color:#19355c;letter-spacing:.4px">${reference}</strong></td>
            </tr>
          </table>
        </td></tr>
      </table>
      <!--[if mso]></td></tr></table><![endif]-->
      <p style="margin:17px 0 0;font:12px/18px Arial,Helvetica,sans-serif;color:#63748d">${companyName}</p>
    </td></tr>
  </table>
</body>
</html>`;
  return {subject, text, html};
}
