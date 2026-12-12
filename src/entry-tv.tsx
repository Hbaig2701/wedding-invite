import { createRoot } from 'react-dom/client'
import type { CSSProperties } from 'react'
import './styles/global.css'
import './styles/sections.css'
import { shaadiTheme } from './theme/shaadi'
import { applyTheme } from './theme/types'
import { ReferenceFrame } from './components/Illumination'
import allison from './assets/fonts/allison-latin-400-normal.woff2'

// Rendered only to produce the welcome screen for the TV at the Shaadi
// entrance: /tv/?o=landscape (1920 x 1080) or /tv/?o=portrait (1080 x 1920),
// photographed at 2x for 4K. The Shaadi invitation's border, ivory and gold.
applyTheme(shaadiTheme)
const params = new URLSearchParams(location.search)
const portrait = params.get('o') === 'portrait'
// ?names=script writes the names in Pinyon Script, as on the first screen.
const cursive = params.get('names') === 'script'
const W = portrait ? 1080 : 1920, H = portrait ? 1920 : 1080
document.documentElement.style.width = document.body.style.width = `${W}px`
document.documentElement.style.height = document.body.style.height = `${H}px`
// Allison (OFL): the handwritten "and" between the names, used only here.
const face = document.createElement('style')
face.textContent = `@font-face{font-family:'Allison';src:url(${allison}) format('woff2');font-display:block}`
document.head.appendChild(face)

const italic: CSSProperties = { fontFamily: 'var(--font-body)', fontStyle: 'italic', color: 'var(--ink)', margin: 0 }
const caps: CSSProperties = { fontFamily: 'var(--font-body)', fontWeight: 500, textTransform: 'uppercase', color: 'var(--ink)', margin: 0 }
const name: CSSProperties = { fontFamily: 'var(--font-display)', fontWeight: 400, textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--ink)', margin: 0, lineHeight: 1, fontOpticalSizing: 'none', fontVariationSettings: "'opsz' 18" }

// Allison's measurements (per em): the lowercase sits between the baseline
// and 0.22, the "d" climbs to 0.435, and the ink of "and" runs from 0.010
// to 1.082, past the font's own advance of 0.911, which is what pushed the
// word off-centre. Bodoni Moda's capitals are 0.75 tall.
const AND_INK_L = 0.010, AND_INK_W = 1.072, AND_MID = 0.105, AND_TOP = 0.45
const CAP = 0.75

// A hairline that tapers to a point at its outer end, like a pen stroke
// running into the word. Drawn left-to-right; the thick end is at x = w.
function swashPath(x0: number, w: number, cy: number, flip: boolean) {
  const X = (x: number) => (flip ? x0 + w - x : x0 + x)
  return `M${X(0)} ${cy} Q ${X(w * 0.55)} ${cy - 5} ${X(w)} ${cy - 1.1} L ${X(w)} ${cy + 1.1} Q ${X(w * 0.55)} ${cy - 3.2} ${X(0)} ${cy} Z`
}

// The handwritten "and" with a matching line either side, built as one
// SVG whose bottom edge is the word's baseline so it lines up with the names.
function And({ size, line, gap }: { size: number; line: number; gap: number }) {
  const ink = AND_INK_W * size
  const w = 2 * (line + gap) + ink
  const h = AND_TOP * size
  const cy = h - AND_MID * size
  return (
    <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} style={{ overflow: 'visible', verticalAlign: 'baseline' }}>
      <path d={swashPath(0, line, cy, false)} fill="var(--ink)" />
      <text x={line + gap - AND_INK_L * size} y={h} fontFamily="Allison" fontSize={size} fill="var(--ink)">and</text>
      <path d={swashPath(w - line, line, cy, true)} fill="var(--ink)" />
    </svg>
  )
}

