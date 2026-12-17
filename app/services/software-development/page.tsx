import {ServiceVisual} from '@/components/service-visual';
import {RelatedGuide} from '@/components/related-guide';
import {ServiceQuality} from '@/components/service-quality';
import {DeliveryProcess} from '@/components/delivery-process';
import type {Metadata} from 'next';
import Link from 'next/link';
import {
  ArrowRight, ArrowUpRight, Blocks, Check, ChevronRight,
  GitBranch,
  LayoutDashboard, Lightbulb, MessagesSquare, Plus,
  Puzzle, RefreshCw, Settings2, Users, Workflow,
} from 'lucide-react';
import {
  softwareFaqs, softwareFit, softwareFoundations, softwarePath, softwareProcess,
  softwareSeo, softwareSolutions,
} from '@/lib/software-content';
import {pageMetadata, serializeJsonLd, softwareStructuredData} from '@/lib/seo';
import {technologyGroups} from '@/lib/technologies';
import '@/components/service-page.css';

export const metadata: Metadata = pageMetadata(softwareSeo.title, softwareSeo.description, softwarePath, true);
const solutionIcons = [LayoutDashboard, Blocks, Workflow, Users, Puzzle, RefreshCw];
const fitIcons = [Settings2, GitBranch, Lightbulb];
const technologyNames = [
  {label: 'Interfaces', names: ['React', 'Next.js', 'TypeScript']},
  {label: 'Application logic', names: ['Node.js', 'Laravel', 'Python']},
  {label: 'Data & storage', names: ['PostgreSQL', 'MySQL', 'MongoDB']},
  {label: 'Cloud & delivery', names: ['Docker', 'AWS', 'GitHub Actions']},
];
const technologies = technologyGroups.flatMap(group => group.items);

