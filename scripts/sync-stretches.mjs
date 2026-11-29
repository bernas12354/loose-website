// Reads the stretch library, routines and exercise illustrations from the Loose app repo
// (READ-ONLY) and writes src/data/stretches.json, src/data/routines.json and the optimised images
// in public/images/stretches/.
// Usage: npm run sync-stretches   (APP_REPO env var overrides the default path)
// The app code is bundled in memory with rolldown; nothing is written to the app repo.
import { rolldown } from 'rolldown';
import sharp from 'sharp';
import { writeFile, mkdir, rm, readdir } from 'node:fs/promises';
import { pathToFileURL } from 'node:url';
import path from 'node:path';
import os from 'node:os';

const APP = path.resolve(process.env.APP_REPO ?? 'C:/Projects/stretchpro');
// Only the exercise illustrations in this folder are used (not its backgrounds/ or Icon/ subfolders).
const EXERCISE_DIR = path.join(APP, 'assets', 'images', 'exercises');
const IMG_OUT = 'public/images/stretches';
const entry = `
  import { getAllExercises, MUSCLES, GYM_RECOVERY, CURATED_ROUTINES } from '@/constants/data';
  import { getStretchAttributes } from '@/constants/stretch-attributes';
  import { getRotationPlan, routineMinutesLabel } from '@/lib/routine-rotation';
  import { getExerciseImage } from '@/utils/exercise-images';
  export const exercises = getAllExercises();
  // The app's own exercise -> image mapping (utils/exercise-images.ts). Each image import is
  // stubbed below to export its file path, so this gives the source file for every exercise.
  export const images = Object.fromEntries(exercises.map((e) => [e.name, getExerciseImage(e.name)]));
  export const muscles = MUSCLES.map(({ id, name }) => ({ id, name }));
  export const workouts = GYM_RECOVERY.map(({ id, name }) => ({ id, name }));
  export const attrs = Object.fromEntries(exercises.map((e) => [e.name, getStretchAttributes(e.name) ?? null]));
  // Fixed (curated) routines: Wake Up, Before Bed and the Browse by Category routines.
  export const curated = CURATED_ROUTINES.map((r) => ({
    id: r.id,
    name: r.name,
    minutes: routineMinutesLabel(r.exercises),
    exercises: r.exercises.map((e) => ({ name: e.name, duration: e.duration })),
  }));
  // Base version of every Browse-by-muscle routine (the version favourites open), per level.
  export const routineData = [...MUSCLES, ...GYM_RECOVERY].flatMap(({ id }) =>
    ['Beginner', 'Intermediate', 'Advanced'].map((level) => {
      const plan = getRotationPlan(id, level);
      return {
        section: id,
        level,
        minutes: routineMinutesLabel(plan.base),
        exercises: plan.base.map((e) => ({ name: e.name, duration: e.duration })),
        rotatingSlots: plan.slots.map((sl) => sl.index),
      };
    }),
  );
`;

const bundle = await rolldown({
  input: 'virtual-entry',
  cwd: APP,
  platform: 'node',
  logLevel: 'silent',
  resolve: { alias: { '@': APP } },
  external: ['react-native'],
  plugins: [
    {
      // Stub each image import with its absolute file path (nothing is read from it here).
      name: 'stub-images',
      load: (id) => (/\.(png|webp|jpe?g|gif)$/i.test(id) ? `export default ${JSON.stringify(id)};` : null),
    },
    {
      name: 'virtual-entry',
      resolveId: (id) => (id === 'virtual-entry' ? id : null),
      load: (id) => (id === 'virtual-entry' ? entry : null),
    },
  ],
});
const { output } = await bundle.generate({ format: 'esm' });
// Write the bundle to the OS temp dir (never the app repo) and import it.
const tmp = path.join(os.tmpdir(), `loose-stretches-${Date.now()}.mjs`);
await writeFile(tmp, output[0].code);
const { exercises, muscles, workouts, attrs, routineData, images, curated } = await import(pathToFileURL(tmp).href);
await rm(tmp, { force: true });

