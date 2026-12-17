'use client';

import {Children, useEffect, useRef, useState, type ReactNode} from 'react';
import Link from 'next/link';
import {ArrowLeft, ArrowRight, ArrowUpRight} from 'lucide-react';

export function ProjectSlider({children, title}: {children: ReactNode; title: string}) {
  const track = useRef<HTMLDivElement>(null);
  const total = Children.count(children);
  const [range, setRange] = useState({start: 0, visible: Math.min(3, total)});

  useEffect(() => {
    const row = track.current!;
    function update() {
      const card = row.firstElementChild!;
      const step = card.getBoundingClientRect().width + parseFloat(getComputedStyle(row).columnGap);
      if (!step) return;
      const visible = Math.max(1, total - Math.round((row.scrollWidth - row.clientWidth) / step));
      const start = Math.max(0, Math.min(total - visible, Math.round(row.scrollLeft / step)));
      setRange(old => old.start === start && old.visible === visible ? old : {start, visible});
    }
    const observer = new ResizeObserver(update);
    observer.observe(row);
    observer.observe(row.firstElementChild!);
    row.addEventListener('scroll', update);
    update();
    return () => {
      observer.disconnect();
      row.removeEventListener('scroll', update);
    };
  }, [total]);

  function move(direction: number) {
    const row = track.current!;
    const positions = total - range.visible + 1;
    const index = (range.start + direction + positions) % positions;
    const card = row.children[index];
    row.scrollTo({left: row.scrollLeft + card.getBoundingClientRect().left - row.getBoundingClientRect().left});
  }

  const {start, visible} = range;
  return <>
    <div className="work-heading">
      <div><p className="nx-eyebrow">Our portfolio</p><h2 id="portfolio-heading">{title}<span>.</span></h2></div>
      <div className="work-controls">
        <Link href="/portfolio/">View all projects <ArrowUpRight size={17}/></Link>
        <button type="button" aria-controls="work-track" aria-label="Previous project" onClick={() => move(-1)}><ArrowLeft size={20}/></button>
        <button type="button" aria-controls="work-track" aria-label="Next project" onClick={() => move(1)}><ArrowRight size={20}/></button>
      </div>
    </div>
    <div className="work-track" id="work-track" ref={track} onKeyDown={event => {
      if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return;
      event.preventDefault();
      const cards = Array.from(event.currentTarget.children) as HTMLElement[];
      const current = cards.indexOf(event.target as HTMLElement);
      const direction = event.key === 'ArrowRight' ? 1 : -1;
      cards[(current + direction + total) % total].focus();
    }}>{children}</div>
    <span className="sr-only" aria-live="polite" aria-atomic="true">
      {visible > 1 ? 'Projects ' + (start + 1) + ' to ' + (start + visible) : 'Project ' + (start + 1)} of {total}
    </span>
  </>;
}
