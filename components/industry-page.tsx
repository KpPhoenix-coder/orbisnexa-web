import {projectImage} from '@/lib/image-sources';
import Link from 'next/link';
import {RelatedGuide} from './related-guide';
import {ArrowRight, ArrowUpRight, MessagesSquare, ChevronRight, Plus, HeartPulse, Building2, GraduationCap, ShoppingBag, Truck, Monitor, Workflow, PanelsTopLeft, Cable, CodeXml} from 'lucide-react';
import {projects,projectPath} from '@/lib/portfolio-content';
import {industryContent} from '@/lib/industry-content';
import {industries,services} from '@/lib/content';
import {industriesOverviewStructuredData,serializeJsonLd, serviceStructuredData} from '@/lib/seo';
import './service-page.css';
import './industry-page.css';

const sectors = {healthcare:HeartPulse,'real-estate':Building2,education:GraduationCap,'retail-ecommerce':ShoppingBag,logistics:Truck};
const icons = {'web-development':Monitor,'software-development':CodeXml,'crm-development':Workflow,'api-integration':Cable,'ui-ux-design':PanelsTopLeft};

export function IndustryPage({slug,name}:{slug:keyof typeof industryContent;name:string}){
  const data=industryContent[slug];
  const Icon=sectors[slug];
  const schema=serviceStructuredData({slug,name:data.title,seo:data,faqs:data.faqs},slug,'industries');
  return <div className="software-page sector-detail">
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:serializeJsonLd(schema)}}/>
    <section className="sw-section sw-hero"><div className="sw-container">
      <nav className="sw-breadcrumb" aria-label="Breadcrumb"><ol>
        <li><Link href="/">Home</Link></li>
        <li><ChevronRight size={14}/><Link href="/industries/">Industries</Link></li>
        <li><ChevronRight size={14}/><span aria-current="page">{name}</span></li>
      </ol></nav>
      <div className="sw-hero-grid">
        <div>
          <p className="sw-eyebrow">Industry solutions</p>
          <h1>{name} <span>Software Development</span></h1>
          <p className="sw-description">{data.summary}</p>
          <div className="sw-actions">
            <Link className="sw-button" href="/contact/">Discuss your project <ArrowRight size={17}/></Link>
            <a href="#solutions" className="sw-text-link">Explore solutions <ArrowRight size={16}/></a>
          </div>
        </div>
        <div className="sector-flow">
          <div><Icon size={24} aria-hidden/>Example workflow</div>
          <h2>{data.example}</h2>
          <ol>{data.steps.map((step,i)=><li key={step}><span>0{i+1}</span>{step}</li>)}</ol>
        </div>
      </div>
    </div></section>
    <section id="solutions" className="sw-section sw-solutions-section"><div className="sw-container">
      <h2>{name} <span>software solutions</span></h2>
      <div className="sw-solutions-grid">{data.solutions.map(([title,body,service])=>{
        const Symbol=icons[service];
        return <article key={title} className="sw-solution-card">
          <span className="sw-accent-icon"><Symbol size={23} aria-hidden/></span>
          <h3>{title}</h3><p>{body}</p>
          <Link href={'/services/'+service+'/'} className="sw-text-link">{services.find(s=>s.slug===service)?.title}<ArrowUpRight size={16}/></Link>
        </article>
      })}</div>
    </div></section>
    <section className="sw-section sw-faq-section" id={slug+'-faq'}><div className="sw-container sw-faq-grid">
      <div><p className="sw-eyebrow">Frequently asked questions</p><h2>{name} <span>software FAQs</span></h2>
        <Link href="/contact/" className="sw-text-link">Ask about your project <ArrowRight size={16}/></Link>
        <RelatedGuide industry={slug}/>
      </div>
      <div className="sw-faq-list">{data.faqs.map(([q,a],i)=><details key={q} id={slug+'-question-'+(i+1)} open={i===0} name="industry-faq">
        <summary>{q}<Plus size={19}/></summary><p>{a}</p>
      </details>)}</div>
    </div></section>
    <div className="sw-container sector-cta"><div>
      <h2>Plan your <span>next project</span></h2>
      <p>Tell us which tools you use and where your team loses time.</p></div>
      <Link href="/contact/" className="sw-button">Talk to OrbisNest <ArrowRight size={17}/></Link>
      <Link href={slug==='healthcare'?'/portfolio/laborbis/':'/portfolio/'} className="sw-text-link">{slug==='healthcare'?'Explore LabOrbis':'View our portfolio'} <ArrowRight size={16}/></Link>
    </div>
  </div>
}

export function IndustriesOverview(){
  const featured=projects.find(project=>project.slug==='laborbis');
  return <div className="software-page sector-index">
    <script id="industries-structured-data" type="application/ld+json" dangerouslySetInnerHTML={{__html:serializeJsonLd(industriesOverviewStructuredData())}}/>
    <section className="sw-section sw-hero" aria-labelledby="industries-title">
      <div className="sw-container">
        <nav className="sw-breadcrumb" aria-label="Breadcrumb">
          <ol>
            <li><Link href="/">Home</Link></li>
            <li><ChevronRight size={14} aria-hidden/><span aria-current="page">Industries</span></li>
          </ol>
        </nav>
        <div className="sw-hero-grid">
          <div>
            <p className="sw-eyebrow">Industry solutions</p>
            <h1 id="industries-title">Custom software <span>for your industry.</span></h1>
            <p className="sw-description">From patient portals to shipment tracking, OrbisNest builds web applications, mobile apps and CRM systems around the work your team does every day.</p>
            <div className="sw-actions">
              <a href="#industries-list" className="sw-button">Explore industries <ArrowRight size={17}/></a>
              <Link href="/services/" className="sw-text-link">All services <ArrowRight size={16}/></Link>
            </div>
          </div>
          {featured&&<Link href={projectPath(featured)} className="sector-project">
            <img {...projectImage(featured.image)} alt={featured.alt} fetchPriority="high"/>
            <div><span>Healthcare case study</span><strong>LabOrbis for diagnostic labs</strong></div>
            <ArrowUpRight aria-hidden size={20}/>
          </Link>}
        </div>
      </div>
    </section>
    <section className="sw-section sw-solutions-section" id="industries-list" aria-labelledby="sector-list-title">
      <div className="sw-container">
        <h2 id="sector-list-title">Industries <span>we serve.</span></h2>
        <div className="sector-cards">
          {industries.map(({slug,title,description})=>{
            const Icon=sectors[slug as keyof typeof sectors];
            return <Link className="sector-card" href={'/industries/'+slug+'/'} key={slug}>
              <span className="sw-soft-icon"><Icon size={23} aria-hidden/></span>
              <h3>{title}</h3>
              <p>{description}</p>
              <span className="sw-text-link">Explore solutions <ArrowUpRight size={17} aria-hidden/></span>
            </Link>
          })}
          <Link href="/contact/" className="sector-card sector-enquiry">
            <span className="sw-soft-icon"><MessagesSquare size={23} aria-hidden/></span>
            <h3>Another industry?</h3>
            <p>Tell us what slows your team down and which tools you use. We’ll help you decide what to build or connect first.</p>
            <span className="sw-text-link">Discuss your project <ArrowRight size={17} aria-hidden/></span>
          </Link>
        </div>
      </div>
    </section>
  </div>
}
