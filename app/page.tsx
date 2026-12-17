import {DeliveryProcess} from '@/components/delivery-process';
import type {Metadata} from 'next';
import Link from 'next/link';
import {ArrowRight, ArrowUpRight, Cable, Globe, Smartphone, BrainCircuit, Workflow, Palette, Code2, HeartPulse, Landmark, ShoppingCart, GraduationCap, Building2, Truck, Plane, Boxes, Check, Users, MessagesSquare, ShieldCheck, LifeBuoy, ClipboardCheck, Hourglass, Mail, MessageCircle, Clock3, Wallet, Layers3} from 'lucide-react';
import {services} from '@/lib/content';
import {HeroShowcase, SceneNavigation} from '@/components/home-interactive';
import {ProjectHighlights} from '@/components/testimonials';
import {PortfolioShowcase} from '@/components/portfolio-showcase';
import {BusinessSolutions} from '@/components/business-solutions';
import {ArticleDirectory} from '@/components/articles';
import {homepageFaqs, homepageSeo, homepageServices, supportingServices} from '@/lib/home-content';
import {homepageStructuredData, pageMetadata, serializeJsonLd} from '@/lib/seo';
import {contactEmail} from '@/lib/site-config';
import {technologyGroups} from '@/lib/technologies';
import {posts} from '@/lib/articles';
import {projects} from '@/lib/portfolio-content';
import {expertiseInquiry, hirePath, hiringRoles, hiringSkills} from '@/lib/hiring';
import './home.css';
export const metadata:Metadata=pageMetadata(homepageSeo.title,homepageSeo.description,'/',true);
const faqIcons = [Layers3, Workflow, BrainCircuit, Clock3, Wallet, Code2, LifeBuoy, ClipboardCheck, ShieldCheck];
const serviceIcons=[Globe,Smartphone,BrainCircuit,Workflow,Palette,Code2,Cable,LifeBuoy];
const serviceCards=[...homepageServices,...supportingServices].map((service,i)=>({...service,icon:serviceIcons[i]}));
const sectors = [
 [HeartPulse,'Healthcare','Patient portals, lab reports and appointment scheduling.','healthcare'],
 [Landmark,'FinTech','Payment workflows and financial dashboards.',''],
 [ShoppingCart,'E-commerce & Retail','Online stores, inventory sync and order tracking.','retail-ecommerce'],
 [GraduationCap,'Education','Learning platforms, admissions and student portals.','education'],
 [Building2,'Real Estate','Property listings, lead tracking and document management.','real-estate'],
 [Truck,'Logistics','Shipment tracking, dispatch tools and partner portals.','logistics'],
 [Plane,'Travel & Hospitality','Booking systems and guest service portals.',''],
 [Boxes,'Manufacturing','Production dashboards and inventory management.',''],
] as const;
const steps = [
 {title: 'Discovery & Consultation', description: 'We clarify your goals, who will use the product and what they need.'},
 {title: 'Design & Architecture', description: 'We map user journeys and choose the right tools and architecture.'},
 {title: 'Development', description: 'We build in stages and review each release with you.'},
 {title: 'QA Testing', description: 'We test workflows across devices, fix bugs and retest before launch.'},
 {title: 'Launch & Support', description: 'We manage the launch, track performance and support your team.'},
] as const;
const reasons = [
  [Users, 'Business-first thinking', 'We define what success looks like before choosing the technology.'],
  [MessagesSquare, 'Clear communication', 'You review progress at each milestone and help set the next priorities.'],
  [ShieldCheck, 'Thoughtful engineering', 'We consider accessibility, security and maintenance from the start.'],
  [LifeBuoy, 'A plan beyond launch', 'We plan the handover, future releases and ongoing support with you.'],
] as const;
const engagement = [
 {icon:ClipboardCheck,title:'Fixed Scope',description:'For a clearly defined project with agreed deliverables and a delivery plan.',points:['Defined scope and milestones','Budget agreed before development','Suited to focused projects']},
 {icon:Users,title:'Dedicated Team',description:'For an ongoing product that benefits from a consistent development team.',points:['A team aligned with your roadmap','Collaborative planning and reviews','Suited to long-term development']},
 {icon:Hourglass,title:'Time & Material',description:'For evolving requirements, experiments and incremental improvements.',points:['Priorities can evolve as you learn','Effort and progress reviewed together','Suited to iterative development']},
];
function Heading({label,children,description}:{label:string;children:React.ReactNode;description?:string}){return <div className="nx-section-heading"><p className="nx-eyebrow">{label}</p><h2>{children}</h2>{description&&<p className="nx-description">{description}</p>}</div>}
const facts = [
  [new Set(technologyGroups.flatMap(group => group.items.map(tool => tool.name))).size, 'Technologies'],
  [hiringRoles.length, 'Hiring roles'],
  [engagement.length, 'Engagement models'],
  [posts.filter(post => post.industry).length, 'Industry guides'],
];
function HomeHero({projectCount, guideCount}: {projectCount: number; guideCount: number}){
  return <section className="nx-hero" aria-label="OrbisNest digital solutions">
    <div className="nx-container nx-hero-layout">
      <div className="nx-hero-copy">
        <p className="nx-eyebrow">Software, web, mobile, CRM & AI development</p>
        <div className="nx-hero-text">
          <h1>{homepageSeo.heading} <br/><span>{homepageSeo.accent}</span></h1>
          <p>{homepageSeo.summary}</p>
        </div>
        <div className="nx-hero-actions">
          <Link className="nx-button" href="/contact/">Start your project <ArrowRight size={17}/></Link>
          <Link className="nx-button nx-button-outline" href="#services">Explore services</Link>
        </div>
        <div className="nx-hero-stats">
          {[[services.length,'Services'],[projectCount,'Projects'],[guideCount,'Guides']].map(([n,t])=>
            <div className="nx-glass" key={t}><strong>{n}</strong><span>{t}</span></div>
          )}
        </div>
      </div>
      <HeroShowcase/>
    </div>
  </section>;
}

