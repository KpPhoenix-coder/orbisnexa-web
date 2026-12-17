import {RelatedGuide} from '@/components/related-guide';
import {ServiceQuality} from '@/components/service-quality';
import {DeliveryProcess} from './delivery-process';
import Link from 'next/link';
import type {CSSProperties} from 'react';
import {
  Activity, ArrowRight, ArrowUpRight, Blocks, BrainCircuit, Cable, Check,
  ChevronRight, Database, FileJson, FileSearch, FileText,
  FlaskConical, GitBranch, Globe, Layers3,
  LayoutDashboard, LayoutTemplate, Lightbulb, ListChecks, MessagesSquare,
  MousePointer2, Network, Palette, Plus, Puzzle, RefreshCw, Search,
  Settings2, Smartphone, Users, Workflow, Wrench,
} from 'lucide-react';
import type {LucideIcon} from 'lucide-react';
import {serviceCatalog, type ServiceDetailContent} from '@/lib/service-content';
import {serializeJsonLd, serviceStructuredData} from '@/lib/seo';
import {technologyGroups} from '@/lib/technologies';
import {ServiceVisual} from './service-visual';
import './service-page.css';

const solutionIcons: Record<string, LucideIcon[]> = {
  'web-development': [Globe, LayoutDashboard, Blocks, Users, FileText, RefreshCw],
  'crm-development': [Users, GitBranch, ListChecks, LayoutDashboard, Puzzle, RefreshCw],
  'ai-automation': [BrainCircuit, FileSearch, Workflow, MessagesSquare, Puzzle, FlaskConical],
  'mobile-app-development': [Smartphone, Users, Layers3, Palette, Database, RefreshCw],
  'ui-ux-design': [Search, LayoutTemplate, Palette, MousePointer2, Layers3, RefreshCw],
  'api-integration': [Network, FileJson, Cable, RefreshCw, Puzzle, Activity],
  'maintenance-support': [Search, Wrench, Activity, RefreshCw, Blocks, FileText],
};
const fitIcons = [Settings2, GitBranch, Lightbulb];
const technologyLookup = new Map(technologyGroups.flatMap(group => group.items).map(item => [item.name, item]));

