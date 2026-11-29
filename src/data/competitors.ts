// Facts about other stretching apps, taken ONLY from each app's official website, official fact
// sheet and US App Store page on the date in `checked`. Anything those sources don't state is null
// and renders as "Not verified". Do not fill a null from memory or third-party sites: re-check the
// sources and update `checked` instead.

export const NOT_VERIFIED = 'Not verified';

export type Row = 'platforms' | 'focus' | 'guidance' | 'trainingBased' | 'customRoutines' | 'consistency';

export const ROW_LABELS: Record<Row, string> = {
  platforms: 'Platforms',
  focus: 'Main focus',
  guidance: 'Guidance',
  trainingBased: 'Planning around workouts',
  customRoutines: 'Custom routines',
  consistency: 'Consistency tracking',
};

export interface App {
  slug: string;
  name: string;
  storeName: string;
  developer: string;
  bestFor: string;
  summary: string;
  honestTake: string;
  strongerAt: string[]; // "Where <app> is stronger": each point backed by the sources
  library: string | null; // size of the library, as stated by the app
  facts: Record<Row, string | null>;
  sources: { label: string; url: string }[];
  checked: string; // ISO date the sources were last read
}

export const competitors: App[] = [
  {
    slug: 'bend',
    name: 'Bend',
    storeName: 'Bend: Stretching & Flexibility',
    developer: 'Bowery Digital (copyright Bend Health & Fitness, Inc.)',
    bestFor: 'Simple daily stretching for all ages and levels, with a large library',
    summary:
      'Bend describes itself as a simple way to make stretching and movement part of your daily routine. It offers daily stretching and mobility routines with illustrations, videos and a timer, and lets you build your own routine.',
    honestTake:
      'Bend covers more devices than Loose (iPad, Apple Watch and Android) and has a much larger library. Loose is narrower: it starts from your training plan and the muscles you just worked.',
    strongerAt: [
      'Runs on more devices: iPhone, iPad, Apple Watch and Apple Vision according to its App Store page, plus an Android app linked from its website.',
      'States a much larger library: "hundreds of exercises" and "dozens of daily stretching and mobility routines".',
      'Uses videos as well as illustrations, according to its website.',
      'Syncs with Apple Health.',
    ],
    library: '"Hundreds of exercises" and "dozens" of daily routines',
    facts: {
      platforms: 'iPhone, iPad, Apple Watch, Apple Vision; Android app linked from its website',
      focus: 'Daily stretching and mobility routines for all ages and experience levels',
      guidance: 'Illustrations, videos and a timer',
      trainingBased: null,
      customRoutines: 'Yes',
      consistency: 'Streaks and analytics',
    },
    sources: [
      { label: 'Bend on the US App Store', url: 'https://apps.apple.com/us/app/id1513988468' },
      { label: 'bend.com', url: 'https://bend.com/' },
    ],
    checked: '2026-11-29',
  },
  {
    slug: 'flexor',
    name: 'Flexor',
    storeName: 'Flexor: Stretch & Flexibility',
    developer: 'Flexor Labs',
    bestFor: 'A big library with video, spoken guidance and an AI routine builder',
    summary:
      'Flexor is a "guided stretching and mobility app built around your body, goals and available time", aimed at beginners, desk workers, runners, gym users and athletes. It has 100 ready-made routines, multi-day plans and a video demonstration with spoken guidance for every exercise.',
    honestTake:
      'Flexor has more platforms, a larger library, video and AI-generated routines. Loose is narrower, but its routines follow your training plan and the muscles you just worked.',
    strongerAt: [
      'Runs on iPhone, iPad, Apple Watch and Android phones.',
      'Has 100 ready-made routines plus multi-day plans, with a video demonstration and spoken guidance for every exercise.',
      'Is localised in 32 languages and connects to Apple Health (iPhone) or Health Connect (Android).',
      'Can find or build a routine with Flexor AI and plays on a TV with AirPlay or Google Cast.',
    ],
    library: '100 ready-made routines plus multi-day plans',
    facts: {
      platforms: 'iPhone, iPad, Apple Watch; Android',
      focus: 'Guided stretching and mobility built around your body, goals and available time',
      guidance: 'Video demonstration and spoken guidance for every exercise',
      trainingBased: null,
      customRoutines: 'Yes, including AI-built routines',
      consistency: 'Progress and streak tracking',
    },
    sources: [
      { label: 'Flexor on the US App Store', url: 'https://apps.apple.com/us/app/id6771296937' },
      { label: 'flexor.app', url: 'https://flexor.app/' },
      { label: 'Flexor fact sheet (llms.txt)', url: 'https://flexor.app/llms.txt' },
    ],
    checked: '2026-11-29',
  },
  {
    slug: 'pliability',
    name: 'pliability',
    storeName: 'pliability: Stretch & Mobility',
    developer: 'pliability, LLC (formerly ROMWOD)',
    bestFor: 'Athletes who want longer guided mobility sessions and sport-specific content',
    summary:
      'pliability, formerly ROMWOD, is a mobility and recovery app built "for athletes, weekend warriors, and anyone who sits too much". It offers 12 to 20 minute daily routines, a 3-minute Mobility Test and sport-specific content.',
    honestTake:
      'pliability has a far bigger library, longer sessions and more integrations. Loose is a lighter tool for short routines after each workout.',
    strongerAt: [
      'States a much larger library: "1,700+ guided mobility and recovery sessions" on its App Store page.',
      'Includes a 3-minute Mobility Test and sport-specific content such as HYROX, running and golf.',
      'Syncs with Apple Health, WHOOP and Garmin, and streams on Apple TV.',
      'Runs on iPhone, iPad, Apple TV and Apple silicon Macs.',
    ],
    library: '1,700+ sessions (App Store page); "over 2000+ routines" (website)',
    facts: {
      platforms: 'iPhone, iPad, Apple TV, Mac (Apple silicon), Apple Vision',
      focus: 'Mobility and recovery sessions for athletes and people who sit a lot',
      guidance: 'Guided sessions of 12 to 20 minutes with breathwork cues',
      trainingBased: 'Recommended sessions and a Mobility Test',
      customRoutines: null,
      consistency: null,
    },
    sources: [
      { label: 'pliability on the US App Store', url: 'https://apps.apple.com/us/app/id1175346453' },
      { label: 'pliability.com', url: 'https://pliability.com/' },
    ],
    checked: '2026-11-29',
  },
  {
    slug: 'down-dog',
    name: 'Down Dog',
    storeName: 'Yoga | Down Dog',
    developer: 'Yoga Buddhi Co',
    bestFor: 'Yoga with a new, customizable practice every time',
    summary:
      'Down Dog is a yoga app that promises "a new practice every time". Its library of practice types, including yoga, Pilates, HIIT and meditation, sits in one app.',
    honestTake:
      'Down Dog is a yoga app first, with deep customization and very high ratings. If you want short stretches matched to a gym session rather than a yoga practice, Loose is the more direct fit.',
    strongerAt: [
      'Generates a new practice each time, with 10+ yoga styles and a Boost option for 19 body areas.',
      'Covers yoga, Pilates, HIIT and meditation in one app.',
      'Works on iPhone, iPad and Mac, plus Android and a web browser, with casting to a TV.',
      'Offers 6 teacher voices and 13 languages, and syncs with Apple Health.',
    ],
    library: '10+ yoga styles; Boost for 19 body areas',
    facts: {
      platforms: 'iPhone, iPad, Mac (Apple silicon); Android; web browser',
      focus: 'Yoga practices that change every session; also Pilates, HIIT and meditation',
      guidance: 'Voice-guided practices with 6 teacher voices',
      trainingBased: null,
      customRoutines: 'Customizable practices (body-area Boost, pose likes and dislikes)',
      consistency: 'Daily, weekly and monthly goals',
    },
    sources: [
      { label: 'Down Dog on the US App Store', url: 'https://apps.apple.com/us/app/id983693694' },
      { label: 'downdogapp.com', url: 'https://www.downdogapp.com/' },
    ],
    checked: '2026-11-29',
  },
  {
    slug: 'stiff',
    name: 'Stiff',
    storeName: 'Stiff: Desk Stretch & Posture App',
    developer: 'Armands Klavins',
    bestFor: 'Desk workers who want stretch reminders during the workday',
    summary:
      'Stiff is "the stretch reminder app for people who sit all day". It sends reminders every 30 to 120 minutes during work hours, each opening a short guided desk stretch, with XP, streaks and team leaderboards.',
    honestTake:
      'Stiff is built around workday reminders. Loose is built around your training plan, so the two solve different problems and could be used together.',
    strongerAt: [
      'Reminds you every 30 to 120 minutes during work hours, which Loose does not do.',
      'Has 41 timed desk stretches and 16 programs made for people who sit all day.',
      'Adds team features: groups with an invite code and a weekly XP leaderboard.',
      'Available on iPhone and Android.',
    ],
    library: '41 stretches and 16 programs',
    facts: {
      platforms: 'iPhone and Android (App Store page also lists Mac and Apple Vision compatibility)',
      focus: 'Stretch reminders and short desk stretches for people who sit all day',
      guidance: 'Guided, timed desk stretches',
      trainingBased: null,
      customRoutines: null,
      consistency: 'XP, levels, streaks, daily quests',
    },
    sources: [
      { label: 'getstiff.app', url: 'https://www.getstiff.app/' },
      { label: 'Stiff on the App Store', url: 'https://apps.apple.com/app/id6786705517' },
    ],
    checked: '2026-11-29',
  },
];

export const competitorBySlug = Object.fromEntries(competitors.map((c) => [c.slug, c]));