// The "and" exactly as in the first cursive version: a long hairline either
// side, tapering to a point at the outer end.
function OrigSwash({ w, flip }: { w: number; flip?: boolean }) {
  const h = 24, c = 12
  const d = `M0 ${c} Q ${w * 0.45} ${c - 5} ${w} ${c - 1.4} L ${w} ${c + 1.4} Q ${w * 0.45} ${c - 3} 0 ${c} Z`
  return (
    <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} style={{ display: 'block', transform: flip ? 'scaleX(-1)' : undefined, overflow: 'visible' }}>
      <path d={d} fill="var(--ink)" />
    </svg>
  )
}

function OrigAnd({ size, line }: { size: number; line: number }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <div style={{ transform: `translate(${size * 0.08}px, ${size * 0.16}px)` }}><OrigSwash w={line} /></div>
      <span style={{ fontFamily: "'Allison'", fontSize: size, lineHeight: 1, color: 'var(--ink)', padding: '0 0.04em' }}>and</span>
      <div style={{ transform: `translate(${-size * 0.06}px, ${size * 0.16}px)` }}><OrigSwash w={line} flip /></div>
    </div>
  )
}

function Rule({ w }: { w: number }) {
  const line: CSSProperties = { display: 'block', width: w, height: 1.5, background: 'var(--gold)' }
  return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 18 }}>
      <i style={line} /><i style={{ display: 'block', width: 11, height: 11, background: 'var(--gold)', transform: 'rotate(45deg)' }} /><i style={line} />
    </div>
  )
}

// Sizes for each orientation: [portrait, landscape].
const sz = <T,>(p: T, l: T) => (portrait ? p : l)

// The names side by side on one baseline. With capitals, the "and" is lifted
// so its lowercase sits level with the middle of the capitals.
function Names() {
  if (cursive) {
    // The names in Pinyon Script, as on the very first welcome screen, with
    // the handwritten "and" between them.
    const nm: CSSProperties = { fontFamily: "'Pinyon Script'", color: 'var(--ink)', margin: 0, lineHeight: 1.1, fontSize: sz(96, 150) }
    return (
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: sz(6, 16), marginTop: sz(50, 18) }}>
        <p style={nm}>Iman</p>
        <div style={{ transform: `translateY(${sz(-4, -6)}px)` }}><OrigAnd size={sz(90, 128)} line={sz(54, 120)} /></div>
        <p style={nm}>Hamza</p>
      </div>
    )
  }
  const F = sz(66, 118), S = sz(110, 196)
  const lift = CAP * F / 2 - AND_MID * S
  return (
    <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'center', gap: sz(16, 26), marginTop: sz(70, 44) }}>
      <p style={{ ...name, fontSize: F }}>Iman</p>
      <div style={{ transform: `translateY(${-lift}px)` }}><And size={S} line={sz(40, 118)} gap={S * 0.07} /></div>
      <p style={{ ...name, fontSize: F }}>Hamza</p>
    </div>
  )
}

function Welcome() {
  return (
    <div className="hero-folio" style={{ position: 'relative', width: W, height: H, padding: 0, display: 'block', minHeight: 0 }}>
      <ReferenceFrame className="folio-frame" bandRatio={sz(0.12, 0.068)} />
      <div style={{ position: 'absolute', inset: 0, zIndex: 3, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center' }}>
        <div className="hero-calligraphy" style={{ width: sz(420, cursive ? 290 : 330), margin: '0 auto' }} />
        <p style={{ ...italic, fontSize: sz(70, 66), marginTop: sz(70, cursive ? 18 : 30) }}>Welcome to the Wedding of</p>
        <Names />
        <p style={{ ...italic, fontSize: sz(62, 58), marginTop: cursive ? sz(60, 24) : sz(70, 46) }}>December 21st, 2026</p>
        <div style={{ margin: sz('56px 0 44px', cursive ? '22px 0 18px' : '30px 0 26px') }}><Rule w={sz(190, 230)} /></div>
        <p style={{ ...italic, fontSize: sz(58, 52) }}>Hosted by</p>
        <p style={{ ...caps, fontSize: sz(44, 50), letterSpacing: sz('0.06em', '0.14em'), marginTop: 12, whiteSpace: 'nowrap' }}>Sania and Shahid Mahmood</p>
      </div>
    </div>
  )
}
createRoot(document.getElementById('root')!).render(<Welcome />)
