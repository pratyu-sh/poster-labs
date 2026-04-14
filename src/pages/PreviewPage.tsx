import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Link } from 'react-router-dom'
import { Monitor, Bed, Coffee, Gamepad2, Frame, ChevronLeft, ChevronRight, ShoppingBag } from 'lucide-react'

const ENVIRONMENTS = [
  {
    id: 'living',
    label: 'Living Room',
    icon: Monitor,
    bg: 'linear-gradient(180deg, #2a2535 0%, #1a1526 50%, #100f1a 100%)',
    wallColor: '#2d2840',
    floorColor: '#1a1020',
    accent: '#6C5CE7',
  },
  {
    id: 'bedroom',
    label: 'Bedroom',
    icon: Bed,
    bg: 'linear-gradient(180deg, #1a2535 0%, #0f1a28 50%, #080f1a 100%)',
    wallColor: '#1e2d40',
    floorColor: '#0d1520',
    accent: '#00D1FF',
  },
  {
    id: 'workspace',
    label: 'Workspace',
    icon: Coffee,
    bg: 'linear-gradient(180deg, #1e1a14 0%, #12100c 50%, #080600 100%)',
    wallColor: '#2a2415',
    floorColor: '#1a1608',
    accent: '#E7C873',
  },
  {
    id: 'gaming',
    label: 'Gaming Setup',
    icon: Gamepad2,
    bg: 'linear-gradient(180deg, #0a1520 0%, #060d14 50%, #020608 100%)',
    wallColor: '#0d1a2a',
    floorColor: '#040c14',
    accent: '#FF4D8D',
  },
  {
    id: 'gallery',
    label: 'Gallery Wall',
    icon: Frame,
    bg: 'linear-gradient(180deg, #1a1a1a 0%, #111111 50%, #080808 100%)',
    wallColor: '#222222',
    floorColor: '#111111',
    accent: '#E7C873',
  },
]

const FRAME_STYLES = [
  { id: 'none', label: 'No Frame', color: 'transparent', border: '1px solid rgba(255,255,255,0.1)' },
  { id: 'black', label: 'Matte Black', color: '#1A1A1A', border: '8px solid #1A1A1A' },
  { id: 'white', label: 'Clean White', color: '#F0EDE8', border: '8px solid #F0EDE8' },
  { id: 'wood', label: 'Oak Wood', color: '#A0785A', border: '8px solid #A0785A' },
  { id: 'gold', label: 'Gold Leaf', color: '#B8860B', border: '8px solid #B8860B' },
  { id: 'silver', label: 'Silver', color: '#C0C0C0', border: '8px solid #C0C0C0' },
]

const POSTER_ART = [
  { gradient: ['#6C5CE7', '#00D1FF', '#A855F7'], title: 'Cosmic Dream' },
  { gradient: ['#FF4D8D', '#F43F5E', '#E7C873'], title: 'Sunset' },
  { gradient: ['#10B981', '#059669', '#00D1FF'], title: 'Forest' },
]

