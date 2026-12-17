'use client';

import {useEffect, useState} from 'react';
import {ChevronDown, List} from 'lucide-react';

export function ArticleContents({links, label = 'In this guide'}: {links: {id:string; title:string}[]; label?: string}) {
  const [active, setActive] = useState(links[0]?.id);
  useEffect(() => {
    const sections = links.map(link => document.getElementById(link.id)).filter((node): node is HTMLElement => Boolean(node));
    const update = () => {
      let current = sections[0];
      for (const section of sections) {
        if (section.getBoundingClientRect().top > 132) break;
        current = section;
      }
      if (current) setActive(current.id);
    };
    update();
    window.addEventListener('scroll', update, {passive:true});
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, [links]);

  const items = <ol>{links.map(({id, title}) => <li key={id}>
    <a href={'#' + id} aria-current={active === id ? 'location' : undefined}>{title}</a>
  </li>)}</ol>;
  return <nav className="guide-toc" aria-label={label}>
    <div className="guide-toc-wide">
      <p><List size={17} aria-hidden/>{label}</p>
      {items}
    </div>
    <details className="guide-toc-small" onClick={event => {
      if ((event.target as Element).closest('a')) event.currentTarget.open = false;
    }}>
      <summary><List size={17} aria-hidden/>{label}<ChevronDown size={17} aria-hidden/></summary>
      {items}
    </details>
  </nav>;
}
