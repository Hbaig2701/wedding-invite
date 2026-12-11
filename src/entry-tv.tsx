import { createRoot } from 'react-dom/client'
import type { CSSProperties } from 'react'
import './styles/global.css'
import './styles/sections.css'
import { shaadiTheme } from './theme/shaadi'
import { applyTheme } from './theme/types'
import { ReferenceFrame } from './components/Illumination'

// Rendered only to produce the welcome screen for the TV at the Shaadi
// entrance: /tv/?o=landscape (1920 x 1080) or /tv/?o=portrait (1080 x 1920),
// photographed at 2x for 4K. The Shaadi invitation's border, ivory and gold.
applyTheme(shaadiTheme)
const portrait = new URLSearchParams(location.search).get('o') === 'portrait'
const W = portrait ? 1080 : 1920, H = portrait ? 1920 : 1080
document.documentElement.style.width = document.body.style.width = `${W}px`
document.documentElement.style.height = document.body.style.height = `${H}px`

const italic: CSSProperties = { fontFamily: 'var(--font-body)', fontStyle: 'italic', color: 'var(--ink)', margin: 0 }
const caps: CSSProperties = { fontFamily: 'var(--font-body)', fontWeight: 500, textTransform: 'uppercase', color: 'var(--ink)', margin: 0 }
const script: CSSProperties = { fontFamily: "'Pinyon Script'", color: 'var(--ink)', margin: 0, lineHeight: 1.1 }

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
        <div className="hero-calligraphy" style={{ width: portrait ? 400 : 380, margin: '0 auto' }} />
        <p style={{ ...italic, fontSize: portrait ? 64 : 58, marginTop: portrait ? 70 : 40 }}>Welcome to the Shaadi of</p>
        {portrait ? (
          <div style={{ marginTop: 40 }}>
            <p style={{ ...script, fontSize: 190 }}>Iman</p>
            <p style={{ ...italic, fontFamily: 'var(--font-display)', fontSize: 64, color: 'var(--ink-soft)', margin: '10px 0' }}>&amp;</p>
            <p style={{ ...script, fontSize: 190 }}>Hamza</p>
          </div>
        ) : (
          <p style={{ ...script, fontSize: 170, marginTop: 18 }}>
            Iman <span style={{ fontFamily: 'var(--font-display)', fontStyle: 'italic', fontSize: 70, color: 'var(--ink-soft)', verticalAlign: '0.35em', margin: '0 0.35em' }}>&amp;</span> Hamza
          </p>
        )}
        <div style={{ margin: portrait ? '64px 0 44px' : '34px 0 30px' }}><Rule w={portrait ? 190 : 210} /></div>
        <p style={{ ...italic, fontSize: portrait ? 46 : 40, color: 'var(--ink-soft)' }}>Hosted by</p>
        <p style={{ ...caps, fontSize: portrait ? 38 : 40, letterSpacing: portrait ? '0.12em' : '0.18em', marginTop: 12 }}>Sania and Shahid Mahmood</p>
      </div>
    </div>
  )
}
createRoot(document.getElementById('root')!).render(<Welcome />)
