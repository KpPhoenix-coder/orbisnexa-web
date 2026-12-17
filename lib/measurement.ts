type Conversion = 'project_inquiry' | 'developer_inquiry' | 'job_application';

export const container = process.env.NEXT_PUBLIC_GTM_ID ?? 'GTM-WL4RP2R6';
export const preference = 'orbisnest-analytics';
type AnalyticsWindow = Window & {dataLayer?: object[]};

export function pushEvent(event: Conversion | 'gtm.js') {
  try {
    if (!container || localStorage.getItem(preference) !== 'yes') return;
    const queue = (window as AnalyticsWindow).dataLayer ??= [];
    queue.push(event === 'gtm.js' ? {event, 'gtm.start': Date.now()} : {event});
  } catch {
    // Browser privacy controls and tag failures must never interrupt a submission.
  }
}
