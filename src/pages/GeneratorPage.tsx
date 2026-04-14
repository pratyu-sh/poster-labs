import { useState, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Link } from 'react-router-dom'
import {
  Sparkles, Zap, Download, Eye, Palette,
  ChevronDown, ArrowRight, RotateCcw, Wand2,
  AlignCenter, Type, Maximize2,
} from 'lucide-react'
import toast from 'react-hot-toast'

/* ── Gemini API integration ── */
import { GoogleGenerativeAI } from '@google/generative-ai'

const POSTER_STYLES = [
  { id: 'minimalist', label: 'Minimalist', desc: 'Clean & focused' },
  { id: 'cyberpunk', label: 'Cyberpunk', desc: 'Neon & futuristic' },
  { id: 'abstract', label: 'Abstract', desc: 'Fluid & expressive' },
  { id: 'nature', label: 'Nature', desc: 'Organic & calm' },
  { id: 'retro', label: 'Retro', desc: 'Vintage vibes' },
  { id: 'anime', label: 'Anime', desc: 'Japanese art style' },
]

const POSTER_SIZES = [
  { id: 'a5', label: 'A5', dims: '148 × 210 mm' },
  { id: 'a4', label: 'A4', dims: '210 × 297 mm' },
  { id: 'a3', label: 'A3', dims: '297 × 420 mm' },
  { id: 'a2', label: 'A2', dims: '420 × 594 mm' },
  { id: 'square', label: 'Square', dims: '300 × 300 mm' },
  { id: 'cinematic', label: 'Cinematic', dims: '594 × 254 mm' },
]

const COLOR_PALETTES = [
  { id: 'purple-blue', colors: ['#6C5CE7', '#00D1FF', '#A855F7'], label: 'Cosmic' },
  { id: 'pink-red', colors: ['#FF4D8D', '#F43F5E', '#FB923C'], label: 'Sunset' },
  { id: 'gold-warm', colors: ['#E7C873', '#F59E0B', '#EF4444'], label: 'Golden' },
  { id: 'green-teal', colors: ['#10B981', '#059669', '#00D1FF'], label: 'Forest' },
  { id: 'dark-mono', colors: ['#1A1A1A', '#6A6A6A', '#ffffff'], label: 'Mono' },
  { id: 'neon', colors: ['#FF00FF', '#00FFAA', '#FFD700'], label: 'Neon' },
]

interface GeneratedPoster {
  id: string
  gradient: string[]
  title: string
  style: string
  desc: string
}

const SAMPLE_VARIATIONS: Record<string, GeneratedPoster[]> = {
  default: [
    { id: 'v1', gradient: ['#6C5CE7', '#00D1FF', '#A855F7'], title: 'Variation 1', style: 'Cosmic Dream', desc: 'Deep space purples with electric blue highlights' },
    { id: 'v2', gradient: ['#FF4D8D', '#F43F5E', '#6C5CE7'], title: 'Variation 2', style: 'Sunset Cyber', desc: 'Warm pinks transitioning to digital purple' },
    { id: 'v3', gradient: ['#E7C873', '#F59E0B', '#10B981'], title: 'Variation 3', style: 'Golden Forest', desc: 'Warm gold flowing into organic greens' },
    { id: 'v4', gradient: ['#10B981', '#00D1FF', '#6C5CE7'], title: 'Variation 4', style: 'Northern Lights', desc: 'Aurora-inspired greens and blues' },
    { id: 'v5', gradient: ['#F43F5E', '#EF4444', '#E7C873'], title: 'Variation 5', style: 'Lava Dream', desc: 'Volcanic reds and oranges' },
    { id: 'v6', gradient: ['#1A1A1A', '#6C5CE7', '#00D1FF'], title: 'Variation 6', style: 'Dark Cosmos', desc: 'Ultra-minimal dark space aesthetic' },
  ]
}

