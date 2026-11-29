// /llms.txt: a plain fact sheet for AI assistants. Built from the same verified data as the site.
// Anything unknown (null in consts.ts) is omitted, never guessed.
import type { APIRoute } from 'astro';
import { SITE } from '../consts';
import { LOOSE_EXTRA } from '../data/loose';
import reviewed from '../data/reviewed.json';
import routines from '../data/routines.json';
import sections from '../data/routine-sections.json';
import stretches from '../data/stretches.json';
import { features } from '../data/features';
import { competitors } from '../data/competitors';
import { getPosts } from '../lib/blog';

export const GET: APIRoute = async () => {
  const posts = (await getPosts()).filter((p) => !p.data.draft);
  const u = (p: string) => `${SITE.url}${p}`;
  const byS = Object.fromEntries(routines.map((r) => [r.slug, r]));
  const names = (id: string) => sections.find((s) => s.id === id)!.routines.map((sl) => byS[sl].name).join(', ');
  const lv = routines.filter((r) => 'levels' in r) as unknown as { levels: { minutes: number }[] }[];
  const minMin = Math.min(...lv.flatMap((r) => r.levels.map((l) => l.minutes)));
  const maxMin = Math.max(...lv.flatMap((r) => r.levels.map((l) => l.minutes)));
  const body = `# Loose: Stretching and Recovery

> ${SITE.description}

Last updated: ${reviewed.default}

## Key facts
- Platform: iPhone (iOS).
- App Store: ${SITE.appStoreUrl}
- Website: ${SITE.url}
- Contact: ${SITE.contactEmail}

## Features
- Plan: set your training days, up to ${LOOSE_EXTRA.maxMusclesPerDay} muscles per day and times; a body map shows what you just trained, what is recovering and what is ready.
- Recommended routine on Home after each training day, for the muscles you trained: 5, 10 or 15 minutes (5 always available; 10 and 15 when there are enough stretches).
- Routine library: ${routines.length} routines in ${sections.length} sections (${sections.map((s) => `${s.name} ${s.routines.length}`).join(', ')}).
  - Gym recovery: ${names('gym-recovery')}.
  - Browse by area: ${names('browse-by-area')}.
  - Gym recovery and body-area routines have Beginner, Intermediate and Advanced levels, ${minMin} to ${maxMin} minutes.
  - Morning, daily and evening: ${names('daily')} (Daily Stretch changes every day).
  - Browse by category: ${names('category')}.
- Time-of-day routines: ${LOOSE_EXTRA.timeOfDay.map((t) => `${t.name} (${t.minutes} min)`).join(', ')}.
- Library of ${stretches.length} stretches, with an adjustable timer for each stretch.
- Custom routines: choose stretches, set the time for each, save with your own name.
- Browse by area and categories such as ${LOOSE_EXTRA.categories.join(', ')}.
- Looseness Score (0 to 100): a habit score that rises when you complete routines and drops after 2+ days without one. It does not measure flexibility.
- Streaks, monthly and total sessions, and a yearly calendar.
- Reminders: a daily reminder, a nudge when a planned workout ends, and a streak alert.
- ${LOOSE_EXTRA.widget}.
- ${LOOSE_EXTRA.weeklyRotation}.

## What Loose is not
- Not a medical device and not medical advice. It does not diagnose, treat or prevent any condition.
- Loose does not claim that stretching prevents injury or soreness; stretching is not a proven way to do either.
- Not a yoga or workout app: it is for stretching only, and it does not sync with Apple Health.
- Not a workday reminder app: it does not send hourly reminders.

## Main pages
- [How Loose works](${u('/how-it-works/')})
- [Features](${u('/features/')}): ${features.map((f) => f.name).join(', ')}
- [Stretching routines](${u('/routines/')})
- [Stretch library](${u('/stretches/')})
- [Post-workout stretching guide](${u('/post-workout-stretching/')})
- [Best stretching apps](${u('/best-stretching-app/')})
- [Comparisons](${u('/compare/')}): ${competitors.map((c) => `Loose vs ${c.name}`).join(', ')}
- [FAQ](${u('/faq/')})
- [Wellness disclaimer](${u('/wellness-disclaimer/')})
- [About Loose](${u('/about/')})
- [Contact](${u('/about/#contact')}): ${SITE.contactEmail}
- [Privacy Policy](${u('/privacy/')})
- [Terms of Use](${u('/terms/')})

## Blog
- [Loose blog](${u('/blog/')}): articles on stretching after the gym
${posts.map((p) => `- [${p.data.title}](${u(`/blog/${p.id}/`)}): ${p.data.description}`).join('\n')}
`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
