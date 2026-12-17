'use client';

import Link from 'next/link';
import {useRouter} from 'next/navigation';
import {useEffect, useRef, useState, type FormEvent, type ReactNode} from 'react';
import {PhoneInput} from '@/components/phone-input';
import {
  ArrowUpRight, AtSign, ChevronDown, ChevronRight, CircleAlert, CircleCheck, LoaderCircle,
  LockKeyhole, Mail, MapPin, Phone, Send, UserRound,
} from 'lucide-react';
import {services} from '@/lib/content';
import {expertiseInquiry, hireInquiry, hireLabel, hirePath, hireSlug, hiringRoles, hiringSkills} from '@/lib/hiring';
import {pushEvent} from '@/lib/measurement';
import {
  emailLimit, engagementOptions, hiringEngagements, isExpertise, nameLimit,
  projectLimit, startWindows, teamSizes, validateInquiry,
  type InquiryErrors, type InquiryField,
} from '@/lib/inquiry';
import {officeAddress, officePhone} from '@/lib/site-config';
import './contact.css';

const email = process.env.NEXT_PUBLIC_CONTACT_EMAIL;
const mapUrl = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(officeAddress.join(', '));

function Field({name, label, errors, children, counter}: {
  name: InquiryField; label: string; errors: InquiryErrors; children: ReactNode; counter?: string;
}) {
  const message = errors[name];
  return <div className="contact-control">
    <label className="contact-text-label" htmlFor={'contact-' + name}>
      <span>{label}</span>{counter && <small aria-hidden>{counter}</small>}
    </label>
    {children}
    {message && <span className="contact-feedback" id={'contact-' + name + '-error'} role="alert">
      <CircleAlert size={14} aria-hidden/>{message}
    </span>}
  </div>;
}

function fieldProps(name: InquiryField, errors: InquiryErrors) {
  const id = 'contact-' + name;
  return {
    id, name,
    'aria-invalid': errors[name] ? true : undefined,
    'aria-describedby': errors[name] ? id + '-error' : undefined,
  };
}

function Choice({name, label, errors, initial = '', placeholder = 'Help me choose', options, children}: {
  name: 'service' | 'expertise' | 'engagement' | 'teamSize' | 'preferredStart';
  label: string; errors: InquiryErrors; initial?: string; placeholder?: string; options?: string[]; children?: ReactNode;
}) {
  return <Field name={name} label={label} errors={errors}>
    <span className="contact-select">
      <select key={initial} {...fieldProps(name, errors)} defaultValue={initial} required={name === 'service'}>
        <option value="" disabled={name === 'service'}>{placeholder}</option>
        {options?.map(value => <option key={value}>{value}</option>)}
        {children}
      </select>
      <ChevronDown size={17} aria-hidden/>
    </span>
  </Field>;
}

function HiringFields({errors, expertise}: {errors: InquiryErrors; expertise: string}) {
  return <>
    <input type="hidden" name="service" value={hireLabel}/>
    <div className="contact-pair">
      <Choice name="expertise" label="Role or skill" errors={errors} initial={expertise}>
        <optgroup label="Roles">{hiringRoles.map(role => <option key={role.title} value={role.title}>{role.label}</option>)}</optgroup>
        <optgroup label="Skills">{hiringSkills.map(skill => <option key={skill}>{skill}</option>)}</optgroup>
      </Choice>
      <Choice name="teamSize" label="Team size" errors={errors} options={teamSizes} placeholder="To discuss"/>
    </div>
    <div className="contact-pair">
      <Choice name="engagement" label="Engagement model" errors={errors} options={hiringEngagements}/>
      <Choice name="preferredStart" label="Preferred start" errors={errors} options={startWindows} placeholder="Flexible"/>
    </div>
  </>;
}

function ProjectFields({errors, service, engagement}: {errors: InquiryErrors; service: string; engagement: string}) {
  return <div className="contact-pair">
    <Choice name="service" label="Service" errors={errors} initial={service} placeholder="Choose a service">
      {services.map(item => <option key={item.slug}>{item.title}</option>)}
      <option value="Other">Other / Not sure yet</option>
    </Choice>
    <Choice name="engagement" label="Engagement" errors={errors} initial={engagement} options={engagementOptions}/>
  </div>;
}