export function ServiceDetail({service}: {service: ServiceDetailContent}) {
  const prefix = service.slug;
  const contactHref = '/contact/?service=' + service.slug;
  const related = service.related.map(slug => serviceCatalog.find(item => item.slug === slug)!);
  return <div className="software-page service-detail-page" id={prefix + '-top'}>
    <script id={prefix + '-structured-data'} type="application/ld+json" dangerouslySetInnerHTML={{__html: serializeJsonLd(serviceStructuredData(service))}}/>
    <section className="sw-section sw-hero" aria-labelledby={prefix + '-title'}><div className="sw-container">
      <nav className="sw-breadcrumb" aria-label="Breadcrumb"><ol><li><Link href="/">Home</Link></li><li><ChevronRight size={14} aria-hidden="true"/><Link href="/services/">Services</Link></li><li><ChevronRight size={14} aria-hidden="true"/><span aria-current="page">{service.name}</span></li></ol></nav>
      <div className="sw-hero-grid"><div><p className="sw-eyebrow">{service.eyebrow}</p><h1 id={prefix + '-title'}>{service.heading[0]} <br/><span>{service.heading[1]}</span></h1><p className="sw-hero-lead">{service.lead[0]}<br/>{service.lead[1]}</p><p className="sw-description">{service.seo.summary}</p><div className="sw-actions"><Link href={contactHref} className="sw-button">{service.action}<ArrowRight size={17}/></Link><a href={'#' + prefix + '-solutions'} className="sw-text-link">Explore this service <ArrowRight size={16}/></a></div></div><ServiceVisual slug={service.slug}/></div>
      <ul className="sw-hero-benefits">{service.benefits.map(({title, description}, index) => {const Icon = fitIcons[index];return <li key={title}><span><Icon size={21}/></span><div><strong>{title}</strong><p>{description}</p></div></li>})}</ul>
    </div></section>

    <section className="sw-section sw-solutions-section" id={prefix + '-solutions'} aria-labelledby={prefix + '-solutions-title'}><div className="sw-container">
      <div className="sw-heading-row"><div><p className="sw-eyebrow">{service.name} services</p><h2 id={prefix + '-solutions-title'}>{service.solutionsHeading[0]}<br/><span>{service.solutionsHeading[1]}</span></h2></div><p className="sw-description">{service.solutionsIntro}</p></div>
      <div className="sw-solutions-grid">{service.solutions.map(({title, description, examples}, index) => {const Icon = solutionIcons[service.slug][index];return <article className="sw-solution-card" key={title}><span className="sw-accent-icon"><Icon size={25}/></span><h3>{title}</h3><p>{description}</p><span className="sw-solution-examples">{examples}</span></article>})}</div>
    </div></section>

    <section className="sw-section" id={prefix + '-fit'} aria-labelledby={prefix + '-fit-title'}><div className="sw-container sw-fit-grid"><div><p className="sw-eyebrow">Start with the right problem</p><h2 id={prefix + '-fit-title'}>{service.fitHeading[0]}<br/><span>{service.fitHeading[1]}</span></h2>{service.fitIntro.map(paragraph => <p className="sw-description" key={paragraph}>{paragraph}</p>)}<Link className="sw-text-link" href={contactHref}>Talk through your requirements <ArrowRight size={16}/></Link></div><div className="sw-fit-list">{service.fit.map(({title, description}, index) => {const Icon = fitIcons[index];return <article key={title}><span className="sw-soft-icon"><Icon size={24}/></span><div><h3>{title}</h3><p>{description}</p></div></article>})}</div></div></section>

    <DeliveryProcess id={prefix + '-process'} slug={service.slug} name={service.name} steps={service.process}/>

    <ServiceQuality prefix={prefix} items={service.foundations}/>

    <section className="sw-section" id={prefix + '-technologies'} aria-labelledby={prefix + '-technology-title'}><div className="sw-container"><div className="sw-heading-row"><div><p className="sw-eyebrow">Technology with a purpose</p><h2 id={prefix + '-technology-title'}>{service.name} <span>tools.</span></h2></div><p className="sw-description">{service.technologyIntro}</p></div><div className="sw-technology-grid" style={{'--service-tech-columns': Math.min(service.technologies.length, 4)} as CSSProperties}>{service.technologies.map(({label, names}) => <div key={label}><h3>{label}</h3><ul>{names.map(name => {const technology = technologyLookup.get(name)!;return <li key={name}><img src={technology.logo} alt="" width={27} height={27} loading="lazy" decoding="async"/><span>{name}</span></li>})}</ul></div>)}</div><div className="sw-related-services"><p>Explore the services that can support the next part of your project.</p><div>{related.map(item => <Link href={'/services/' + item.slug + '/'} key={item.slug}>{item.name}<ArrowUpRight size={16}/></Link>)}</div></div></div></section>

    <section className="sw-section sw-faq-section" id={prefix + '-faq'} aria-labelledby={prefix + '-faq-title'}><div className="sw-container sw-faq-grid"><div><p className="sw-eyebrow">Frequently asked questions</p><h2 id={prefix + '-faq-title'}>{service.name} <span>FAQs.</span></h2><p className="sw-description">Understand the scope, practical choices and next steps before starting a conversation.</p><Link className="sw-text-link" href={contactHref}>Ask about your project <ArrowRight size={16}/></Link><RelatedGuide service={service.slug}/></div><div className="sw-faq-list">{service.faqs.map(([question, answer], index) => <details key={question} id={prefix + '-question-' + (index + 1)} name={prefix + '-faq'} open={index === 0}><summary>{question}<Plus size={19}/></summary><p>{answer}</p></details>)}</div></div></section>

    <section className="sw-section" aria-labelledby={prefix + '-contact-title'}><div className="sw-container"><div className="sw-contact-panel"><div><p className="sw-eyebrow">Start a conversation</p><h2 id={prefix + '-contact-title'}>{service.contactHeading[0]}<br/><span>{service.contactHeading[1]}</span></h2><p>{service.contactIntro}</p><div className="sw-actions"><Link href={contactHref} className="sw-button sw-button-navy">{service.action}<ArrowRight size={17}/></Link><Link href="/portfolio/" className="sw-contact-link">Explore our portfolio <ArrowUpRight size={17}/></Link></div></div><div className="sw-project-brief"><MessagesSquare size={30}/><h3>What to share</h3><p>A few details will help us plan our first conversation.</p><ul>{['Your business goals', 'The people using the product', 'Your current tools and systems', 'The priorities that matter most'].map(point => <li key={point}><Check size={16}/>{point}</li>)}</ul></div></div></div></section>
  </div>;
}
