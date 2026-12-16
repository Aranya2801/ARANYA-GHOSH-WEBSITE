'use client'
import { useEffect, useRef, useState } from 'react'

/**
 * Almanac's one chart, set large: a single magenta series at 2px, every point
 * labelled with its figure in mono. Drawn at the container's real width so the
 * labels stay legible on a phone. The table beneath is what screen readers get.
 */
export default function YearChart({ data, caption }: { data: { year: number; count: number }[]; caption: string }) {
  const box = useRef<HTMLDivElement>(null)
  const [w, setW] = useState(0)

  useEffect(() => {
    const el = box.current
    if (!el) return
    const ro = new ResizeObserver(([e]) => setW(Math.round(e.contentRect.width)))
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  const h = w < 560 ? 240 : 320
  const pad = { t: 32, r: 24, b: 36, l: 24 }
  const max = Math.max(1, ...data.map((d) => d.count))
  const x = (i: number) => pad.l + (data.length === 1 ? (w - pad.l - pad.r) / 2 : (i * (w - pad.l - pad.r)) / (data.length - 1))
  const y = (v: number) => pad.t + (1 - v / max) * (h - pad.t - pad.b)
  const path = data.map((d, i) => `${i ? 'L' : 'M'}${x(i).toFixed(1)},${y(d.count).toFixed(1)}`).join(' ')
  const peak = data.reduce((a, d) => (d.count > a.count ? d : a), data[0])

  return (
    <figure className="border-t-2 border-strong bg-bg-2 px-4 pb-4 pt-5 md:px-6">
      <figcaption className="mb-4">
        <span className="block font-serif text-lg font-semibold leading-tight tracking-tight text-strong">{caption}</span>
        <span className="mt-0.5 block text-[15px] font-medium text-muted">
          Peak: <span className="num">{peak.count}</span> in <span className="num">{peak.year}</span>
        </span>
      </figcaption>
      <div ref={box} className="w-full" style={{ height: h }} aria-hidden>
        {w > 0 && (
          <svg width={w} height={h} className="block overflow-visible">
            <line x1={pad.l} x2={w - pad.r} y1={h - pad.b} y2={h - pad.b} stroke="rgb(var(--line))" strokeWidth={2} />
            <line x1={pad.l} x2={w - pad.r} y1={y(max)} y2={y(max)} stroke="rgb(var(--line) / 0.3)" strokeWidth={1} />
            <path d={path} fill="none" stroke="rgb(var(--accent))" strokeWidth={2} strokeLinejoin="round" />
            {data.map((d, i) => (
              <g key={d.year}>
                <circle cx={x(i)} cy={y(d.count)} r={3.5} fill="rgb(var(--bg2))" stroke="rgb(var(--accent))" strokeWidth={2} />
                <text x={x(i)} y={y(d.count) - 12} textAnchor="middle" className="num" fontSize={14} fill="rgb(var(--strong))">
                  {d.count}
                </text>
                <text x={x(i)} y={h - pad.b + 22} textAnchor="middle" className="num" fontSize={13} fill="rgb(var(--muted))">
                  {data.length > 8 && w < 560 && i % 2 ? '' : d.year}
                </text>
              </g>
            ))}
          </svg>
        )}
      </div>
      <table className="sr-only">
        <caption>{caption}</caption>
        <thead>
          <tr>
            <th scope="col">Year</th>
            <th scope="col">Repositories</th>
          </tr>
        </thead>
        <tbody>
          {data.map((d) => (
            <tr key={d.year}>
              <th scope="row">{d.year}</th>
              <td>{d.count}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </figure>
  )
}
