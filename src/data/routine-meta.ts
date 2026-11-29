// Hand-written framing for each routine page. Exercise lists, timings and counts come from
// src/data/routines.json (synced from the app). No health claims: the app's own descriptions for
// some curated routines ("release tension", "restful sleep") are not reused.
export interface RoutineMeta {
  focus: string; // short, used in cards and sentences: "the chest, shoulders and triceps"
  forWho: string;
  appName: string; // where to find it in the app
}

export const routineMeta: Record<string, RoutineMeta> = {
  // Gym recovery
  'push-day': {
    focus: 'chest, shoulders and triceps',
    forWho: 'Push days: bench press, overhead press, push-ups, dips and other pressing work.',
    appName: 'Push Day, under Gym recovery',
  },
  'pull-day': {
    focus: 'back and biceps',
    forWho: 'Pull days: rows, pull-ups, lat pulldowns, deadlifts and curls.',
    appName: 'Pull Day, under Gym recovery',
  },
  'leg-day': {
    focus: 'legs and hips',
    forWho: 'Leg days: squats, lunges, deadlifts, leg press and running-heavy sessions.',
    appName: 'Lower Body, under Browse by area',
  },
  'chest-and-triceps': {
    focus: 'chest and triceps',
    forWho: 'Chest and triceps days in a body-part split: presses, flyes, dips and triceps extensions.',
    appName: 'Chest & Triceps, under Gym recovery',
  },
  'back-and-biceps': {
    focus: 'back and biceps',
    forWho: 'Back and biceps days in a body-part split: rows, pulldowns, pull-ups and curls.',
    appName: 'Back & Biceps, under Gym recovery',
  },
  // Browse by area
  hips: { focus: 'hips', forWho: 'Anyone who wants a routine focused on the hips, after training or on its own.', appName: 'Hips, under Browse by area' },
  hamstrings: { focus: 'hamstrings', forWho: 'Anyone who wants a routine for the back of the legs, for example after deadlifts or running.', appName: 'Hamstrings, under Browse by area' },
  quadriceps: { focus: 'quadriceps', forWho: 'Anyone who wants a routine for the front of the thighs, for example after squats or cycling.', appName: 'Quadriceps, under Browse by area' },
  back: { focus: 'back', forWho: 'Anyone who wants a routine for the back, after pulling work or a day at a desk.', appName: 'Back, under Browse by area' },
  shoulders: { focus: 'shoulders', forWho: 'Anyone who wants a routine for the shoulders, for example after pressing or overhead work.', appName: 'Shoulders, under Browse by area' },
  chest: { focus: 'chest', forWho: 'Anyone who wants a routine for the chest, for example after bench press or push-ups.', appName: 'Chest, under Browse by area' },
  core: { focus: 'core', forWho: 'Anyone who wants a routine for the core and trunk.', appName: 'Core, under Browse by area' },
  'upper-body': { focus: 'upper body', forWho: 'Upper-body days, or a general routine for the chest, back, shoulders and arms.', appName: 'Upper Body, under Browse by area' },
  'full-body': { focus: 'whole body', forWho: 'Full-body sessions, or a general routine when you want to cover everything.', appName: 'Full Body, under Browse by area' },
  // Morning, daily and evening
  'wake-up': { focus: 'whole body, in the morning', forWho: 'A short routine to start the day.', appName: 'Wake Up, on the Home screen' },
  'daily-stretch': { focus: 'a different muscle focus each day', forWho: 'A short routine for any time of day, with a new set of stretches every day.', appName: 'Daily Stretch, on the Home screen' },
  'before-bed': { focus: 'whole body, in the evening', forWho: 'A slower routine for the end of the day, mostly lying and seated stretches.', appName: 'Before Bed, on the Home screen' },
  // Browse by category
  'pelvic-tilt': { focus: 'lower back, hips and pelvis', forWho: 'Anyone who wants a short floor routine built around pelvic tilts.', appName: 'Pelvic Tilt, under Browse by Category' },
  'tech-neck': { focus: 'neck, chest and upper back', forWho: 'People who spend long hours looking down at a phone or laptop.', appName: 'Tech Neck, under Browse by Category' },
  'splits-1': { focus: 'hips and hamstrings, towards the splits', forWho: 'The first step of the Splits series, for beginners working towards the splits.', appName: 'Splits 1, under Browse by Category › Splits' },
  'splits-2': { focus: 'hips, hamstrings and quads, towards the splits', forWho: 'The second step of the Splits series, with deeper lunges and quad work.', appName: 'Splits 2, under Browse by Category › Splits' },
  'splits-3': { focus: 'full splits progression', forWho: 'The third step of the Splits series, for people already comfortable with Splits 1 and 2.', appName: 'Splits 3, under Browse by Category › Splits' },
  'pelvic-floor-1': { focus: 'hips and pelvic area', forWho: 'The first routine of the Pelvic Floor series: short and gentle.', appName: 'Pelvic Floor 1, under Browse by Category › Pelvic Floor' },
  'pelvic-floor-2': { focus: 'hips, pelvic area and spine', forWho: 'The second routine of the Pelvic Floor series, adding more hip-opening and spinal work.', appName: 'Pelvic Floor 2, under Browse by Category › Pelvic Floor' },
  'pelvic-floor-3': { focus: 'hips, pelvic area and core', forWho: 'The full Pelvic Floor routine, adding dynamic hip and core work.', appName: 'Pelvic Floor 3, under Browse by Category › Pelvic Floor' },
  'back-posture-1': { focus: 'back, chest and hips', forWho: 'A short routine for the back, chest and hips, from the Posture Fix category.', appName: 'Back Posture 1, under Browse by Category › Posture Fix' },
  'back-posture-2': { focus: 'back, chest, hips and shoulders', forWho: 'The longer Posture Fix routine, with more back and shoulder work.', appName: 'Back Posture 2, under Browse by Category › Posture Fix' },
};
