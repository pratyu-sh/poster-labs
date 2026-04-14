import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  Type, Palette, Layout, Sliders, Bold, Italic,
  AlignLeft, AlignCenter, AlignRight, Undo2, Redo2, Save, Download,
} from 'lucide-react'
import toast from 'react-hot-toast'

const FILTERS = [
  { id: 'none', label: 'Original', style: {} },
  { id: 'vivid', label: 'Vivid', style: { filter: 'saturate(1.5) contrast(1.1)' } },
  { id: 'muted', label: 'Muted', style: { filter: 'saturate(0.6) brightness(0.9)' } },
  { id: 'cinematic', label: 'Cinematic', style: { filter: 'contrast(1.2) brightness(0.85) sepia(0.1)' } },
  { id: 'neon', label: 'Neon', style: { filter: 'saturate(2) brightness(1.1) hue-rotate(20deg)' } },
  { id: 'mono', label: 'Mono', style: { filter: 'grayscale(1) contrast(1.2)' } },
]

const FONTS = ['Syne', 'Inter', 'Georgia', 'Courier New', 'Impact', 'Playfair Display']

const LAYOUTS = [
  { id: 'centered', label: 'Centered', icon: AlignCenter },
  { id: 'bottom', label: 'Bottom Text', icon: AlignLeft },
  { id: 'top', label: 'Top Title', icon: AlignRight },
  { id: 'split', label: 'Split', icon: Layout },
]

type Tab = 'text' | 'filter' | 'layout' | 'adjust'

