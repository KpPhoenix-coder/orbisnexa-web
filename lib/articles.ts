import type {ArticleCard} from './blog';
import type {industryContent} from './industry-content';
import {clinicScheduling} from './guides/clinic-appointment-scheduling';
import {retailInventory} from './guides/retail-inventory-sync';
import {propertyEnquiries} from './guides/real-estate-crm-lead-tracking';
import {admissionsPortal} from './guides/online-admissions-portal-checklist';
import {shipmentTracking} from './guides/shipment-tracking-software';
import {softwareBrief} from './guides/custom-software-project-brief';
import {offlineApps} from './guides/offline-first-mobile-app-development';
import {usabilityTesting} from './guides/usability-testing-prototype';
import {supportAssistant} from './guides/test-ai-customer-support-chatbot';
import {webhookOrders} from './guides/prevent-duplicate-webhook-orders';
import {coreWebVitals} from './guides/improve-core-web-vitals';
import {crmMigration} from './guides/crm-data-migration-checklist';
import {websiteMaintenance} from './guides/website-maintenance-checklist';

export type Article = {
  slug: string;
  category: string;
  title: string;
  seoTitle: string;
  summary: string;
  description: string;
  updated: string;
  published?: string;
  photo: { name: string; height: number; alt: string; credit: string; url: string };
  intro: string;
  sections: {
    id: string;
    title: string;
    paragraphs: string[];
    checklist?: string[];
    example?: { title: string; text: string; figures?: [string, string][] };
    reference?: { title: string; href: string };
  }[];
  service: { name: string; slug: string };
  industry?: keyof typeof industryContent;
  related?: string[];
};

