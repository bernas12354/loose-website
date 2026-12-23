# Writing for the Loose blog

Posts are plain Markdown files in `src/content/blog/`. Write, set `draft: false`, push to `main`. The site rebuilds and deploys automatically.

## New post

```sh
npm run new-post "How long should you stretch after the gym"
```

This creates `src/content/blog/how-long-should-you-stretch-after-the-gym.md` with today's date and `draft: true`. The file name is the URL: `/blog/how-long-should-you-stretch-after-the-gym/`.

Preview with `npm run dev`. Drafts show there with a DRAFT label. They are never built for the live site, the sitemap or the RSS feed.

## Front matter

| Field | Required | Notes |
|---|---|---|
| `title` | yes | Plain, specific, the question people search for. |
| `description` | yes | One or two sentences. Used in search results, social cards and the blog index. |
| `date` | yes | Publish date, `YYYY-MM-DD`. The blog index groups posts by the month and year of this date. |
| `updated` | no | Set when you make a meaningful change. Shown as "Last updated". |
| `category` | yes | One of: `App comparisons`, `Gym recovery`, `Quick routines`, `Stretching guides`. |
| `tags` | no | A few short tags, e.g. `["Leg day", "Hamstrings"]`. Each tag gets a page at `/blog/tag/<tag>/`. |
| `draft` | yes | `true` until it is ready. |
| `faq` | no | List of `question` / `answer` pairs. Shown at the end of the post and added as FAQPage structured data. |

## Post structure

1. **Answer-first intro.** Open with one to three sentences that answer the question in the title on their own. AI search engines and readers both look there first.
2. **Clear `##` headings.** Each `##` becomes an entry in the table of contents; `###` headings show up indented under it. Use headings that say what the section answers.
3. **Short sections.** A few short paragraphs per heading. Split anything longer.
4. **Lists for steps and options.** Numbered lists for routines and steps, bullets for options or tips.
5. **FAQ in the front matter.** Add 3 to 5 `faq` items. Each answer starts with a direct "Yes", "No" or the fact, then one short explanation. They are shown at the end of the post and added as FAQPage structured data, so don't repeat them in the body.
6. **Sources at the end.** Finish with a `**Sources**` list linking every study, official page or store listing you relied on, with the month you checked it.
7. **Wellness line.** End with a short note that the post is general fitness information, not medical advice.

## Style rules

- **No medical claims.** Never say stretching prevents injury, prevents or reduces soreness, treats pain or heals anything. Use neutral words: flexibility, range of motion, mobility, building a habit.
- **No invented facts.** No made-up statistics, studies or quotes. If you cite research, link to it. If unsure, leave it out.
- **Answer first.** The first two or three sentences answer the question in the title.
- **Short and plain.** Short paragraphs, `##` and `###` headings (they build the table of contents), lists for steps.
- **Describe the app consistently.** When describing Loose in one sentence, use: "Loose is an iPhone app with guided stretching routines for after workouts, mornings and evenings."
- **Fair about other apps.** Factual and neutral, never an attack.
- **Link naturally.** To `/how-it-works/`, `/stretches/` or other posts where it helps. The app call to action is added automatically at the end, so don't add another one.
- **Images:** put them in `public/blog/` and reference them as `/blog/name.webp`, always with alt text.
