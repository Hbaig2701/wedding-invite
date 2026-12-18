import { createRoot } from 'react-dom/client'
import type { CSSProperties, ReactNode } from 'react'
import yellowtail from './assets/fonts/yellowtail-latin-400-normal.woff2'
import sacramento from './assets/fonts/sacramento-latin-400-normal.woff2'
import josefin400 from './assets/fonts/josefin-sans-latin-400-normal.woff2'
import josefin600 from './assets/fonts/josefin-sans-latin-600-normal.woff2'
import josefin700 from './assets/fonts/josefin-sans-latin-700-normal.woff2'
import garamondItalic from './assets/fonts/eb-garamond-latin-400-italic.woff2'
import { NoirInvite } from './party-noir'

// Rendered only to produce the Party Night invitation (25 December, Karachi):
// /party/ at 1080 x 1350 (4:5, made for phones), photographed at 2x.
// The palette of the Baig family's reception card: pink, sky blue, violet,
// red and leaf green over gold vines, but loose and confetti-scattered.
const W = 1080, H = 1350
// ?theme=dark: the same card on a deep night-plum ground, with the colours
// lifted so they glow against it.
const dark = new URLSearchParams(location.search).get('theme') === 'dark'
const PINK = dark ? '#ff5c9d' : '#e83e8c'
const BLUE = dark ? '#4cc3f0' : '#2fa8df'
const VIOLET = dark ? '#b48cf0' : '#6a3fa0'
const RED = dark ? '#ff4d5e' : '#d7263d'
const GREEN = dark ? '#9ad64f' : '#8cc63f'
const GOLD = dark ? '#e2b66e' : '#c9a26b'
const DEEPGOLD = dark ? '#f2c97c' : '#a97a3c'
const INK = dark ? '#f6ecdc' : '#3a2a3f'
const PAPER = dark ? 'radial-gradient(ellipse at 50% 42%, #2b2050 0%, #1a1433 55%, #120d24 100%)' : '#fffdf9'

const face = document.createElement('style')
face.textContent = [
  `@font-face{font-family:'Yellowtail';src:url(${yellowtail}) format('woff2');font-display:block}`,
  `@font-face{font-family:'Sacramento';src:url(${sacramento}) format('woff2');font-display:block}`,
  `@font-face{font-family:'Josefin Sans';font-weight:400;src:url(${josefin400}) format('woff2');font-display:block}`,
  `@font-face{font-family:'Josefin Sans';font-weight:600;src:url(${josefin600}) format('woff2');font-display:block}`,
  `@font-face{font-family:'Josefin Sans';font-weight:700;src:url(${josefin700}) format('woff2');font-display:block}`,
  `@font-face{font-family:'EB Garamond';font-style:italic;src:url(${garamondItalic}) format('woff2');font-display:block}`,
].join('')
document.head.appendChild(face)
document.documentElement.style.width = document.body.style.width = `${W}px`
document.documentElement.style.height = document.body.style.height = `${H}px`

// A small seeded random, so the confetti lands in the same places every render.
let seed = 7
const rand = () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646

