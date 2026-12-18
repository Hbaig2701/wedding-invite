import type { CSSProperties, ReactNode } from 'react'
import bodoni from './assets/fonts/bodoni-moda-latin-opsz-normal.woff2'
import bodoniItalic from './assets/fonts/bodoni-moda-latin-opsz-italic.woff2'
import pinyon from './assets/fonts/pinyon-script-latin-400-normal.woff2'

// The Party Night card, after-dark: black ground, a gold Mughal arch, brass
// lanterns and rose petals for a qawwali-night mood. /party/?theme=noir
const W = 1080, H = 1350
// Light tones throughout so the words carry on black; gold kept bright.
const IVORY = '#fbf3e2', GOLD = '#e8c27a', DIM = '#efdcb4', BRIGHTGOLD = '#f6d58f'

const face = document.createElement('style')
face.textContent = [
  `@font-face{font-family:'Bodoni Noir';src:url(${bodoni}) format('woff2');font-weight:400 900;font-display:block}`,
  `@font-face{font-family:'Bodoni Noir';font-style:italic;src:url(${bodoniItalic}) format('woff2');font-weight:400 900;font-display:block}`,
  `@font-face{font-family:'Pinyon Noir';src:url(${pinyon}) format('woff2');font-display:block}`,
].join('')
document.head.appendChild(face)

let seed = 11
const rand = () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646

// Gold foil, for strokes and for text.
const FOIL = 'linear-gradient(100deg, #ecc983 0%, #fff1c8 24%, #f3d38f 48%, #fff5d6 68%, #eac57e 100%)'
const foilText: CSSProperties = { backgroundImage: FOIL, WebkitBackgroundClip: 'text', backgroundClip: 'text', color: 'transparent' }

// A pointed Mughal (ogee) arch: straight sides rising to a curved, pointed top.
function archPath(cx: number, halfW: number, spring: number, apex: number, bottom: number) {
  const L = cx - halfW, R = cx + halfW, rise = spring - apex
  return `M${L} ${bottom} L${L} ${spring} C ${L} ${spring - rise * 0.62}, ${cx - halfW * 0.34} ${apex + rise * 0.3}, ${cx} ${apex}`
    + ` C ${cx + halfW * 0.34} ${apex + rise * 0.3}, ${R} ${spring - rise * 0.62}, ${R} ${spring} L${R} ${bottom} Z`
}

// A hanging brass lantern (fanoos) with a warm glow inside and around it.
function Lantern({ x, drop, s }: { x: number; drop: number; s: number }) {
  return (
    <g transform={`translate(${x} 0)`}>
      <line x1={0} y1={-10} x2={0} y2={drop} stroke="url(#foil)" strokeWidth={1.6} />
      <g transform={`translate(0 ${drop}) scale(${s})`}>
        <circle cx={0} cy={78} r={120} fill="url(#halo)" />
        <path d="M-14 0 L14 0 L22 14 L-22 14 Z" fill="url(#foil)" />
        <path d="M-6 -8 Q0 -16 6 -8 Z" fill="url(#foil)" />
        <path d="M-22 14 C -44 40, -44 110, -24 138 L24 138 C 44 110, 44 40, 22 14 Z" fill="url(#lamp)" stroke="url(#foil)" strokeWidth={2.4} />
        <path d="M0 14 L0 138 M-22 14 C -10 50, -10 100, -14 138 M22 14 C 10 50, 10 100, 14 138" fill="none" stroke="url(#foil)" strokeWidth={1.2} opacity={0.85} />
        <path d="M-24 138 L24 138 L14 152 L-14 152 Z" fill="url(#foil)" />
        <path d="M-5 152 L5 152 L0 172 Z" fill="url(#foil)" />
      </g>
    </g>
  )
}

function Petal({ x, y, s, rot, shade }: { x: number; y: number; s: number; rot: number; shade: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
      <path d="M0 0 C -16 -10, -20 -34, -6 -44 C 0 -40, 4 -40, 8 -44 C 20 -32, 16 -10, 0 0 Z" fill={`url(#petal${shade})`} />
      <path d="M0 -4 C -4 -18, -3 -30, 0 -38" fill="none" stroke="#ff8a9a" strokeOpacity={0.25} strokeWidth={1.2} />
    </g>
  )
}

