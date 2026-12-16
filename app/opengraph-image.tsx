import { ImageResponse } from 'next/og'
import { SITE } from '@/lib/site'

export const dynamic = 'force-static'

export const alt = SITE.name
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

// Almanac: slate paper, blue-black ink, one magenta figure, a printed sheet.
export default function OG() {
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: 72, background: '#c4cbd2', color: '#060e15' }}>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ fontSize: 112, fontWeight: 600, lineHeight: 0.95, letterSpacing: -4 }}>{SITE.name}</div>
          <div style={{ fontSize: 34, marginTop: 24, color: '#18202a' }}>{SITE.tagline}</div>
        </div>
        <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', background: '#e5eaef', borderTop: '4px solid #060e15', padding: '28px 36px' }}>
          <div style={{ fontSize: 32 }}>GATE 2026, Data Science and AI</div>
          <div style={{ fontSize: 56, color: '#970d63', fontWeight: 600 }}>AIR 3</div>
        </div>
      </div>
    ),
    size
  )
}
