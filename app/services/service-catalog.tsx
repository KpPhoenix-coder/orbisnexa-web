'use client';

import Link from 'next/link';
import {useState} from 'react';
import {
  ArrowUpRight, BrainCircuit, Cable, CodeXml, Globe, LifeBuoy, PenTool,
  Smartphone, Workflow, type LucideIcon,
} from 'lucide-react';

const goals = {
  all: 'All services',
  build: 'Build a product',
  connect: 'Connect systems',
  improve: 'Improve an app',
};
type Goal = keyof typeof goals;
type Service = {slug:string; name:string; description:string};

const cards: Record<string, {icon:LucideIcon; goals:Goal[]}> = {
  'software-development': {icon:CodeXml, goals:['build','connect']},
  'web-development': {icon:Globe, goals:['build']},
  'crm-development': {icon:Workflow, goals:['connect']},
  'ai-automation': {icon:BrainCircuit, goals:['connect','improve']},
  'mobile-app-development': {icon:Smartphone, goals:['build']},
  'ui-ux-design': {icon:PenTool, goals:['build','improve']},
  'api-integration': {icon:Cable, goals:['connect','improve']},
  'maintenance-support': {icon:LifeBuoy, goals:['improve']},
};

export function ServiceCatalog({services}:{services:Service[]}) {
  const [goal,setGoal] = useState<Goal>('all');
  const visible = services.filter(({slug})=>goal==='all'||cards[slug]?.goals.includes(goal));
  return <>
    <div className="catalog-header">
      <h2 id="catalog-title">Our <span>services.</span></h2>
      <div role="group" aria-label="Filter services by project goal" className="catalog-filters">
        {(Object.keys(goals) as Goal[]).map(key=>
          <button key={key} type="button" aria-pressed={goal===key} aria-controls="catalog-results" onClick={()=>setGoal(key)}>
            {goals[key]}
          </button>
        )}
      </div>
    </div>
    <span role="status" className="sr-only">{visible.length} services shown for {goals[goal]}</span>
    <div id="catalog-results" className="services-catalog-grid">
      {visible.map(({slug,name,description})=>{
        const Icon=cards[slug]?.icon ?? CodeXml;
        return <Link key={slug} href={'/services/'+slug+'/'} className="services-catalog-card" aria-labelledby={slug+'-name'}>
          <div className="catalog-icons" aria-hidden>
            <span className="sw-soft-icon"><Icon size={23}/></span>
            <span className="catalog-arrow"><ArrowUpRight size={18}/></span>
          </div>
          <h3 id={slug+'-name'}>{name}</h3>
          <p>{description}</p>
        </Link>;
      })}
    </div>
  </>;
}
