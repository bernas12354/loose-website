// Usage: npm run new-post "Post title"
// Creates src/content/blog/<slug>.md with front matter (today's date, draft: true).
import { writeFile, access } from 'node:fs/promises';

const title = process.argv.slice(2).join(' ').trim();
if (!title) {
  console.error('Usage: npm run new-post "Post title"');
  process.exit(1);
}

const slug = title
  .toLowerCase()
  .normalize('NFKD')
  .replace(/[̀-ͯ]/g, '')
  .replace(/['’]/g, '')
  .replace(/[^a-z0-9]+/g, '-')
  .replace(/^-|-$/g, '');
const file = `src/content/blog/${slug}.md`;
const today = new Date().toISOString().slice(0, 10);

try {
  await access(file);
  console.error(`${file} already exists. Pick another title or edit that file.`);
  process.exit(1);
} catch {}

const yaml = (s) => JSON.stringify(s); // JSON strings are valid YAML and handle quotes and colons

await writeFile(
  file,
  `---
title: ${yaml(title)}
description: "" # one or two sentences, shown in search results and on the blog index
date: ${today}
# updated: ${today}
category: "Stretching guides" # App comparisons, Gym recovery, Quick routines or Stretching guides
tags: []
draft: true # set to false to publish
# faq:
#   - question: ""
#     answer: ""
---

Intro paragraph: answer the reader's question in the first two or three sentences.

## First section

Text.
`,
);
console.log(`Created ${file}`);