// Newest guides first. The homepage preview, archive pages and sitemap use this order.
export const posts: Article[] = [
  clinicScheduling, retailInventory, propertyEnquiries, admissionsPortal, shipmentTracking,
  softwareBrief, offlineApps, usabilityTesting, supportAssistant,
  webhookOrders, coreWebVitals, crmMigration, websiteMaintenance,
  {
    slug: 'custom-crm-or-off-the-shelf',
    category: 'CRM strategy',
    title: 'Should you build or buy your CRM?',
    seoTitle: 'Custom CRM vs off-the-shelf CRM for sales teams',
    updated: '2026-12-17',
    summary: 'Test a sales handover and compare three years of custom and off-the-shelf CRM costs.',
    description: 'Compare custom and off-the-shelf CRM software with a sales handover test, a three-year cost calculation and a checklist for your first trial.',
    photo: {
      name: 'crm-workshop', height: 810,
      alt: 'Four colleagues discussing a workflow at a desktop computer',
      credit: 'Vitaly Gariev', url: 'https://unsplash.com/photos/team-collaborating-around-a-computer-in-an-office-UikYLDQj9_I',
    },
    intro: 'Choose an off-the-shelf CRM if it handles your sales process with simple configuration. Consider a custom build when pricing, approvals or handovers still need manual work.',
    sections: [
      {
        id: 'sales-handover', title: 'Test your sales process in a CRM',
        paragraphs: [
          'A customer calls to accept a revised quote. The person who negotiated it is on leave. Can a colleague find the agreed price, confirm who approved it and send the order to dispatch without opening a private inbox? That’s a useful first test for a customer relationship management (CRM) system.',
          'Choose a recent enquiry that took a few unexpected turns. Remove personal details before recreating it in a trial account. Ask someone from sales and someone from operations to take turns at the keyboard. Give them the same starting information and let them work without instructions from the vendor.',
          'Watch where they leave the CRM. A quick check of a stock level may be fine. Copying the same delivery address into three tools on every order deserves a closer look.',
        ],
        checklist: [
          'Add a second enquiry from the same customer. Can the team spot the existing record?',
          'Revise the quote and request a discount. Can a manager see exactly what changed?',
          'Reassign the deal. Can the new owner find the next action and its due date?',
          'Mark the deal as won. Does dispatch receive the final order just once?',
        ],
      },
      {
        id: 'configuration', title: 'When is CRM configuration enough?',
        paragraphs: [
          'Try changing the pipeline stages and fields first. For example, a distributor might need separate stages for a sample request and a bulk order. HubSpot supports custom deal stages, so a difference in terminology alone is a good reason to try configuration before commissioning software.',
          'If the only missing piece is a stock check, ask for a small integration with the inventory system. A custom CRM becomes a stronger candidate when several essential steps depend on one another, such as territory pricing, approval limits and stock reservations across multiple warehouses.',
        ],
        reference: { title: 'HubSpot’s guide to configuring pipelines', href: 'https://knowledge.hubspot.com/object-settings/set-up-and-customize-pipelines' },
      },
      {
        id: 'three-year-cost', title: 'Compare CRM costs over three years',
        paragraphs: [
          'Use the same number of users and the same requirements for both estimates. Include setup, data migration, training, support and the cost of leaving. For a custom system, ask who will maintain integrations when another supplier changes its software.',
        ],
        example: {
          title: 'Calculate the cost from your quotes',
          text: 'For a subscription, multiply the monthly price per user by the number of paid users and by 36. Add setup costs and any separately billed integrations. For a custom CRM, add the build quote to 36 months of hosting and maintenance. Divide the cost difference by 36 to see how much staff time or other expense the higher-priced option would need to save each month.',
        },
      },
      {
        id: 'trial', title: 'Make the build or buy decision',
        paragraphs: [
          'Run the handover again with a second salesperson. Record how long it takes, which details get missed and whether a manager has to intervene. Try exporting the customer, quote and activity history together.',
          'If the ready-made system passes the essential checks, start there. If a critical handover still fails, use that exact scenario as the brief for a custom prototype. You now have a clear way to judge the result.',
        ],
      },
    ],
    service: { name: 'CRM development', slug: 'crm-development' },
    related: ['crm-data-migration-checklist', 'custom-software-project-brief'],
  },
  {
    slug: 'ai-automation-first-steps',
    category: 'AI automation',
    title: 'How to test AI invoice processing',
    seoTitle: 'How to test AI invoice processing before rollout',
    updated: '2026-12-17',
    summary: 'Check invoice totals, missed fields and review time with a small AI pilot.',
    description: 'Plan a small AI invoice processing pilot. Build a test set, compare extracted fields against reviewed invoices and measure the time spent on corrections.',
    photo: {
      name: 'invoice-review', height: 1080,
      alt: 'A person reviewing an online invoice on a laptop at a desk',
      credit: 'SumUp', url: 'https://unsplash.com/photos/a-person-typing-on-a-laptop-on-a-desk-IIcjlBm610M',
    },
    intro: 'Test AI invoice processing against invoices your team has already checked. Measure missed fields, incorrect totals and the time it takes a reviewer to finish each draft.',
    sections: [
      {
        id: 'scope', title: 'Define your invoice processing pilot',
        paragraphs: [
          'A tool can read an invoice in seconds and still make the accounts team slower. If a reviewer has to hunt through three pages to check every figure, the time saved on typing soon disappears.',
          'Pick a single inbox and a small set of fields. Supplier name, invoice number, invoice date, currency and total are enough for a first trial. Ask the tool to prepare a draft and show the source page beside each value. Keep posting and payment outside the pilot.',
          'Time a few manual entries before switching anything on. Include the minutes spent checking line items, resolving duplicates and chasing missing information. Use the same starting and finishing points when you time the assisted process.',
        ],
      },
      {
        id: 'test-set', title: 'Build a realistic invoice test set',
        paragraphs: [
          'Build a small test set using approved, redacted copies of invoices from your suppliers. Have a reviewer record the correct values first. Keep a separate group of documents for the final check so that the team tests layouts it hasn’t already used to adjust the tool.',
        ],
        checklist: [
          'A multi-page invoice with a subtotal on page one and the final total on page two.',
          'A scan with a faint invoice number and a clearly printed purchase order number.',
          'Two files with different names that contain the same supplier invoice.',
          'A credit note that resembles an ordinary invoice from the same supplier.',
        ],
      },
      {
        id: 'measurement', title: 'Measure precision and recall',
        paragraphs: [
          'Check each field against the reviewed values. Precision tells you how often a value the system supplied was right. Recall tells you how many of the values you expected it found correctly. Track both by field. A good supplier name score can hide frequent mistakes in invoice totals.',
        ],
        example: {
          title: 'Score the invoice total',
          text: 'Count the totals that match the reviewed invoices. Divide that count by the number of totals the tool returned to get precision. Divide it by the number of totals the reviewers expected to get recall. Record wrong amounts and missing amounts separately so the team can see which errors take the most time to correct.',
        },
        reference: { title: 'How Google Cloud evaluates document extraction', href: 'https://docs.cloud.google.com/document-ai/docs/evaluate' },
      },
      {
        id: 'review', title: 'Compare manual and assisted review time',
        paragraphs: [
          'Give reviewers a way to correct a field, flag a duplicate or return a document for manual entry. Watch them use those controls. If people spend most of their time scrolling between a PDF and the draft, showing the relevant part of the page beside the field may help more than another round of model tuning.',
          'Compare time per completed invoice, the number of corrections and errors that slipped through review. Expand to another supplier only when the team can explain the remaining mistakes and handle them consistently.',
        ],
      },
    ],
    service: { name: 'AI automation', slug: 'ai-automation' },
    related: ['test-ai-customer-support-chatbot', 'crm-data-migration-checklist'],
  },
  {
    slug: 'planning-a-business-website',
    category: 'Web development',
    title: 'How to plan a business website',
    seoTitle: 'Business website planning and launch checklist',
    updated: '2026-12-17',
    summary: 'Turn buyer questions into useful pages and test the enquiry form on mobile.',
    description: 'Plan a business website with clear service pages, helpful search titles and a mobile enquiry form. Follow a practical checklist before you launch.',
    photo: {
      name: 'website-wireframe', height: 1080,
      alt: 'Hand-drawn website layout on paper beside an orange pen',
      credit: 'Compagnons', url: 'https://unsplash.com/photos/website-wireframe-sketch-on-paper-4UGmm3WRUoQ',
    },
    intro: 'Start with your buyers’ most common questions. Use them to plan service pages, write clear search titles and test the enquiry process on a phone before launch.',
    sections: [
      {
        id: 'buyer-questions', title: 'Map buyer questions to website pages',
        paragraphs: [
          'Imagine a wholesale buyer looking for a supplier of dehydrated onion flakes. They want to check the cut size, compare packaging options and ask for a price. Sketch how they would do those three things on a phone.',
          'Ask the person who answers enquiries to bring five recent conversations. Underline the questions customers asked before they agreed to a call or requested a quote. Group questions that belong together, then decide which page should answer each group.',
          'For the supplier, a category page can help people compare flakes, granules and powder. A product page can explain the sizes and packaging available for one item. A buyer arriving directly from search should be able to request that item without visiting the homepage first.',
        ],
      },
      {
        id: 'search', title: 'Write useful page titles and headings',
        paragraphs: [
          'Give each important page a distinct title that names the product or service. Use a clear main heading and put the answer to the buyer’s first question close to it. Link to related pages with words that describe what the visitor will find.',
        ],
        example: {
          title: 'A product page brief',
          text: 'Use “Dehydrated onion flakes for wholesale buyers” as the heading. Show a close-up photo, a size guide and the available pack sizes. Follow them with “Request a quote for onion flakes”. Pass the product name into the form so the buyer doesn’t have to type it again.',
        },
        reference: { title: 'Google’s SEO starter guide', href: 'https://developers.google.com/search/docs/fundamentals/seo-starter-guide' },
      },
      {
        id: 'enquiry-form', title: 'Keep the enquiry form short',
        paragraphs: [
          'Decide what the sales team needs to send a useful first reply. A buyer may know the destination and approximate quantity but have no idea which shipping terms to select. Leave that decision for the conversation if it can wait.',
          'Give each control a visible label that stays in place while the visitor types. Connect the label to its field so keyboard and screen reader users can identify it. If a quantity is invalid, explain what to change and keep the rest of the form filled in.',
        ],
        reference: { title: 'W3C guidance on form labels', href: 'https://www.w3.org/WAI/tutorials/forms/labels/' },
      },
      {
        id: 'launch', title: 'Business website launch checklist',
        paragraphs: [
          'Ask someone unfamiliar with the site to request a quote without help. Watch where they pause. Follow the test enquiry all the way to the person responsible for replying.',
        ],
        checklist: [
          'Open a product page on a phone over mobile data and check that the photos and specifications are easy to read.',
          'Complete the form using a keyboard and correct a deliberately invalid entry.',
          'Confirm that the buyer sees a success message and that the right inbox receives the product and contact details.',
          'If you replaced an older site, open an old product link and confirm it reaches the matching new page.',
        ],
      },
    ],
    service: { name: 'Website development', slug: 'web-development' },
    related: ['improve-core-web-vitals', 'usability-testing-prototype'],
  },
];

