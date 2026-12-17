type Conversion = 'project_inquiry' | 'developer_inquiry' | 'job_application';

export const container = process.env.NEXT_PUBLIC_GTM_ID ?? 'GTM-WL4RP2R6';
export const preference = 'orbisnest-analytics';
type AnalyticsWindow = Window & {dataLayer?: object[]};
const measurementId = 'G-KCBL0W2XQ5';

// Google tags consume the standard gtag Arguments object from GTM's queue.
function command(..._args: unknown[]) {
  ((window as AnalyticsWindow).dataLayer ??= []).push(arguments);
}

export function pushEvent(event: Conversion | 'gtm.js') {
  try {
    if (!container || localStorage.getItem(preference) !== 'yes') return;
    if (location.hostname !== 'orbisnest.com') return;
    if (event === 'gtm.js') {
      command('consent', 'default', {
        analytics_storage: 'granted', ad_storage: 'denied',
        ad_user_data: 'denied', ad_personalization: 'denied',
      });
      command('set', {allow_google_signals: false, allow_ad_personalization_signals: false});
      ((window as AnalyticsWindow).dataLayer ??= []).push({event, 'gtm.start': Date.now()});
    } else {
      command('event', event, {send_to: measurementId});
    }
  } catch {
    // Browser privacy controls and tag failures must never interrupt a submission.
  }
}
