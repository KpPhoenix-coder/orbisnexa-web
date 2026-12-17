import type {Article} from '../articles';

export const propertyEnquiries: Article = {
  slug: 'real-estate-crm-lead-tracking',
  industry: 'real-estate',
  category: 'Real estate',
  title: 'How to track property enquiries in a CRM',
  seoTitle: 'Real Estate CRM Lead Tracking and Viewings',
  updated: '2026-12-17',
  summary: 'Keep each listing, viewing and follow-up connected when a buyer asks about several homes.',
  description: 'Set up real estate CRM lead tracking for buyers who enquire about multiple listings. Assign agents, manage viewings and spot overdue follow-ups.',
  photo: {
    name: 'apartment-listings', height: 961,
    alt: 'Apartment buildings with balconies and trees beneath a clear blue sky',
    credit: 'malwina nogaj',
    url: 'https://unsplash.com/photos/modern-apartment-buildings-with-balconies-under-blue-sky-Qu1W2F-Lpm4',
  },
  intro: 'One buyer can be ready to view a flat on Saturday and still be waiting for the floor plan of another. Keep one contact for the buyer and track each property enquiry separately so the agent can see both commitments.',
  sections: [
    {
      id: 'records', title: 'Separate the buyer from the enquiry',
      paragraphs: [
        'Imagine a buyer asks about two flats through your website. The first form saves the listing reference in a field on the contact. The second form replaces it. By the time the agent calls, the first listing has disappeared from the buyer’s record.',
        'Keep contact details on the buyer record. Give each enquiry its own listing reference, question, time received and next action. Link these records so an agent can open the buyer and see all the properties under discussion.',
        'For example, HubSpot supports associations between contacts and deals. A team that creates deals only after a viewing can start with linked activities and create the deal later.',
      ],
      reference: {title: 'How HubSpot connects CRM records', href: 'https://knowledge.hubspot.com/records/associate-records'},
    },
    {
      id: 'capture', title: 'Pass the listing reference with the form',
      paragraphs: [
        'Send a stable property ID when the buyer submits the enquiry. A title such as “Two-bedroom flat near the park” can describe several units. Save the listing URL and the advertised price at the time of the enquiry as well, so agents can explain a later change.',
      ],
      example: {
        title: 'Two enquiries from one buyer',
        text: 'Book a viewing for one listing and create a task to send the floor plan for another. Complete the floor plan task and confirm that the viewing stays on the calendar. If an agent withdraws one listing, the other enquiry should stay open.',
      },
    },
    {
      id: 'handover', title: 'Give the next call an owner',
      paragraphs: [
        'Assign an agent and a due time as soon as a new enquiry reaches the team. If an agent is away, send the task to a monitored queue. A short note about what the buyer asked for helps the next person pick up the conversation.',
        'After a viewing, record the outcome and agree on the next action. “Send the parking plan on Monday” gives the agent a specific task to finish.',
      ],
    },
    {
      id: 'review', title: 'Check the follow-up list each morning',
      paragraphs: [
        'Start with enquiries that have no owner, overdue calls and completed viewings with no recorded outcome. Test the list with one buyer and two properties before importing the rest of your leads.',
      ],
      checklist: [
        'Submit the form for two different flats with the same test email address.',
        'Reschedule one viewing and confirm the reminder follows the new time.',
        'Reassign the second enquiry and check that its question and due date reach the new agent.',
      ],
    },
  ],
  service: {name: 'CRM development', slug: 'crm-development'},
  related: ['custom-crm-or-off-the-shelf', 'crm-data-migration-checklist'],
};