export default function GeneratorPage() {
  const [prompt, setPrompt] = useState('')
  const [selectedStyle, setSelectedStyle] = useState('minimalist')
  const [selectedSize, setSelectedSize] = useState('a4')
  const [selectedPalette, setSelectedPalette] = useState(COLOR_PALETTES[0])
  const [generating, setGenerating] = useState(false)
  const [variations, setVariations] = useState<GeneratedPoster[]>([])
  const [selected, setSelected] = useState<GeneratedPoster | null>(null)
  const [geminiResponse, setGeminiResponse] = useState('')
  const textareaRef = useRef<HTMLTextAreaElement>(null)

  const handleGenerate = async () => {
    if (!prompt.trim()) {
      toast.error('Please enter a creative prompt first!')
      return
    }

    setGenerating(true)
    setVariations([])
    setSelected(null)
    setGeminiResponse('')

    try {
      // Real Gemini API call for AI-enhanced prompt
      const apiKey = import.meta.env.VITE_GEMINI_API_KEY
      if (apiKey) {
        const genAI = new GoogleGenerativeAI(apiKey)
        const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' })
        const result = await model.generateContent(
          `You are a creative poster art director. Given this poster prompt: "${prompt}", 
           describe 6 unique visual variations in JSON format. Each variation should have: 
           id (v1-v6), title, style (2-3 words), desc (one sentence description of the visual).
           Return only valid JSON array.`
        )
        const text = result.response.text()
        setGeminiResponse(text)
        try {
          const parsed = JSON.parse(text.match(/\[[\s\S]*\]/)?.[0] || '[]')
          if (parsed.length > 0) {
            const withGradients = parsed.map((p: GeneratedPoster, i: number) => ({
              ...p,
              gradient: COLOR_PALETTES[i % COLOR_PALETTES.length].colors,
            }))
            await new Promise((r) => setTimeout(r, 800))
            setVariations(withGradients)
            setGenerating(false)
            return
          }
        } catch {}
      }
      // Fallback: use sample variations
      await new Promise((r) => setTimeout(r, 2200))
      setVariations(SAMPLE_VARIATIONS.default)
    } catch (err) {
      console.error('Gemini error:', err)
      await new Promise((r) => setTimeout(r, 1500))
      setVariations(SAMPLE_VARIATIONS.default)
    } finally {
      setGenerating(false)
    }
  }

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg)', paddingTop: 72 }}>
      <div style={{
        display: 'grid',
        gridTemplateColumns: '340px 1fr 300px',
        height: 'calc(100vh - 72px)',
        overflow: 'hidden',
      }}>

        {/* ── LEFT PANEL: Prompt Input ── */}
        <div style={{
          background: 'var(--surface)',
          borderRight: '1px solid var(--border)',
          display: 'flex',
          flexDirection: 'column',
          overflow: 'auto',
        }}>
          {/* Header */}
          <div style={{ padding: '28px 24px 20px', borderBottom: '1px solid var(--border)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 6 }}>
              <Sparkles size={18} color="var(--purple)" />
              <span style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '16px' }}>
                AI Prompt
              </span>
            </div>
            <p style={{ fontSize: '12px', color: 'var(--text-muted)' }}>
              Describe your vision. Gemini AI brings it to life.
            </p>
          </div>

          <div style={{ padding: '20px 24px', flex: 1 }}>
            {/* Text area */}
            <div style={{
              background: 'var(--card)',
              borderRadius: 16,
              border: '1px solid var(--border)',
              transition: 'all 0.3s',
              marginBottom: 16,
              position: 'relative',
              overflow: 'hidden',
            }}>
              <textarea
                ref={textareaRef}
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="Minimalist Tokyo street at night, neon lights, anime style, dark mood..."
                style={{
                  width: '100%',
                  minHeight: 130,
                  background: 'transparent',
                  border: 'none',
                  color: 'var(--text-primary)',
                  fontFamily: 'Inter, sans-serif',
                  fontSize: '14px',
                  lineHeight: 1.6,
                  resize: 'none',
                  outline: 'none',
                  padding: '16px',
                }}
              />
              <div style={{
                padding: '6px 12px',
                display: 'flex',
                justifyContent: 'flex-end',
                borderTop: '1px solid var(--border)',
                background: 'rgba(0,0,0,0.2)',
              }}>
                <span style={{ fontSize: '11px', color: 'var(--text-muted)' }}>
                  {prompt.length}/500
                </span>
              </div>
            </div>

            {/* Prompt suggestions */}
            <p style={{ fontSize: '11px', color: 'var(--text-muted)', marginBottom: 10, textTransform: 'uppercase', letterSpacing: '0.08em' }}>
              Quick prompts
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 24 }}>
              {['Neon cyberpunk', 'Botanical art', 'Minimalist code', 'Space galaxy', 'Cherry blossom'].map((s) => (
                <button
                  key={s}
                  className="tag-btn"
                  onClick={() => setPrompt(s + ' poster, premium aesthetic, dark background')}
                  style={{ fontSize: '11px' }}
                >
                  {s}
                </button>
              ))}
            </div>

            {/* Style selector */}
            <p style={{ fontSize: '11px', color: 'var(--text-muted)', marginBottom: 10, textTransform: 'uppercase', letterSpacing: '0.08em' }}>
              Art Style
            </p>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, marginBottom: 24 }}>
              {POSTER_STYLES.map((s) => (
                <button
                  key={s.id}
                  onClick={() => setSelectedStyle(s.id)}
                  style={{
                    background: selectedStyle === s.id ? 'rgba(108,92,231,0.2)' : 'var(--card)',
                    border: `1px solid ${selectedStyle === s.id ? 'rgba(108,92,231,0.5)' : 'var(--border)'}`,
                    borderRadius: 10,
                    padding: '10px 12px',
                    cursor: 'pointer',
                    textAlign: 'left',
                    transition: 'all 0.2s',
                  }}
                >
                  <div style={{
                    fontFamily: 'var(--font-display)',
                    fontWeight: 600, fontSize: '13px',
                    color: selectedStyle === s.id ? 'var(--purple-light)' : 'var(--text-primary)',
                  }}>
                    {s.label}
                  </div>
                  <div style={{ fontSize: '11px', color: 'var(--text-muted)' }}>{s.desc}</div>
                </button>
              ))}
            </div>

            {/* Color Palette */}
            <p style={{ fontSize: '11px', color: 'var(--text-muted)', marginBottom: 10, textTransform: 'uppercase', letterSpacing: '0.08em' }}>
              Color Palette
            </p>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 8 }}>
              {COLOR_PALETTES.map((p) => (
                <button
                  key={p.id}
                  onClick={() => setSelectedPalette(p)}
                  style={{
                    borderRadius: 10,
                    overflow: 'hidden',
                    cursor: 'pointer',
                    border: `2px solid ${selectedPalette.id === p.id ? 'var(--purple)' : 'transparent'}`,
                    transition: 'all 0.2s',
                    background: 'none',
                  }}
                >
                  <div style={{
                    height: 32,
                    background: `linear-gradient(90deg, ${p.colors.join(',')})`,
                  }} />
                  <div style={{
                    background: 'var(--card)',
                    padding: '4px 0',
                    fontSize: '10px',
                    color: 'var(--text-muted)',
                    textAlign: 'center',
                  }}>
                    {p.label}
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Generate Button */}
          <div style={{ padding: '20px 24px', borderTop: '1px solid var(--border)' }}>
            <button
              className="btn btn-primary"
              onClick={handleGenerate}
              disabled={generating}
              style={{
                width: '100%',
                justifyContent: 'center',
                position: 'relative',
                zIndex: 1,
                fontSize: '16px',
                padding: '14px',
              }}
            >
              {generating ? (
                <>
                  <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 1, ease: 'linear' }}>
                    <Sparkles size={18} />
                  </motion.div>
                  Generating with Gemini...
                </>
              ) : (
                <><Wand2 size={18} /> Generate Posters</>
              )}
            </button>
            {geminiResponse && (
              <div style={{
                marginTop: 12, padding: '10px 14px',
                background: 'rgba(0,209,255,0.08)',
                border: '1px solid rgba(0,209,255,0.2)',
                borderRadius: 10, fontSize: '11px',
                color: 'var(--blue)',
              }}>
                ✦ Gemini AI enhanced your prompt
              </div>
            )}
          </div>
        </div>

        {/* ── CENTER: Canvas / Variations ── */}
        <div style={{
          display: 'flex',
          flexDirection: 'column',
          overflow: 'auto',
          padding: '32px',
          gap: 24,
        }}>
          {/* Empty state */}
          {variations.length === 0 && !generating && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              style={{
                flex: 1, display: 'flex', flexDirection: 'column',
                alignItems: 'center', justifyContent: 'center',
                textAlign: 'center', color: 'var(--text-muted)',
              }}
            >
              <div style={{
                width: 88, height: 88, borderRadius: 24,
                background: 'var(--card)', border: '1px solid var(--border)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                marginBottom: 24,
              }}>
                <Sparkles size={36} color="var(--text-muted)" />
              </div>
              <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '22px', marginBottom: 10, color: 'var(--text-secondary)' }}>
                Your canvas awaits
              </h3>
              <p style={{ fontSize: '14px', maxWidth: 340, lineHeight: 1.6 }}>
                Enter a creative prompt on the left and click Generate to see 6 unique AI poster variations.
              </p>
            </motion.div>
          )}

          {/* Loading skeletons */}
          <AnimatePresence>
            {generating && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                <div style={{ marginBottom: 20 }}>
                  <div style={{
                    fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '16px',
                    marginBottom: 6,
                  }}>
                    Generating with Gemini AI...
                  </div>
                  <div style={{ fontSize: '13px', color: 'var(--text-muted)' }}>
                    Creating 6 unique variations of your poster
                  </div>
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 20 }}>
                  {[...Array(6)].map((_, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.1 }}
                    >
                      <div style={{ aspectRatio: '3/4', borderRadius: 16 }} className="skeleton" />
                      <div style={{ height: 12, borderRadius: 6, marginTop: 10, width: '60%' }} className="skeleton" />
                      <div style={{ height: 10, borderRadius: 6, marginTop: 6, width: '40%' }} className="skeleton" />
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Variations grid */}
          {variations.length > 0 && !generating && (
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
                <div>
                  <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '18px', marginBottom: 4 }}>
                    6 Variations Generated
                  </h3>
                  <p style={{ fontSize: '13px', color: 'var(--text-muted)' }}>Select one to edit or download</p>
                </div>
                <button
                  className="btn btn-secondary btn-sm"
                  onClick={handleGenerate}
                  style={{ display: 'flex', alignItems: 'center', gap: 6 }}
                >
                  <RotateCcw size={14} /> Regenerate
                </button>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 20 }}>
                {variations.map((v, i) => (
                  <motion.div
                    key={v.id}
                    initial={{ opacity: 0, scale: 0.9, filter: 'blur(8px)' }}
                    animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
                    transition={{ delay: i * 0.1, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                    onClick={() => setSelected(v)}
                    style={{
                      cursor: 'pointer',
                      borderRadius: 16,
                      overflow: 'hidden',
                      border: `2px solid ${selected?.id === v.id ? 'var(--purple)' : 'transparent'}`,
                      boxShadow: selected?.id === v.id ? '0 0 0 4px rgba(108,92,231,0.2)' : 'none',
                      transition: 'all 0.3s',
                    }}
                  >
                    <div style={{
                      aspectRatio: '3/4',
                      background: `linear-gradient(135deg, ${v.gradient.join(',')})`,
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      flexDirection: 'column', gap: 8,
                      fontFamily: 'var(--font-display)', fontWeight: 700,
                      color: 'rgba(255,255,255,0.9)', textAlign: 'center', padding: '20px',
                    }}>
                      <span style={{ fontSize: 15 }}>{v.style}</span>
                      <span style={{ fontSize: 11, fontWeight: 400, color: 'rgba(255,255,255,0.6)' }}>{v.desc}</span>
                    </div>
                    <div style={{
                      background: 'var(--card)', padding: '10px 14px',
                      fontSize: '12px', color: 'var(--text-muted)',
                    }}>
                      {v.title} · {selectedSize.toUpperCase()}
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* ── RIGHT PANEL: Controls ── */}
        <div style={{
          background: 'var(--surface)',
          borderLeft: '1px solid var(--border)',
          display: 'flex',
          flexDirection: 'column',
          overflow: 'auto',
        }}>
          <div style={{ padding: '28px 20px 20px', borderBottom: '1px solid var(--border)' }}>
            <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '16px' }}>Settings</div>
            <p style={{ fontSize: '12px', color: 'var(--text-muted)', marginTop: 4 }}>Configure poster size & options</p>
          </div>

          <div style={{ padding: '20px', flex: 1 }}>
            {/* Size selector */}
            <p style={{ fontSize: '11px', color: 'var(--text-muted)', marginBottom: 10, textTransform: 'uppercase', letterSpacing: '0.08em' }}>
              Poster Size
            </p>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, marginBottom: 24 }}>
              {POSTER_SIZES.map((sz) => (
                <button
                  key={sz.id}
                  onClick={() => setSelectedSize(sz.id)}
                  style={{
                    background: selectedSize === sz.id ? 'rgba(108,92,231,0.2)' : 'var(--card)',
                    border: `1px solid ${selectedSize === sz.id ? 'rgba(108,92,231,0.5)' : 'var(--border)'}`,
                    borderRadius: 10, padding: '10px 12px',
                    cursor: 'pointer', textAlign: 'left', transition: 'all 0.2s',
                  }}
                >
                  <div style={{
                    fontFamily: 'var(--font-display)', fontWeight: 700,
                    fontSize: '13px',
                    color: selectedSize === sz.id ? 'var(--purple-light)' : 'var(--text-primary)',
                  }}>
                    {sz.label}
                  </div>
                  <div style={{ fontSize: '10px', color: 'var(--text-muted)', marginTop: 2 }}>{sz.dims}</div>
                </button>
              ))}
            </div>

            {/* Selected poster info */}
            {selected && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                style={{
                  background: 'var(--card)',
                  borderRadius: 14, padding: '16px',
                  border: '1px solid var(--border)', marginBottom: 20,
                }}
              >
                <div style={{
                  height: 80, borderRadius: 8, marginBottom: 12,
                  background: `linear-gradient(135deg, ${selected.gradient.join(',')})`,
                }} />
                <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '14px', marginBottom: 4 }}>
                  {selected.style}
                </div>
                <div style={{ fontSize: '12px', color: 'var(--text-muted)' }}>{selected.desc}</div>
              </motion.div>
            )}
          </div>

          {/* Action buttons */}
          <div style={{ padding: '16px 20px', borderTop: '1px solid var(--border)', display: 'flex', flexDirection: 'column', gap: 10 }}>
            <Link
              to="/editor"
              className="btn btn-secondary"
              style={{ justifyContent: 'center', textDecoration: 'none', opacity: selected ? 1 : 0.4, pointerEvents: selected ? 'auto' : 'none' }}
            >
              <Palette size={16} /> Edit Poster
            </Link>
            <Link
              to="/preview"
              className="btn btn-secondary"
              style={{ justifyContent: 'center', textDecoration: 'none', opacity: selected ? 1 : 0.4, pointerEvents: selected ? 'auto' : 'none' }}
            >
              <Eye size={16} /> Wall Preview
            </Link>
            <button
              className="btn btn-primary"
              style={{ justifyContent: 'center', position: 'relative', zIndex: 1, opacity: selected ? 1 : 0.4 }}
              disabled={!selected}
              onClick={() => selected && toast.success('Poster downloaded! (demo mode)')}
            >
              <Download size={16} /> Download 4K
            </button>
            <Link
              to="/checkout"
              className="btn"
              style={{
                justifyContent: 'center', textDecoration: 'none',
                background: 'linear-gradient(135deg, #FF4D8D, #6C5CE7)',
                color: '#fff', opacity: selected ? 1 : 0.4,
                pointerEvents: selected ? 'auto' : 'none',
              }}
            >
              <ArrowRight size={16} /> Order Print
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