// Body areas shown on the site: specific muscle groups only (the broad Upper/Lower/Full Body
// sections are left out). Gym recovery sections (Push Day, ...) are kept separately as `workouts`.
const BROAD = new Set(['upper-body', 'lower-body', 'full-body']);
const muscleName = Object.fromEntries(muscles.filter((m) => !BROAD.has(m.id)).map((m) => [m.id, m.name]));
const workoutName = Object.fromEntries(workouts.map((w) => [w.id, w.name]));
const pick = (ids, names) => [...new Set(ids.map((t) => names[t]).filter(Boolean))];
const slugify = (s) => s.toLowerCase().replace(/['’]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

// The site groups stretches by position: standing, seated or floor only (no "Other" group).
// The app's position (constants/stretch-attributes.ts STRETCH_POSITION) is used when it is one of
// those. Otherwise:
//   - "flexible" (can be done in any position, e.g. Chin Retractions) -> standing
//   - "unknown" -> SITE_POSITION_FALLBACK below; the site has no kneeling/lunge group (the app's
//     "kneeling" is a sub-type of floor), so Standing Hip Flexor -> standing.
const SITE_POSITIONS = ['standing', 'seated', 'floor'];
const SITE_POSITION_FALLBACK = { 'Standing Hip Flexor': 'standing' };
function sitePosition(name, appPosition) {
  if (SITE_POSITIONS.includes(appPosition)) return appPosition;
  if (appPosition === 'flexible') return 'standing';
  if (SITE_POSITION_FALLBACK[name]) return SITE_POSITION_FALLBACK[name];
  throw new Error(`No site position for "${name}" (app position: ${appPosition ?? 'none'}). Add it to SITE_POSITION_FALLBACK.`);
}

// ── Routine library ───────────────────────────────────────────────────────────────────────
// Every routine the app shows, by the section it appears in on the app's Home screen.
// `source`: an app section id (MUSCLES / GYM_RECOVERY, three levels each) or a CURATED_ROUTINES
// id (one fixed list). Daily Stretch is generated fresh each day in the app
// (utils/adaptive-difficulty.ts getDailyRoutine), so it is published without a fixed list.
// Not included: Plan (Recommended) routines, which are built from each person's plan; custom
// routines; and the sport routines in the app data, which no Home or browse section leads to.
const LIBRARY = [
  {
    id: 'gym-recovery',
    name: 'Gym recovery',
    items: [
      { source: 'push-day', slug: 'push-day', name: 'Push day' },
      { source: 'pull-day', slug: 'pull-day', name: 'Pull day' },
      { source: 'lower-body', slug: 'leg-day', name: 'Lower body (leg day)' }, // in the app: Browse by area
      { source: 'chest-triceps', slug: 'chest-and-triceps', name: 'Chest and triceps' },
      { source: 'back-biceps', slug: 'back-and-biceps', name: 'Back and biceps' },
    ],
  },
  {
    id: 'browse-by-area',
    name: 'Browse by area',
    items: [
      { source: 'lower-body', slug: 'leg-day', name: 'Lower body (leg day)' },
      { source: 'hips', slug: 'hips', name: 'Hips' },
      { source: 'hamstrings', slug: 'hamstrings', name: 'Hamstrings' },
      { source: 'quadriceps', slug: 'quadriceps', name: 'Quadriceps' },
      { source: 'back', slug: 'back', name: 'Back' },
      { source: 'shoulders', slug: 'shoulders', name: 'Shoulders' },
      { source: 'chest', slug: 'chest', name: 'Chest' },
      { source: 'core', slug: 'core', name: 'Core' },
      { source: 'upper-body', slug: 'upper-body', name: 'Upper body' },
      { source: 'full-body', slug: 'full-body', name: 'Full body' },
    ],
  },
  {
    id: 'daily',
    name: 'Morning, daily and evening',
    items: [
      { source: 'wake-up', slug: 'wake-up', name: 'Wake Up' },
      { source: 'daily', slug: 'daily-stretch', name: 'Daily Stretch', minutes: 7, approxStretches: 10 }, // Home card: 7 minutes; getDailyRoutine default length 10
      { source: 'before-sleep', slug: 'before-bed', name: 'Before Bed' },
    ],
  },
  {
    id: 'category',
    name: 'Browse by category',
    items: [
      { source: 'pelvic-tilt', slug: 'pelvic-tilt', name: 'Pelvic Tilt' },
      { source: 'tech-neck', slug: 'tech-neck', name: 'Tech Neck' },
      { source: 'splits-1', slug: 'splits-1', name: 'Splits 1', group: 'Splits' },
      { source: 'splits-2', slug: 'splits-2', name: 'Splits 2', group: 'Splits' },
      { source: 'splits-3', slug: 'splits-3', name: 'Splits 3', group: 'Splits' },
      { source: 'pelvic-floor-1', slug: 'pelvic-floor-1', name: 'Pelvic Floor 1', group: 'Pelvic Floor' },
      { source: 'pelvic-floor-2', slug: 'pelvic-floor-2', name: 'Pelvic Floor 2', group: 'Pelvic Floor' },
      { source: 'pelvic-floor-3', slug: 'pelvic-floor-3', name: 'Pelvic Floor 3', group: 'Pelvic Floor' },
      { source: 'back-posture-1', slug: 'back-posture-1', name: 'Back Posture 1', group: 'Posture Fix' },
      { source: 'back-posture-2', slug: 'back-posture-2', name: 'Back Posture 2', group: 'Posture Fix' },
    ],
  },
];
const curatedById = Object.fromEntries(curated.map((c) => [c.id, c]));
const levelSections = new Set(routineData.map((r) => r.section));
// One entry per routine (a routine listed in two sections, e.g. Lower body, appears once).
const libraryRoutines = [];
for (const sec of LIBRARY) {
  for (const it of sec.items) {
    const existing = libraryRoutines.find((r) => r.slug === it.slug);
    if (existing) {
      existing.sections.push(sec.id);
      continue;
    }
    if (it.source !== 'daily' && !levelSections.has(it.source) && !curatedById[it.source]) {
      throw new Error(`Routine source "${it.source}" not found in the app data`);
    }
    libraryRoutines.push({ ...it, sections: [sec.id] });
  }
}

// Where each stretch appears and for how long. Durations (default hold) come from the
// Browse-by-muscle routines only; routine membership covers every routine in the library.
const appearances = {};
for (const r of routineData) {
  for (const e of r.exercises) (appearances[e.name] ??= []).push({ section: r.section, level: r.level, duration: e.duration });
}
// Names are compared case-insensitively (curated routines write "Pigeon Pose", the library
// "Pigeon pose"; the app resolves both to the same exercise).
const norm = (n) => n.trim().toLowerCase();
const membership = {}; // normalised exercise name -> routine slugs
for (const r of libraryRoutines) {
  const names = levelSections.has(r.source)
    ? routineData.filter((x) => x.section === r.source).flatMap((x) => x.exercises.map((e) => e.name))
    : (curatedById[r.source]?.exercises ?? []).map((e) => e.name);
  for (const n of new Set(names.map(norm))) (membership[n] ??= []).push(r.slug);
}
const mode = (xs) => {
  const c = {};
  for (const x of xs) c[x] = (c[x] ?? 0) + 1;
  return Number(Object.entries(c).sort((a, b) => b[1] - a[1] || a[0] - b[0])[0]?.[0] ?? 0) || null;
};

// Near duplicates (practically the same picture/pose, per the app's own NEAR_DUPLICATE_GROUPS) are
// merged into one page: the group's first name is canonical, the others become aliases.
const groupOf = (name) => attrs[name]?.nearDuplicateGroup ?? name;
const byGroup = {};
for (const e of exercises) (byGroup[groupOf(e.name)] ??= []).push(e);

const stretches = Object.values(byGroup)
  .map((members) => {
    const canonical = members.find((m) => m.name === groupOf(m.name)) ?? members[0];
    const e = canonical;
    const a = attrs[e.name];
    const names = members.map((m) => m.name);
    const seen = names.flatMap((n) => appearances[n] ?? []);
    const durations = seen.map((x) => x.duration);
    const steps = [canonical, ...members].find((m) => m.instructions?.steps?.length)?.instructions.steps ?? [];
    return {
      name: e.name,
      slug: slugify(e.name),
      cue: e.coachingCue || '',
      aliases: names.filter((n) => n !== e.name),
      steps,
      areas: pick(a?.targets ?? [], muscleName),
      workouts: pick(a?.targets ?? [], workoutName),
      level: a?.level && a.level !== 'unknown' ? a.level : null,
      position: sitePosition(e.name, a?.position),
      equipment: a?.equipment && a.equipment !== 'none' ? a.equipment : null,
      sideSwitch: !!a?.sideSwitch,
      kind: a?.kind && a.kind !== 'unknown' ? a.kind : null,
      defaultDuration: mode(durations),
      durationRange: durations.length ? [Math.min(...durations), Math.max(...durations)] : null,
      routines: libraryRoutines.map((r) => r.slug).filter((slug) => names.some((n) => membership[norm(n)]?.includes(slug))),
    };
  })
  .sort((x, y) => x.name.localeCompare(y.name));

// ── Images ──────────────────────────────────────────────────────────────────────────────────
// Source file for a stretch: the app's image for its canonical name, else for one of its aliases.
const imagePath = (name) => {
  const v = images[name];
  const p = typeof v === 'string' ? v : v?.default;
  return typeof p === 'string' && path.dirname(path.resolve(p)) === path.resolve(EXERCISE_DIR) ? path.resolve(p) : null;
};
// Circular crop, matching the app (app/muscle/[id].tsx: the image is drawn at the circle's size with
// resizeMode "cover", centred, inside a round mask; AlternatingExerciseImage adds
// saturate(1.4) contrast(1.1)). So: same colour filter, centre square, inscribed circle, transparent
// outside. Corner marks such as the generator sparkle in the bottom-right lie outside that circle,
// so they are removed from the files themselves, not just hidden with CSS.
async function circleCrop(src) {
  const meta = await sharp(src).metadata();
  const side = Math.min(meta.width, meta.height);
  const left = Math.floor((meta.width - side) / 2);
  const top = Math.floor((meta.height - side) / 2);
  const mask = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${side}" height="${side}"><circle cx="${side / 2}" cy="${side / 2}" r="${side / 2}" fill="#fff"/></svg>`);
  const png = await sharp(src)
    .extract({ left, top, width: side, height: side })
    .modulate({ saturation: 1.4 })
    .linear(1.1, -12.8) // contrast 1.1 around mid-grey
    .ensureAlpha()
    .composite([{ input: mask, blend: 'dest-in' }])
    .png()
    .toBuffer();
  return { png, side };
}

await rm(IMG_OUT, { recursive: true, force: true });
await mkdir(`${IMG_OUT}/og`, { recursive: true });
const used = new Set();
const unmatched = [];
for (const st of stretches) {
  const src = [st.name, ...st.aliases].map(imagePath).find(Boolean);
  if (!src) {
    st.image = null;
    unmatched.push(st.name);
    continue;
  }
  used.add(path.basename(src));
  const circle = await circleCrop(src);
  // Card (400px) and detail (800px) WebP; transparent outside the circle; never upscaled.
  const variants = {};
  for (const size of [400, 800]) {
    const s = Math.min(size, circle.side);
    const info = await sharp(circle.png)
      .resize(s, s)
      // q75: the app's saturation/contrast boost brings out grain in the artwork, which
      // compresses poorly; 75 keeps it visually identical at about 20% less weight than 82.
      .webp({ quality: 75, alphaQuality: 80, effort: 6 })
      .toFile(`${IMG_OUT}/${st.slug}-${size}.webp`);
    variants[size] = { src: `/images/stretches/${st.slug}-${size}.webp`, width: info.width, height: info.height };
  }
  // Social preview: 1200x630 JPEG, the circular illustration centred on the plain brand sky colour.
  const art = await sharp(circle.png).resize(500, 500).png().toBuffer();
  await sharp({ create: { width: 1200, height: 630, channels: 3, background: '#DCEEFF' } })
    .composite([{ input: art, gravity: 'center' }])
    .jpeg({ quality: 84, mozjpeg: true })
    .toFile(`${IMG_OUT}/og/${st.slug}.jpg`);
  st.image = { card: variants[400], detail: variants[800], og: `/images/stretches/og/${st.slug}.jpg`, source: path.basename(src) };
}

await mkdir('src/data', { recursive: true });
await writeFile('src/data/stretches.json', JSON.stringify(stretches, null, 2) + '\n');
const allImages = (await readdir(EXERCISE_DIR, { withFileTypes: true }))
  .filter((d) => d.isFile() && /\.(png|webp|jpe?g)$/i.test(d.name))
  .map((d) => d.name);
const unused = allImages.filter((f) => !used.has(f));
const canonicalOf = Object.fromEntries(
  stretches.flatMap((st) => [[norm(st.name), st], ...st.aliases.map((al) => [norm(al), st])]),
);
const stretchRef = (e) => ({ name: canonicalOf[norm(e.name)]?.name ?? e.name, slug: canonicalOf[norm(e.name)]?.slug ?? null, duration: e.duration });
const routines = libraryRoutines.map(({ source, ...r }) => {
  if (levelSections.has(source)) {
    return {
      ...r,
      kind: 'levels',
      appSection: source,
      levels: routineData
        .filter((x) => x.section === source)
        .map((x) => ({
          level: x.level,
          minutes: x.minutes,
          exercises: x.exercises.map((e, i) => ({ ...stretchRef(e), rotates: x.rotatingSlots.includes(i) })),
        })),
    };
  }
  if (source === 'daily') return { ...r, kind: 'daily' };
  const c = curatedById[source];
  return { ...r, kind: 'fixed', appId: source, minutes: c.minutes, exercises: c.exercises.map(stretchRef) };
});
await writeFile('src/data/routines.json', JSON.stringify(routines, null, 2) + '\n');
await writeFile(
  'src/data/routine-sections.json',
  JSON.stringify(LIBRARY.map((s) => ({ id: s.id, name: s.name, routines: s.items.map((i) => i.slug) })), null, 2) + '\n',
);

const merged = stretches.filter((st) => st.aliases.length).map((st) => `${st.name} <- ${st.aliases.join(', ')}`);
console.log(`Wrote ${stretches.length} stretches (from ${exercises.length}) and ${routines.length} routines.`);
console.log('Merged near duplicates:\n  ' + merged.join('\n  '));
console.log(`Images: ${used.size} used for ${stretches.length - unmatched.length} stretches, written to ${IMG_OUT}/`);
console.log('Stretches without an image: ' + (unmatched.length ? unmatched.join(', ') : 'none'));
console.log(`Images in the app folder not used (${unused.length}):\n  ` + unused.join('\n  '));