export default function EditorPage() {
  const [activeTab, setActiveTab] = useState<Tab>('text')
  const [posterText, setPosterText] = useState('COSMIC DREAM')
  const [subText, setSubText] = useState('A journey through the cosmos')
  const [selectedFont, setSelectedFont] = useState('Syne')
  const [selectedFilter, setSelectedFilter] = useState('none')
  const [selectedLayout, setSelectedLayout] = useState('centered')
  const [textSize, setTextSize] = useState(28)
  const [brightness, setBrightness] = useState(100)
  const [contrast, setContrast] = useState(100)
  const [saturation, setSaturation] = useState(100)
  const [gradientStart, setGradientStart] = useState('#6C5CE7')
  const [gradientEnd, setGradientEnd] = useState('#00D1FF')
  const [isBold, setIsBold] = useState(true)
  const [isItalic, setIsItalic] = useState(false)

  const filterStyle = FILTERS.find((f) => f.id === selectedFilter)?.style || {}
  const compositeFilter = `brightness(${brightness}%) contrast(${contrast}%) saturate(${saturation}%) ${(filterStyle as any)?.filter || ''}`

  const tabs: { id: Tab; label: string; icon: React.ElementType }[] = [
    { id: 'text', label: 'Typography', icon: Type },
    { id: 'filter', label: 'Filters', icon: Palette },
    { id: 'layout', label: 'Layout', icon: Layout },
    { id: 'adjust', label: 'Adjust', icon: Sliders },
  ]

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg)', paddingTop: 72, display: 'flex', flexDirection: 'column' }}>
      {/* Toolbar */}
      <div style={{
        background: 'var(--surface)',
        borderBottom: '1px solid var(--border)',
        padding: '0 24px',
        height: 56,
        display: 'flex', alignItems: 'center', gap: 12,
      }}>
        <span style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '15px', marginRight: 8 }}>
          Poster Editor
        </span>
        <div style={{ height: 20, width: 1, background: 'var(--border)' }} />
        {[{ icon: Undo2, label: 'Undo' }, { icon: Redo2, label: 'Redo' }].map(({ icon: Icon, label }) => (
          <button key={label} title={label} style={{
            background: 'none', border: 'none', cursor: 'pointer',
            color: 'var(--text-muted)', padding: '6px',
            borderRadius: 6, transition: 'color 0.2s',
          }}>
            <Icon size={18} />
          </button>
        ))}
        <div style={{ flex: 1 }} />
        <button className="btn btn-secondary btn-sm" onClick={() => toast.success('Saved!')}>
          <Save size={14} /> Save
        </button>
        <button className="btn btn-primary btn-sm" onClick={() => toast.success('Downloading 4K!')} style={{ position: 'relative', zIndex: 1 }}>
          <Download size={14} /> Export 4K
        </button>
      </div>

      <div style={{ display: 'flex', flex: 1, overflow: 'hidden' }}>
        {/* Left Tools Panel */}
        <div style={{
          width: 56, background: 'var(--surface)',
          borderRight: '1px solid var(--border)',
          display: 'flex', flexDirection: 'column',
          alignItems: 'center', padding: '16px 0', gap: 4,
        }}>
          {tabs.map(({ id, icon: Icon, label }) => (
            <button
              key={id}
              onClick={() => setActiveTab(id)}
              title={label}
              style={{
                width: 40, height: 40, borderRadius: 10,
                background: activeTab === id ? 'rgba(108,92,231,0.2)' : 'transparent',
                border: `1px solid ${activeTab === id ? 'rgba(108,92,231,0.4)' : 'transparent'}`,
                cursor: 'pointer',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                color: activeTab === id ? 'var(--purple-light)' : 'var(--text-muted)',
                transition: 'all 0.2s',
              }}
            >
              <Icon size={18} />
            </button>
          ))}
        </div>

        {/* Controls Sidebar */}
        <div style={{
          width: 280,
          background: 'var(--surface)',
          borderRight: '1px solid var(--border)',
          overflow: 'auto',
          padding: '20px',
        }}>
          {/* Typography Tab */}
          {activeTab === 'text' && (
            <motion.div initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }}>
              <p style={{ fontSize: '11px', color: 'var(--text-muted)', marginBottom: 10, textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                Main Title
              </p>
              <input
                className="input"
                value={posterText}
                onChange={(e) => setPosterText(e.target.value)}
                style={{ marginBottom: 12 }}
              />
              <p style={{ fontSize: '11px', color: 'var(--text-muted)', marginBottom: 10, textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                Subtitle
              </p>
              <input
                className="input"
                value={subText}
                onChange={(e) => setSubText(e.target.value)}
                style={{ marginBottom: 20 }}
              />

              <p style={{ fontSize: '11px', color: 'var(--text-muted)', marginBottom: 10, textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                Font Family
              </p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 6, marginBottom: 20 }}>
                {FONTS.map((f) => (
                  <button key={f} onClick={() => setSelectedFont(f)} style={{
                    background: selectedFont === f ? 'rgba(108,92,231,0.15)' : 'var(--card)',
                    border: `1px solid ${selectedFont === f ? 'rgba(108,92,231,0.4)' : 'var(--border)'}`,
                    borderRadius: 8, padding: '8px 14px', cursor: 'pointer',
                    textAlign: 'left', color: selectedFont === f ? 'var(--purple-light)' : 'var(--text-secondary)',
                    fontFamily: f, fontSize: '14px', transition: 'all 0.2s',
                  }}>
                    {f}
                  </button>
                ))}
              </div>

              <p style={{ fontSize: '11px', color: 'var(--text-muted)', marginBottom: 10, textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                Font Size: {textSize}px
              </p>
              <input type="range" min={12} max={72} value={textSize} onChange={(e) => setTextSize(+e.target.value)}
                style={{ width: '100%', marginBottom: 20, accentColor: 'var(--purple)' }}
              />

              <div style={{ display: 'flex', gap: 8 }}>
                <button onClick={() => setIsBold(!isBold)} style={{
                  flex: 1, background: isBold ? 'rgba(108,92,231,0.2)' : 'var(--card)',
                  border: `1px solid ${isBold ? 'rgba(108,92,231,0.4)' : 'var(--border)'}`,
                  borderRadius: 8, padding: '8px', cursor: 'pointer',
                  color: isBold ? 'var(--purple-light)' : 'var(--text-muted)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6, fontSize: 13,
                }}>
                  <Bold size={14} /> Bold
                </button>
                <button onClick={() => setIsItalic(!isItalic)} style={{
                  flex: 1, background: isItalic ? 'rgba(108,92,231,0.2)' : 'var(--card)',
                  border: `1px solid ${isItalic ? 'rgba(108,92,231,0.4)' : 'var(--border)'}`,
                  borderRadius: 8, padding: '8px', cursor: 'pointer',
                  color: isItalic ? 'var(--purple-light)' : 'var(--text-muted)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6, fontSize: 13,
                }}>
                  <Italic size={14} /> Italic
                </button>
              </div>
            </motion.div>
          )}

          {/* Filters Tab */}
          {activeTab === 'filter' && (
            <motion.div initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }}>
              <p style={{ fontSize: '11px', color: 'var(--text-muted)', marginBottom: 12, textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                Color Style
              </p>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, marginBottom: 24 }}>
                {FILTERS.map((f) => (
                  <button key={f.id} onClick={() => setSelectedFilter(f.id)} style={{
                    borderRadius: 10, overflow: 'hidden',
                    border: `2px solid ${selectedFilter === f.id ? 'var(--purple)' : 'transparent'}`,
                    cursor: 'pointer', background: 'none',
                    transition: 'all 0.2s',
                  }}>
                    <div style={{
                      height: 52,
                      background: `linear-gradient(135deg, ${gradientStart}, ${gradientEnd})`,
                      ...(f.style as React.CSSProperties),
                    }} />
                    <div style={{
                      background: 'var(--card)', padding: '5px',
                      fontSize: '11px', color: selectedFilter === f.id ? 'var(--purple-light)' : 'var(--text-muted)',
                      textAlign: 'center',
                    }}>
                      {f.label}
                    </div>
                  </button>
                ))}
              </div>

              <p style={{ fontSize: '11px', color: 'var(--text-muted)', marginBottom: 10, textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                Gradient Colors
              </p>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                <div>
                  <label style={{ fontSize: '11px', color: 'var(--text-muted)', display: 'block', marginBottom: 6 }}>From</label>
                  <input type="color" value={gradientStart} onChange={(e) => setGradientStart(e.target.value)}
                    style={{ width: '100%', height: 40, border: '1px solid var(--border)', borderRadius: 8, cursor: 'pointer', background: 'none' }}
                  />
                </div>
                <div>
                  <label style={{ fontSize: '11px', color: 'var(--text-muted)', display: 'block', marginBottom: 6 }}>To</label>
                  <input type="color" value={gradientEnd} onChange={(e) => setGradientEnd(e.target.value)}
                    style={{ width: '100%', height: 40, border: '1px solid var(--border)', borderRadius: 8, cursor: 'pointer', background: 'none' }}
                  />
                </div>
              </div>
            </motion.div>
          )}

          {/* Layout Tab */}
          {activeTab === 'layout' && (
            <motion.div initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }}>
              <p style={{ fontSize: '11px', color: 'var(--text-muted)', marginBottom: 12, textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                Text Layout
              </p>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
                {LAYOUTS.map(({ id, label, icon: Icon }) => (
                  <button key={id} onClick={() => setSelectedLayout(id)} style={{
                    background: selectedLayout === id ? 'rgba(108,92,231,0.2)' : 'var(--card)',
                    border: `1px solid ${selectedLayout === id ? 'rgba(108,92,231,0.4)' : 'var(--border)'}`,
                    borderRadius: 10, padding: '14px', cursor: 'pointer',
                    display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6,
                    color: selectedLayout === id ? 'var(--purple-light)' : 'var(--text-muted)',
                    transition: 'all 0.2s',
                  }}>
                    <Icon size={18} />
                    <span style={{ fontSize: '11px' }}>{label}</span>
                  </button>
                ))}
              </div>
            </motion.div>
          )}

          {/* Adjust Tab */}
          {activeTab === 'adjust' && (
            <motion.div initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }}>
              {[
                { label: 'Brightness', value: brightness, setter: setBrightness, min: 20, max: 200 },
                { label: 'Contrast', value: contrast, setter: setContrast, min: 50, max: 200 },
                { label: 'Saturation', value: saturation, setter: setSaturation, min: 0, max: 300 },
              ].map(({ label, value, setter, min, max }) => (
                <div key={label} style={{ marginBottom: 24 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
                    <p style={{ fontSize: '11px', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.08em' }}>{label}</p>
                    <span style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>{value}%</span>
                  </div>
                  <input type="range" min={min} max={max} value={value} onChange={(e) => setter(+e.target.value)}
                    style={{ width: '100%', accentColor: 'var(--purple)' }}
                  />
                </div>
              ))}
            </motion.div>
          )}
        </div>

        {/* Canvas */}
        <div style={{
          flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center',
          padding: '40px', background: '#060606',
        }}>
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            style={{
              width: 360, aspectRatio: '3/4',
              borderRadius: 16,
              background: `linear-gradient(135deg, ${gradientStart}, ${gradientEnd})`,
              display: 'flex',
              flexDirection: 'column',
              alignItems: selectedLayout === 'centered' ? 'center' : 'flex-start',
              justifyContent: selectedLayout === 'bottom' ? 'flex-end' : selectedLayout === 'top' ? 'flex-start' : 'center',
              padding: '36px',
              boxShadow: '0 40px 100px rgba(0,0,0,0.8)',
              position: 'relative',
              overflow: 'hidden',
              filter: compositeFilter,
            }}
          >
            <div style={{ textAlign: selectedLayout === 'centered' ? 'center' : 'left' }}>
              <div style={{
                fontFamily: selectedFont + ', sans-serif',
                fontSize: textSize,
                fontWeight: isBold ? 800 : 400,
                fontStyle: isItalic ? 'italic' : 'normal',
                color: 'rgba(255,255,255,0.95)',
                lineHeight: 1.1,
                marginBottom: 12,
                textShadow: '0 4px 24px rgba(0,0,0,0.4)',
              }}>
                {posterText}
              </div>
              <div style={{
                fontFamily: 'Inter, sans-serif', fontSize: 14,
                color: 'rgba(255,255,255,0.65)', lineHeight: 1.5,
              }}>
                {subText}
              </div>
            </div>
            {/* Watermark */}
            <div style={{
              position: 'absolute', bottom: 16, right: 16,
              fontSize: 9, color: 'rgba(255,255,255,0.3)',
              fontFamily: 'var(--font-display)', fontWeight: 700, letterSpacing: '0.1em',
            }}>
              POSTERLABS
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  )
}
