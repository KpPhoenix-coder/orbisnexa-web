import Link from 'next/link';
import {
  ArrowUpRight, CalendarDays, ChevronRight, Mail, MapPin, Phone,
} from 'lucide-react';
import {policies, type PolicySlug} from '@/lib/legal-content';
import {companyName, contactEmail, officeAddress, officePhone} from '@/lib/site-config';
import {policyStructuredData, serializeJsonLd} from '@/lib/seo';
import {ArticleContents} from './article-contents';
import './blog.css';
import './legal-page.css';

export function LegalPage({slug}: {slug: PolicySlug}) {
  const privacy = slug === 'privacy-policy';
  const other = privacy ? 'terms' : 'privacy-policy';
  const {title, introduction, sections, updated, contact} = policies[slug];
  const links = [...sections.map(({id, title}) => ({id, title})), {id: 'contact', title: contact.title}];
  const date = new Date(updated).toLocaleDateString('en-GB', {dateStyle: 'long', timeZone: 'UTC'});

  return <article className="guide-page legal-page">
    <script type="application/ld+json" id="policy-structured-data"
      dangerouslySetInnerHTML={{__html: serializeJsonLd(policyStructuredData(slug))}}/>
    <header className="legal-hero">
      <div className="wrap">
        <nav className="guide-crumbs" aria-label="Breadcrumb">
          <Link href="/">Home</Link><ChevronRight size={14} aria-hidden/><span aria-current="page">{title}</span>
        </nav>
        <div className="legal-intro">
          <div>
            <h1>{privacy ? 'Privacy' : 'Terms of'} <span>{privacy ? 'Policy' : 'Use'}.</span></h1>
            <p>{introduction}</p>
            <div className="legal-date">
              <CalendarDays size={16} aria-hidden/>
              <span>Last updated <time dateTime={updated}>{date}</time></span>
            </div>
          </div>
          <PolicyIllustration privacy={privacy}/>
        </div>
      </div>
    </header>
    <div className="wrap guide-body">
      <div className="guide-side">
        <div>
          <ArticleContents links={links} label="On this page"/>
          <Link className="guide-service" href={'/' + other + '/'}>
            {policies[other].title}<ArrowUpRight size={17} aria-hidden/>
          </Link>
        </div>
      </div>
      <div className="legal-copy">
        {sections.map(({id, title, paragraphs, points}, index) =>
          <section key={id} id={id} aria-labelledby={id + '-title'}>
            <h2 id={id + '-title'}><span aria-hidden>{String(index + 1).padStart(2, '0')}</span>{title}</h2>
            {paragraphs.map(text => <p key={text}>{text}</p>)}
            {points && <ul>{points.map(({label, text}) =>
              <li key={label}><strong>{label}</strong> {text}</li>
            )}</ul>}
          </section>
        )}
        <section id="contact" className="legal-contact" aria-labelledby="policy-contact">
          <h2 id="policy-contact">{contact.title}</h2>
          <p>{contact.message}</p>
          <address>
            {contactEmail && <a href={'mailto:' + contactEmail + '?subject=' + encodeURIComponent(contact.subject)}>
              <Mail aria-hidden/>{contactEmail}
            </a>}
            <a href={'tel:' + officePhone.replace(/ /g, '')}><Phone aria-hidden/>{officePhone}</a>
            <div><MapPin aria-hidden/><span>{companyName}, {officeAddress.join(', ')}</span></div>
          </address>
        </section>
      </div>
    </div>
  </article>;
}

function PolicyIllustration({privacy}: {privacy: boolean}) {
  return <svg className="legal-art" width="370" height="220" viewBox="0 0 370 220" fill="none" aria-hidden="true">
    <defs>
      <linearGradient id="legal-paper" x2=".8" y2="1">
        <stop stopColor="white"/><stop offset="1" stopColor="#eff5ff"/>
      </linearGradient>
      <linearGradient id="legal-ink" x2=".9" y2=".9">
        <stop stopColor="#315489"/><stop offset=".56" stopColor="#102c5a"/><stop offset="1" stopColor="#06183b"/>
      </linearGradient>
      <linearGradient id="legal-flame" x2=".8" y2=".9">
        <stop stopColor="#ffa165"/><stop offset=".6" stopColor="#ff5b1a"/><stop offset="1" stopColor="#d83604"/>
      </linearGradient>
      <filter id="legal-shadow" x="-50%" y="-40%" width="200%" height="210%">
        <feDropShadow dx="1" dy="11" stdDeviation="10" floodColor="#122f64" floodOpacity=".15"/>
      </filter>
    </defs>
    <g transform="rotate(-18 190 114)">
      <ellipse cx="190" cy="114" rx="178" ry="61" stroke="#cbd7ea"/>
      <ellipse cx="190" cy="114" rx="146" ry="82" stroke="#d8e1ef" strokeDasharray="4 6"/>
      <circle cx="36" cy="83" r="5" fill="url(#legal-flame)"/>
      <circle cx="329" cy="152" r="4" fill="#849abe"/>
    </g>
    <path d="M69 34v17m-8-8.5h16m217 116v11m-5.5-5.5h11" stroke="#ff773c" strokeWidth="3" strokeLinecap="round"/>
    <g filter="url(#legal-shadow)">
      <rect x="115" y="24" width="138" height="166" rx="18" fill="url(#legal-ink)" transform="rotate(8 184 107)"/>
      <g transform="rotate(-7 175 103)">
        <path d="M121 20h88l32 32v118a16 16 0 0 1-16 16H121a16 16 0 0 1-16-16V36a16 16 0 0 1 16-16Z" fill="url(#legal-paper)" stroke="#cfdbeb"/>
        <path d="M209 20v23a9 9 0 0 0 9 9h23" fill="#dae6f7"/>
        <path d="M129 54h37" stroke="#ff6124" strokeWidth="8" strokeLinecap="round"/>
        <path d="M129 79h86m-86 16h75m-75 16h85m-85 16h52" stroke="#bccde6" strokeWidth="5" strokeLinecap="round"/>
        {privacy
          ? <path d="M129 143h34m-34 16h44" stroke="#bccde6" strokeWidth="5" strokeLinecap="round"/>
          : <path d="M126 163c20-6 42-40 25-27s-17 40 3 24 4 9 19-3 5 6 21-1" stroke="#17376b" strokeWidth="3.5" strokeLinecap="round"/>}
      </g>
    </g>
    {privacy ? <g transform="rotate(10 240 137)" filter="url(#legal-shadow)">
      <path d="M241 76q25 17 53 20v32q0 47-53 73-53-26-53-73V96q28-3 53-20Z" fill="url(#legal-flame)" stroke="#fff" strokeWidth="4"/>
      <path d="M241 89q17 11 42 16v23q0 37-42 60-42-23-42-60v-23q25-5 42-16Z" stroke="#fff" strokeOpacity=".55" strokeWidth="1.6"/>
      <path d="m220 135 15 15 29-33" stroke="white" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round"/>
    </g> : <g transform="rotate(39 245 115)" filter="url(#legal-shadow)">
      <rect x="229" y="32" width="32" height="129" rx="8" fill="url(#legal-flame)"/>
      <path d="M229 64h32m-32 83h32" stroke="#ffcfaa" strokeWidth="5"/>
      <path d="M229 158h32l-16 37Z" fill="#ffc092"/>
      <path d="m239 181 6 14 6-14Z" fill="#112e59"/>
      <path d="M237 74v62" stroke="#ffba8b" strokeWidth="4" strokeLinecap="round"/>
    </g>}
  </svg>;
}
