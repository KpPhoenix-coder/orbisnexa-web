'use client';

import {useCallback, useEffect, useRef, useState} from 'react';
import {ArrowLeft, ArrowRight, Pause, Play, Quote} from 'lucide-react';
import './testimonials.css';

type Testimonial = {id: string; name: string; role: string; service: string; quote: string};

// Adding approved feedback replaces the entire set of illustrative quotes.
const clientQuotes: readonly Testimonial[] = [];
const examples: readonly Testimonial[] = [
  {
    id: 'dispatch', name: 'Meera S.', role: 'Operations manager', service: 'Custom software',
    quote: 'OrbisNest asked us to show them how we plan the next day’s deliveries. We took them over to the whiteboard. They even kept our colour codes on the dispatch screen.',
  },
  {
    id: 'catalogue', name: 'Arjun P.', role: 'Export manager', service: 'Web development',
    quote: 'The night before a trade fair, I had to add a product to our website. I did it myself from my hotel room. I was glad we’d practised that on the handover call.',
  },
  {
    id: 'follow-ups', name: 'Priya K.', role: 'Sales lead', service: 'CRM development',
    quote: 'I took a week off and nobody called to ask where I’d saved a quote. That’s when I knew the CRM was working for us.',
  },
  {
    id: 'field-visits', name: 'Rohan M.', role: 'Field service coordinator', service: 'Mobile app development',
    quote: 'One of our technicians tried the app in a basement with no signal. He finished the job, took a photo and went upstairs. By the time he rang me, I already had the report.',
  },
  {
    id: 'invoices', name: 'Neha R.', role: 'Accounts manager', service: 'AI automation',
    quote: 'I told the team, ‘I’m happy to give up the typing, but I still want to check every bill.’ The AI fills in the figures, and I can see the original invoice right beside them.',
  },
];
const testimonials = clientQuotes.length ? clientQuotes : examples;
const total = testimonials.length;
const slideDuration = 8000;

export function Testimonials(){
  const panel=useRef<HTMLDivElement>(null);
  const [active,setActive]=useState(0);
  const [backward,setBackward]=useState(false);
  const [canRotate,setCanRotate]=useState(false);
  const [paused,setPaused]=useState(false);
  const [pointerInside,setPointerInside]=useState(false);
  const [keyboardFocus,setKeyboardFocus]=useState(false);
  const touch=useRef<{x:number; y:number} | null>(null);
  const rotating=canRotate && !paused && !pointerInside && !keyboardFocus;

  const move=useCallback((step:number)=>{
    if (!step) return;
    setBackward(step<0);
    setActive(index=>(index+total+step)%total);
  },[]);

  useEffect(()=>{
    if (total<2 || !panel.current) return;
    const reduced=window.matchMedia('(prefers-reduced-motion: reduce)');
    let inView=false;
    const update=()=>setCanRotate(inView && !document.hidden && !reduced.matches);
    const observer=new IntersectionObserver(([entry])=>{
      inView=entry.intersectionRatio>=0.25;
      update();
    },{threshold:0.25});
    observer.observe(panel.current);
    document.addEventListener('visibilitychange',update);
    reduced.addEventListener('change',update);
    return ()=>{
      observer.disconnect();
      document.removeEventListener('visibilitychange',update);
      reduced.removeEventListener('change',update);
    };
  },[]);

  // Restart the full reading interval after manual navigation or a temporary pause.
  useEffect(()=>{
    if (!rotating) return;
    const timer=window.setTimeout(()=>move(1),slideDuration);
    return ()=>window.clearTimeout(timer);
  },[active,rotating,move]);

  return <section id="testimonials" className="nx-section nx-testimonials"
    aria-labelledby="testimonial-label testimonial-heading" aria-roledescription="carousel"
    onFocus={event=>setKeyboardFocus(event.target.matches(':focus-visible'))}
    onBlur={()=>setKeyboardFocus(false)}
    onKeyDown={event=>{
      let step:number;
      switch(event.key){
        case 'ArrowLeft': step=-1; break;
        case 'ArrowRight': step=1; break;
        case 'Home': step=-active; break;
        case 'End': step=total-1-active; break;
        default: return;
      }
      event.preventDefault();
      setKeyboardFocus(true);
      move(step);
      const pages=(event.target as HTMLElement).closest('.testimonial-pages');
      pages?.querySelectorAll('button')[(active+total+step)%total].focus();
    }}>
    <div className="nx-container testimonial-panel" ref={panel}
      onPointerEnter={()=>setPointerInside(true)}
      onPointerLeave={()=>setPointerInside(false)}
      onPointerCancel={()=>setPointerInside(false)}>
      <div className="testimonial-heading">
        <p className="nx-eyebrow" id="testimonial-label">Testimonials</p>
        <h2 id="testimonial-heading">What clients <span>say about us.</span></h2>
      </div>
      <div className="testimonial-slides" id="testimonial-slides" data-nosnippet="" data-backward={backward}
        aria-live={rotating ? 'off' : 'polite'} aria-atomic="true"
        onTouchStart={event=>{
          const t=event.touches[0];
          touch.current=event.touches.length===1?{x:t.clientX,y:t.clientY}:null;
        }}
        onTouchCancel={()=>{touch.current=null}}
        onTouchEnd={event=>{
          if(!touch.current)return;
          const t=event.changedTouches[0];
          const dx=t.clientX-touch.current.x;
          const dy=t.clientY-touch.current.y;
          touch.current=null;
          if(Math.abs(dx)>40&&Math.abs(dx)>Math.abs(dy)*1.4)move(dx<0?1:-1);
        }}>
        <div className="testimonial-toolbar">
          <Quote className="testimonial-quote" size={26} fill="currentColor" strokeWidth={0} aria-hidden/>
          {total>1 && <button className="testimonial-playback" type="button"
            aria-label={paused ? 'Resume automatic testimonials' : 'Pause automatic testimonials'}
            aria-controls="testimonial-slides" onClick={()=>setPaused(value=>!value)}>
            {paused ? <Play size={15} aria-hidden/> : <Pause size={15} aria-hidden/>}
          </button>}
        </div>
        {testimonials.map(({id,name,role,service,quote},i)=>(
          <div className="testimonial-slide" role="group" aria-roledescription="slide" aria-label={`${i+1} of ${total}`}
            aria-hidden={i!==active} key={id}>
            <blockquote>“{quote}”</blockquote>
            <div className="testimonial-meta">
              <span aria-hidden>{name.split(' ').map(part=>part[0]).join('')}</span>
              <div><strong>{name}</strong><p>{role} · {service}</p></div>
            </div>
          </div>
        ))}
      </div>
      {total>1 && <div className="testimonial-controls">
        <button type="button" className="testimonial-previous" aria-label="Previous testimonial" aria-controls="testimonial-slides"
          onClick={()=>move(-1)}><ArrowLeft size={19} aria-hidden/></button>
        <div className="testimonial-pages">
          {testimonials.map(({id,service},index)=>
            <button key={id} type="button" aria-label={`Show testimonial ${index+1} of ${total}, ${service}`}
              aria-current={active===index?'true':undefined} aria-controls="testimonial-slides"
              onClick={()=>move(index-active)}/>
          )}
        </div>
        <button type="button" className="testimonial-next" aria-label="Next testimonial" aria-controls="testimonial-slides"
          onClick={()=>move(1)}><ArrowRight size={19} aria-hidden/></button>
      </div>}
    </div>
  </section>;
}
