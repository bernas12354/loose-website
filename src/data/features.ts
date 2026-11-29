// Feature pages. Every statement is checked against the app repo (file noted) or the screenshots.
import type { FaqItem } from '../lib/seo';

export interface Feature {
  slug: string;
  name: string;
  title: string;
  description: string;
  answer: string;
  screens: { src: string; alt: string }[];
  sections: { h: string; p?: string; list?: string[] }[];
  faq: FaqItem[];
}

export const features: Feature[] = [
  {
    slug: 'custom-routines',
    name: 'Custom routines',
    title: 'Custom stretching routines: build your own | Loose',
    description: 'Build your own stretching routine in Loose: choose stretches from the library, set the time for each one and save it with your own name.',
    answer:
      'Loose lets you build your own stretching routine: choose stretches from the library, set the time for each one and save it with a name like Leg day or After the gym.',
    screens: [
      { src: 'custom-routines', alt: 'Custom screen with Create Your Own Routine and saved routines' },
      { src: 'routine-core', alt: 'Routine screen with a timer for each stretch' },
    ],
    sections: [
      {
        h: 'How it works',
        list: [
          'Tap Create Your Own Routine on the Custom tab.',
          'Pick stretches from the library, filtering by body area if you like.',
          'Set the time for each stretch.',
          'Save it. It appears under My Routines with its length and number of stretches.',
        ],
      },
      { h: 'Good for', list: ['Your own post-workout routine', 'A short desk or morning routine', 'Repeating the stretches you like best'] },
    ],
    faq: [
      { q: 'Can I build my own stretching routine in Loose?', a: 'Yes. Use Create Your Own Routine on the Custom tab, pick stretches and set the time for each.' },
      { q: 'Can I change the time for each stretch?', a: 'Yes. Every stretch has its own timer, in custom routines and in Loose’s own routines.' },
      { q: 'Can I filter stretches by body area?', a: 'Yes. The routine builder can filter the library by area, such as Hips or Shoulders.' },
    ],
  },
  {
    slug: 'daily-recommendations',
    name: 'Daily recommendations',
    title: 'Daily stretching routines: Recommended, Wake Up, Before Bed',
    description: 'Loose recommends a routine on Home after each training day, and has 5-minute Wake Up, 7-minute Daily Stretch and 10-minute Before Bed routines.',
    answer:
      'Every day, Loose’s Home screen shows what to do next: a Recommended routine for the muscles you trained, plus a 5-minute Wake Up, a 7-minute Daily Stretch and a 10-minute Before Bed routine.',
    screens: [
      { src: 'recommended', alt: 'Home screen with a Recommended routine after chest and triceps' },
      { src: 'daily-stretch', alt: 'Daily Stretch card, 7 minutes' },
      { src: 'wake-up', alt: 'Wake Up card, 5 minutes' },
      { src: 'before-bed', alt: 'Before Bed card, 10 minutes' },
    ],
    sections: [
      {
        h: 'Recommended after training',
        p: 'When you have a Plan, Home shows a Recommended card based on what you trained, for example “You trained chest and triceps yesterday”. You choose 5, 10 or 15 minutes; 5 is always available, and 10 and 15 appear when there are enough stretches for those muscles.',
      },
      {
        h: 'Time-of-day routines',
        list: ['Wake Up: 5 minutes', 'Daily Stretch: 7 minutes', 'Before Bed: 10 minutes'],
      },
      { h: 'Widget', p: 'A home screen widget shows your streak and a new stretch every day.' },
    ],
    faq: [
      { q: 'Does Loose tell me what to stretch each day?', a: 'Yes. Home shows a Recommended routine based on your Plan, plus Wake Up, Daily Stretch and Before Bed routines.' },
      { q: 'How long are the daily routines?', a: '5 minutes for Wake Up, 7 for Daily Stretch and 10 for Before Bed.' },
      { q: 'Is there a widget?', a: 'Yes. The Loose widget shows your streak and a new stretch every day.' },
    ],
  },
  {
    slug: 'plan',
    name: 'Plan',
    title: 'Plan: tell Loose when you train | Loose',
    description: 'Set your training days, muscles and times in Loose’s Plan. A body map shows what you just trained, what is recovering and what is ready.',
    answer:
      'In the Plan you tell Loose which days you train, which muscles and at what time. Loose then shows a body map of what you just trained, what is recovering and what is ready, and recommends a routine after each session.',
    screens: [{ src: 'plan', alt: 'Plan screen with a body map and weekly schedule' }],
    sections: [
      {
        h: 'What you set',
        list: ['Training days and rest days', 'Up to three muscles for each training day, such as Back and Biceps or Legs', 'The time you usually train'],
      },
      {
        h: 'What you get',
        list: [
          'A body map with three states: Just trained, Recovering and Ready',
          'A Recommended routine on Home after each training day, in 5, 10 or 15 minutes',
          'A “Session done” reminder when a planned workout ends (if notifications are on)',
        ],
      },
      {
        h: 'About the body map',
        p: 'Just trained, Recovering and Ready are based on your schedule, not on any measurement of your body. They are a simple way to see what you worked recently.',
      },
    ],
    faq: [
      { q: 'Does Loose know what I trained?', a: 'Yes, from your Plan: the days, muscles and times you set.' },
      { q: 'Does the body map measure recovery?', a: 'No. It is based on your training schedule, not on any measurement of your body.' },
      { q: 'Will Loose remind me to stretch after training?', a: 'Yes, if notifications are on: it sends a “Session done” reminder when a planned workout ends.' },
    ],
  },
  {
    slug: 'looseness-score',
    name: 'Looseness Score',
    title: 'Looseness Score: track your stretching habit | Loose',
    description: 'The Looseness Score is a 0 to 100 habit score in Loose. It goes up when you complete routines and down when you skip days, with streaks and a yearly calendar.',
    answer:
      'The Looseness Score is a 0 to 100 score for your stretching habit. It goes up when you complete routines and slowly goes down when you skip days; it measures consistency, not flexibility.',
    screens: [{ src: 'looseness-score', alt: 'Looseness Score screen with streak and yearly calendar' }],
    sections: [
      {
        h: 'How the score changes',
        list: [
          '+2 for your first routine of the day, +1 for each extra routine that day',
          'Bonus points at a 7-day and a 30-day streak',
          'Points slowly drop after two or more days without a routine',
        ],
      },
      { h: 'Levels', p: 'Just Starting, Building Habits, Getting Consistent, Dedicated Stretcher, In the Zone and Elite.' },
      { h: 'Also on the screen', list: ['Your current streak and longest streak', 'Sessions this month and in total', 'A yearly calendar of every routine you completed'] },
    ],
    faq: [
      { q: 'Does the Looseness Score measure flexibility?', a: 'No. It measures how consistently you stretch, based on the routines you complete.' },
      { q: 'How do I raise my Looseness Score?', a: 'Complete routines regularly. The first routine of each day counts most, and streaks add bonus points.' },
      { q: 'What happens if I miss a day?', a: 'Nothing for one day off. After two or more days without a routine, the score slowly drops.' },
    ],
  },
];
