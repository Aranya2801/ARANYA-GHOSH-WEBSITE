#!/usr/bin/env node
// Run before `STATIC_EXPORT=1 next build` (the GitHub Pages copy).
//
// Two things don't survive `output: 'export'`:
//   1. app/api/contact - it's a POST handler and needs a server.
//   2. a [slug] route whose collection is still empty - Next refuses to
//      export a dynamic route with no params.
// Only ever run this on a throwaway checkout (CI does), never locally.
import fs from 'node:fs'

if (!process.env.CI && !process.argv.includes('--force')) {
  console.error('prepare-static deletes files. Run it in CI, or pass --force on a scratch copy.')
  process.exit(1)
}

fs.rmSync('app/api', { recursive: true, force: true })
console.log('removed app/api')

for (const kind of ['blog', 'diary']) {
  const dir = `content/${kind}`
  const posts = fs.existsSync(dir)
    ? fs.readdirSync(dir).filter((f) => f.endsWith('.md') && !f.startsWith('_'))
    : []
  if (posts.length === 0) {
    fs.rmSync(`app/${kind}/[slug]`, { recursive: true, force: true })
    console.log(`no ${kind} entries yet, skipped app/${kind}/[slug]`)
  }
}
