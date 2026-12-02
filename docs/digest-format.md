# The Morning Bounce: issue format

One issue per day, as `src/content/digest/YYYY-MM-DD.md` (the date is the URL: `/digest/2026-12-03`).
Everything lives in the frontmatter; the file has no body. `src/content.config.ts` validates every
file at build time, so an issue that breaks these rules fails the build and never goes live.

```yaml
---
issue: 1                      # previous issue number + 1
date: 2026-12-03              # same date as the file name
readingMinutes: 5             # 1–15
tags: [music tech, AI]        # any of: music tech, AI, product
lead:                         # the top story
  title: Headline in sentence case, under 160 characters
  summary: Two or three plain sentences. What happened, and why it matters to people who make music or build tools for them.
  source: Publication name
  url: https://example.com/the-original-article
  tag: music tech
stories:                      # 2–8 more stories, same fields as lead
  - title: …
    summary: …
    source: …
    url: https://…
    tag: AI
---
```

## Editorial rules

- Topics: music technology, product management and design, AI as it affects creative tools.
- Every story links to its original source over `https://`. No paywalled-only sources without saying so in the summary.
- Summaries are factual and in plain language: no hype words, no exclamation marks, no emoji.
- Never invent quotes, numbers or events. If a detail can't be confirmed from the source, leave it out.
- Sentence-case headlines. Write your own; don't copy the source's headline word for word.
- One issue per date. If there's nothing worth sending, skip the day rather than padding.
