export const SITE = {
  name: 'Aranya Ghosh',
  url: process.env.NEXT_PUBLIC_SITE_URL ?? 'https://aranyaghosh.org',
  tagline: 'AI researcher and engineer, working towards a PhD',
  description:
    'ML/AI researcher: GATE 2026 AIR 3 in Data Science & AI, MS-MITA at Rutgers Business School, former research intern at IIT Kharagpur and IIIT Nagpur.',
  email: 'aranyaghoshriku2801@gmail.com',
  github: 'Aranya2801',
  githubUrl: 'https://github.com/Aranya2801',
  linkedinUrl: 'https://www.linkedin.com/in/aranya-ghosh-754188207/',
} as const

export const NAV = [
  { label: 'Diary', href: '/diary', accent: 'gold' },
  { label: 'Professional', href: '/professional', accent: 'cyan' },
  { label: 'Projects', href: '/projects', accent: 'cyan' },
  { label: 'Research', href: '/research', accent: 'violet' },
  { label: 'Blog', href: '/blog', accent: 'green' },
] as const
