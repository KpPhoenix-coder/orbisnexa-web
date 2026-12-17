import type {Article} from '../articles';

export const shipmentTracking: Article = {
  slug: 'shipment-tracking-software',
  industry: 'logistics',
  category: 'Logistics',
  title: 'How to handle delayed shipment updates',
  seoTitle: 'Shipment Tracking for Late or Missing Scans',
  updated: '2026-12-17',
  summary: 'Build a shipment timeline that still makes sense when a carrier scan arrives late.',
  description: 'Design shipment tracking software that handles late scans, flags gaps for dispatchers and gives customers a clear update when a delivery is delayed.',
  photo: {
    name: 'delivery-van', height: 2160,
    alt: 'A delivery worker loading cardboard parcels into the back of a yellow van',
    credit: 'Claudio Schwarz',
    url: 'https://unsplash.com/photos/delivery-person-loading-cardboard-boxes-a85IYeAXgxU',
  },
  intro: 'A driver delivers a parcel at 2 pm. Ten minutes later, an older depot scan reaches the tracking page and the parcel appears to be back in transit. Recording when each scan happened and when it arrived helps dispatchers explain the difference.',
  sections: [
    {
      id: 'timeline', title: 'Keep two times for every scan',
      paragraphs: [
        'Store the time the carrier recorded the event along with the time your system received it. Keep the carrier’s message, parcel reference and location when supplied. If one order ships in two boxes, give each box its own timeline.',
        'EasyPost, for example, provides a current status alongside a history of tracking events. Location detail varies by carrier. When EasyPost cannot establish the local time zone from the location, it uses UTC. Compare timestamps on the same time basis and label the time zone on the screen.',
      ],
      reference: {title: 'EasyPost tracker and scan history documentation', href: 'https://docs.easypost.com/docs/trackers'},
    },
    {
      id: 'late-event', title: 'Handle a late scan without reversing delivery',
      paragraphs: [
        'Keep older events in the history. Before changing the headline status, compare the event with the carrier’s current record. Give an explicit correction or return its own handling so a genuine change still reaches the customer.',
      ],
      example: {
        title: 'Check the order of events',
        text: 'When a depot scan arrives after proof of delivery, sort the history by the time each event happened. Keep the receipt times for dispatchers investigating the delay. If the carrier still confirms delivery, keep the delivery time on the customer page and skip the late departure notification.',
      },
    },
    {
      id: 'dispatch', title: 'Decide when dispatch should investigate',
      paragraphs: [
        'List the checkpoints you expect on each route. An overnight journey between depots might normally go several hours without a scan. A scheduled local pickup that has passed its collection window calls for a different response.',
        'For each missed checkpoint, show the dispatcher the last confirmed event, the promised window and the person handling the follow-up. Set a time to check again. If the carrier has given no revised estimate, tell the customer when to expect an update.',
      ],
    },
    {
      id: 'test', title: 'Test the customer tracking page',
      paragraphs: [
        'Replay a short set of scans before connecting a new carrier. Compare what the customer sees with the history available to the dispatcher.',
      ],
      checklist: [
        'Send the same pickup event twice and check that the customer receives one alert.',
        'Leave the scan location empty and confirm the map does not invent a position.',
        'Deliver one of two parcels and check that the other still shows its own status.',
        'Simulate a carrier correction and verify that staff can see what changed and when.',
      ],
    },
  ],
  service: {name: 'API integration', slug: 'api-integration'},
  related: ['offline-first-mobile-app-development', 'prevent-duplicate-webhook-orders'],
};
