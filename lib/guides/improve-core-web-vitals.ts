import type {Article} from '../articles';

export const coreWebVitals: Article = {
  slug: 'improve-core-web-vitals',
  category: 'Web development',
  title: 'How to improve Core Web Vitals',
  seoTitle: 'Improve Core Web Vitals on a Business Website',
  updated: '2026-12-17',
  summary: 'Find out why a page loads slowly, responds late or moves as a customer taps.',
  description: 'Use Core Web Vitals to investigate slow images, delayed interactions and moving layouts. Learn what LCP, INP and CLS mean for a business website.',
  photo: {
    name: 'website-performance', height: 1800,
    alt: 'A developer working on website code on a laptop beside a window',
    credit: 'Nubelson Fernandes',
    url: 'https://unsplash.com/photos/person-coding-on-laptop-workspace-UcYBL5V0xWQ',
  },
  intro: 'Start with a page where visitors do something important. A slow product photo, an unresponsive filter and a moving enquiry button feel different to a customer, and each points to a different performance check.',
  sections: [
    {
      id: 'measure', title: 'Read the three Core Web Vitals',
      paragraphs: [
        'Open the page in PageSpeed Insights and look at the real user data when it’s available. Check whether the report covers the specific URL or the entire site. A fast homepage can conceal problems in a catalogue template that loads a large image gallery.',
        'Google’s recommended thresholds apply at the 75th percentile of visits, with mobile and desktop considered separately. That means at least three in four measured visits need to reach the target for each metric.',
      ],
      checklist: [
        'Largest Contentful Paint (LCP) measures when the largest visible image or text block appears. Aim for 2.5 seconds or less.',
        'Interaction to Next Paint (INP) measures how quickly the screen responds to interactions. Aim for 200 milliseconds or less.',
        'Cumulative Layout Shift (CLS) measures unexpected movement on the page. Aim for a score of 0.1 or less.',
      ],
      reference: {title: 'Google’s Core Web Vitals definitions and thresholds', href: 'https://web.dev/articles/vitals'},
    },
    {
      id: 'lcp', title: 'Find what delays the main image',
      paragraphs: [
        'If a product photograph is the LCP element, look at when its download starts. A photograph that begins loading only after a gallery script runs has a discovery problem. A photograph that starts promptly but transfers several megabytes has a file size problem.',
        'Make the main image available in the initial page markup, supply sizes suitable for different screens and let the browser request it immediately. Save lazy loading for images farther down the page.',
      ],
      reference: {title: 'How to diagnose and improve LCP', href: 'https://web.dev/articles/optimize-lcp'},
    },
    {
      id: 'interactions', title: 'Test a slow interaction on a phone',
      paragraphs: [
        'Open the catalogue on a phone and change the price filter. Watch for feedback from the control itself. If it stays frozen while the page rebuilds hundreds of product cards, record the interaction in browser performance tools.',
        'Try showing the selected filter immediately and updating only the affected results. Test a second filter change while the first request is still running. The final product list should match the last choice.',
      ],
      reference: {title: 'How to investigate slow interactions', href: 'https://web.dev/articles/optimize-inp'},
    },
    {
      id: 'layout', title: 'Keep the page steady while it loads',
      paragraphs: [
        'Reload a page with a slow connection and watch the enquiry button. An image, promotional banner or embedded booking form that appears late can push it down just as a visitor taps.',
      ],
      example: {
        title: 'A simple layout check',
        text: 'A banner is twice as wide as it is tall. In a 360-pixel content area, reserve 180 pixels of height for it before the image arrives. Repeat the test at desktop width and check that the reserved space still matches the artwork.',
      },
      reference: {title: 'How to prevent unexpected layout shifts', href: 'https://web.dev/articles/optimize-cls'},
    },
    {
      id: 'verify', title: 'Check the result after release',
      paragraphs: [
        'Repeat the same tasks on the same device before and after the change. Use lab tests to spot immediate regressions. Check field data again as new visits accumulate, and keep a note of the release date so you can relate a change to the right deployment.',
      ],
      reference: {title: 'How to interpret PageSpeed Insights data', href: 'https://developers.google.com/speed/docs/insights/v5/about'},
    },
  ],
  service: { name: 'Website development', slug: 'web-development' },
  related: ['planning-a-business-website', 'website-maintenance-checklist'],
};