function Flower({ x, y, r, color, rot = 0 }: { x: number; y: number; r: number; color: string; rot?: number }) {
  const petals = [0, 72, 144, 216, 288]
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot})`}>
      {petals.map(a => (
        <path key={a} transform={`rotate(${a})`} fill={color}
          d={`M0 0 C ${-r * 0.55} ${-r * 0.2}, ${-r * 0.5} ${-r * 0.95}, 0 ${-r} C ${r * 0.5} ${-r * 0.95}, ${r * 0.55} ${-r * 0.2}, 0 0 Z`} />
      ))}
      {petals.map(a => (
        <path key={`i${a}`} transform={`rotate(${a + 36})`} fill="#fff" opacity={0.28}
          d={`M0 0 C ${-r * 0.25} ${-r * 0.15}, ${-r * 0.22} ${-r * 0.5}, 0 ${-r * 0.55} C ${r * 0.22} ${-r * 0.5}, ${r * 0.25} ${-r * 0.15}, 0 0 Z`} />
      ))}
      <circle r={r * 0.2} fill="#fff6e6" />
      {petals.map(a => <circle key={`s${a}`} r={r * 0.06} cx={0} cy={-r * 0.3} fill={GOLD} transform={`rotate(${a + 18})`} />)}
      <circle r={r * 0.1} fill={GOLD} />
    </g>
  )
}

function Leaf({ x, y, s, rot }: { x: number; y: number; s: number; rot: number }) {
  return <path d={`M0 0 Q ${s * 0.5} ${-s * 0.35} ${s} 0 Q ${s * 0.5} ${s * 0.35} 0 0 Z`} fill={GREEN} transform={`translate(${x} ${y}) rotate(${rot})`} />
}

// A spray for one corner: a curling gold vine with leaves and flowers on it.
// Drawn for the top-left; the other corners are mirrored copies.
function Spray() {
  return (
    <g>
      <path d="M-10 250 C 40 170, 60 120, 150 90 S 300 40, 330 -10" fill="none" stroke={GOLD} strokeWidth={4} strokeLinecap="round" />
      <path d="M150 90 C 170 150, 230 160, 250 130 C 262 112, 245 95, 232 108" fill="none" stroke={GOLD} strokeWidth={3} strokeLinecap="round" />
      <path d="M60 170 C 20 140, 10 100, 40 80 C 55 70, 70 82, 62 95" fill="none" stroke={GOLD} strokeWidth={3} strokeLinecap="round" />
      <Leaf x={92} y={128} s={46} rot={-130} />
      <Leaf x={205} y={62} s={42} rot={-20} />
      <Leaf x={250} y={40} s={38} rot={150} />
      <Leaf x={30} y={210} s={40} rot={-160} />
      <Flower x={150} y={90} r={44} color={PINK} rot={10} />
      <Flower x={62} y={42} r={30} color={BLUE} rot={30} />
      <Flower x={285} y={20} r={26} color={VIOLET} rot={5} />
      <Flower x={40} y={262} r={24} color={RED} rot={40} />
      <Flower x={238} y={150} r={18} color={BLUE} rot={12} />
    </g>
  )
}

// A string of pennants draped across the top, corner to corner.
const BUNT = { x0: 70, x1: W - 70, y: 64, sag: 112 }
const buntAt = (t: number) => {
  const x = BUNT.x0 + (BUNT.x1 - BUNT.x0) * t
  const y = BUNT.y + BUNT.sag * 4 * t * (1 - t)
  const slope = (BUNT.sag * 4 * (1 - 2 * t)) / (BUNT.x1 - BUNT.x0)
  return { x, y, angle: (Math.atan(slope) * 180) / Math.PI }
}
function Bunting() {
  const colors = [PINK, BLUE, GOLD, VIOLET, GREEN, RED]
  const n = 15
  return (
    <g>
      <path d={`M${BUNT.x0} ${BUNT.y} Q ${W / 2} ${BUNT.y + BUNT.sag * 2} ${BUNT.x1} ${BUNT.y}`} fill="none" stroke={GOLD} strokeWidth={2.5} />
      {Array.from({ length: n }, (_, i) => {
        const { x, y, angle } = buntAt((i + 0.5) / n)
        const c = colors[i % colors.length]
        return (
          <g key={i} transform={`translate(${x} ${y}) rotate(${angle})`}>
            <path d="M-26 0 L26 0 L0 52 Z" fill={c} />
            <path d="M-26 0 L26 0 L0 52 Z" fill="none" stroke="#fff" strokeOpacity={0.5} strokeWidth={2} transform="scale(0.72) translate(0 4)" />
          </g>
        )
      })}
    </g>
  )
}

// Confetti drifting down from the bunting, thinning out as it falls, plus
// a little more gathered at the foot of the card.
function Confetti() {
  const bits: ReactNode[] = []
  const colors = [PINK, BLUE, VIOLET, RED, GREEN, GOLD]
  const bit = (i: number, x: number, y: number) => {
    const c = colors[Math.floor(rand() * colors.length)]
    const s = 7 + rand() * 8, rot = rand() * 180
    bits.push(rand() < 0.4
      ? <circle key={i} cx={x} cy={y} r={s * 0.4} fill={c} />
      : <rect key={i} x={x - s / 2} y={y} width={s} height={s * 0.42} rx={1.5} fill={c} transform={`rotate(${rot} ${x} ${y})`} />)
  }
  for (let i = 0; i < 90; i++) {
    const x = 80 + rand() * (W - 160)
    const y = 150 + Math.pow(rand(), 2.2) * 260 // dense near the bunting
    const clear = x > 170 && x < W - 170 && y > 215
    if (!clear) bit(i, x, y)
  }
  for (let i = 90; i < 130; i++) {
    const side = rand() < 0.5 ? 70 + rand() * 90 : W - 160 + rand() * 90
    bit(i, side, 260 + rand() * 780)
  }
  return <g opacity={0.9}>{bits}</g>
}

function Decor() {
  return (
    <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{ position: 'absolute', inset: 0 }}>
      <rect x={34} y={34} width={W - 68} height={H - 68} rx={28} fill="none" stroke={GOLD} strokeWidth={3} />
      <rect x={46} y={46} width={W - 92} height={H - 92} rx={20} fill="none" stroke={GOLD} strokeWidth={1.2} />
      <Confetti />
      <Bunting />
      <g transform={`translate(${W - 4} ${H - 4}) rotate(180)`}><Spray /></g>
      <g transform={`translate(4 ${H - 4}) scale(0.78 -0.78)`}><Spray /></g>
    </svg>
  )
}

const caps: CSSProperties = { fontFamily: "'Josefin Sans'", textTransform: 'uppercase', margin: 0 }

function Dots() {
  return (
    <div style={{ display: 'flex', gap: 14, justifyContent: 'center', alignItems: 'center' }}>
      {[PINK, BLUE, GOLD, VIOLET, GREEN].map((c, i) => (
        <i key={i} style={{ width: i === 2 ? 12 : 8, height: i === 2 ? 12 : 8, borderRadius: '50%', background: c, display: 'block' }} />
      ))}
    </div>
  )
}

function Invite() {
  return (
    <div style={{ position: 'relative', width: W, height: H, background: PAPER, overflow: 'hidden' }}>
      <Decor />
      <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center', color: INK, paddingTop: 70, boxSizing: 'border-box' }}>
        <p style={{ ...caps, fontWeight: 600, fontSize: 24, letterSpacing: '0.32em', color: PINK }}>You're invited to a</p>
        <p style={{ fontFamily: "'Yellowtail'", fontSize: 160, lineHeight: 1, margin: '14px 0 0', color: VIOLET }}>Party Night</p>
        <p style={{ fontFamily: "'EB Garamond'", fontStyle: 'italic', fontSize: 34, margin: '26px 0 0' }}>to celebrate</p>
        <p style={{ fontFamily: "'Sacramento'", fontSize: 124, lineHeight: 1.05, margin: '4px 0 0', color: DEEPGOLD, WebkitTextStroke: `${dark ? 0.6 : 1.2}px ${DEEPGOLD}` }}>Hamza &amp; Iman</p>
        <div style={{ margin: '26px 0 28px' }}><Dots /></div>
        <p style={{ ...caps, fontWeight: 700, fontSize: 34, letterSpacing: '0.14em', color: BLUE }}>Friday · 25th December 2026</p>
        <p style={{ ...caps, fontWeight: 600, fontSize: 30, letterSpacing: '0.14em', color: VIOLET, marginTop: 14 }}>at 7 PM</p>
        <p style={{ ...caps, fontWeight: 400, fontSize: 24, letterSpacing: '0.08em', lineHeight: 1.6, marginTop: 24 }}>
          House No. 9, Park Lane 2, 17th Street<br />Off Khe-bhe-Rahat, Karachi
        </p>
        <div style={{ margin: '26px 0 22px' }}><Dots /></div>
        <p style={{ fontFamily: "'EB Garamond'", fontStyle: 'italic', fontSize: 32 }}>Hosted with love by</p>
        <p style={{ ...caps, fontWeight: 600, fontSize: 30, letterSpacing: '0.2em', marginTop: 10, color: PINK }}>The Baig Family</p>
        <p style={{ fontFamily: "'Yellowtail'", fontSize: 44, margin: '34px 0 0', color: RED }}>Bring your dancing shoes!</p>
      </div>
    </div>
  )
}
// ?theme=noir is the after-dark redesign (black, gold arch, lanterns, petals).
const noir = new URLSearchParams(location.search).get('theme') === 'noir'
createRoot(document.getElementById('root')!).render(noir ? <NoirInvite /> : <Invite />)
