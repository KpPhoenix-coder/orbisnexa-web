import type {Article} from '../articles';

export const offlineApps: Article = {
  slug: 'offline-first-mobile-app-development',
  category: 'Mobile apps',
  title: 'What should a mobile app do offline?',
  seoTitle: 'Offline-First Mobile Apps for Field Teams',
  updated: '2026-12-17',
  summary: 'Plan what field teams can view, save and sync when mobile coverage drops.',
  description: 'Design an offline-first mobile app for field teams. Plan local storage, pending updates, sync conflicts and field tests for unreliable mobile connections.',
  photo: {
    name: 'offline-map', height: 960,
    alt: 'A gloved hand holding a phone with a map on a remote mountain trail',
    credit: 'Hendrik Morkel',
    url: 'https://unsplash.com/photos/a-person-holding-a-cell-phone-with-a-map-on-it-tNANHHxTdQY',
  },
  intro: 'An offline-first app lets people finish essential work when the connection drops. Decide what the phone can show from its last update, what it can save for later and which actions need a live answer.',
  sections: [
    {
      id: 'offline-tasks', title: 'Decide what has to work without a signal',
      paragraphs: [
        'A technician opens a job sheet in a basement plant room. The customer has already shown them the fault. The technician needs the equipment number, the previous visit notes and a place to record a repair. A spinning loading indicator at this point can mean a second visit.',
        'Walk through the job with a field worker. Mark the point at which they usually lose reception. Check whether they open the app before leaving the office or only when they reach the equipment.',
      ],
      checklist: [
        'Available offline — today’s assigned jobs, equipment details and the last visit summary, with the time of the last refresh.',
        'Saved for later — repair notes, readings and photos that the phone can keep until it reconnects.',
        'Live confirmation required — reserving the last spare part or booking a time slot another technician could take.',
      ],
    },
    {
      id: 'local-storage', title: 'Make a local save visible',
      paragraphs: [
        'Store the job details the technician needs on the device before the visit. Android’s offline-first architecture guidance describes a local data source that the rest of the app can read while the network is unavailable.',
        'Keep a pending change on the phone until the server confirms it. Show the difference between “Saved on this phone” and “Synced”. If an upload fails, let the technician see the affected job, reopen the note and retry without entering it again.',
      ],
      reference: {title: 'Android Developers guide to offline-first apps', href: 'https://developer.android.com/topic/architecture/data-layer/offline-first'},
    },
    {
      id: 'conflicts', title: 'Handle two people editing the same job',
      paragraphs: [
        'Consider what happens when dispatch reschedules a visit while a technician is offline. Uploading an old copy of the entire job could undo the new appointment. Send the specific change, then check which version of the job the technician saw.',
      ],
      example: {
        title: 'A conflict worth showing to a person',
        text: 'The technician adds a repair note at 10 am. Dispatch cancels the job at 10.15 am. At 11 am the phone reconnects. Preserve the note and flag the cancelled job for review. Dispatch can confirm the work that took place before deciding whether to reopen it.',
      },
    },
    {
      id: 'field-tests', title: 'Test the gaps between connections',
      paragraphs: [
        'Load a test assignment, switch on flight mode and complete the visit. Close and reopen the app while still offline. Check the saved text and every attachment before restoring the connection.',
        'Repeat the test with a connection that drops during a photo upload. Compare the phone with the dispatcher’s screen. Both should eventually show the same job, one copy of the note and the expected number of photos.',
      ],
    },
  ],
  service: { name: 'Mobile app development', slug: 'mobile-app-development' },
  related: ['prevent-duplicate-webhook-orders', 'usability-testing-prototype'],
};
