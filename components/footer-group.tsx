'use client';

import {useEffect, useState, type ReactNode} from 'react';
import Link from 'next/link';
import {ArrowUpRight, ChevronDown} from 'lucide-react';

type FooterGroupProps = {id:string; title:string; overview?:string; children:ReactNode};

export function FooterGroup({id, title, overview, children}:FooterGroupProps) {
  // Leave the links accessible until the mobile disclosure is interactive.
  const [expanded,setExpanded] = useState<boolean|null>(null);
  useEffect(()=>setExpanded(false),[]);
  return <div className="foot-group">
    <h2>
      <span>{overview
        ? <Link href={overview}>{title}<ArrowUpRight size={15} aria-hidden/></Link>
        : title}</span>
      {expanded!==null && <button type="button" aria-expanded={expanded} aria-controls={id}
        onClick={()=>setExpanded(!expanded)}>
        {title}<ChevronDown aria-hidden size={18}/>
      </button>}
    </h2>
    <ul id={id} data-collapsed={expanded===false}>
      {children}
      {expanded && overview && <li className="foot-overview">
        <Link href={overview}>All {title.toLowerCase()} <ArrowUpRight size={15} aria-hidden/></Link>
      </li>}
    </ul>
  </div>;
}