export default function Home(){return <div className="nexa-home" id="top"><script id="homepage-structured-data" type="application/ld+json" dangerouslySetInnerHTML={{__html:serializeJsonLd(homepageStructuredData())}}/><link rel="preload" as="image" fetchPriority="high" media="(max-width: 767px) and (max-aspect-ratio: 4/5)" href="/responsive/scene-particles-portrait.webp"/><link rel="preload" as="image" fetchPriority="high" media="(min-width: 768px), (aspect-ratio > 4/5)" href="/responsive/scene-particles.webp"/><div className="nx-particles" aria-hidden="true"/><SceneNavigation/><HomeHero projectCount={projects.length} guideCount={posts.length}/>
<BusinessSolutions/>
<section className="nx-section nx-about" id="about"><div className="nx-container nx-split"><div><p className="nx-eyebrow">Who we are</p><h2>A software team <br/>in <span>Ahmedabad, India.</span></h2><p className="nx-description">OrbisNest Technologies is a software development company based in Ahmedabad. Our work includes <Link className="underline" href="/portfolio/laborbis/">LabOrbis laboratory software</Link> and a <Link className="underline" href="/portfolio/workpaper/">website for an Australian accounting firm</Link>.</p><p className="nx-description">For teams outside India, we agree on meeting hours, review milestones and handover documents before development starts. You can bring in a specialist or ask us to manage the full build.</p><Link className="nx-link" href="/about/">More about OrbisNest <ArrowRight size={16}/></Link></div><div><div className="nx-stat-grid">{facts.map(([n,t])=><div className="nx-stat nx-glass" key={t}><strong>{n}</strong><span>{t}</span></div>)}</div></div></div></section>
<PortfolioShowcase/>
<section className="nx-section home-services" id="services" aria-labelledby="home-services-heading">
  <div className="nx-container">
    <div className="home-services-intro">
      <div>
        <p className="nx-eyebrow">Our services</p>
        <h2 id="home-services-heading">Our IT services <span>and digital solutions.</span></h2>
      </div>
      <Link href="/services/">View all services <ArrowRight size={17} aria-hidden/></Link>
    </div>
    <div className="home-service-grid">
      {serviceCards.map(({icon:Icon,title,description,slug}) =>
        <Link className="home-service" href={'/services/'+slug+'/'} key={slug}>
          <span className="home-service-icon"><Icon size={25} strokeWidth={1.8} aria-hidden/></span>
          <ArrowUpRight className="home-service-arrow" size={20} aria-hidden/>
          <h3>{title}</h3>
          <p>{description}</p>
        </Link>
      )}
    </div>
  </div>
</section>
<section className="nx-section sector-section" id="industries" aria-labelledby="sector-heading">
  <div className="nx-container sector-layout">
    <div className="sector-intro">
      <p className="nx-eyebrow">Industries we serve</p>
      <h2 id="sector-heading">Custom software <span>for your industry.</span></h2>
      <p>From patient scheduling to shipment tracking, we build around the way your team works.</p>
      <Link href="/industries/">Explore industries <ArrowRight size={17} aria-hidden/></Link>
      <svg className="sector-orbits" viewBox="0 0 400 180" aria-hidden="true">
        <g transform="rotate(-22 300 180)">
          <ellipse cx="300" cy="180" rx="300" ry="85"/>
          <ellipse cx="300" cy="180" rx="265" ry="69"/>
          <ellipse cx="300" cy="180" rx="220" ry="50"/>
          <circle cx="300" cy="95" r="5"/>
          <circle cx="168" cy="120" r="3"/>
        </g>
      </svg>
    </div>
    <ul className="sector-list">
      {sectors.map(([Icon,title,description,slug]) =>
        <li key={title}>
          <Link href={slug ? '/industries/'+slug+'/' : '/contact/'}>
            <span className="sector-symbol"><Icon size={23} strokeWidth={1.8} aria-hidden/></span>
            <div><h3>{title}</h3><p>{description}</p></div>
            <ArrowUpRight size={17} aria-hidden/>
            {!slug && <span className="sr-only">Contact us about {title}</span>}
          </Link>
        </li>
      )}
    </ul>
  </div>
</section>
<DeliveryProcess id="process" steps={steps}/>
<section className="nx-section nx-stack" id="stack"><div className="nx-container"><Heading label="Our stack" description="A flexible technology ecosystem. The right tools are agreed around your project requirements.">Modern technologies, <span>all connected.</span></Heading></div><div className="nx-stack-rows">{technologyGroups.map(({category,items},i)=><div className="nx-stack-row" key={category}><span className="nx-stack-category">{category}</span><div className={'nx-marquee '+(i%2?'reverse':'')}><div className="nx-marquee-track">{[0,1].map(copy=><div className="nx-stack-group" aria-hidden={copy===1?true:undefined} key={copy}>{items.map(({name,logo})=><div className="nx-stack-chip" key={name}><img className="nx-technology-logo" src={logo} alt="" width={30} height={30} loading="lazy" decoding="async"/><span>{name}</span></div>)}</div>)}</div></div></div>)}</div></section>
<section className="nx-section nx-why" id="why-us" aria-labelledby="why-heading">
  <div className="nx-container nx-why-layout">
    <div className="nx-why-intro">
      <p className="nx-eyebrow">Why OrbisNest</p>
      <h2 id="why-heading">The technology partner for your <span>next chapter.</span></h2>
      <p>We bring your business goals into every decision, from the first design discussion to the support you need after launch.</p>
    </div>
    <div className="nx-why-visual">
      <img src="/why-orbisnest.webp" srcSet="/responsive/why-orbisnest-672.webp 672w, /why-orbisnest.webp 960w" sizes="(max-width: 860px) 94vw, 510px" alt="Two colleagues reviewing a project on a laptop" width={960} height={1200} loading="lazy" decoding="async"/>
      <Link href="/about/">More about how we work <ArrowUpRight size={18} aria-hidden/></Link>
    </div>
    <ul className="nx-why-points">
      {reasons.map(([Icon,title,description])=>
        <li key={title}>
          <span aria-hidden="true"><Icon size={21}/></span>
          <h3>{title}</h3>
          <p>{description}</p>
        </li>
      )}
    </ul>
  </div>
</section>
<ProjectHighlights slides={projects.map(({slug,short,category,summary})=>({id:slug,name:short,category,summary}))}/>
<section className="nx-section" id="engagement"><div className="nx-container"><Heading label="Engagement models" description="Explore the way of working that fits your scope, priorities and product.">Work with us, <span>your way.</span></Heading><div className="nx-engagement-grid">{engagement.map(({icon:Icon,title,description,points},i)=><div className={'nx-glass nx-engagement '+(i===1?'nx-featured':'')} key={title}>{i===1&&<span className="nx-featured-label">FOR ONGOING PRODUCTS</span>}<span className="nx-icon"><Icon size={26}/></span><h3>{title}</h3><p>{description}</p><ul>{points.map(p=><li key={p}><Check size={15}/>{p}</li>)}</ul><Link className="nx-link" href={'/contact/?engagement='+encodeURIComponent(title)}>Discuss {title} <ArrowRight size={15}/></Link></div>)}</div><p className="nx-engagement-note">Not sure which fits? <Link href="/contact/">Talk to us</Link> about your project.</p></div></section>
<section className="nx-section nx-hire-section" id="developers">
  <div className="nx-container nx-split">
    <div>
      <p className="nx-eyebrow">Dedicated development</p>
      <h2>Hire developers for your <span>product team.</span></h2>
      <p className="nx-description">Discuss the expertise your product needs, from frontend experiences to backend systems and mobile applications.</p>
      <ul className="nx-hire-points">
        <li><Check size={18}/> Align the team with your roadmap</li>
        <li><ShieldCheck size={18}/> Agree on ownership and confidentiality</li>
        <li><Workflow size={18}/> Plan collaboration around your workflow</li>
      </ul>
      <Link className="nx-button" href={hirePath}>Explore hiring options <ArrowRight size={17}/></Link>
    </div>
    <div className="nx-developer-pills">
      {hiringSkills.map(skill => <Link href={expertiseInquiry(skill)} key={skill}>
        <span/>{skill} {skill === 'UI/UX' ? 'Designers' : 'Developers'}
      </Link>)}
    </div>
  </div>
</section>
<ArticleDirectory/>
<section className="nx-section nx-faq-section" id="faq" aria-labelledby="faq-title">
  <div className="nx-container nx-faq-layout">
    <div className="nx-faq-intro">
      <img className="nx-faq-art" src="/faq-conversation.svg" width={300} height={184} alt="" loading="lazy"/>
      <p className="nx-eyebrow">Software development FAQ</p>
      <h2 id="faq-title">Software development <span>questions and answers.</span></h2>
      <p className="nx-faq-description">Explore our services, project timelines, costs and support after launch.</p>
      <Link className="nx-faq-contact" href="/contact/">Ask our team <ArrowUpRight size={17} aria-hidden/></Link>
    </div>
    <div className="nx-faq-list">
      {homepageFaqs.map(([question, answer], index) => {
        const Icon = faqIcons[index] ?? MessageCircle;
        return <details id={'faq-' + (index + 1)} key={question} name="homepage-faq" open={index === 0}>
          <summary>
            <Icon className="nx-faq-icon" size={20} strokeWidth={1.8} aria-hidden/>
            <span>{question}</span>
            <span className="nx-faq-toggle" aria-hidden/>
          </summary>
          <p>{answer}</p>
        </details>;
      })}
    </div>
  </div>
</section>
<section className="nx-section nx-contact-section" id="contact" aria-labelledby="home-contact-title">
  <div className="nx-container nx-contact-panel">
    <div className="nx-contact-copy">
      <p className="nx-eyebrow">Get in touch</p>
      <h2 id="home-contact-title">Let’s talk about <span>your project.</span></h2>
      <p className="nx-contact-description">Tell us what you’d like to build or improve. We’ll help you work out the scope, timeline and budget.</p>
      <div className="nx-contact-actions">
        <Link className="nx-contact-start" href="/contact/">Start your project <ArrowUpRight size={18} aria-hidden/></Link>
        <Link className="nx-contact-services" href="/services/">Explore services <ArrowRight size={17} aria-hidden/></Link>
      </div>
    </div>
    <img className="nx-contact-plane" src="/contact-plane.svg" width={500} height={260} loading="lazy" alt=""/>
    {contactEmail && <a className="nx-contact-email" href={'mailto:' + contactEmail}>
      <Mail size={18} aria-hidden/><span>{contactEmail}</span><ArrowUpRight size={16} aria-hidden/>
    </a>}
  </div>
</section>
<a className="nx-back-top" href="#top" aria-label="Back to top">↑</a></div>}
