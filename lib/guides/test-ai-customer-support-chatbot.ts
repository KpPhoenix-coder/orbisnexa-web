import type {Article} from '../articles';

export const supportAssistant: Article = {
  slug: 'test-ai-customer-support-chatbot',
  category: 'AI automation',
  title: 'How to test an AI support chatbot',
  seoTitle: 'How to test an AI customer support chatbot',
  updated: '2026-12-17',
  summary: 'Check answers, follow-up questions and handovers before customers use your chatbot.',
  description: 'Test your AI support chatbot with real customer questions. Check policy accuracy, score handovers to agents and review missed escalations before launch.',
  photo: {
    name: 'customer-support', height: 960,
    alt: 'A support specialist wearing a headset at a workstation',
    credit: 'Vagaro',
    url: 'https://unsplash.com/photos/a-man-wearing-a-headset-sitting-in-front-of-a-computer-5skDrjF5EMw',
  },
  intro: 'Before an AI assistant answers customers, check three decisions separately. Can it answer from approved information, ask for one missing detail and recognise when a support agent needs to take over?',
  sections: [
    {
      id: 'test-questions', title: 'Build a test set from support questions',
      paragraphs: [
        'Start with a narrow topic such as changing a delivery address. Ask the support team to identify the questions that arrive most often, the ones that depend on order status and the exceptions only a person can resolve.',
        'Remove names, order numbers and addresses from the questions before testing. Include shorthand, spelling mistakes and follow-up messages. A customer who writes “Can I send it to work instead?” is testing whether the assistant follows the conversation across messages.',
        'Keep some questions out of the development process. Use them after each change to see whether the assistant can handle unfamiliar wording.',
      ],
      reference: {title: 'OpenAI guidance on evaluating AI applications', href: 'https://developers.openai.com/api/docs/guides/evaluation-best-practices'},
    },
    {
      id: 'expected-action', title: 'Define what a good answer looks like',
      paragraphs: [
        'For each question, record the relevant policy, the facts available to the assistant and the next action you expect. Let the wording vary. A reply can sound natural and still promise a change the business cannot make.',
      ],
      example: {
        title: 'Example from a delivery desk',
        text: 'Suppose a retailer allows address changes only before dispatch. If the parcel has shipped, the assistant should explain the restriction and offer the approved route to support. If it cannot see the order status, it should say so. In neither case can it claim the delivery address has changed.',
      },
    },
    {
      id: 'handover', title: 'Test the handover to a person',
      paragraphs: [
        'Open a test ticket from the customer side, then switch to the agent’s view. Look for enough context to let the agent continue without asking the customer to start again.',
      ],
      checklist: [
        'Can the agent see the customer’s original request and the last reply?',
        'Are confirmed order details clearly separated from details the customer still needs to provide?',
        'Does the assistant wait for the support system to confirm a ticket before showing a reference number?',
        'If the support queue is unavailable, does the customer get a usable alternative?',
      ],
    },
    {
      id: 'score', title: 'Score routine answers and exceptions separately',
      paragraphs: [
        'Use separate results for each kind of decision. In a small pilot, a high overall score can hide a recurring problem in a rare but important handover.',
      ],
      example: {
        title: 'Check for missed handovers',
        text: 'Ask an agent to mark which conversations require a person. Divide the number correctly transferred by the total that required a transfer. For each missed handover, check whether the assistant misunderstood the request or the ticket failed to reach the queue. Retest that conversation after the fix.',
      },
    },
  ],
  service: { name: 'AI automation', slug: 'ai-automation' },
  related: ['ai-automation-first-steps', 'usability-testing-prototype'],
};
