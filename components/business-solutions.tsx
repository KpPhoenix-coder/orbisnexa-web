import Link from 'next/link';
import {ArrowRight, ArrowUpRight, BrainCircuit, Database, Globe, Smartphone, Sparkles} from 'lucide-react';
import './business-solutions.css';

const solutions = [
  {
    label: 'Reach your customers',
    title: 'Websites & customer apps',
    description: 'Create a clear digital presence with business websites, online stores and mobile experiences designed around your customers.',
    href: '/services/web-development/',
    icon: Globe,
  },
  {
    label: 'Connect your operations',
    title: 'CRM & business software',
    description: 'Bring leads, customer information and everyday workflows together with custom software and connected business systems.',
    href: '/services/crm-development/',
    icon: Database,
  },
  {
    label: 'Simplify everyday work',
    title: 'AI & workflow automation',
    description: 'Explore document-aware assistants and automated workflows that help your team find information and handle repetitive tasks.',
    href: '/services/ai-automation/',
    icon: BrainCircuit,
  },
];

function ConnectedBusinessGraphic() {
  return <div className="nx-solution-art" aria-hidden="true">
    <span className="nx-solution-art-label"><Sparkles size={15}/> Connected by design</span>
    <div className="nx-solution-orbit"/>
    <svg className="nx-solution-connections" viewBox="0 0 600 430" preserveAspectRatio="none">
      <defs><linearGradient id="solution-line" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#FF5000" stopOpacity=".85"/><stop offset="1" stopColor="#ffa36b" stopOpacity=".2"/></linearGradient></defs>
      <path d="M125 95H210Q235 95 235 120V175Q235 215 275 215H300M475 95H390Q365 95 365 120V175Q365 215 325 215H300M125 335H210Q235 335 235 310V255Q235 215 275 215H300M475 335H390Q365 335 365 310V255Q365 215 325 215H300"/>
      <g><circle cx="235" cy="150" r="4"/><circle cx="365" cy="150" r="4"/><circle cx="235" cy="280" r="4"/><circle cx="365" cy="280" r="4"/></g>
    </svg>
    <div className="nx-solution-node nx-solution-node-web"><span><Globe size={22}/></span>Web</div>
    <div className="nx-solution-node nx-solution-node-mobile"><span><Smartphone size={22}/></span>Mobile</div>
    <div className="nx-solution-core"><img src="/responsive/orbisnest-logo-540.webp" alt="" width={540} height={180} loading="lazy" decoding="async"/><span>Your business, connected.</span></div>
    <div className="nx-solution-node nx-solution-node-crm"><span><Database size={22}/></span>CRM</div>
    <div className="nx-solution-node nx-solution-node-ai"><span><BrainCircuit size={22}/></span>AI</div>
    <span className="nx-solution-art-caption">Thoughtful experiences. Connected systems.</span>
  </div>;
}

export function BusinessSolutions() {
  return <section className="nx-section nx-business-solutions" id="solutions" aria-labelledby="solutions-heading">
    <div className="nx-container">
      <div className="nx-solutions-heading">
        <div><p className="nx-eyebrow">Built for your business</p><h2 id="solutions-heading">Your business.<br/><span>Better connected.</span></h2></div>
        <p className="nx-description">From your first customer touchpoint to the systems behind it, OrbisNest brings websites, apps, CRM and AI together around the way you work.</p>
      </div>
      <div className="nx-solutions-panel">
        <ConnectedBusinessGraphic/>
        <div className="nx-solutions-list">
          {solutions.map(({label,title,description,href,icon:Icon})=><Link className="nx-solution-link" href={href} key={title}>
            <span className="nx-solution-link-icon"><Icon size={23}/></span>
            <div><span className="nx-solution-label">{label}</span><h3>{title}</h3><p>{description}</p></div>
            <span className="nx-solution-arrow"><ArrowUpRight size={20}/></span>
          </Link>)}
        </div>
      </div>
      <div className="nx-solutions-footer"><p>Start with one solution. Connect more as your business grows.</p><Link href="/contact/" className="nx-link">Talk about your goals <ArrowRight size={17}/></Link></div>
    </div>
  </section>;
}