function Petals() {
  const out: ReactNode[] = []
  // clusters at the foot of the arch, left and right, and a few strays
  const spots: [number, number, number][] = [[150, 1250, 26], [W - 150, 1240, 26], [W / 2, 1300, 10], [110, 1120, 6], [W - 105, 1110, 6]]
  let k = 0
  for (const [cx, cy, n] of spots) {
    for (let i = 0; i < n; i++) {
      const a = rand() * Math.PI * 2, d = Math.sqrt(rand()) * (n > 12 ? 110 : 60)
      out.push(<Petal key={k++} x={cx + Math.cos(a) * d * 1.4} y={cy + Math.sin(a) * d * 0.5} s={0.7 + rand() * 0.7} rot={rand() * 360} shade={Math.floor(rand() * 3)} />)
    }
  }
  return <g>{out}</g>
}

// Fine gold dust drifting in the dark, brightest near the lanterns.
function Dust() {
  const out: ReactNode[] = []
  for (let i = 0; i < 140; i++) {
    const x = rand() * W, y = rand() * H * 0.9
    const r = 0.6 + rand() * 1.8
    if (x > 170 && x < W - 170 && y > 260) continue
    out.push(<circle key={i} cx={x} cy={y} r={r} fill="#f6dc9a" opacity={0.15 + rand() * 0.45} />)
  }
  return <g>{out}</g>
}

function Scene() {
  const cx = W / 2
  return (
    <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{ position: 'absolute', inset: 0 }}>
      <defs>
        <linearGradient id="foil" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#9c6f2c" /><stop offset="0.25" stopColor="#f6dc9a" /><stop offset="0.5" stopColor="#c99a4a" />
          <stop offset="0.7" stopColor="#fbe8b4" /><stop offset="1" stopColor="#a87a34" />
        </linearGradient>
        <radialGradient id="halo"><stop offset="0" stopColor="#ffb54d" stopOpacity={0.42} /><stop offset="0.45" stopColor="#ff9a2e" stopOpacity={0.12} /><stop offset="1" stopColor="#ff9a2e" stopOpacity={0} /></radialGradient>
        <radialGradient id="lamp" cx="0.5" cy="0.55" r="0.6"><stop offset="0" stopColor="#fff1c4" /><stop offset="0.35" stopColor="#ffc461" /><stop offset="1" stopColor="#a4520f" /></radialGradient>
        <radialGradient id="glow" cx="0.5" cy="0.45" r="0.6"><stop offset="0" stopColor="#1a1410" /><stop offset="0.6" stopColor="#0a0807" /><stop offset="1" stopColor="#030303" /></radialGradient>
        {[['#5c0716', '#b3122e'], ['#74091c', '#d11f3f'], ['#3f0410', '#8e0d24']].map(([a, b], i) => (
          <linearGradient key={i} id={`petal${i}`} x1="0" y1="1" x2="0" y2="0"><stop offset="0" stopColor={a} /><stop offset="1" stopColor={b} /></linearGradient>
        ))}
      </defs>
      <rect width={W} height={H} fill="url(#glow)" />
      <Dust />
      <path d={archPath(cx, 400, 420, 120, 1270)} fill="none" stroke="url(#foil)" strokeWidth={3} />
      <path d={archPath(cx, 384, 424, 140, 1254)} fill="none" stroke="url(#foil)" strokeWidth={1.2} opacity={0.8} />
      {/* a small finial at the apex */}
      <g transform={`translate(${cx} 120)`}>
        <path d="M0 -46 C 6 -34, 10 -24, 0 -12 C -10 -24, -6 -34, 0 -46 Z" fill="url(#foil)" />
        <circle cy={-6} r={4} fill="url(#foil)" />
      </g>
      <Lantern x={118} drop={150} s={0.95} />
      <Lantern x={W - 118} drop={230} s={0.85} />
      <Petals />
    </svg>
  )
}