export const articlePath = (post: Article) => '/blog/' + post.slug + '/';
export const articlePhoto = (post: Article, width: 320 | 640 | 1440 = 1440) => width === 320
  ? '/responsive/' + post.photo.name + '-320.webp' : '/blog/' + post.photo.name + '-' + width + '.webp';

export function readingMinutes(post: Article) {
  const text = [post.intro, ...post.sections.flatMap(section =>
    [section.title, ...section.paragraphs, ...(section.checklist ?? []), section.example?.text]
  )].join(' ');
  return Math.ceil(text.trim().split(/\s+/).length / 220);
}

export function articleCard(post: Article): ArticleCard {
  return {
    href: articlePath(post), title: post.title, category: post.category, summary: post.summary,
    minutes: readingMinutes(post), image: articlePhoto(post), height: post.photo.height, thumbnail: articlePhoto(post, 640),
    alt: post.photo.alt, keywords: [post.industry, post.service.name, post.seoTitle, post.description, ...post.sections.map(section => section.title)].join(' '),
  };
}

export function relatedPosts(post: Article) {
  const suggestions = (post.related ?? []).map(slug => posts.find(item => item.slug === slug))
    .filter((item): item is Article => Boolean(item));
  const matching = posts.filter(item => item.category === post.category || item.service.slug === post.service.slug);
  return [...new Set([...suggestions, ...matching, ...posts])].filter(item => item.slug !== post.slug).slice(0, 2);
}
