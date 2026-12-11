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
const portrait = new URLSearchParams(location.search).get('o') === 'portrait'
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

// A hairline that tapers to a point at the outer end, like a pen stroke
// running into (or out of) the handwritten "and".
function Swash({ w, flip }: { w: number; flip?: boolean }) {
  const h = 24, c = 12
  const d = `M0 ${c} Q ${w * 0.45} ${c - 5} ${w} ${c - 1.4} L ${w} ${c + 1.4} Q ${w * 0.45} ${c - 3} 0 ${c} Z`
  return (
    <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} style={{ display: 'block', transform: flip ? 'scaleX(-1)' : undefined, overflow: 'visible' }}>
      <path d={d} fill="var(--ink)" />
    </svg>
  )
}

function And({ size, line }: { size: number; line: number }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <div style={{ transform: `translate(${size * 0.08}px, ${size * 0.16}px)` }}><Swash w={line} /></div>
      <span style={{ fontFamily: "'Allison'", fontSize: size, lineHeight: 1, color: 'var(--ink)', padding: '0 0.04em' }}>and</span>
      <div style={{ transform: `translate(${-size * 0.06}px, ${size * 0.16}px)` }}><Swash w={line} flip /></div>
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

function Welcome() {
  return (
    <div className="hero-folio" style={{ position: 'relative', width: W, height: H, padding: 0, display: 'block', minHeight: 0 }}>
      <ReferenceFrame className="folio-frame" bandRatio={sz(0.12, 0.068)} />
      <div style={{ position: 'absolute', inset: 0, zIndex: 3, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center' }}>
        <div className="hero-calligraphy" style={{ width: sz(420, 330), margin: '0 auto' }} />
        <p style={{ ...italic, fontSize: sz(70, 66), marginTop: sz(70, 30) }}>Welcome to the Wedding of</p>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: sz(8, 22), marginTop: sz(70, 44) }}>
          <p style={{ ...name, fontSize: sz(70, 118) }}>Iman</p>
          <div style={{ transform: `translateY(${sz(-4, -8)}px)` }}><And size={sz(88, 132)} line={sz(40, 90)} /></div>
          <p style={{ ...name, fontSize: sz(70, 118) }}>Hamza</p>
        </div>
        <p style={{ ...italic, fontSize: sz(62, 58), marginTop: sz(70, 46) }}>December 21st, 2026</p>
        <div style={{ margin: sz('56px 0 44px', '30px 0 26px') }}><Rule w={sz(190, 230)} /></div>
        <p style={{ ...italic, fontSize: sz(58, 52) }}>Hosted by</p>
        <p style={{ ...caps, fontSize: sz(44, 50), letterSpacing: sz('0.06em', '0.14em'), marginTop: 12, whiteSpace: 'nowrap' }}>Sania and Shahid Mahmood</p>
      </div>
    </div>
  )
}
createRoot(document.getElementById('root')!).render(<Welcome />)
