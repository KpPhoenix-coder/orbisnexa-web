import {randomBytes} from 'node:crypto';
import parsePhoneNumber from 'libphonenumber-js/max';
import type {Application} from './application';
import type {Job} from './careers';
import {brandedEmail} from './inquiry-email';

export async function applicationEmail(data: Application, job: Job, pdf: Buffer) {
  const reference = 'ON-JOB-' + randomBytes(5).toString('hex').toUpperCase();
  const subject = 'OrbisNest | Job Application | ' + job.title + ' | ' + data.name + ' [' + reference + ']';
  const replyTo = 'mailto:' + encodeURIComponent(data.email).replace('%40', '@') + '?subject=' +
    encodeURIComponent('Your ' + job.title + ' application at OrbisNest [' + reference + ']');
  const rows: [string, string, string?][] = [
    ['Position', job.title], ['Name', data.name], ['Email', data.email, replyTo],
    ['Phone', parsePhoneNumber(data.phone)?.formatInternational() || data.phone, 'tel:' + data.phone],
    ['Current city', data.city], ['Experience level', data.level],
  ];
  if (data.level === 'Experienced') {
    rows.push(['Total experience', data.total + ' years'], ['Relevant experience', data.relevant + ' years'],
      ['Company', data.company], ['Designation', data.designation]);
    if (data.currentCTC) rows.push(['Current CTC', '₹' + data.currentCTC + ' lakh per year']);
  }
  rows.push(['Expected CTC', '₹' + data.expectedCTC + ' lakh per year'], ['Notice period', data.notice]);
  if (data.linkedin) rows.push(['LinkedIn', data.linkedin, data.linkedin]);
  if (data.portfolio) rows.push(['Portfolio / GitHub', data.portfolio, data.portfolio]);
  if (data.notes) rows.push(['Additional information', data.notes]);
  rows.push(['Consent', 'Agreed to recruitment processing'], ['Resume', reference + '.pdf (attached)']);
  const body = await brandedEmail({
    subject, reference, email: data.email, replyTo, rows, application: true,
    title: 'New job application', caption: 'OrbisNest Careers', details: 'Key skills', message: data.skills,
  });
  return {
    reference,
    message: {...body, attachments: [{filename: reference + '.pdf', content: pdf, contentType: 'application/pdf'}]},
  };
}