export default function InquiryForm({kind}: {kind: 'project' | 'hiring'}) {
  const hiring = kind === 'hiring';
  const router = useRouter();
  const [ready, setReady] = useState(false);
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent'>('idle');
  const [error, setError] = useState('');
  const [fieldErrors, setFieldErrors] = useState<InquiryErrors>({});
  const [service, setService] = useState('');
  const [expertise, setExpertise] = useState('');
  const [engagement, setEngagement] = useState('');
  const [length, setLength] = useState(0);
  const success = useRef<HTMLDivElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const submitting = useRef(false);
  const sending = status === 'sending';

  useEffect(() => {
    const query = new URLSearchParams(window.location.search);
    const slug = query.get('service');
    const skill = query.get('expertise') || '';
    const model = query.get('engagement') || '';
    if (hiring) {
      if (isExpertise(skill)) setExpertise(skill);
    } else if (slug === hireSlug || (!slug && isExpertise(skill))) {
      // Preserve bookmarked hiring links from the original combined form.
      router.replace(isExpertise(skill) ? expertiseInquiry(skill) : hireInquiry);
      return;
    } else {
      setService(services.find(item => item.slug === slug)?.title || '');
      if (engagementOptions.includes(model)) setEngagement(model);
    }
    setReady(true);
  }, [hiring, router]);

  useEffect(() => {
    if (status === 'sent') success.current?.focus();
  }, [status]);

  function checkField(event: FormEvent<HTMLFormElement>) {
    const control = event.target;
    if (sending || !(control instanceof HTMLInputElement || control instanceof HTMLSelectElement ||
        control instanceof HTMLTextAreaElement) || control.name === 'website') return;
    const countryChanged = control.name === 'phoneCountry';
    if (countryChanged && event.type !== 'change') return;
    const name = (countryChanged ? 'phone' : control.name) as InquiryField;
    if (event.type === 'change') {
      setError('');
      if (!(name in fieldErrors) && name !== 'service' && !countryChanged) return;
    }
    const {errors} = validateInquiry(Object.fromEntries(new FormData(event.currentTarget)));
    setFieldErrors(previous => ({...previous, [name]: errors[name]}));
  }

  function showErrors(form: HTMLFormElement, errors: InquiryErrors) {
    setFieldErrors(errors);
    const first = Object.keys(errors).find(name => form.elements.namedItem(name));
    if (!first) {
      setError('Please check your inquiry details and try again.');
      return;
    }
    setError('');
    requestAnimationFrame(() => form.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus());
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!ready || submitting.current) return;
    const form = event.currentTarget;
    const values = Object.fromEntries(new FormData(form));
    const {data, errors} = validateInquiry(values);
    if (!data) {
      showErrors(form, errors);
      return;
    }

    submitting.current = true;
    setFieldErrors({});
    setStatus('sending');
    setError('');
    try {
      const response = await fetch('/api/inquiry/', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify(data),
        signal: AbortSignal.timeout(35000),
      });
      if (response.ok && (await response.json()).ok === true) {
        setStatus('sent');
        pushEvent(hiring ? 'developer_inquiry' : 'project_inquiry');
        return;
      }
      if (response.status === 429) {
        setError('Too many requests. Please wait 10 minutes before trying again.');
      } else if (response.status === 400) {
        const result = await response.json().catch(() => null);
        showErrors(form, result?.errors || {});
      } else if (response.status === 413) {
        setError('Please shorten your message and try again.');
      } else {
        setError('We couldn’t send your inquiry. Please try again later or contact us directly by email or phone.');
      }
    } catch {
      setError('We couldn’t confirm delivery. Please check your connection or contact us directly.');
    } finally {
      submitting.current = false;
      setStatus(current => current === 'sending' ? 'idle' : current);
    }
  }

  return <section className="contact-page" aria-labelledby="contact-heading">
    <div className="wrap">
      <nav aria-label="Breadcrumb">
        <Link href="/">Home</Link><ChevronRight size={14} aria-hidden/>
        {hiring && <><Link href={hirePath}>{hireLabel}</Link><ChevronRight size={14} aria-hidden/></>}
        <span aria-current="page">{hiring ? 'Hiring inquiry' : 'Contact Us'}</span>
      </nav>
      <div className="contact-layout">
        <div className={hiring ? 'contact-intro hiring-intro' : 'contact-intro'}>
          {hiring ? <>
            <p className="contact-label">Hire with OrbisNest</p>
            <h1 id="contact-heading">Who do you need <span>on your team?</span></h1>
            <p>Tell us which developers you want to hire and your first milestone. We’ll discuss rates, availability and time zone overlap.</p>
          </> : <>
            <p className="contact-label">Contact OrbisNest</p>
            <h1 id="contact-heading">Let’s talk about <span>your project.</span></h1>
            <p>Share your website, app or software project brief. Our Ahmedabad team will review your goals and discuss the scope and estimate.</p>
          </>}
          <address className="contact-directory">
            {email && <a href={'mailto:' + email}>
              <Mail aria-hidden/><span><small>Email us</small><span>{email}</span></span><ArrowUpRight aria-hidden/>
            </a>}
            <a href={'tel:' + officePhone.replace(/ /g, '')}>
              <Phone aria-hidden/><span><small>Call us</small><span>{officePhone}</span></span><ArrowUpRight aria-hidden/>
            </a>
            <a href={mapUrl} target="_blank" rel="noopener noreferrer">
              <MapPin aria-hidden/><span><small><span>Ahmedabad </span>Office</small><span>{officeAddress[0]},<br/>{' '}{officeAddress[1]}</span></span>
              <ArrowUpRight aria-hidden/><span className="sr-only">Open in Google Maps in a new tab</span>
            </a>
          </address>
        </div>

        {status === 'sent' ? <div className="contact-success" ref={success} tabIndex={-1} role="status">
          <CircleCheck size={42} aria-hidden/>
          <h2>{hiring ? 'Hiring inquiry sent.' : 'Inquiry sent.'}</h2>
          <p>Thank you for reaching out to OrbisNest. Our team will reply to the email address you provided.</p>
          <button type="button" onClick={() => {
            setStatus('idle');
            setLength(0);
            requestAnimationFrame(() => heading.current?.focus());
          }}>Send another inquiry</button>
        </div> :
        <form className="contact-form" id={kind + '-inquiry'} method="post" onSubmit={submit} aria-busy={sending}
          noValidate onBlur={checkField} onChange={checkField}>
          <div className="contact-form-heading">
            <h2 tabIndex={-1} ref={heading}>{hiring ? 'Developer inquiry' : 'Project inquiry'}</h2>
            <Link href={hiring ? '/contact/' : hireInquiry}>
              {hiring ? 'Project inquiry' : 'Hire developers'} <ArrowUpRight size={15} aria-hidden/>
            </Link>
          </div>
          <fieldset disabled={sending}>
            <div className="contact-pair">
              <Field name="name" label="Your name" errors={fieldErrors}>
                <span className="contact-field">
                  <UserRound size={17} aria-hidden/>
                  <input {...fieldProps('name', fieldErrors)} required autoComplete="name" placeholder="Full name" maxLength={nameLimit}/>
                </span>
              </Field>
              <Field name="email" label="Work email" errors={fieldErrors}>
                <span className="contact-field">
                  <AtSign size={17} aria-hidden/>
                  <input {...fieldProps('email', fieldErrors)} type="email" required autoComplete="email" placeholder="Work email address" maxLength={emailLimit}/>
                </span>
              </Field>
            </div>
            <Field name="phone" label="Phone number" errors={fieldErrors}>
              <PhoneInput {...fieldProps('phone', fieldErrors)} ready={ready} onValidPaste={() => {
                setFieldErrors(previous => ({...previous, phone: undefined}));
                setError('');
              }}/>
            </Field>
            {hiring
              ? <HiringFields errors={fieldErrors} expertise={expertise}/>
              : <ProjectFields errors={fieldErrors} service={service} engagement={engagement}/>}
            <Field name="project" errors={fieldErrors} label={hiring ? 'Team requirements' : 'Project details'}
              counter={`${length} / ${projectLimit}`}>
              <textarea {...fieldProps('project', fieldErrors)} rows={hiring ? 4 : 5} required maxLength={projectLimit}
                onChange={event => setLength(event.target.value.length)}
                placeholder={hiring ? 'What should your new team member work on first? Include any skills, weekly hours or time zone overlap you need.'
                  : 'What would you like to build or improve? Share any features, timeline or budget you have in mind.'}/>
            </Field>
            <input type="text" className="contact-trap" aria-hidden="true" name="website" tabIndex={-1} autoComplete="off"/>
          </fieldset>
          {error && <p role="alert" className="contact-error">{error}</p>}
          <div className="contact-submit">
            <p><LockKeyhole size={16} aria-hidden/><span>We use your details to respond to your inquiry. <Link href="/privacy-policy/">Privacy Policy</Link></span></p>
            <button type="submit" disabled={!ready || sending}>
              {sending ? <>Sending… <LoaderCircle size={18} aria-hidden/></> : <>Send inquiry <Send size={17} aria-hidden/></>}
            </button>
          </div>
          <noscript>Please use the email or phone link to contact us without JavaScript.</noscript>
        </form>}
      </div>
    </div>
  </section>;
}
