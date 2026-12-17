import {isSupportedCountry} from 'libphonenumber-js/max';
import {findJob} from './careers';
import {isMailbox, parseInquiryPhone, nameLimit, emailLimit, phoneLimit} from './inquiry';

export const applicationLimits = {
  name: nameLimit, email: emailLimit, phone: phoneLimit, city: 90,
  company: 120, designation: 90, skills: 500, linkedin: 350, portfolio: 350, notes: 1500,
};
export const noticePeriods = ['Immediate', 'Within 15 days', '16–30 days', '31–60 days', '61–90 days', 'More than 90 days'];
const fields = ['job', 'name', 'email', 'phone', 'phoneCountry', 'city', 'level', 'total', 'relevant', 'company',
  'designation', 'currentCTC', 'expectedCTC', 'notice', 'skills', 'linkedin', 'portfolio', 'notes', 'consent'] as const;
export type ApplicationField = typeof fields[number];
export type Application = Record<ApplicationField, string>;
export type ApplicationErrors = Partial<Record<ApplicationField | 'resume', string>>;
const allowed = new Set<string>([...fields, 'website', 'resume']);

function profile(value: string, linkedin: boolean) {
  try {
    const url = new URL(value);
    return /^https?:\/\//i.test(value) && !/\s/.test(value) && !url.username && !url.password &&
      url.hostname.includes('.') && (!linkedin || (/(^|\.)linkedin\.com$/i.test(url.hostname) && url.pathname.length > 1));
  } catch { return false; }
}

export function validateApplication(form: FormData, limitMB: number): {
  errors: ApplicationErrors; data?: Application; resume?: File;
} {
  const errors: ApplicationErrors = {};
  const seen = new Set<string>();
  for (const [key, value] of form) {
    if (!allowed.has(key) || seen.has(key) || (key !== 'resume' && typeof value !== 'string')) return {errors};
    seen.add(key);
  }
  if (form.get('website')) return {errors};
  const data = {} as Application;
  for (const field of fields) {
    const raw = String(form.get(field) ?? '');
    data[field] = raw.trim();
    if (field !== 'notes' && /[\x00-\x1f\x7f]/.test(raw)) errors[field] = 'Remove line breaks or unsupported characters.';
  }
  if (!findJob(data.job)) errors.job = 'Please choose an open position.';
  if (!/\p{L}/u.test(data.name)) errors.name = 'Enter your full name.';
  if (!isMailbox(data.email)) errors.email = 'Enter a valid email address.';
  const phone = isSupportedCountry(data.phoneCountry) && parseInquiryPhone(data.phone, data.phoneCountry);
  if (!phone || phone.country !== data.phoneCountry) errors.phone = 'Enter a valid phone number for the selected country.';
  else data.phone = phone.number;
  if (!/\p{L}/u.test(data.city)) errors.city = 'Enter your current city.';
  if (data.level === 'Experienced') {
    for (const field of ['total', 'relevant'] as const) {
      if (!/^\d{1,2}(\.\d{1,2})?$/.test(data[field]) || Number(data[field]) > 80 ||
        (field === 'total' && Number(data[field]) === 0)) errors[field] = 'Enter experience in years, such as 2.5.';
    }
    if (!errors.total && !errors.relevant && Number(data.relevant) > Number(data.total)) {
      errors.relevant = 'Relevant experience cannot exceed total experience.';
    }
    if (!data.company) errors.company = 'Enter your current or most recent company.';
    if (!data.designation) errors.designation = 'Enter your current or most recent role.';
  } else if (data.level === 'Fresher') {
    data.total = data.relevant = data.company = data.designation = data.currentCTC = '';
  } else errors.level = 'Select your experience level.';
  for (const field of ['currentCTC','expectedCTC'] as const) {
    if (field === 'currentCTC' && !data[field]) continue;
    if (!/^\d{1,5}(\.\d{1,2})?$/.test(data[field]) || Number(data[field]) <= 0) {
      errors[field] = 'Enter a positive amount in ₹ lakh per year.';
    }
  }
  if (!noticePeriods.includes(data.notice)) errors.notice = 'Choose your notice period.';
  if (!/\p{L}/u.test(data.skills)) errors.skills = 'List your key skills.';
  if (data.linkedin && !profile(data.linkedin, true)) errors.linkedin = 'Enter the full URL of your LinkedIn profile.';
  if (data.portfolio && !profile(data.portfolio, false)) errors.portfolio = 'Enter a complete URL starting with https:// or http://.';
  if (/[\x00-\x08\x0b\x0c\x0e-\x1f\x7f]/.test(data.notes)) errors.notes = 'Remove unsupported characters.';
  if (data.consent !== 'yes') errors.consent = 'Confirm your consent to submit the application.';
  for (const [key, limit] of Object.entries(applicationLimits)) {
    const field = key as ApplicationField;
    if (data[field].length > limit) errors[field] = 'Use at most ' + limit + ' characters.';
  }

  const resume = form.get('resume');
  if (!resume || typeof resume === 'string' || !resume.size) {
    errors.resume = 'Attach your resume as a PDF.';
    return {errors};
  }
  if (resume.size > limitMB * 1024 * 1024) errors.resume = 'Choose a PDF up to ' + limitMB + ' MB.';
  else if (!/\.pdf$/i.test(resume.name) || !['', 'application/pdf', 'application/octet-stream'].includes(resume.type)) {
    errors.resume = 'Only PDF resumes are accepted.';
  }
  return Object.keys(errors).length ? {errors} : {errors, data, resume};
}