export default function SoftwareDevelopmentPage() {
  return <div className="software-page" id="software-top">
    <script id="software-structured-data" type="application/ld+json" dangerouslySetInnerHTML={{__html: serializeJsonLd(softwareStructuredData())}}/>
    <section className="sw-section sw-hero" aria-labelledby="software-title"><div className="sw-container">
      <nav className="sw-breadcrumb" aria-label="Breadcrumb"><ol><li><Link href="/">Home</Link></li><li><ChevronRight size={14} aria-hidden="true"/><Link href="/services/">Services</Link></li><li><ChevronRight size={14} aria-hidden="true"/><span aria-current="page">Custom Software Development</span></li></ol></nav>
      <div className="sw-hero-grid"><div><p className="sw-eyebrow">Your business. Your way.</p><h1 id="software-title">Custom Software <br/><span>Development.</span></h1><p className="sw-hero-lead">Your workflows.<br/>Thoughtfully connected.</p><p className="sw-description">{softwareSeo.summary}</p><div className="sw-actions"><Link href="/contact/?service=software-development" className="sw-button">Discuss your software project <ArrowRight size={17}/></Link><a href="#software-solutions" className="sw-text-link">Explore what we build <ArrowRight size={16}/></a></div></div><ServiceVisual slug="software-development"/></div>
      <ul className="sw-hero-benefits"><li><span><Settings2 size={21}/></span><div><strong>Designed around your work</strong><p>Features shaped by real requirements.</p></div></li><li><span><Puzzle size={21}/></span><div><strong>Connected to your tools</strong><p>Plan integrations from the start.</p></div></li><li><span><GitBranch size={21}/></span><div><strong>Built with the next step in mind</strong><p>A foundation for future improvements.</p></div></li></ul>
    </div></section>

    <section className="sw-section sw-solutions-section" id="software-solutions" aria-labelledby="solutions-title"><div className="sw-container">
      <div className="sw-heading-row"><div><p className="sw-eyebrow">Custom software development services</p><h2 id="solutions-title">Business software <span>we build.</span></h2></div><p className="sw-description">Whether you are planning a new product or improving daily operations, we help define the right application and build it around the people using it.</p></div>
      <div className="sw-solutions-grid">{softwareSolutions.map(({title, description, examples}, index) => {const Icon = solutionIcons[index];return <article className="sw-solution-card" key={title}><span className="sw-accent-icon"><Icon size={25}/></span><h3>{title}</h3><p>{description}</p><span className="sw-solution-examples">{examples}</span></article>})}</div>
    </div></section>

    <section className="sw-section" id="when-custom-software-fits" aria-labelledby="fit-title"><div className="sw-container sw-fit-grid"><div><p className="sw-eyebrow">Start with the right problem</p><h2 id="fit-title">When your business<br/><span>needs a closer fit.</span></h2><p className="sw-description">Custom development starts with a reason. We look at your current tools, the gaps that matter and the value a purpose-built application could bring.</p><p className="sw-description">Sometimes an integration or a focused improvement is the right first step. We discuss those options before defining a larger build.</p><Link className="sw-text-link" href="/contact/?service=software-development">Talk through your requirements <ArrowRight size={16}/></Link></div><div className="sw-fit-list">{softwareFit.map(({title,description}, index) => {const Icon=fitIcons[index];return <article key={title}><span className="sw-soft-icon"><Icon size={24}/></span><div><h3>{title}</h3><p>{description}</p></div></article>})}</div></div></section>

    <DeliveryProcess id="software-process" slug="software-development" name="Custom Software Development" steps={softwareProcess}/>

    <ServiceQuality prefix="software" items={softwareFoundations}/>

    <section className="sw-section" id="software-technologies" aria-labelledby="technology-title"><div className="sw-container"><div className="sw-heading-row"><div><p className="sw-eyebrow">Technology with a purpose</p><h2 id="technology-title">Software development <span>technologies.</span></h2></div><p className="sw-description">We choose the stack around your requirements, existing systems and maintenance needs. These are some of the technologies we can discuss for your project.</p></div>
      <div className="sw-technology-grid">{technologyNames.map(({label,names})=><div key={label}><h3>{label}</h3><ul>{names.map(name=>{const technology=technologies.find(item=>item.name===name)!;return <li key={name}><img src={technology.logo} alt="" width={27} height={27} loading="lazy" decoding="async"/><span>{name}</span></li>})}</ul></div>)}</div>
      <div className="sw-related-services"><p>Connect your application with more of what your business needs.</p><div><Link href="/services/crm-development/">CRM development <ArrowUpRight size={16}/></Link><Link href="/services/api-integration/">API integration <ArrowUpRight size={16}/></Link><Link href="/services/ai-automation/">AI automation <ArrowUpRight size={16}/></Link></div></div>
    </div></section>

    <section className="sw-section sw-faq-section" id="software-faq" aria-labelledby="faq-title"><div className="sw-container sw-faq-grid"><div><p className="sw-eyebrow">Custom software FAQ</p><h2 id="faq-title">Custom software <span>FAQs.</span></h2><p className="sw-description">A few useful answers about scope, budgets, timelines, integration and ongoing support.</p><Link className="sw-text-link" href="/contact/?service=software-development">Ask about your project <ArrowRight size={16}/></Link><RelatedGuide service="software-development"/></div><div className="sw-faq-list">{softwareFaqs.map(([question,answer],index)=><details key={question} id={'software-question-'+(index+1)} name="software-faq" open={index===0}><summary>{question}<Plus size={19}/></summary><p>{answer}</p></details>)}</div></div></section>

    <section className="sw-section" aria-labelledby="software-contact-title"><div className="sw-container"><div className="sw-contact-panel"><div><p className="sw-eyebrow">Start a conversation</p><h2 id="software-contact-title">Your business challenge.<br/><span>Our next conversation.</span></h2><p>Planning a new application or improving an existing system? Tell us what you want to achieve, who will use it and what needs to work better.</p><div className="sw-actions"><Link href="/contact/?service=software-development" className="sw-button sw-button-navy">Start your software project <ArrowRight size={17}/></Link><Link href="/portfolio/" className="sw-contact-link">Explore our portfolio <ArrowUpRight size={17}/></Link></div></div><div className="sw-project-brief"><MessagesSquare size={30}/><h3>What to share</h3><p>A few details will help us plan our first conversation.</p><ul><li><Check size={16}/> Your business goals</li><li><Check size={16}/> The people using the software</li><li><Check size={16}/> Your existing tools and systems</li><li><Check size={16}/> The features that matter most</li></ul></div></div></div></section>
  </div>;
}
