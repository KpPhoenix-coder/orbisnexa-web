import {DeliveryProcess} from '@/components/delivery-process';
import type {Metadata} from 'next';
import Link from 'next/link';
import {
  ArrowRight, ArrowUpRight, BrainCircuit, Check, ChevronRight, Code2,
  Compass, Smartphone, Globe, Layers3, MessagesSquare,
  Plus, Search, ShieldCheck, Target,
} from 'lucide-react';
import {aboutCapabilities, aboutFaqs, aboutPrinciples, aboutProcess, aboutSeo} from '@/lib/about-content';
import {aboutStructuredData, pageMetadata, serializeJsonLd} from '@/lib/seo';
import './about.css';

export const metadata: Metadata = pageMetadata(aboutSeo.title, aboutSeo.description, '/about/', true);

const capabilityIcons = [Globe, Layers3, BrainCircuit];
const principleIcons = [Search, MessagesSquare, ShieldCheck, Compass];

const specialties = [
  [Globe, 'Web development', 'web-development'],
  [Smartphone, 'Mobile apps', 'mobile-app-development'],
  [Code2, 'Custom software', 'software-development'],
  [BrainCircuit, 'AI automation', 'ai-automation'],
] as const;

function ServiceMap() {
  return <nav className="about-orbit" aria-label="Explore our development services">
    <svg viewBox="0 0 600 360" preserveAspectRatio="none" aria-hidden="true">
      <ellipse cx="300" cy="180" rx="242" ry="134"/>
      <ellipse cx="300" cy="180" rx="195" ry="105" strokeDasharray="3 6"/>
      <path d="M128 79 C260 79 190 180 300 180 S340 281 472 281 M128 281 C260 281 190 180 300 180 S340 79 472 79"/>
      <circle cx="300" cy="46" r="5"/><circle cx="300" cy="314" r="5"/>
    </svg>
    <div className="about-emblem"><img src="/brand-icon.png" alt="OrbisNest" width={96} height={96}/></div>
    {specialties.map(([Icon, label, slug]) =>
      <Link key={slug} href={'/services/' + slug + '/'}>
        <Icon aria-hidden="true" size={21}/>{label}<ArrowUpRight size={15} aria-hidden="true"/>
      </Link>
    )}
  </nav>;
}

