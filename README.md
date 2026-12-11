# aranyaghosh.org

Source for my personal website: résumé, research, a photo diary and a small blog.

**Live demo:** [aranya2801.github.io/ARANYA-GHOSH-WEBSITE](https://aranya2801.github.io/ARANYA-GHOSH-WEBSITE/)

[![Live demo](https://img.shields.io/badge/live%20demo-online-2ea44f)](https://aranya2801.github.io/ARANYA-GHOSH-WEBSITE/)
[![CI](https://github.com/Aranya2801/ARANYA-GHOSH-WEBSITE/actions/workflows/ci.yml/badge.svg)](https://github.com/Aranya2801/ARANYA-GHOSH-WEBSITE/actions/workflows/ci.yml)
[![Pages](https://github.com/Aranya2801/ARANYA-GHOSH-WEBSITE/actions/workflows/pages.yml/badge.svg)](https://github.com/Aranya2801/ARANYA-GHOSH-WEBSITE/actions/workflows/pages.yml)

I'm Aranya Ghosh. I got AIR 3 in GATE 2026 (Data Science & AI), did research internships at IIT Kharagpur, IIIT Nagpur and KIIT, and I'm starting the MITA program at Rutgers Business School in Fall 2026.

The site has four parts:

| Page | What's on it |
| --- | --- |
| `/diary` | Life timeline from school onwards, photos, hobbies, journal entries |
| `/professional` | Education, exams, internships, projects, skills, certifications, live GitHub stats, contact form |
| `/research` | Internship write-ups with links to the code, research interests |
| `/blog` | Markdown posts, tag filter, RSS |

## Running it

Node 18.18+ (CI uses 20).

```bash
git clone https://github.com/Aranya2801/ARANYA-GHOSH-WEBSITE.git
cd ARANYA-GHOSH-WEBSITE
npm install
npm run dev        # http://localhost:3000
```

Nothing in `.env.example` is needed to run locally. Before pushing I run:

```bash
npm run lint && npm run typecheck && npm run build
```

## Stack

Next.js 15 (App Router) with React 19 and TypeScript, Tailwind for styling, Framer Motion for the few animations there are. Posts are Markdown files read with `gray-matter`, and frontmatter is checked with `zod` so a broken post fails the build instead of disappearing. The contact form can send through Resend and/or save to Postgres (plain `postgres` driver, no ORM). Fonts are self-hosted through Fontsource.

## Where things live

```
app/                  pages, API route, sitemap/robots/RSS/OG image
components/           Navbar, Hero, CommandPalette, Gallery, EntryList, ...
content/blog/         blog posts (.md)
content/diary/        diary entries (.md)
lib/data.ts           everything on the résumé and research pages
lib/site.ts           name, links, nav
public/photos/        school/, college/, life/ -> the diary gallery
scripts/              new-entry.mjs, prepare-static.mjs
```

### Writing a post

```bash
npm run new:post -- "Title"     # content/blog/title.md
npm run new:diary -- "Title"    # content/diary/title.md
```

New files start as `draft: true`, which only shows in `npm run dev`. Remove the line to publish. Frontmatter fields: `title`, `date` (required), `excerpt`, `tags`, `featured`, `draft`, `mood` (diary), `youtube` (11-character video id).

### Photos

Drop images into `public/photos/<folder>/`. The folder name becomes a gallery filter. Captions come from the file name unless you add `public/photos/captions.json`:

```json
{ "school/farewell-day.jpg": "Last day of Class 12" }
```

### Résumé data

`lib/data.ts` has `STATS`, `EDUCATION`, `EXAMS`, `EXPERIENCE`, `PROJECTS`, `SKILLS`, `CERTIFICATIONS`, `LEADERSHIP`, `INTERESTS`, `CHAPTERS`, `HOBBIES`. A project with a `github` URL gets a "view source" link; an internship with a `repo` URL gets a link on the research page. `FAV_SONGS` and `FAV_MOVIES` hide their section while empty.

## Deploying

There are two builds of the same code.

**Vercel (full site).** Import the repo, no build settings to change. Add env vars if you want the contact form to deliver (`RESEND_API_KEY` and/or `DATABASE_URL`) and `GITHUB_TOKEN` for the GitHub stats. Without either delivery option the form returns 503 and asks people to email instead of pretending it worked.

**GitHub Pages (static demo).** `.github/workflows/pages.yml` runs on every push to `main`:

1. `scripts/prepare-static.mjs` removes `app/api` (Pages has no server) and any `[slug]` route whose folder has no posts yet.
2. `STATIC_EXPORT=1 BASE_PATH=/ARANYA-GHOSH-WEBSITE next build` writes plain HTML to `out/`.
3. `out/` is force-pushed to the `gh-pages` branch.

In that build the contact form opens your mail app with the message filled in. Security headers and the `/cv`, `/github` redirects in `next.config.js` also need a server, so they only exist on Vercel.

If you fork this, change `BASE_PATH` and `NEXT_PUBLIC_SITE_URL` in the workflow, and set Settings → Pages → Source to the `gh-pages` branch.

## Contact API

`POST /api/contact` with `{ name, email, subject?, message }`. Input is validated, a hidden `website` field catches bots, and each IP gets 5 messages an hour. That limiter is in memory, so it resets on restart and isn't shared between serverless instances; put Cloudflare rate limiting in front if it ever gets abused.

| Status | Meaning |
| --- | --- |
| 200 | delivered |
| 400 | bad input (message says what) |
| 429 | rate limited |
| 502 | delivery configured but failed |
| 503 | no delivery configured |

## Things that tripped me up

- Tailwind only keeps classes it can see as full strings. `text-${accent}` won't work; spell out every class, like `components/ui/index.tsx` does.
- `next/link` adds the base path on GitHub Pages, but a raw `<img src="/photos/...">` doesn't. Use `withBase()` from `lib/utils.ts`.
- Don't remove the inline script in `app/layout.tsx`. It sets the theme before first paint; without it dark mode flashes white.
- Resend rejects a `CONTACT_FROM_EMAIL` on a domain you haven't verified. Leave it unset to use their test sender while setting up.

## Contact

[LinkedIn](https://www.linkedin.com/in/aranya-ghosh-754188207/) · [GitHub](https://github.com/Aranya2801) · aranyaghoshriku2801@gmail.com

MIT licensed, see [LICENSE](LICENSE).
