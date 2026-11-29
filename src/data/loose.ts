// Facts about Loose, verified against the app repo (C:\Projects\stretchpro, read-only) on the
// date in `checked`. File references are given so each fact can be re-checked.
import stretches from './stretches.json';
import routines from './routines.json';
import type { Row } from './competitors';

export const LOOSE_CHECKED = '2026-11-29';

export const looseFacts: Record<Row, string | null> = {
  platforms: 'iPhone', // app.json: ios.supportsTablet false
  focus: 'Stretching after gym training, plus morning and before-bed routines', // Home, Plan, time-of-day routines
  guidance: 'Illustrated stretches with a timer, one stretch at a time', // routine + player screens
  trainingBased: 'Yes: training days, time and up to 3 muscles per day; a Recommended routine for what you trained', // lib/plan.ts MAX_MUSCLES_PER_DAY
  customRoutines: 'Yes: pick stretches, set the time for each, save with your own name', // app/select-stretches.tsx
  consistency: 'Streaks, a yearly calendar and the Looseness Score (a consistency score, not a flexibility measure)', // utils/scoreSystem.ts
};

export const LOOSE_EXTRA = {
  widget: 'Home screen widget with your streak and a new stretch every day', // targets/widget/LooseWidget.swift
  levels: ['Beginner', 'Intermediate', 'Advanced'],
  weeklyRotation: 'Browse-by-muscle routines swap a few stretches every Monday', // lib/routine-rotation.ts
  categories: ['Pelvic Tilt', 'Tech Neck', 'Splits', 'Pelvic Floor', 'Posture Fix'], // browse-categories screenshot
  timeOfDay: [
    { name: 'Wake Up', minutes: 5 },
    { name: 'Daily Stretch', minutes: 7 },
    { name: 'Before Bed', minutes: 10 },
  ], // wake-up, daily-stretch, before-bed screenshots
  routineCount: routines.length,
  stretchCount: stretches.length,
  // Plan / Recommended routines: 5 min always offered; 10 and 15 when the muscles' pool is big enough (lib/plan.ts PLAN_ROUTINE_MINUTES, planDurationShown)
  planMinutes: [5, 10, 15],
  maxMusclesPerDay: 3, // lib/plan.ts MAX_MUSCLES_PER_DAY
};
