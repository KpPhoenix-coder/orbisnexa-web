'use client';

import Link from 'next/link';
import {pushEvent} from '@/lib/measurement';
import {useEffect, useRef, useState, type FormEvent, type ReactNode} from 'react';
import {ArrowLeft, ChevronDown, CircleAlert, CircleCheck, FileUp, LoaderCircle, Send} from 'lucide-react';
import {PhoneInput} from '@/components/phone-input';
import {applicationLimits, noticePeriods, validateApplication, type ApplicationErrors} from '@/lib/application';
import {careersPath} from '@/lib/careers';

type FieldName = keyof ApplicationErrors;
type Props = {slug: string; title: string; limitMB: number};

function Feedback({name, message}: {name: FieldName; message?: string}) {
  return message ? <span className="contact-feedback" id={'error-' + name} role="alert">
    <CircleAlert size={14} aria-hidden/>{message}
  </span> : null;
}

export function ApplicationForm({slug, title, limitMB}: Props) {
  const [ready, setReady] = useState(false);
  const [level, setLevel] = useState('');
  const [filename, setFilename] = useState('');
  const [errors, setErrors] = useState<ApplicationErrors>({});
  const [message, setMessage] = useState('');
  const [reference, setReference] = useState('');
  const [sending, setSending] = useState(false);
  const inFlight = useRef(false);
  const confirmation = useRef<HTMLDivElement>(null);
  useEffect(() => setReady(true), []);
  useEffect(() => {
    if (reference) confirmation.current?.focus();
  }, [reference]);

  function props(name: FieldName) {
    return {
      id: 'apply-' + name, name,
      'aria-invalid': errors[name] ? true : undefined,
      'aria-describedby': errors[name] ? 'error-' + name : undefined,
    };
  }
  function field(name: FieldName, label: string, input: ReactNode, note?: string) {
    return <div key={name} className={'contact-control apply-' + name}>
      <label className="contact-text-label" htmlFor={'apply-' + name}>
        <span>{label}</span>{note && <small>{note}</small>}
      </label>
      {input}
      <Feedback name={name} message={errors[name]}/>
    </div>;
  }
  function number(name: 'total'|'relevant'|'currentCTC'|'expectedCTC', label: string, unit: string) {
    return field(name, label, <div className="application-amount">
      <input {...props(name)} type="text" inputMode="decimal" maxLength={8} required={name !== 'currentCTC'} aria-label={label + ' in ' + unit}/>
      <span aria-hidden>{unit}</span>
    </div>);
  }
  function checkField(event: FormEvent<HTMLFormElement>) {
    const el = event.target;
    if (!(el instanceof HTMLInputElement || el instanceof HTMLTextAreaElement || el instanceof HTMLSelectElement)) return;
    if (el.name === 'website' || sending) return;
    const name = (el.name === 'phoneCountry' ? 'phone' : el.name) as FieldName;
    if (event.type === 'change') setMessage('');
    if (el.name === 'phoneCountry' && event.type === 'blur') return;
    if (event.type === 'change' && !errors[name] && name !== 'resume' && name !== 'total' && el.name !== 'phoneCountry') return;
    const checked = validateApplication(new FormData(event.currentTarget), limitMB).errors;
    setErrors(old => ({
      ...old, [name]: checked[name],
      ...(name === 'total' && old.relevant ? {relevant: checked.relevant} : {}),
    }));
  }
  function showErrors(form: HTMLFormElement, validation: ApplicationErrors) {
    setErrors(validation);
    if (validation.job || !Object.keys(validation).length) {
      setMessage(validation.job || 'Check the application and try again.');
      return;
    }
    requestAnimationFrame(() => form.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus());
  }
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!ready || inFlight.current) return;
    const form = event.currentTarget;
    const body = new FormData(form);
    const checked = validateApplication(body, limitMB);
    setMessage('');
    if (!checked.data) return showErrors(form, checked.errors);
    inFlight.current = true;
    setSending(true);
    setErrors({});
    try {
      const response = await fetch('/api/careers/', {
        method: 'POST', body, signal: AbortSignal.timeout(60000),
      });
      const result = await response.json().catch(() => null);
      if (response.ok && result?.ok && result.reference) {
        setReference(result.reference);
        pushEvent('job_application');
      }
      else if (response.status === 400) showErrors(form, result?.errors || {});
      else if (response.status === 413) showErrors(form, {resume: 'Choose a PDF up to ' + limitMB + ' MB.'});
      else if (response.status === 429) setMessage('Too many attempts. Please wait 10 minutes before trying again.');
      else setMessage('We couldn’t send your application. Please try again later or contact our team.');
    } catch {
      setMessage('We couldn’t confirm delivery. Please check your connection before trying again.');
    } finally {
      inFlight.current = false;
      setSending(false);
    }
  }

  if (reference) return <div className="contact-success" role="status" tabIndex={-1} ref={confirmation}>
    <CircleCheck size={46} aria-hidden/>
    <h2>Application sent</h2>
    <p>Thank you for applying for the {title} position. Our team will review your resume and contact you if your experience matches the role.</p>
    <p>Application reference <strong>{reference}</strong></p>
    <Link href={careersPath} className="job-apply"><ArrowLeft size={16}/> Back to careers</Link>
  </div>;

  return <form className="contact-form" id="job-application" method="post" encType="multipart/form-data"
    onSubmit={submit} onChange={checkField} onBlur={checkField} noValidate aria-busy={sending}>
    <input type="hidden" name="job" value={slug}/>
    <div className="contact-form-heading"><h2>Job application</h2><small><b>*</b> Required fields</small></div>
    <fieldset disabled={sending}>
      <input type="text" className="contact-trap" aria-hidden="true" tabIndex={-1} name="website" autoComplete="off"/>
      <h3>Contact details</h3>
      {field('name','Full name', <input {...props('name')} autoComplete="name" required maxLength={applicationLimits.name}/>)}
      {field('email','Email address', <input {...props('email')} type="email" autoComplete="email" required maxLength={applicationLimits.email}/>)}
      {field('phone','Phone number', <PhoneInput {...props('phone')} required ready={ready}
        onValidPaste={()=>setErrors(old=>({...old, phone: undefined}))}/>)}
      {field('city','Current city', <input {...props('city')} autoComplete="address-level2" required maxLength={applicationLimits.city}/>)}
      <h3>Experience &amp; availability</h3>
      {field('level','Experience level', <span className="contact-select">
        <select {...props('level')} value={level} required onChange={event => {
          setLevel(event.target.value);
          setErrors(old => ({...old, total:undefined, relevant:undefined, company:undefined, designation:undefined, currentCTC:undefined}));
        }}>
          <option disabled value="">Select experience</option>
          <option>Fresher</option><option>Experienced</option>
        </select><ChevronDown size={17} aria-hidden/>
      </span>)}
      {field('notice','Notice period', <span className="contact-select">
        <select {...props('notice')} required defaultValue="">
          <option disabled value="">Select availability</option>
          {noticePeriods.map(period => <option key={period}>{period}</option>)}
        </select><ChevronDown size={17} aria-hidden/>
      </span>)}
      {level === 'Experienced' && <>
        {number('total','Total experience','years')}
        {number('relevant','Relevant experience','years')}
        {field('company','Current or last company', <input {...props('company')} autoComplete="organization" required maxLength={applicationLimits.company}/>)}
        {field('designation','Current or last designation', <input {...props('designation')} autoComplete="organization-title" required maxLength={applicationLimits.designation}/>)}
        {number('currentCTC','Current CTC','₹ LPA')}
      </>}
      {number('expectedCTC','Expected CTC','₹ LPA')}
      {field('skills','Key skills', <input {...props('skills')} placeholder="List skills with commas" required maxLength={applicationLimits.skills}/>)}
      <h3>Profiles &amp; resume</h3>
      {field('linkedin','LinkedIn profile', <input {...props('linkedin')} type="url" placeholder="Profile URL" maxLength={applicationLimits.linkedin}/>)}
      {field('portfolio','GitHub or portfolio', <input {...props('portfolio')} type="url" placeholder="Website or repository URL" maxLength={applicationLimits.portfolio}/>)}
      {field('resume','Resume', <div className="application-file">
        <FileUp size={21} aria-hidden/><span>{filename || 'Choose your PDF resume'}</span>
        <b>{filename ? 'Replace' : 'Browse'}</b>
        <input {...props('resume')} type="file" required accept=".pdf,application/pdf"
          onChange={event=>setFilename(event.target.files?.[0]?.name || '')}/>
      </div>, 'PDF · Up to ' + limitMB + ' MB')}
      {field('notes','Additional information', <textarea {...props('notes')} rows={2} maxLength={applicationLimits.notes}
        placeholder="Describe your role in a recent project."/>)}
      <div className="application-consent">
        <input {...props('consent')} type="checkbox" value="yes" required/>
        <div>
          <label htmlFor="apply-consent">I agree to OrbisNest using my details and resume to assess this application and contact me about the role.&nbsp;<b>*</b></label>{' '}
          <Link href="/privacy-policy/#applications" target="_blank" rel="noopener noreferrer">Privacy Policy</Link>
          <Feedback name="consent" message={errors.consent}/>
        </div>
      </div>
    </fieldset>
    {message && <p role="alert" className="contact-error">{message} <Link href="/contact/">Contact us</Link></p>}
    <div className="contact-submit">
      <p>CTC amounts are in ₹ lakh per year (LPA).</p>
      <button type="submit" disabled={sending || !ready}>
        {sending ? <>Sending… <LoaderCircle size={17}/></> : <>Submit application <Send size={17}/></>}
      </button>
    </div>
    <noscript>Please enable JavaScript to send your application.</noscript>
  </form>;
}
