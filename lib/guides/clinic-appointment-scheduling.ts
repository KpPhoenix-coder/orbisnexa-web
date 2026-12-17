import type {Article} from '../articles';

export const clinicScheduling: Article = {
  slug: 'clinic-appointment-scheduling',
  industry: 'healthcare',
  category: 'Healthcare',
  title: 'How to prevent double bookings at a clinic',
  seoTitle: 'Clinic Scheduling Without Double Bookings',
  updated: '2026-12-17',
  summary: 'Keep phone bookings, online appointments and rescheduled visits on one calendar.',
  description: 'Plan clinic appointment scheduling software that checks availability, handles competing requests and sends the right reminder when a patient changes a visit.',
  photo: {
    name: 'clinic-reception', height: 960,
    alt: 'A receptionist checking a tablet at a front desk near the entrance',
    credit: 'Bluestonex',
    url: 'https://unsplash.com/photos/woman-using-a-tablet-at-a-reception-desk-Li6MH3rfyPo',
  },
  intro: 'A receptionist offers a caller the last slot on Friday. At the same moment, someone selects it online. To avoid confirming both visits, the desk and the patient portal need to check the same calendar when they save the booking.',
  sections: [
    {
      id: 'availability', title: 'Work out what each visit needs',
      paragraphs: [
        'Pick one type of appointment and ask the receptionist to walk you through a busy morning. Which branch can take the booking? Does a visit need a particular room as well as a practitioner? How long does the room stay occupied?',
        'Suppose two practitioners share a room. One has a gap from 10 to 10:30, but the other is using the room until 10:15. A half-hour visit cannot fit. Check every resource for the full duration before showing a time to the patient.',
      ],
    },
    {
      id: 'confirmation', title: 'Decide when a slot is confirmed',
      paragraphs: [
        'If a team member needs to approve a request, tell the patient when to expect an answer. A screen that says “Request received” should explain whether the slot is being held. Save “Appointment confirmed” for a booking that has a definite time and place.',
        'HL7’s FHIR standard distinguishes pending appointments from booked ones. When connecting a portal to an existing clinic system, ask which status the system returns after a successful request and which status should trigger a confirmation.',
      ],
      reference: {title: 'HL7 FHIR appointment status definitions', href: 'https://hl7.org/fhir/R4/codesystem-appointmentstatus.html'},
    },
    {
      id: 'competing-requests', title: 'Test two requests for the last slot',
      paragraphs: [
        'Checking availability when the page opens leaves a gap while the patient fills in the form. Have the booking system check capacity and reserve the time in a single operation. Every booking channel needs to use that same rule.',
      ],
      example: {
        title: 'A two-screen booking test',
        text: 'Open Friday at 4 pm on a phone and on the reception computer using test accounts. Confirm at the desk first, then submit on the phone. The second screen should offer the next available times and keep the details already entered. Check that only one confirmation went out.',
      },
    },
    {
      id: 'rescheduling', title: 'Follow a rescheduled appointment',
      paragraphs: [
        'Move the test visit to Monday. Compare the patient’s view, the reception calendar and the queue of reminders. A correct calendar can still leave an old text message waiting to go out.',
      ],
      checklist: [
        'If Monday fills up during the change, keep the Friday booking and explain what happened.',
        'After a successful move, check that Friday is available again and Monday appears once.',
        'Verify that the next reminder shows the new date, time and branch.',
        'Open the old confirmation link and check that it leads to the current appointment details after sign-in.',
      ],
    },
  ],
  service: {name: 'Website development', slug: 'web-development'},
  related: ['usability-testing-prototype', 'custom-software-project-brief'],
};
