import parsePhoneNumber, {isSupportedCountry, type CountryCode} from 'libphonenumber-js/max';
import {services} from './content';
import {hireLabel, hiringRoles, hiringSkills} from './hiring';
import {hiringModels} from './hiring-content';

export const engagementOptions = ['Fixed Scope', 'Dedicated Team', 'Time & Material'];
export const hiringEngagements = hiringModels.map(model => model.title);
export const teamSizes = ['1 person', '2–3 people', '4–6 people', '7+ people'];
export const startWindows = ['As soon as possible', 'Within 2 weeks', 'Within a month', 'In 1–3 months', 'In 3+ months'];
export const nameLimit = 90;
export const emailLimit = 254;
export const phoneLimit = 32;
export const projectLimit = 3000;

export function isExpertise(value: string) {
  return hiringSkills.includes(value) || hiringRoles.some(role => role.title === value);
}

// Accept one plain address, never a display name, address list or additional header.
export function isMailbox(value: string) {
  const local = value.split('@')[0];
  return value.length <= emailLimit && local.length <= 64 && !local.startsWith('.') &&
    !local.endsWith('.') && !local.includes('..') &&
    /^[a-z0-9.!#$%&'*+/=?^_{|}~-]+@[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?(?:\.[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?)+$/i.test(value);
}

// Accept a complete number only. Never extract one from prose, a URL or an extension.
export function parseInquiryPhone(value: string, country?: CountryCode) {
  if (value.length > phoneLimit || /[\x00-\x1f\x7f]/.test(value)) return;
  const text = value.trim();
  if (!/^\+?(?:[\d .\u00a0\u202f-]|\(\d+\))+$/.test(text)) return;
  const number = parsePhoneNumber(text, {defaultCountry: country, extract: false});
  if (number?.country && number.isValid()) return number;
}

const fields = ['name', 'email', 'phone', 'phoneCountry', 'service', 'expertise', 'engagement', 'teamSize', 'preferredStart', 'project'] as const;
export type InquiryField = typeof fields[number];
export type Inquiry = Record<InquiryField, string>;
export type InquiryErrors = Partial<Record<InquiryField, string>>;
const allowedFields = new Set<string>([...fields, 'website']);
const serviceOptions = [...services.map(service => service.title), hireLabel, 'Other'];

export function validateInquiry(input: unknown): {data?: Inquiry; errors: InquiryErrors} {
  const errors: InquiryErrors = {};
  if (!input || typeof input !== 'object' || Array.isArray(input)) return {errors};
  const values = input as Record<string, string>;
  // Keep malformed requests and the spam trap separate from visitor-facing feedback.
  if (values.website || Object.keys(values).some(key => !allowedFields.has(key) || typeof values[key] !== 'string')) {
    return {errors};
  }
  const {name = '', email = '', service = '', expertise = '', engagement = '', teamSize = '', preferredStart = '', project = ''} = values;
  const hiring = service === hireLabel;

  if (!name.trim()) errors.name = 'Enter your name.';
  else if (name.length > nameLimit) errors.name = `Use up to ${nameLimit} characters for your name.`;
  else if (!/\p{L}/u.test(name) || /[\x00-\x1f\x7f]/.test(name)) errors.name = 'Enter a name that includes letters.';

  if (!email.trim()) errors.email = 'Enter your work email.';
  else if (!isMailbox(email)) errors.email = 'Enter one valid work email address.';

  const {phone = '', phoneCountry = ''} = values;
  let internationalPhone = '';
  if (phoneCountry && !isSupportedCountry(phoneCountry)) {
    errors.phone = 'Choose a country from the list.';
  } else if (phone.trim()) {
    if (!isSupportedCountry(phoneCountry)) {
      errors.phone = 'Choose the country for this phone number.';
    } else {
      const parsed = parseInquiryPhone(phone, phoneCountry);
      if (!parsed) errors.phone = 'Enter a valid phone number for the selected country.';
      else if (parsed.country !== phoneCountry) errors.phone = 'Choose the country that matches this number.';
      else internationalPhone = parsed.number;
    }
  }

  if (!serviceOptions.includes(service)) errors.service = 'Choose a service or select “Other / Not sure yet”.';
  if (expertise && (!hiring || !isExpertise(expertise))) errors.expertise = 'Choose a listed role or skill.';
  if (engagement && !(hiring ? hiringEngagements : engagementOptions).includes(engagement)) {
    errors.engagement = 'Choose a listed engagement.';
  }
  if (teamSize && (!hiring || !teamSizes.includes(teamSize))) errors.teamSize = 'Choose a listed team size.';
  if (preferredStart && (!hiring || !startWindows.includes(preferredStart))) errors.preferredStart = 'Choose a listed start time.';

  if (project.length > projectLimit) errors.project = `Keep your message within ${projectLimit} characters.`;
  else if (!/\p{L}/u.test(project)) errors.project = hiring
    ? 'Describe the role or skills you need.'
    : 'Describe what you want to build or improve.';
  else if (/[\x00-\x08\x0b\x0c\x0e-\x1f\x7f]/.test(project)) errors.project = 'Remove unsupported characters from your message.';

  if (Object.keys(errors).length) return {errors};
  return {errors, data: {
    name: name.trim(), email, phone: internationalPhone, phoneCountry: internationalPhone ? phoneCountry : '',
    service, expertise, engagement, teamSize, preferredStart, project: project.trim(),
  }};
}
