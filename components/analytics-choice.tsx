'use client';

import {useEffect, useState} from 'react';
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
    setOpen(false);
    try { localStorage.setItem(preference, allow ? 'yes' : 'no'); } catch { return; }
    if (allow) loadTags();
    else if (document.getElementById('orbisnest-gtm')) location.reload();
  }
  return <>
    <button type="button" onClick={() => setOpen(true)}>Cookie settings</button>
    {open && <aside aria-label="Analytics cookies" style={{position:'fixed',bottom:16,left:16,zIndex:10000,maxWidth:'min(400px, 100vw - 32px)',padding:20,borderRadius:16,background:'#0b2043',color:'white',boxShadow:'0 6px 30px #09193240',fontSize:15,lineHeight:1.55}}>
      We use optional Google Analytics cookies to measure page visits and completed inquiries and applications. You can change your choice in Cookie settings.
      <div style={{display:'flex',gap:24,marginTop:12,fontWeight:700}}>
        <button type="button" onClick={() => choose(false)}>Decline</button>
        <button type="button" onClick={() => choose(true)}>Allow analytics</button>
      </div>
    </aside>}
  </>;
}
