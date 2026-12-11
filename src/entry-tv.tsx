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
// ?names=script writes the names in the same handwriting as the "and".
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

// A hairline that tapers to a point at the outer end, like a pen stroke
// running into (or out of) the handwritten "and".
const nameStyle: CSSProperties = cursive
  ? { fontFamily: "'Allison'", color: 'var(--ink)', margin: 0, lineHeight: portrait ? 0.95 : 0.78 }
  : name
const nameSize = cursive ? (portrait ? 250 : 140) : (portrait ? 132 : 92)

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

function Welcome() {
  return (
    <div className="hero-folio" style={{ position: 'relative', width: W, height: H, padding: 0, display: 'block', minHeight: 0 }}>
      <ReferenceFrame className="folio-frame" bandRatio={portrait ? 0.12 : 0.068} />
      <div style={{ position: 'absolute', inset: 0, zIndex: 3, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center' }}>
        <div className="hero-calligraphy" style={{ width: portrait ? 400 : cursive ? 220 : 240, margin: '0 auto' }} />
        <p style={{ ...italic, fontSize: portrait ? 60 : 46, marginTop: portrait ? 60 : 14 }}>Welcome to the Wedding of</p>
        <div style={{ marginTop: portrait ? 64 : cursive ? 14 : 26 }}>
          <p style={{ ...nameStyle, fontSize: nameSize }}>Iman</p>
          <div style={{ margin: portrait ? '6px 0 10px' : '-4px 0 4px' }}><And size={portrait ? 150 : 106} line={portrait ? 170 : 140} /></div>
          <p style={{ ...nameStyle, fontSize: nameSize }}>Hamza</p>
        </div>
        <p style={{ ...italic, fontSize: portrait ? 48 : 38, marginTop: (portrait ? 56 : 22) + (cursive ? (portrait ? 14 : 24) : 0) }}>December 21st, 2026</p>
        <div style={{ margin: portrait ? '52px 0 40px' : cursive ? '12px 0 8px' : '18px 0 14px' }}><Rule w={portrait ? 190 : 210} /></div>
        <p style={{ ...italic, fontSize: portrait ? 46 : 36, color: 'var(--ink-soft)' }}>Hosted by</p>
        <p style={{ ...caps, fontSize: portrait ? 38 : 34, letterSpacing: portrait ? '0.12em' : '0.18em', marginTop: 10 }}>Sania and Shahid Mahmood</p>
      </div>
    </div>
  )
}
createRoot(document.getElementById('root')!).render(<Welcome />)