// Bodoni at a small optical size has sturdier hairlines, which read on a screen.
const sturdy: CSSProperties = { fontOpticalSizing: 'none', fontVariationSettings: "'opsz' 11", fontWeight: 500 }
const caps: CSSProperties = { fontFamily: "'Bodoni Noir'", textTransform: 'uppercase', margin: 0, color: IVORY, ...sturdy }
const lift: CSSProperties = { textShadow: '0 0 14px rgba(0,0,0,0.95), 0 0 4px rgba(0,0,0,0.9)' }

function Rule() {
  const line: CSSProperties = { display: 'block', width: 130, height: 1.5, background: GOLD }
  return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 14 }}>
      <i style={line} /><i style={{ display: 'block', width: 8, height: 8, background: GOLD, transform: 'rotate(45deg)' }} /><i style={line} />
    </div>
  )
}

export function NoirInvite() {
  return (
    <div style={{ position: 'relative', width: W, height: H, background: '#050404', overflow: 'hidden' }}>
      <Scene />
      <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center', paddingTop: 120, boxSizing: 'border-box' }}>
        <p style={{ fontFamily: "'Bodoni Noir'", fontStyle: 'italic', ...sturdy, ...lift, fontSize: 40, margin: 0, color: DIM }}>Please join us for</p>
        <p style={{ fontFamily: "'Bodoni Noir'", fontStyle: 'italic', fontWeight: 600, fontSize: 128, lineHeight: 1.05, margin: '14px 0 -0.25em', padding: '0 0 0.25em', fontOpticalSizing: 'none', fontVariationSettings: "'opsz' 14", ...foilText }}>Party Night</p>
        <p style={{ fontFamily: "'Bodoni Noir'", fontStyle: 'italic', ...sturdy, ...lift, fontSize: 36, margin: '20px 0 0', color: DIM }}>celebrating</p>
        <p style={{ fontFamily: "'Pinyon Noir'", ...lift, fontSize: 110, lineHeight: 1.15, margin: '4px 0 0', color: IVORY, WebkitTextStroke: `0.8px ${IVORY}` }}>
          Hamza<span style={{ fontFamily: "'Bodoni Noir'", fontStyle: 'italic', fontSize: 64, margin: '0 0.45em', fontOpticalSizing: 'none', fontVariationSettings: "'opsz' 14", fontWeight: 600, WebkitTextStroke: 0, textShadow: 'none', ...foilText }}>&amp;</span>Iman
        </p>
        <div style={{ margin: '20px 0 22px' }}><Rule /></div>
        <p style={{ ...caps, ...lift, fontSize: 31, letterSpacing: '0.24em' }}>Friday · 25 December 2026</p>
        <p style={{ ...caps, ...lift, fontSize: 34, letterSpacing: '0.24em', marginTop: 12, color: BRIGHTGOLD }}>7 PM</p>
        <p style={{ fontFamily: "'Bodoni Noir'", ...sturdy, ...lift, fontSize: 28, letterSpacing: '0.04em', lineHeight: 1.55, color: IVORY, marginTop: 18 }}>
          House No. 9, Park Lane 2, 17th Street<br />Off Kh-e-Rahat, Phase 6, Karachi
        </p>
        <p style={{ fontFamily: "'Bodoni Noir'", fontStyle: 'italic', ...sturdy, ...lift, fontSize: 32, margin: '16px 0 0', color: BRIGHTGOLD }}>Dress Code is Dark Desi Party Attire</p>
        <div style={{ margin: '20px 0 14px' }}><Rule /></div>
        <p style={{ fontFamily: "'Bodoni Noir'", fontStyle: 'italic', ...sturdy, ...lift, fontSize: 34, color: DIM }}>hosted by</p>
        <p style={{ ...caps, ...lift, fontSize: 31, letterSpacing: '0.3em', marginTop: 6 }}>The Baig Family</p>
      </div>
    </div>
  )
}
