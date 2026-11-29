import { SITE } from '../consts';

export interface Faq {
  q: string;
  a: string;
}

// Questions shown on the homepage and /faq/ (also used for their FAQPage JSON-LD).
export const faqs: Faq[] = [
  {
    q: 'What is Loose?',
    a: `${SITE.description} It builds short routines for the muscles you just trained, so stretching after the gym becomes a habit.`,
  },
  {
    q: 'Who is it for?',
    a: 'Gym-goers, athletes and desk workers who want a simple stretching routine without planning it themselves.',
  },
  {
    q: 'How do I contact Loose?',
    a: `By email: ${SITE.contactEmail}. We read every message.`,
  },
  {
    q: 'Does stretching stop muscle soreness?',
    a: 'No. Stretching is not a proven way to prevent or reduce soreness. It is a way to work on flexibility, range of motion and mobility; sleep, rest and nutrition matter for recovery.',
  },
];

export const faqJsonLd = (items: Faq[] = faqs) => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: items.map((f) => ({
    '@type': 'Question',
    name: f.q,
    acceptedAnswer: { '@type': 'Answer', text: f.a },
  })),
});
