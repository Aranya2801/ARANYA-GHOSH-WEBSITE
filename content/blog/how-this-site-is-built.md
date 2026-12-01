---
title: "How this site is built"
date: 2026-12-01
excerpt: "Markdown files, one data file for the résumé, and two ways to deploy the same code."
tags: [nextjs, web, notes]
featured: true
---

I wanted a site I could update from a text editor without logging into anything. So there's no CMS here. Posts and diary entries are Markdown files in `content/`, and the résumé is a single TypeScript file, `lib/data.ts`. If a number on the Professional page is wrong, that's the one place to fix it.

## Content as files

Each post starts with a bit of YAML:

```yaml
title: "How this site is built"
date: 2026-12-01
tags: [nextjs, web, notes]
```

At build time `gray-matter` pulls that block off and `zod` checks it. If I typo a date or forget the title, the build fails and tells me which file is broken. I picked that over the usual behaviour of quietly skipping the post, because a missing post is easy to miss and a red CI run isn't.

`npm run new:post -- "Some title"` makes a new file with `draft: true`. Drafts show up in `npm run dev` and nowhere else.

## One codebase, two deploys

The main deploy runs on Vercel as a normal Next.js app. That copy has the contact form, which posts to `/api/contact` and either emails me through Resend or writes a row to Postgres.

There is also a static copy on GitHub Pages. Pages can only serve files, so the build for it sets `output: 'export'`, drops the API route and switches the contact form to open your mail app instead. Everything else is the same HTML. The switch is one environment variable (`STATIC_EXPORT=1`), plus a `BASE_PATH` because the Pages copy lives under `/ARANYA-GHOSH-WEBSITE/` and not at the root.

The part that took longest to get right was assets. `next/link` adds the base path for you, but a plain `<img src="/photos/...">` doesn't, so there's a small `withBase()` helper that the gallery and the Markdown renderer both go through.

## Small things I care about

- The theme is picked by a tiny inline script before the page paints, so dark mode doesn't flash white on load.
- `Ctrl + K` opens a command palette with every page and the latest posts.
- Animations switch off if your OS asks for reduced motion, and the particle background stops when the tab is hidden.
- Fonts are self-hosted, so nothing calls out to Google Fonts.

The source is on [GitHub](https://github.com/Aranya2801/ARANYA-GHOSH-WEBSITE) if you want to borrow any of it.
