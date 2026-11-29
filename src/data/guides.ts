// Content for the guide template (/post-workout-stretching/ and /for/*). Editorial copy; every
// statement about Loose must match the app. Stretch timings and easier versions come from
// stretches.json and stretch-guides.ts at build time. No health claims.
import type { FaqItem, LinkItem } from '../lib/seo';

export interface Guide {
  path: string;
  crumb: string;
  title: string;
  description: string;
  h1: string;
  eyebrow: string;
  answer: string;
  intro?: string;
  choices: { title: string; text: string; href: string }[];
  steps: { name: string; text: string }[];
  stretchSlugs: string[];
  tips: { title: string; text: string }[];
  tipsTitle: string;
  does: string[];
  doesNot: string[];
  faq: FaqItem[];
  related: LinkItem[];
}

const steps = (what: string) => [
  {
    name: 'Choose',
    text: `Pick the routine that matches ${what}. In Loose, set up your Plan once and Home recommends a routine after each training day.`,
  },
  {
    name: 'Preview',
    text: 'Open the routine to see every stretch and its time. Adjust any timer, or pick Beginner, Intermediate or Advanced.',
  },
  {
    name: 'Follow',
    text: 'Press Start. Loose guides you through one stretch at a time with a timer. Stay in a comfortable range and breathe.',
  },
];

const DOES = [
  'Gives you a calm, structured cool-down at the end of a session.',
  'Is a common way to work on flexibility and range of motion when done regularly.',
  'Helps you build a habit, especially when the routine is short and ready to go.',
];
const DOES_NOT = [
  'It is not a proven way to prevent muscle soreness after training.',
  'It is not a proven way to prevent injury.',
  'It does not replace a warm-up, sleep, rest days or advice from a professional if something hurts.',
];

