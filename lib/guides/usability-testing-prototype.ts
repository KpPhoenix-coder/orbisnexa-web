import type {Article} from '../articles';

export const usabilityTesting: Article = {
  slug: 'usability-testing-prototype',
  category: 'UI/UX design',
  title: 'How to test a prototype with users',
  seoTitle: 'How to run a usability test on a UI prototype',
  updated: '2026-12-17',
  summary: 'Use a booking task to spot confusing labels and missed steps before development.',
  description: 'Plan a moderated usability test for a website or app prototype. Use a realistic booking task, a neutral script and an observation checklist to prioritise fixes.',
  photo: {
    name: 'prototype-sketch', height: 960,
    alt: 'A designer sketching a mobile screen and its controls on paper',
    credit: 'Kelly Sikkema',
    url: 'https://unsplash.com/photos/person-writing-on-white-paper-io0ZLYbu31s',
  },
  intro: 'Give someone a realistic task, watch how they approach it and note where they hesitate or need help. A clickable prototype is enough to test the labels and decisions in a booking flow before writing production code.',
  sections: [
    {
      id: 'task', title: 'Choose a decision the design needs to answer',
      paragraphs: [
        'Imagine a customer needs to move a Friday appointment to Monday. Your team is deciding whether customers can find that option inside the appointment details or need a separate action on the bookings screen.',
        'Recruit people who have booked a similar service. Give them a test account with an existing appointment and a few available alternatives. Use the device they would normally reach for when their plans change.',
      ],
      example: {
        title: 'A task you can read aloud',
        text: '“You have an appointment this Friday at 3 pm. You’ve just learnt you’ll be travelling that afternoon. Find out whether you can move the appointment to Monday morning and show me how you’d do it.”',
      },
    },
    {
      id: 'moderation', title: 'Run the session without giving away the route',
      paragraphs: [
        'Explain that the design is still being worked on and that any confusing moment is useful. Avoid mentioning the button label in the task. If you say “Use Reschedule”, you’ve already told the participant which word to look for.',
        'Allow a pause before asking a question. Try “What are you looking for here?” when someone stops. If they reach a part of the prototype that doesn’t work, explain the limitation and record where you had to step in.',
      ],
      reference: {title: 'GOV.UK guide to moderated usability testing', href: 'https://www.gov.uk/service-manual/user-research/using-moderated-usability-testing'},
    },
    {
      id: 'observations', title: 'Record what people actually do',
      paragraphs: [
        'Ask a second team member to take notes so the moderator can listen. Capture the action first, then put possible explanations in a separate column. This gives the designer evidence to revisit after the session.',
      ],
      checklist: [
        'First action — which link did the participant choose from the account screen?',
        'Recovery — did they find their way back after taking a wrong turn?',
        'Assistance — what hint, if any, did the moderator give?',
        'Outcome — can the participant tell you the new date and whether the Friday slot is still booked?',
      ],
    },
    {
      id: 'retest', title: 'Choose a fix and repeat the task',
      paragraphs: [
        'Suppose someone reaches the confirmation screen but believes both appointments are active. The problem may be the confirmation message. Try showing the old and new times together with a short sentence confirming the change.',
        'Give the revised prototype to a fresh participant. Ask them to describe their appointment after the task. If they can explain which booking is active without help, you have a concrete reason to carry that design into development.',
      ],
    },
  ],
  service: { name: 'UI/UX design', slug: 'ui-ux-design' },
  related: ['planning-a-business-website', 'offline-first-mobile-app-development'],
};
