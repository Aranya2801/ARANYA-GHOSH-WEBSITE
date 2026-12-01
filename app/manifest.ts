import type { MetadataRoute } from 'next'
import { SITE } from '@/lib/site'
import { withBase } from '@/lib/utils'

export const dynamic = 'force-static'

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: SITE.name,
    short_name: 'Aranya',
    description: SITE.description,
    start_url: withBase('/'),
    display: 'standalone',
    background_color: '#05070d',
    theme_color: '#05070d',
    icons: [{ src: withBase('/icon'), sizes: '32x32', type: 'image/png' }],
  }
}