export const guides: Guide[] = [
  {
    path: '/post-workout-stretching/',
    crumb: 'Post-workout stretching',
    title: 'Post-workout stretching: routines for every gym day | Loose',
    description:
      'How to stretch after a workout: choose a routine for what you trained, example stretches with timings and easier versions, tips by activity and honest FAQs.',
    h1: 'Post-workout stretching',
    eyebrow: 'Guide',
    answer:
      'After a workout, choose a short routine for the muscles you trained and hold each stretch in a comfortable range. Loose recommends a 5, 10 or 15 minute routine for what you trained and holds most stretches for 30 to 60 seconds.',
    choices: [
      { title: 'Lower body (leg day)', text: 'Quads, hamstrings and hips', href: '/routines/leg-day/' },
      { title: 'Upper body', text: 'Chest and triceps, or back and biceps', href: '/routines/chest-and-triceps/' },
      { title: 'Push day', text: 'Chest, shoulders and triceps', href: '/routines/push-day/' },
      { title: 'Pull day', text: 'Back and biceps', href: '/routines/pull-day/' },
      { title: 'Full body', text: 'Mix stretches from each routine, or build your own', href: '/features/custom-routines/' },
    ],
    steps: steps('what you trained'),
    stretchSlugs: ['standing-quad-stretch', 'hip-flexor', 'standing-hamstrings', 'door-stretch', 'overhead-tricep', 'childs-pose'],
    tipsTitle: 'Tips by activity',
    tips: [
      { title: 'Leg day', text: 'Focus on the front of the thighs, the back of the legs and the hips. Lunges and kneeling stretches work well when your legs are tired.' },
      { title: 'Weights in general', text: 'Stretch the muscles you trained that day, and keep it short so you actually do it. Five minutes done is better than twenty skipped.' },
      { title: 'Upper body', text: 'Chest, front of the shoulders and triceps after pressing; back, lats and biceps after pulling. A doorway or wall is useful for chest stretches.' },
      { title: 'Running', text: 'Hips, the front of the thighs and the back of the legs are the usual focus. Use standing stretches if the ground is wet or cold.' },
    ],
    does: DOES,
    doesNot: DOES_NOT,
    faq: [
      { q: 'Should I stretch after a workout?', a: 'Yes, if you want to work on flexibility and range of motion or like a structured cool-down. It is optional, and it is not a proven way to prevent soreness or injury.' },
      { q: 'How long should I stretch after a workout?', a: '5 to 15 minutes is plenty. Loose’s recommended routines are 5, 10 or 15 minutes; its routines by training day take 4 to 14 minutes, depending on the level.' },
      { q: 'How long should I hold each stretch?', a: 'Around 30 to 60 seconds. That is the range Loose uses for most stretches, and you can adjust each timer.' },
      { q: 'Does stretching reduce muscle soreness?', a: 'No. Stretching is not a proven way to reduce or prevent soreness. Sleep, rest and gradual training changes matter more.' },
      { q: 'Does stretching prevent injury?', a: 'No. It is not a proven way to prevent injury. If you have pain or an injury, ask a qualified professional.' },
      { q: 'Should I stretch before or after lifting?', a: 'After, for longer holds. Before training, a short warm-up and lighter movement are more common.' },
      { q: 'Should stretching hurt?', a: 'No. Aim for mild tension, never pain, and ease off if anything hurts.' },
      { q: 'Can I stretch on rest days?', a: 'Yes. Loose has wake-up, daily and before-bed routines you can use on any day.' },
      { q: 'What should I stretch after leg day?', a: 'The front and back of the thighs and the hips. Loose’s lower body (leg day) routine covers these at three levels.' },
      { q: 'Do I need equipment?', a: 'No. A mat helps on hard floors, and a few chest stretches use a wall or doorway.' },
    ],
    related: [
      { href: '/routines/', label: 'All routines' },
      { href: '/routines/leg-day/', label: 'Lower body (leg day) routine' },
      { href: '/routines/push-day/', label: 'Push day routine' },
      { href: '/routines/pull-day/', label: 'Pull day routine' },
      { href: '/stretches/', label: 'All stretches' },
      { href: '/for/lifters/', label: 'Stretching for lifters' },
    ],
  },
  {
    path: '/for/lifters/',
    crumb: 'Lifters',
    title: 'Stretching for lifters: routines for every split | Loose',
    description:
      'Stretching routines for lifters: push, pull, legs and body-part splits, example stretches with timings, and what stretching does and does not do.',
    h1: 'Stretching for lifters',
    eyebrow: 'For you',
    answer:
      'Lifters get the most from a short routine that matches the day’s split: push, pull, legs, chest and triceps, or back and biceps. Loose has a routine for each, from 4 to 14 minutes.',
    choices: [
      { title: 'Push day', text: 'Chest, shoulders and triceps', href: '/routines/push-day/' },
      { title: 'Pull day', text: 'Back and biceps', href: '/routines/pull-day/' },
      { title: 'Lower body (leg day)', text: 'Legs and hips', href: '/routines/leg-day/' },
      { title: 'Chest and triceps', text: 'Body-part split', href: '/routines/chest-and-triceps/' },
      { title: 'Back and biceps', text: 'Body-part split', href: '/routines/back-and-biceps/' },
    ],
    steps: steps('today’s split'),
    stretchSlugs: ['door-stretch', 'overhead-tricep', 'arm-cross-body', 'childs-pose', 'hip-flexor', 'deep-squat-hold'],
    tipsTitle: 'Tips by split',
    tips: [
      { title: 'Push / pull / legs', text: 'Use the matching routine each day. Loose’s Plan can hold your weekly split and recommend the right routine.' },
      { title: 'Body-part splits', text: 'Chest and triceps, back and biceps, and lower body (leg day) each have their own routine.' },
      { title: 'Short on time', text: 'Pick Beginner: 6 stretches, about 4 minutes.' },
    ],
    does: DOES,
    doesNot: DOES_NOT,
    faq: [
      { q: 'Do lifters need to stretch?', a: 'No, it is optional. Many lifters like it as a cool-down and a way to work on range of motion.' },
      { q: 'Which routine after a push day?', a: 'The push day routine: chest, shoulders and triceps.' },
      { q: 'Can Loose follow my split?', a: 'Yes. Set your training days and muscles in the Plan, and Home recommends a routine after each training day.' },
      { q: 'Does stretching help muscle recovery?', a: 'No, not in a proven way. It is a cool-down and a way to work on range of motion; rest, sleep and food drive recovery.' },
    ],
    related: [
      { href: '/post-workout-stretching/', label: 'Post-workout stretching guide' },
      { href: '/routines/', label: 'All routines' },
      { href: '/features/plan/', label: 'Plan: tell Loose when you train' },
      { href: '/for/runners/', label: 'Stretching for runners' },
    ],
  },
  {
    path: '/for/desk-workers/',
    crumb: 'Desk workers',
    title: 'Stretching for desk workers: short daily routines | Loose',
    description:
      'Short stretching routines for people who sit all day: neck, chest, upper back and hips, with example stretches, timings and easier versions.',
    h1: 'Stretching for desk workers',
    eyebrow: 'For you',
    answer:
      'If you sit all day, a short daily routine for the neck, chest, upper back and hips is an easy habit to keep. Loose has a 7-minute Daily Stretch and categories such as Tech Neck and Posture Fix.',
    choices: [
      { title: 'Daily Stretch', text: '7 minutes, any time of day', href: '/features/daily-recommendations/' },
      { title: 'Wake Up', text: '5 minutes in the morning', href: '/features/daily-recommendations/' },
      { title: 'Before Bed', text: '10 minutes in the evening', href: '/features/daily-recommendations/' },
      { title: 'Your own routine', text: 'Pick desk-friendly stretches', href: '/features/custom-routines/' },
    ],
    steps: steps('your day, such as the Daily Stretch or a Tech Neck routine'),
    stretchSlugs: ['chin-retractions', 'neck-rotation', 'chest-opener', 'seated-upper-body-twist', 'standing-hip-flexor', 'cat-cow-flow'],
    tipsTitle: 'Tips for the workday',
    tips: [
      { title: 'Keep it short', text: 'A few minutes is enough to build the habit. Standing and seated stretches need no mat.' },
      { title: 'Pick a fixed time', text: 'Link it to something you already do, such as a morning coffee or the end of the workday.' },
      { title: 'Reminders', text: 'Loose sends a daily reminder. It does not send reminders every hour during work; apps like Stiff focus on that.' },
    ],
    does: DOES,
    doesNot: DOES_NOT,
    faq: [
      { q: 'Can I stretch at my desk?', a: 'Yes. Seated and standing stretches such as chin retractions, neck rotation and seated twists need no mat.' },
      { q: 'Will stretching fix my posture?', a: 'No, not on its own, and there is no promise it will. Stretching is a way to move more and work on range of motion.' },
      { q: 'How long should a desk stretch routine be?', a: 'A few minutes. Loose’s Daily Stretch takes about 7 minutes.' },
      { q: 'Does Loose remind me during the workday?', a: 'No. Loose sends a daily reminder, not hourly ones.' },
    ],
    related: [
      { href: '/stretches/', label: 'All stretches' },
      { href: '/compare/stiff/', label: 'Loose vs Stiff' },
      { href: '/features/daily-recommendations/', label: 'Daily routines' },
      { href: '/post-workout-stretching/', label: 'Post-workout stretching guide' },
    ],
  },
  {
    path: '/for/runners/',
    crumb: 'Runners',
    title: 'Stretching for runners: hips, quads and hamstrings | Loose',
    description:
      'Stretching after a run: a short routine for hips, quads and hamstrings, example stretches with timings and easier versions, and honest FAQs.',
    h1: 'Stretching for runners',
    eyebrow: 'For you',
    answer:
      'After a run, a short routine for the hips, the front of the thighs and the back of the legs is a simple cool-down. Loose’s lower body (leg day) routine covers these in 4 to 12 minutes.',
    choices: [
      { title: 'Lower body (leg day) routine', text: 'Legs and hips, three levels', href: '/routines/leg-day/' },
      { title: 'Your own routine', text: 'Pick your favourite running stretches', href: '/features/custom-routines/' },
      { title: 'Daily Stretch', text: '7 minutes on rest days', href: '/features/daily-recommendations/' },
    ],
    steps: steps('your run, such as the lower body (leg day) routine'),
    stretchSlugs: ['lunge', 'standing-quad-stretch', 'standing-hamstrings', 'pigeon-pose', 'lizard-pose', 'single-leg-deadlift-stretch'],
    tipsTitle: 'Tips for runners',
    tips: [
      { title: 'Standing first', text: 'Standing stretches are handy right after a run, especially outside.' },
      { title: 'Floor at home', text: 'Pigeon and lizard pose are easier on a mat once you are home.' },
      { title: 'Easy does it', text: 'Tired legs need a gentle range. Use the easier versions if anything feels too much.' },
    ],
    does: DOES,
    doesNot: DOES_NOT,
    faq: [
      { q: 'Should runners stretch after running?', a: 'Yes, if you like a cool-down or want to work on range of motion. It is not a proven way to prevent running injuries.' },
      { q: 'What should runners stretch?', a: 'Usually the hips, the front of the thighs and the back of the legs.' },
      { q: 'Does Loose have a running routine?', a: 'Loose’s lower body (leg day) routine covers the legs and hips, and you can build your own running routine.' },
      { q: 'How long should I stretch after a run?', a: '5 to 10 minutes is plenty. The lower body (leg day) routine takes 4 to 12 minutes.' },
    ],
    related: [
      { href: '/routines/leg-day/', label: 'Lower body (leg day) routine' },
      { href: '/post-workout-stretching/', label: 'Post-workout stretching guide' },
      { href: '/for/lifters/', label: 'Stretching for lifters' },
      { href: '/stretches/', label: 'All stretches' },
    ],
  },
];
