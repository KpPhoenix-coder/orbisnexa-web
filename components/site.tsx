'use client';

import Link from 'next/link';
import {useEffect, useRef, useState} from 'react';
import {usePathname} from 'next/navigation';
import {Menu, X, ArrowUpRight, ArrowRight, ChevronDown, CodeXml, Globe, Smartphone, Workflow, BrainCircuit, PenTool, Cable, LifeBuoy, HeartPulse, Building2, GraduationCap, ShoppingBag, Truck} from 'lucide-react';
import {services, industries} from '@/lib/content';
import './header.css';

const details: Record<string,[typeof Globe,string]> = {
  healthcare:[HeartPulse,'Patient portals and appointments'],
  'real-estate':[Building2,'Property listings and lead tracking'],
  education:[GraduationCap,'Learning portals and admissions'],
  'retail-ecommerce':[ShoppingBag,'Online stores, inventory and orders'],
  logistics:[Truck,'Shipment tracking and dispatch'],
  'software-development':[CodeXml,'SaaS platforms and business tools'],
  'web-development':[Globe,'Websites, stores and portals'],
  'crm-development':[Workflow,'Sales pipelines and customer data'],
  'ai-automation':[BrainCircuit,'AI assistants and automated workflows'],
  'mobile-app-development':[Smartphone,'Apps for iOS and Android'],
  'ui-ux-design':[PenTool,'Research, prototypes and interfaces'],
  'api-integration':[Cable,'Connect your apps and data'],
  'maintenance-support':[LifeBuoy,'Updates, fixes and performance'],
};

const menus = [
  {key:'services',label:'Services',caption:'Our services',items:services},
  {key:'industries',label:'Industries',caption:'Industries we serve',items:industries},
] as const;

export function Header(){
  const path = usePathname()?.replace(/\/$/,'') || '/';
  const [mobile,setMobile] = useState(false);
  const [expanded,setExpanded] = useState('');
  const header = useRef<HTMLElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  function close(){setMobile(false);setExpanded('')}
  useEffect(close,[path]);
  useEffect(()=>{
    const media = window.matchMedia('(max-width: 980px)');
    const outside = (event:PointerEvent)=>{
      if(!header.current?.contains(event.target as Node)) close();
    };
    media.addEventListener('change',close);
    document.addEventListener('pointerdown',outside);
    return ()=>{
      media.removeEventListener('change',close);
      document.removeEventListener('pointerdown',outside);
    };
  },[]);
  const link = (label:string,href:string,small=false)=>
    <Link className={small?'nav-extra':undefined} href={href}
      aria-current={path===href.replace(/\/$/,'')?'page':href!=='/' && path.startsWith(href)?'location':undefined}>
      {label}<ArrowRight size={16} aria-hidden/>
    </Link>;

  return <header className="site-header" ref={header}
    onClick={e=>{if((e.target as Element).closest('a'))close()}}
    onBlur={e=>{if(e.relatedTarget&&!e.currentTarget.contains(e.relatedTarget))close()}}
    onKeyDown={e=>{
      if(e.key!=='Escape')return;
      if(expanded){setExpanded('');document.getElementById(expanded+"-toggle")?.focus()}
      else if(mobile){close();toggle.current?.focus()}
    }}>
    <div className="site-container header-inner">
      <Link href="/" aria-label="OrbisNest home"><img src="/responsive/orbisnest-logo-540.webp" srcSet="/responsive/orbisnest-logo-360.webp 360w, /responsive/orbisnest-logo-540.webp 540w" sizes="180px" alt="OrbisNest Technologies" className="site-logo" width={180} height={60}/></Link>
      <button ref={toggle} className="site-menu-button" aria-label={mobile?'Close menu':'Open menu'} aria-expanded={mobile}
        aria-controls="main-navigation" onClick={()=>{setMobile(!mobile);setExpanded('')}}>
        {mobile?<X size={21}/>:<Menu size={21}/>}
      </button>
      <nav id="main-navigation" aria-label="Main navigation" data-open={mobile}>
        {link('Home','/',true)}
        {link('About Us','/about/')}
        {menus.map(({key,label,caption,items})=>{
          const active = expanded===key;
          const root = '/'+key;
          const dismiss = ()=>setExpanded(current=>current===key?'':current);
          return <div key={key} className="services-dropdown"
            onPointerEnter={e=>{if(e.pointerType==='mouse'&&!mobile)setExpanded(key)}}
            onPointerLeave={e=>{if(e.pointerType==='mouse'&&!mobile&&!e.currentTarget.querySelector('.nav-panel :focus-visible'))dismiss()}}
            onBlur={e=>{if(!mobile&&!e.currentTarget.contains(e.relatedTarget))dismiss()}}>
            <div className="service-trigger" data-active={path.startsWith(root)}>
              <Link href={root+'/'} aria-current={path===root?'page':undefined}>{label}</Link>
              <button id={key+'-toggle'} aria-label={'Toggle '+key+' menu'} aria-expanded={active} aria-controls={key+'-links'}
                onClick={()=>active?dismiss():setExpanded(key)}><ChevronDown size={17}/></button>
            </div>
            <div className="nav-panel" id={key+'-links'} hidden={!active}>
              <div className="nav-caption">{caption}<Link href={root+'/'}>All {key} <ArrowRight size={15}/></Link></div>
              <div className="nav-grid">
                {items.map(({slug,title})=>{
                  const [Icon,description]=details[slug] || [CodeXml,''];
                  const url=root+'/'+slug;
                  return <Link key={slug} href={url+'/'} aria-current={path===url?'page':undefined}>
                    <Icon size={20} aria-hidden/><span>{title}<small>{description}</small></span>
                  </Link>
                })}
              </div>
            </div>
          </div>
        })}
        {link('Hire Developers','/hire-developers/')}
        {link('Portfolio','/portfolio/')}
        {link('Careers','/careers/')}
        {link('Blog','/blog/')}
        {link('Contact Us','/contact/',true)}
      </nav>
      <Link href="/contact/" className="site-contact-button">Get in touch <ArrowUpRight size={17}/></Link>
    </div>
  </header>
}