export default function AboutPage() {
  return <div className="about-page" id="about-top">
    <script id="about-structured-data" type="application/ld+json" dangerouslySetInnerHTML={{__html: serializeJsonLd(aboutStructuredData())}}/>
    <section className="about-section about-hero" aria-labelledby="about-title">
      <div className="about-container">
        <nav className="about-breadcrumb" aria-label="Breadcrumb"><ol><li><Link href="/">Home</Link></li><li><ChevronRight size={14} aria-hidden="true"/><span aria-current="page">About Us</span></li></ol></nav>
        <div className="about-hero-grid">
          <div className="about-hero-copy">
            <p className="about-eyebrow">OrbisNest Technologies</p>
            <h1 id="about-title">About OrbisNest. <br/><span>Technology with purpose.</span></h1>
            <p className="about-description">{aboutSeo.summary}</p>
            <div className="about-actions"><Link className="about-button" href="/contact/">Let’s build together <ArrowRight size={17}/></Link><a className="about-text-link" href="#our-story">Our story <ArrowRight size={16}/></a></div>
          </div>
          <ServiceMap/>
        </div>
      </div>
    </section>

    <section className="about-section about-story" id="our-story" aria-labelledby="story-title">
      <div className="about-container">
        <div className="about-story-grid">
          <div><p className="about-eyebrow">Who we are</p><h2 id="story-title">One team for design,<br/><span>software and AI.</span></h2></div>
          <div className="about-story-copy"><p>We bring designers and developers together to connect what customers see with the work that happens behind the scenes.</p><p>For example, an enquiry on your website can create a CRM record, reach the right team and trigger a follow-up. We start by understanding how your team works, then design the experience around it.</p></div>
        </div>
        <div className="about-purpose-grid">
          <article className="about-purpose-card"><span className="about-soft-icon"><Target size={25}/></span><div><p className="about-card-label">Our mission</p><h3>Make technology more useful.</h3><p>Turn business requirements into clear, connected digital products that simplify everyday work and support the people using them.</p></div></article>
          <article className="about-purpose-card"><span className="about-soft-icon"><Compass size={25}/></span><div><p className="about-card-label">Our vision</p><h3>Help good ideas move forward.</h3><p>A future where businesses can grow with technology that is understandable, adaptable and built around their needs.</p></div></article>
        </div>
      </div>
    </section>

    <section className="about-section" id="expertise" aria-labelledby="expertise-title">
      <div className="about-container">
        <div className="about-heading-row"><div><p className="about-eyebrow">Our expertise</p><h2 id="expertise-title">What we <span>build.</span></h2></div><p className="about-description">We build customer experiences, connect business systems and automate repetitive tasks.</p></div>
        <div className="about-capability-grid">{aboutCapabilities.map(({title, description, services, href, link}, i) => {
          const Icon = capabilityIcons[i];
          return <article className="about-capability" key={title}><h3><span className="about-accent-icon"><Icon size={22}/></span>{title}</h3><p>{description}</p><ul>{services.map(service => <li key={service}><Check size={14}/>{service}</li>)}</ul><Link className="about-text-link" href={href}>{link}<ArrowUpRight size={17}/></Link></article>;
        })}</div>
        <div className="about-expertise-footer"><Link className="about-text-link" href="/services/">View all services <ArrowRight size={16}/></Link></div>
      </div>
    </section>

    <section className="about-section about-principles" id="our-values" aria-labelledby="values-title">
      <div className="about-container"><div className="about-principles-panel">
        <div className="about-principles-intro"><p className="about-eyebrow">Our values</p><h2 id="values-title">What guides<br/><span>our decisions.</span></h2><p>These principles shape how we work with you, from the first conversation to the handover.</p></div>
        <div className="about-principles-grid">{aboutPrinciples.map(({title, description}, i) => {
          const Icon = principleIcons[i];
          return <article key={title}><h3><Icon size={20} aria-hidden="true"/>{title}</h3><p>{description}</p></article>;
        })}</div>
      </div></div>
    </section>

    <DeliveryProcess id="how-we-work" slug="about" name="Our Project Delivery" steps={aboutProcess}/>

    <section className="about-section about-faq-section" id="about-faq" aria-labelledby="faq-title">
      <div className="about-container about-faq-grid"><div><p className="about-eyebrow">A little more about us</p><h2 id="faq-title">Working with <span>OrbisNest.</span></h2><p className="about-description">Get to know our services, how we collaborate and what to expect when you start a project.</p><Link href="/contact/" className="about-text-link">Have another question? <ArrowRight size={16}/></Link></div>
        <div className="about-faq-list">{aboutFaqs.map(([question, answer], i) => <details key={question} id={'about-question-' + (i + 1)} name="about-faq" open={i === 0}><summary>{question}<Plus size={19}/></summary><p>{answer}</p></details>)}</div>
      </div>
    </section>

    <section className="about-section about-contact-section" aria-labelledby="about-contact-title"><div className="about-container"><div className="about-contact-panel">
      <div><p className="about-eyebrow">Start a conversation</p><h2 id="about-contact-title">What would you like<br/><span>to build?</span></h2><p>Tell us what your business is working towards. We’ll explore the idea, ask the right questions and help you plan the next step.</p><div className="about-actions"><Link href="/contact/" className="about-button about-button-navy">Talk about your project <ArrowRight size={17}/></Link><Link href="/portfolio/" className="about-contact-link">Explore our portfolio <ArrowUpRight size={17}/></Link></div></div>
      <div className="about-contact-note"><span className="about-contact-icon"><MessagesSquare size={32}/></span><h3>What to share</h3><p>A few details will help us plan our first conversation.</p><ul><li><Check size={16}/> Your business goals</li><li><Check size={16}/> Who will use the product</li><li><Check size={16}/> What you want to improve</li></ul></div>
    </div></div></section>
  </div>;
}
