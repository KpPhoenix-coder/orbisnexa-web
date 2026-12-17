'use client';
import Link from 'next/link';
import {useEffect,useRef,useState} from 'react';
import {ArrowRight,ArrowUpRight,Search,Pause,Play,X} from 'lucide-react';
import {services} from '@/lib/content';
import {projectImage} from '@/lib/image-sources';
import {homepageSeo} from '@/lib/home-content';

const heroSlides = [
  {title:'Software', image:projectImage('laborbis'), alt:'LabOrbis laboratory dashboard and mobile login'},
  {title:'Web & Apps', image:projectImage('aamstar'), alt:'Aamstar TradeFame export catalogue on desktop, tablet and mobile'},
  {title:'Services', image:{
    src:'/hero-services.webp', srcSet:'/responsive/hero-services-672.webp 672w, /hero-services.webp 1200w', width:1200, height:800,
  }, alt:'A product team reviewing mobile app wireframes'},
];

function ServiceFinder({onOpen}:{onOpen:()=>void}) {
  const [query,setQuery]=useState('');
  const [open,setOpen]=useState(false);
  const trigger=useRef<HTMLButtonElement>(null);
  const matches=services.filter(s=>(s.title+' '+s.description).toLowerCase().includes(query.trim().toLowerCase()));
  function close(){
    setOpen(false);
    requestAnimationFrame(()=>trigger.current?.focus());
  }
  return <div className="nx-service-finder" data-open={open}
    onKeyDown={e=>{if(e.key==='Escape'&&open){e.preventDefault();close()}}}
    onBlur={e=>{if(e.relatedTarget&&!e.currentTarget.contains(e.relatedTarget))setOpen(false)}}>
    <button ref={trigger} type="button" className="nx-search-trigger" hidden={open}
      onClick={()=>{onOpen();setOpen(true)}}>
      <Search size={19} aria-hidden/>Find a service <ArrowRight size={17} aria-hidden/>
    </button>
    {open&&<>
      <div className="nx-search-row">
        <Search size={19} aria-hidden/>
        <input autoFocus id="home-service-search" aria-label="Search services" placeholder="What do you want to build?" value={query} onChange={e=>setQuery(e.target.value)}/>
        <button type="button" aria-label="Close service search" onClick={close}><X size={18}/></button>
      </div>
      <div className="nx-service-matches">
        {matches.length?matches.map(s=><Link href={'/services/'+s.slug+'/'} key={s.slug}>{s.title}<ArrowUpRight size={16} aria-hidden/></Link>)
          :<p>No matching services. <Link href="/contact/">Tell us what you have in mind.</Link></p>}
      </div>
    </>}
  </div>;
}

function HeroShowcase(){
  const [active,setActive]=useState(0);
  const [paused,setPaused]=useState(false);
  useEffect(()=>{
    const reduced=window.matchMedia('(prefers-reduced-motion: reduce)');
    if(reduced.matches)setPaused(true);
    const stop=()=>{if(reduced.matches)setPaused(true)};
    reduced.addEventListener('change',stop);
    return ()=>reduced.removeEventListener('change',stop);
  },[]);
  useEffect(()=>{
    if(paused)return;
    const timer=window.setInterval(()=>setActive(i=>(i+1)%heroSlides.length),8000);
    return ()=>window.clearInterval(timer);
  },[paused]);
  const select=(i:number)=>{setActive(i);setPaused(true)};
  return <div className="nx-showcase">
    <div className="nx-showcase-panel" id="hero-panel" role="tabpanel" aria-labelledby={'hero-tab-'+active} tabIndex={0}
      onFocus={()=>setPaused(true)}>
      {heroSlides.map(({image,alt},i)=>
        <img key={image.src} {...image} sizes="(max-width: 900px) 94vw, (max-width: 1400px) 44vw, 600px" decoding="async" alt={alt} aria-hidden={i!==active}
          fetchPriority={i===0?'high':'low'} className="nx-slide-photo"/>
      )}
      {active===2&&<ServiceFinder onOpen={()=>setPaused(true)}/>}
    </div>
    <div className="nx-slider-controls">
      <div role="tablist" aria-label="Hero slides">
        {heroSlides.map(({title},i)=><button key={title} id={'hero-tab-'+i} role="tab" tabIndex={active===i?0:-1}
          aria-selected={active===i} aria-controls="hero-panel" type="button" onFocus={()=>setPaused(true)} onClick={()=>select(i)}
          onKeyDown={e=>{
            const count=heroSlides.length;
            let next=i;
            if(e.key==='ArrowRight')next=(i+1)%count;
            else if(e.key==='ArrowLeft')next=(i+count-1)%count;
            else if(e.key==='Home')next=0;
            else if(e.key==='End')next=count-1;
            else return;
            e.preventDefault();
            select(next);
            document.getElementById('hero-tab-'+next)?.focus();
          }}>
          <span>0{i+1}</span>{title}<i/>
        </button>)}
      </div>
      <button className="nx-pause" type="button" aria-label={paused?'Play slides':'Pause slides'} onClick={()=>setPaused(p=>!p)}>
        {paused?<Play size={14}/>:<Pause size={14}/>}
      </button>
    </div>
  </div>;
}

export function HomeHero({projectCount, guideCount}: {projectCount: number; guideCount: number}){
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

const sections=[
  ['solutions','Solutions'],['about','About'],['portfolio','Portfolio'],['services','Services'],
  ['industries','Industries'],['process','Process'],['stack','Stack'],['why-us','Why us'],
  ['testimonials','Project highlights'],
  ['engagement','Engagement'],['developers','Hire'],['insights','Blog'],['faq','FAQ'],['contact','Contact'],
];
export function SceneNavigation(){const [active,setActive]=useState('');useEffect(()=>{const observer=new IntersectionObserver(entries=>{for(const entry of entries)if(entry.isIntersecting)setActive(entry.target.id)},{rootMargin:'-20% 0px -50% 0px',threshold:0});for(const [id] of sections){const section=document.getElementById(id);if(section)observer.observe(section)}return()=>observer.disconnect()},[]);return <nav className="nx-scene-nav" aria-label="Homepage sections">{sections.map(([id,title])=><a key={id} href={'#'+id} aria-label={title} aria-current={active===id?'location':undefined}><span>{title}</span><i/></a>)}</nav>}
