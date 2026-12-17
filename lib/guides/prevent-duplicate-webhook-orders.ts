import type {Article} from '../articles';

export const webhookOrders: Article = {
  slug: 'prevent-duplicate-webhook-orders',
  category: 'API integration',
  title: 'How to prevent duplicate webhook orders',
  seoTitle: 'Prevent duplicate orders in webhook integrations',
  updated: '2026-12-17',
  summary: 'Keep a retried payment notification from creating a second shipment.',
  description: 'Learn how to handle webhook retries, event IDs and out-of-order updates in an ecommerce integration. Test that one paid order creates one shipment.',
  photo: {
    name: 'shipping-labels', height: 917,
    alt: 'Two labelled parcels and a portable label printer on a packing floor',
    credit: 'Karori Production',
    url: 'https://unsplash.com/photos/brown-shipping-boxes-next-to-a-small-label-printer-cpwP43LnGRk',
  },
  intro: 'A payment provider may send the same event more than once. Record the incoming event and give the action it triggers a stable identity, so a retry can finish an interrupted job without booking another parcel.',
  sections: [
    {
      id: 'delivery', title: 'Trace one payment through the order system',
      paragraphs: [
        'Picture a checkout that sends a paid order to a warehouse. The warehouse accepts the booking, but the response never reaches the shop. From the shop’s perspective the request timed out. From the warehouse’s perspective a parcel is ready to pick.',
        'Start by tracing the provider’s event ID, the shop’s order number and the warehouse booking reference. If the event appears twice and there’s one booking, the integration may already be handling retries correctly. Two booking references for the same parcel point to a different problem.',
        'Stripe documents both duplicate webhook deliveries and the possibility of events arriving out of order. Build your receiving process around the delivery behaviour of each provider you use.',
      ],
      reference: {title: 'Stripe documentation on webhook delivery and retries', href: 'https://docs.stripe.com/webhooks'},
    },
    {
      id: 'deduplication', title: 'Separate the notification from the shipment',
      paragraphs: [
        'After validating a notification, save it with a unique combination of provider, account and event ID. Record the pending work in the same database transaction so an interruption cannot leave an accepted event with no job to run. Acknowledge receipt after that durable save.',
        'Two different events can still point to the same paid order. Give the fulfilment request its own unique key and reuse it whenever the worker retries the same operation. This is called idempotency.',
      ],
      example: {
        title: 'One order, two legitimate parcels',
        text: 'When items in one order ship from different warehouses, assign each parcel a separate fulfilment ID. Replay the first parcel’s request with the same ID and check that the warehouse returns the original booking. The second parcel should still get a new booking. Using the order number alone would block it.',
      },
    },
    {
      id: 'recovery', title: 'Resolve an uncertain booking before retrying',
      paragraphs: [
        'If the warehouse API accepts an idempotency key, follow its documented rules for reusing that key. Otherwise, check whether it can find the existing booking by the shop’s fulfilment reference.',
        'When neither option is available, mark the outcome as uncertain and send it to a review queue. A local “processed” flag alone cannot tell you what happened at a remote warehouse after a timeout.',
      ],
    },
    {
      id: 'test-plan', title: 'Run four integration tests before launch',
      paragraphs: [
        'Use the provider’s test environment and a warehouse simulator. Check the final shipment records as well as the responses returned to the sender.',
      ],
      checklist: [
        'Deliver the same event twice at the same time. The warehouse gets one booking.',
        'Send two different payment events for the same parcel. The second event finds the existing fulfilment request.',
        'Simulate a timeout after the warehouse accepts a booking. Recovery finds that booking or requests a review.',
        'Deliver an older status update after dispatch. The order stays dispatched and the late event remains visible in the history.',
      ],
    },
  ],
  service: { name: 'API integration', slug: 'api-integration' },
  related: ['offline-first-mobile-app-development', 'crm-data-migration-checklist'],
};