export default function PreviewPage() {
  const [envIdx, setEnvIdx] = useState(0)
  const [frameStyle, setFrameStyle] = useState(FRAME_STYLES[1])
  const [posterIdx, setPosterIdx] = useState(0)

  const env = ENVIRONMENTS[envIdx]
  const poster = POSTER_ART[posterIdx]

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg)', paddingTop: 72 }}>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 300px', height: 'calc(100vh - 72px)', overflow: 'hidden' }}>

        {/* Main Preview Canvas */}
        <div style={{
          position: 'relative', overflow: 'hidden',
          display: 'flex', flexDirection: 'column',
        }}>
          {/* Room */}
          <AnimatePresence mode="wait">
            <motion.div
              key={env.id}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.6 }}
              style={{
                flex: 1,
                background: env.bg,
                position: 'relative',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              {/* Wall surface */}
              <div style={{
                position: 'absolute', inset: 0, top: 0, bottom: '30%',
                background: env.wallColor,
                opacity: 0.6,
              }} />

              {/* Floor */}
              <div style={{
                position: 'absolute', bottom: 0, left: 0, right: 0, height: '30%',
                background: env.floorColor,
                opacity: 0.8,
              }} />

              {/* Ambient glow */}
              <div style={{
                position: 'absolute',
                width: 300, height: 300,
                background: `radial-gradient(circle, ${env.accent}30 0%, transparent 70%)`,
                borderRadius: '50%',
                top: '20%', left: '50%', transform: 'translateX(-50%)',
                pointerEvents: 'none',
              }} />

              {/* Gallery wall: multiple posters */}
              {env.id === 'gallery' ? (
                <div style={{
                  position: 'relative', zIndex: 2,
                  display: 'grid', gridTemplateColumns: 'repeat(3,1fr)',
                  gap: 16, padding: '0 60px',
                }}>
                  {POSTER_ART.map((p, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, y: 30 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.15 }}
                      style={{
                        aspectRatio: '3/4',
                        background: `linear-gradient(135deg, ${p.gradient.join(',')})`,
                        borderRadius: 4,
                        boxShadow: `0 20px 60px rgba(0,0,0,0.7), 0 0 0 10px #1a1a1a, 0 0 0 12px #111, 0 30px 80px rgba(0,0,0,0.8)`,
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 12,
                        color: 'rgba(255,255,255,0.8)',
                      }}
                    >
                      {p.title}
                    </motion.div>
                  ))}
                </div>
              ) : (
                /* Single poster */
                <motion.div
                  key={`${env.id}-${posterIdx}-${frameStyle.id}`}
                  initial={{ opacity: 0, y: 40, scale: 0.9 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                  style={{
                    position: 'relative', zIndex: 2,
                    width: 240, aspectRatio: '3/4',
                    background: `linear-gradient(135deg, ${poster.gradient.join(',')})`,
                    borderRadius: 4,
                    boxShadow: frameStyle.id !== 'none'
                      ? `0 0 0 10px ${frameStyle.color}, 0 30px 80px rgba(0,0,0,0.8), inset 0 1px 0 rgba(255,255,255,0.1)`
                      : `0 30px 80px rgba(0,0,0,0.8)`,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    flexDirection: 'column', gap: 8,
                    fontFamily: 'var(--font-display)', fontWeight: 700,
                    color: 'rgba(255,255,255,0.9)', textAlign: 'center', padding: '20px',
                  }}
                >
                  <span style={{ fontSize: 18 }}>{poster.title}</span>
                  <span style={{ fontSize: 11, fontWeight: 400, color: 'rgba(255,255,255,0.6)' }}>
                    AI Generated Poster
                  </span>
                  {/* Drop shadow indicator */}
                  <div style={{
                    position: 'absolute', bottom: -40,
                    width: '80%', height: 20,
                    background: 'radial-gradient(ellipse, rgba(0,0,0,0.5) 0%, transparent 70%)',
                    pointerEvents: 'none',
                  }} />
                </motion.div>
              )}

              {/* Env switcher arrows */}
              <button
                onClick={() => setEnvIdx((i) => (i - 1 + ENVIRONMENTS.length) % ENVIRONMENTS.length)}
                style={{
                  position: 'absolute', left: 20, top: '50%', transform: 'translateY(-50%)',
                  background: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(10px)',
                  border: '1px solid rgba(255,255,255,0.1)',
                  borderRadius: '50%', width: 44, height: 44,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  cursor: 'pointer', color: '#fff', zIndex: 10,
                }}
              >
                <ChevronLeft size={20} />
              </button>
              <button
                onClick={() => setEnvIdx((i) => (i + 1) % ENVIRONMENTS.length)}
                style={{
                  position: 'absolute', right: 20, top: '50%', transform: 'translateY(-50%)',
                  background: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(10px)',
                  border: '1px solid rgba(255,255,255,0.1)',
                  borderRadius: '50%', width: 44, height: 44,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  cursor: 'pointer', color: '#fff', zIndex: 10,
                }}
              >
                <ChevronRight size={20} />
              </button>

              {/* Env label */}
              <div style={{
                position: 'absolute', bottom: 20, left: '50%',
                transform: 'translateX(-50%)',
                background: 'rgba(0,0,0,0.7)', backdropFilter: 'blur(10px)',
                borderRadius: 100, padding: '8px 20px',
                fontSize: 13, color: 'rgba(255,255,255,0.8)',
                border: '1px solid rgba(255,255,255,0.1)',
                display: 'flex', gap: 10, alignItems: 'center',
                zIndex: 10,
              }}>
                <env.icon size={14} />
                {env.label}
                <span style={{ color: 'rgba(255,255,255,0.3)', margin: '0 4px' }}>·</span>
                {ENVIRONMENTS.map((e, i) => (
                  <div key={e.id} style={{
                    width: 6, height: 6, borderRadius: '50%',
                    background: i === envIdx ? '#fff' : 'rgba(255,255,255,0.3)',
                    cursor: 'pointer', transition: 'background 0.2s',
                  }} onClick={() => setEnvIdx(i)} />
                ))}
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Env thumbnails */}
          <div style={{
            background: 'var(--surface)',
            borderTop: '1px solid var(--border)',
            padding: '16px 24px',
            display: 'flex', gap: 12, overflowX: 'auto',
          }}>
            {ENVIRONMENTS.map((e, i) => (
              <button
                key={e.id}
                onClick={() => setEnvIdx(i)}
                style={{
                  flexShrink: 0, borderRadius: 10, overflow: 'hidden',
                  border: `2px solid ${i === envIdx ? 'var(--purple)' : 'transparent'}`,
                  cursor: 'pointer', background: 'none',
                  transition: 'all 0.2s',
                }}
              >
                <div style={{
                  width: 60, height: 40, background: e.bg,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}>
                  <e.icon size={18} color="rgba(255,255,255,0.6)" />
                </div>
                <div style={{
                  background: 'var(--card)', padding: '4px 6px',
                  fontSize: '10px', color: i === envIdx ? 'var(--purple-light)' : 'var(--text-muted)',
                  textAlign: 'center', whiteSpace: 'nowrap',
                }}>
                  {e.label}
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Right Panel */}
        <div style={{
          background: 'var(--surface)',
          borderLeft: '1px solid var(--border)',
          overflow: 'auto', padding: '24px',
        }}>
          <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '16px', marginBottom: 6 }}>
            Customize Preview
          </h3>
          <p style={{ fontSize: '12px', color: 'var(--text-muted)', marginBottom: 24 }}>
            Visualize before you buy
          </p>

          {/* Frame selector */}
          <p style={{ fontSize: '11px', color: 'var(--text-muted)', marginBottom: 10, textTransform: 'uppercase', letterSpacing: '0.08em' }}>
            Frame Style
          </p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginBottom: 28 }}>
            {FRAME_STYLES.map((f) => (
              <button
                key={f.id}
                onClick={() => setFrameStyle(f)}
                style={{
                  background: frameStyle.id === f.id ? 'rgba(108,92,231,0.15)' : 'var(--card)',
                  border: `1px solid ${frameStyle.id === f.id ? 'rgba(108,92,231,0.4)' : 'var(--border)'}`,
                  borderRadius: 10, padding: '10px 14px',
                  cursor: 'pointer', transition: 'all 0.2s',
                  display: 'flex', alignItems: 'center', gap: 12,
                }}
              >
                <div style={{
                  width: 24, height: 24, borderRadius: 4,
                  background: f.id === 'none' ? 'transparent' : f.color,
                  border: f.id === 'none' ? '1px solid rgba(255,255,255,0.2)' : 'none',
                  flexShrink: 0,
                }} />
                <span style={{
                  fontSize: '13px', fontWeight: 500,
                  color: frameStyle.id === f.id ? 'var(--purple-light)' : 'var(--text-secondary)',
                }}>
                  {f.label}
                </span>
              </button>
            ))}
          </div>

          {/* Poster switcher */}
          <p style={{ fontSize: '11px', color: 'var(--text-muted)', marginBottom: 10, textTransform: 'uppercase', letterSpacing: '0.08em' }}>
            Poster Art
          </p>
          <div style={{ display: 'flex', gap: 8, marginBottom: 32 }}>
            {POSTER_ART.map((p, i) => (
              <button
                key={i}
                onClick={() => setPosterIdx(i)}
                style={{
                  flex: 1, aspectRatio: '3/4',
                  background: `linear-gradient(135deg, ${p.gradient.join(',')})`,
                  borderRadius: 8, cursor: 'pointer',
                  border: `2px solid ${i === posterIdx ? 'var(--purple)' : 'transparent'}`,
                  transition: 'all 0.2s',
                }}
              />
            ))}
          </div>

          <div className="divider" style={{ marginBottom: 24 }} />

          <Link to="/checkout" className="btn btn-primary" style={{ width: '100%', justifyContent: 'center', textDecoration: 'none', position: 'relative', zIndex: 1 }}>
            <ShoppingBag size={16} />
            Order This Print
          </Link>
        </div>
      </div>
    </div>
  )
}
