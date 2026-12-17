'use client';

import {useEffect, useRef, useState} from 'react';
import {createPortal} from 'react-dom';
import {Cookie} from 'lucide-react';
import Link from 'next/link';
import styles from './analytics-choice.module.css';
import {container, preference, pushEvent} from '@/lib/measurement';

function loadTags() {
  if (document.getElementById('orbisnest-gtm')) return;
  const script = document.createElement('script');
  script.id = 'orbisnest-gtm';
  script.async = true;
  script.src = 'https://www.googletagmanager.com/gtm.js?id=' + container;
  pushEvent('gtm.js');
  document.head.appendChild(script);
}

export function AnalyticsChoice() {
  const [open, setOpen] = useState(false);
  const settings = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLElement>(null);
  const fromFooter = useRef(false);
  useEffect(() => {
    if (open && fromFooter.current) panel.current?.focus({preventScroll:true});
  }, [open]);
  const enabled = container && /^GTM-[A-Z0-9]+$/.test(container);
  useEffect(() => {
    if (!enabled || location.hostname !== 'orbisnest.com') return;
    try {
      const choice = localStorage.getItem(preference);
      if (choice === 'yes') loadTags();
      else if (choice !== 'no') setOpen(true);
    } catch { return; }
    function sync(e: StorageEvent) {
      if (e.key !== preference) return;
      if (e.newValue === 'yes') loadTags();
      else if (document.getElementById('orbisnest-gtm')) location.reload();
      setOpen(false);
    }
    window.addEventListener('storage', sync);
    return () => window.removeEventListener('storage', sync);
  }, [enabled]);
  if (!enabled) return null;
  function choose(allow: boolean) {
    if (fromFooter.current) settings.current?.focus({preventScroll:true});
    setOpen(false);
    try { localStorage.setItem(preference, allow ? 'yes' : 'no'); } catch { return; }
    if (allow) loadTags();
    else if (document.getElementById('orbisnest-gtm')) location.reload();
  }
  return <>
    <button type="button" ref={settings} aria-expanded={open} onClick={() => {
      fromFooter.current = true;
      if (open) panel.current?.focus({preventScroll:true});
      setOpen(true);
    }}>Cookie settings</button>
    {open && createPortal(<aside ref={panel} tabIndex={-1} aria-labelledby="cookie-title" className={styles.panel}>
      <div className={styles.heading}>
        <Cookie size={30} strokeWidth={1.8} aria-hidden/>
        <strong id="cookie-title">Your cookie choices</strong>
        <Link href="/privacy-policy/">Privacy policy</Link>
      </div>
      <p>With your permission, we use optional cookies to count page visits and form submissions.</p>
      <div className={styles.actions}>
        <button type="button" onClick={() => choose(false)}>Decline</button>
        <button type="button" onClick={() => choose(true)}>Allow cookies</button>
      </div>
    </aside>, document.body)}
  </>;
}
