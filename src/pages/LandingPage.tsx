import { useEffect, useState } from 'react'
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion'
import { Link } from 'react-router-dom'
import {
  Sparkles, ArrowRight, Star, Download, Frame,
  TrendingUp, ArrowUpRight, Image, ShoppingBag,
} from 'lucide-react'
import Footer from '../components/Footer'
import CinematicGallery from '../components/CinematicGallery'

/* ─── DATA ─── */
const BRAND_LOGOS = ['Adobe', 'Shopify', 'Figma', 'Canva', 'Notion', 'Linear', 'Vercel', 'Framer']
const STATS = [
  { val: '50K+', label: 'Posters generated' },
  { val: '4.9★', label: 'Average rating' },
  { val: '10K+', label: 'Happy creators' },
  { val: '<60s', label: 'Generation time' },
]
const TESTIMONIALS = [
  { name: 'Priya M.', role: 'Interior Designer', text: 'PosterLabs transformed how I source art. The AI generates stunning pieces that match any interior vision in seconds.', initial: 'P' },
  { name: 'Arjun K.', role: 'Content Creator', text: 'The wall preview feature is a game-changer — no more guessing how it will look in my space.', initial: 'A' },
  { name: 'Sneha V.', role: 'UX Designer', text: 'As a designer, the output quality blew me away. The variety and detail from a single prompt is absolutely insane.', initial: 'S' },
]
const BENTO = [
  { title: 'AI Poster Generator', icon: Image, col: 'span 7', accent: true, body: 'Powered by Gemini AI. Describe any concept and get 6 stunning variations in under 60 seconds.', prompt: '"Minimalist coding poster with neon blue typography on dark canvas..."' },
  { title: 'Wall Preview', icon: Frame, col: 'span 5', accent: false, body: 'Visualize in 5 room environments — Living Room, Bedroom, Workspace, Gaming, Gallery.' },
  { title: 'Print Marketplace', icon: ShoppingBag, col: 'span 5', accent: false, body: 'Order museum-quality prints in A2–A5, with premium framing and archival paper options.' },
  { title: 'Trending Gallery', icon: TrendingUp, col: 'span 7', accent: false, body: 'Explore what creators are loving. Browse, collect, and remix trending poster styles.', gallery: true },
]
const FAQS = [
  { q: 'Can I download posters?', a: 'Yes. Posters can be downloaded in high-resolution formats suitable for printing.' },
  { q: 'What sizes are supported?', a: 'PosterLabs supports A5, A4, A3, A2, square, and cinematic formats.' },
  { q: 'Can I preview posters before buying?', a: 'Yes. Posters can be previewed in realistic room environments before ordering.' },
  { q: 'Do you ship physical posters?', a: 'Yes. Premium framed posters can be delivered directly to your address.' },
]

/* ─── FAQ SECTION ─── */
function FaqSection() {
  const [open, setOpen] = useState<number | null>(null)
  return (
    <section id="faqs" style={{ padding: '100px 0', borderTop: '1px solid var(--border)' }}>
      <div className="container">
        <div style={{ maxWidth: 760, margin: '0 auto' }}>
          <motion.div whileInView={{ opacity: 1, y: 0 }} initial={{ opacity: 0, y: 24 }} viewport={{ once: true }} style={{ marginBottom: 56 }}>
            <p style={{ fontFamily: 'var(--font-ui)', fontSize: 11, color: 'var(--text-muted)', letterSpacing: '0.14em', textTransform: 'uppercase', marginBottom: 16 }}>FAQ</p>
            <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: 'clamp(32px, 4vw, 50px)', letterSpacing: '-0.03em', lineHeight: 1.1 }}>
              Frequently asked <em style={{ fontStyle: 'italic', color: 'var(--green)' }}>questions</em>
            </h2>
          </motion.div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 0 }}>
            {FAQS.map((faq, i) => (
              <motion.div
                key={faq.q}
                whileInView={{ opacity: 1 }} initial={{ opacity: 0 }}
                viewport={{ once: true }} transition={{ delay: i * 0.06 }}
                style={{ borderTop: '1px solid var(--border)' }}
              >
                <button
                  onClick={() => setOpen(open === i ? null : i)}
                  style={{
                    width: '100%', background: 'none', border: 'none',
                    padding: '24px 0', cursor: 'pointer',
                    display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                    gap: 16, textAlign: 'left',
                  }}
                >
                  <span style={{
                    fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: 18,
                    color: open === i ? 'var(--green)' : '#fff',
                    letterSpacing: '-0.01em', lineHeight: 1.3,
                    transition: 'color 0.25s',
                  }}>{faq.q}</span>
                  <div style={{
                    width: 32, height: 32, borderRadius: '50%', flexShrink: 0,
                    background: open === i ? 'var(--green)' : 'rgba(255,255,255,0.06)',
                    border: `1px solid ${open === i ? 'transparent' : 'rgba(255,255,255,0.1)'}`,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    transition: 'all 0.25s',
                  }}>
                    {open === i
                      ? <span style={{ fontSize: 16, color: '#080808', fontWeight: 700, lineHeight: 1 }}>–</span>
                      : <span style={{ fontSize: 16, color: 'rgba(255,255,255,0.5)', fontWeight: 400, lineHeight: 1 }}>+</span>
                    }
                  </div>
                </button>
                <AnimatePresence>
                  {open === i && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                      style={{ overflow: 'hidden' }}
                    >
                      <p style={{
                        fontFamily: 'var(--font-body)', fontSize: 15,
                        color: 'var(--text-secondary)', lineHeight: 1.7,
                        paddingBottom: 24, maxWidth: 580,
                      }}>
                        {faq.a}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
            <div style={{ borderTop: '1px solid var(--border)' }} />
          </div>
        </div>
      </div>
    </section>
  )
}

export default function LandingPage() {
  const { scrollYProgress } = useScroll()
  const heroScale = useTransform(scrollYProgress, [0, 0.25], [1, 1.04])

  // Live clock for bottom bar
  const [time, setTime] = useState(() => new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', hour12: false }))
  useEffect(() => {
    const t = setInterval(() => setTime(new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', hour12: false })), 1000)
    return () => clearInterval(t)
  }, [])


  return (
    <div style={{ background: 'var(--bg)', overflowX: 'hidden' }}>

      {/* ══════════════════════════════════════
          PUMPKIN-STYLE HERO CARD
      ══════════════════════════════════════ */}
      <section style={{ padding: '0', position: 'relative' }}>
        {/* Full-viewport hero card */}
        <motion.div
          style={{ scale: heroScale }}
          transition={{ type: 'spring' }}
        >
          <div style={{
            position: 'relative',
            height: '100vh',
            minHeight: 640,
            overflow: 'hidden',
            // rounded card — Pumpkin style
            borderRadius: '0 0 32px 32px',
          }}>
            {/* Background: cinematic image */}
            <div style={{
              position: 'absolute', inset: 0,
              backgroundImage: 'url(/hero-bg.png)',
              backgroundSize: 'cover',
              backgroundPosition: 'center 40%',
            }} />

            {/* Gradient overlays */}
            <div style={{
              position: 'absolute', inset: 0,
              background: 'linear-gradient(180deg, rgba(8,8,8,0.55) 0%, rgba(8,8,8,0.2) 40%, rgba(8,8,8,0.7) 85%, rgba(8,8,8,1) 100%)',
            }} />
            {/* Subtle lime glow at top center */}
            <div style={{
              position: 'absolute', top: -100, left: '50%', transform: 'translateX(-50%)',
              width: 600, height: 400,
              background: 'radial-gradient(ellipse, rgba(181,255,71,0.08) 0%, transparent 70%)',
              pointerEvents: 'none',
            }} />

            {/* ── Navbar inside hero ── */}
            <div style={{
              position: 'absolute', top: 0, left: 0, right: 0,
              height: 72, display: 'flex', alignItems: 'center',
              justifyContent: 'space-between',
              padding: '0 40px', zIndex: 10,
            }}>
              <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: 10, textDecoration: 'none' }}>
                <img src="/logo.png" alt="PosterLabs" style={{ width: 34, height: 34, borderRadius: 9, objectFit: 'cover' }} />
                <span style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 19, color: '#fff', letterSpacing: '-0.02em' }}>PosterLabs</span>
              </Link>
              {/* Nav pills */}
              <div style={{
                display: 'flex', gap: 4,
                background: 'rgba(255,255,255,0.08)',
                backdropFilter: 'blur(12px)',
                border: '1px solid rgba(255,255,255,0.12)',
                borderRadius: 100, padding: '6px 8px',
              }}>
                {[
                  { l: 'About', h: 'about' },
                  { l: 'Process', h: 'process' },
                  { l: 'FAQs', h: 'faqs' },
                  { l: 'Gallery', h: 'dashboard' } // Internal link
                ].map(({ l, h }) => {
                  const isInternal = h === 'dashboard';
                  return isInternal ? (
                    <Link key={l} to={`/${h}`} style={{
                      padding: '7px 18px', borderRadius: 100, textDecoration: 'none',
                      fontSize: 13, fontFamily: 'var(--font-ui)', fontWeight: 500,
                      color: 'rgba(255,255,255,0.7)', transition: 'all 0.2s',
                    }}
                    onMouseEnter={e => (e.currentTarget.style.background = 'rgba(255,255,255,0.10)')}
                    onMouseLeave={e => (e.currentTarget.style.background = 'transparent')}
                    >{l}</Link>
                  ) : (
                    <button key={l} onClick={(e) => {
                      e.preventDefault();
                      document.getElementById(h)?.scrollIntoView({ behavior: 'smooth' });
                    }} style={{
                      padding: '7px 18px', borderRadius: 100,
                      fontSize: 13, fontFamily: 'var(--font-ui)', fontWeight: 500,
                      color: 'rgba(255,255,255,0.7)', transition: 'all 0.2s',
                      background: 'none', border: 'none', cursor: 'pointer', outline: 'none'
                    }}
                    onMouseEnter={e => (e.currentTarget.style.background = 'rgba(255,255,255,0.10)')}
                    onMouseLeave={e => (e.currentTarget.style.background = 'transparent')}
                    >{l}</button>
                  );
                })}
              </div>
              <Link to="/generate" style={{
                display: 'flex', alignItems: 'center', gap: 7,
                background: 'var(--green)', color: '#080808',
                fontFamily: 'var(--font-ui)', fontWeight: 700, fontSize: 13,
                borderRadius: 100, padding: '10px 22px', textDecoration: 'none',
                boxShadow: '0 4px 24px rgba(181,255,71,0.3)',
                transition: 'all 0.25s',
                position: 'relative', zIndex: 1,
              }}>
                <Sparkles size={14} /> Get Started
              </Link>
            </div>

            {/* ── Hero copy — centered ── */}
            <div style={{
              position: 'absolute', inset: 0,
              display: 'flex', flexDirection: 'column',
              alignItems: 'center', justifyContent: 'center',
              textAlign: 'center', padding: '100px 24px 80px',
              zIndex: 5,
            }}>
              {/* Badge pill */}
              <motion.div
                initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                style={{ marginBottom: 32 }}
              >
                <span style={{
                  display: 'inline-flex', alignItems: 'center', gap: 7,
                  background: 'rgba(181,255,71,0.12)',
                  border: '1px solid rgba(181,255,71,0.28)',
                  color: 'var(--green)',
                  fontFamily: 'var(--font-ui)', fontWeight: 600, fontSize: 12,
                  letterSpacing: '0.08em', textTransform: 'uppercase',
                  borderRadius: 100, padding: '6px 16px',
                }}>
                  <span style={{ width: 6, height: 6, borderRadius: '50%', background: 'var(--green)', display: 'inline-block' }} />
                  Powered by Gemini AI
                </span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 32 }} animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
                style={{
                  fontFamily: 'var(--font-display)', fontWeight: 600,
                  fontSize: 'clamp(48px, 7.5vw, 96px)',
                  lineHeight: 1.02, letterSpacing: '-0.04em',
                  color: '#fff', maxWidth: 820, marginBottom: 24,
                  textShadow: '0 4px 40px rgba(0,0,0,0.4)',
                }}
              >
                Create posters<br />
                that <em style={{ fontStyle: 'italic', color: 'var(--green)' }}>feel like art.</em>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.55 }}
                style={{
                  fontFamily: 'var(--font-body)', fontSize: 17,
                  color: 'rgba(255,255,255,0.55)', maxWidth: 480,
                  lineHeight: 1.65, marginBottom: 40,
                }}
              >
                Describe any vision. Gemini AI generates stunning poster variations in seconds — then preview, edit, and print them.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.65 }}
                style={{ display: 'flex', gap: 12 }}
              >
                <Link to="/generate" style={{
                  display: 'flex', alignItems: 'center', gap: 8,
                  background: 'var(--green)', color: '#080808',
                  fontFamily: 'var(--font-ui)', fontWeight: 700, fontSize: 15,
                  borderRadius: 100, padding: '14px 32px', textDecoration: 'none',
                  boxShadow: '0 8px 36px rgba(181,255,71,0.35)',
                  position: 'relative', zIndex: 1,
                  transition: 'all 0.25s',
                }}>
                  <Sparkles size={16} /> Start Creating Free
                </Link>
                <Link to="/preview" style={{
                  display: 'flex', alignItems: 'center', gap: 8,
                  background: 'rgba(255,255,255,0.1)',
                  backdropFilter: 'blur(12px)',
                  border: '1px solid rgba(255,255,255,0.18)',
                  color: '#fff',
                  fontFamily: 'var(--font-ui)', fontWeight: 600, fontSize: 15,
                  borderRadius: 100, padding: '14px 32px', textDecoration: 'none',
                  transition: 'all 0.25s',
                }}>
                  Explore Works <ArrowUpRight size={15} />
                </Link>
              </motion.div>
            </div>

            {/* ── Bottom metadata bar (Pumpkin-style) ── */}
            <div style={{
              position: 'absolute', bottom: 0, left: 0, right: 0,
              display: 'flex', alignItems: 'center', justifyContent: 'space-between',
              padding: '0 40px 28px', zIndex: 10,
            }}>
              <span style={{ fontFamily: 'var(--font-ui)', fontSize: 12, color: 'rgba(255,255,255,0.3)', letterSpacing: '0.06em' }}>
                {time}
              </span>
              <motion.button
                animate={{ y: [0, 4, 0] }} transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
                onClick={() => window.scrollBy({ top: window.innerHeight * 0.9, behavior: 'smooth' })}
                style={{
                  background: 'none', border: 'none', cursor: 'pointer',
                  fontFamily: 'var(--font-ui)', fontSize: 12,
                  color: 'rgba(255,255,255,0.35)', display: 'flex', alignItems: 'center', gap: 6,
                }}
              >
                Scroll to explore ↓
              </motion.button>
              <span style={{ fontFamily: 'var(--font-ui)', fontSize: 12, color: 'rgba(255,255,255,0.3)', letterSpacing: '0.06em' }}>
                EST. IN 2025
              </span>
            </div>
          </div>
        </motion.div>
      </section>

      {/* ══════════════════════════════════════
          EDITORIAL TEXT SECTION (Pumpkin-style)
      ══════════════════════════════════════ */}
      <section id="about" style={{ padding: '120px 0' }}>
        <div className="container">
          <div style={{ maxWidth: 760 }}>
            <motion.p
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-20%' }}
              variants={{
                visible: {
                  transition: { staggerChildren: 0.04 }
                }
              }}
              style={{
                fontFamily: 'var(--font-display)', fontWeight: 600,
                fontSize: 'clamp(32px, 4vw, 52px)',
                lineHeight: 1.18, letterSpacing: '-0.025em',
                color: '#fff', marginBottom: 32,
                display: 'flex', flexWrap: 'wrap', gap: '0px 10px',
              }}
            >
              {[
                  { t: 'PosterLabs', c: '#fff' },
                  { t: 'lets', c: '#fff' },
                  { t: 'you', c: '#fff' },
                  { t: 'create', c: 'var(--green)' },
                  { t: 'completely', c: 'var(--green)' },
                  { t: 'unique', c: 'var(--green)' },
                  { t: 'posters', c: 'var(--green)' },
                  { t: 'from', c: '#fff' },
                  { t: 'your', c: '#fff' },
                  { t: 'ideas', c: '#fff' },
                  { t: 'and', c: '#fff' },
                  { t: 'see', c: '#fff' },
                  { t: 'how', c: '#fff' },
                  { t: "they'll", c: '#fff' },
                  { t: 'look', c: '#fff' },
                  { t: 'on', c: '#fff' },
                  { t: 'your', c: '#fff' },
                  { t: 'wall', c: '#fff' },
                  { t: 'before', c: '#fff' },
                  { t: 'printing.', c: '#fff' },
                ].map((word, i) => (
                <motion.span
                  key={i}
                  variants={{
                    hidden: { opacity: 0, y: 20 },
                    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } }
                  }}
                  style={{ color: word.c }}
                >
                  {word.t}
                </motion.span>
              ))}
            </motion.p>
            <motion.div
              whileInView={{ opacity: 1, y: 0 }} initial={{ opacity: 0, y: 32 }}
              viewport={{ once: true, margin: '-20%' }} transition={{ duration: 0.8, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            >
              <Link to="/generate" style={{
                display: 'inline-flex', alignItems: 'center', gap: 8,
                background: 'var(--card)',
                border: '1px solid var(--border-hover)',
                color: '#fff',
                fontFamily: 'var(--font-ui)', fontWeight: 600, fontSize: 14,
                borderRadius: 100, padding: '12px 24px', textDecoration: 'none',
                transition: 'all 0.25s',
              }}>
                Start Creating <ArrowRight size={14} />
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════
          TRUST BAR
      ══════════════════════════════════════ */}
      <section style={{ padding: '0 0 60px', borderBottom: '1px solid var(--border)' }}>
        <div className="container">
          <p style={{
            textAlign: 'center', fontSize: 11,
            fontFamily: 'var(--font-ui)', fontWeight: 400,
            color: 'var(--text-muted)', letterSpacing: '0.14em',
            textTransform: 'uppercase', marginBottom: 28,
          }}>
            Trusted by creators at leading brands
          </p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(8, 1fr)', gap: 10 }}>
            {BRAND_LOGOS.map((brand, i) => (
              <motion.div
                key={brand}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.04 }}
                whileHover={{ borderColor: 'var(--green-border)', color: 'var(--green)' }}
                style={{
                  background: 'rgba(255,255,255,0.025)',
                  border: '1px solid var(--border)',
                  borderRadius: 10, padding: '13px 8px', textAlign: 'center',
                  fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: 12,
                  color: 'rgba(255,255,255,0.3)', letterSpacing: '-0.01em',
                  transition: 'all 0.25s', cursor: 'default',
                }}
              >
                {brand}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════
          STATS ROW
      ══════════════════════════════════════ */}
      <section style={{ padding: '80px 0', borderBottom: '1px solid var(--border)' }}>
        <div className="container" style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 20 }}>
          {STATS.map((s, i) => (
            <motion.div
              key={s.val}
              whileInView={{ opacity: 1, y: 0 }} initial={{ opacity: 0, y: 24 }}
              viewport={{ once: true }} transition={{ delay: i * 0.08 }}
              style={{
                padding: '40px 32px',
                background: 'var(--card)', borderRadius: 20,
                border: '1px solid var(--border)',
              }}
            >
              <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 44, color: i === 0 ? 'var(--green)' : '#fff', letterSpacing: '-0.03em', lineHeight: 1 }}>
                {s.val}
              </div>
              <div style={{ fontFamily: 'var(--font-ui)', fontSize: 13, color: 'var(--text-muted)', marginTop: 10 }}>{s.label}</div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ══════════════════════════════════════
          FEATURED / BENTO SECTION
      ══════════════════════════════════════ */}
      <section style={{ padding: '100px 0' }}>
        <div className="container">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 56 }}>
            <div>
              <p style={{ fontFamily: 'var(--font-ui)', fontSize: 11, color: 'var(--text-muted)', letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: 12 }}>The Platform</p>
              <h2 style={{
                fontFamily: 'var(--font-display)', fontWeight: 600,
                fontSize: 'clamp(32px, 4vw, 52px)',
                letterSpacing: '-0.03em', lineHeight: 1.1, color: '#fff',
              }}>
                Built for creators.<br />
                <em style={{ fontStyle: 'italic', color: 'var(--green)' }}>Loved by designers.</em>
              </h2>
            </div>
            <Link to="/generate" style={{
              display: 'flex', alignItems: 'center', gap: 8, flexShrink: 0,
              background: 'var(--card)', border: '1px solid var(--border-hover)',
              color: '#fff', fontFamily: 'var(--font-ui)', fontWeight: 600, fontSize: 13,
              borderRadius: 100, padding: '12px 22px', textDecoration: 'none',
              transition: 'all 0.25s',
            }}>
              Explore platform <ArrowUpRight size={14} />
            </Link>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(12, 1fr)', gap: 14 }}>
            {BENTO.map((item, i) => (
              <motion.div
                key={item.title}
                whileInView={{ opacity: 1, y: 0 }} initial={{ opacity: 0, y: 24 }}
                viewport={{ once: true }} transition={{ delay: i * 0.08 }}
                whileHover={{ borderColor: item.accent ? 'rgba(181,255,71,0.3)' : 'rgba(255,255,255,0.15)' }}
                style={{
                  gridColumn: item.col,
                  background: 'var(--card)', borderRadius: 22,
                  border: '1px solid var(--border)',
                  padding: '32px 28px', overflow: 'hidden', position: 'relative',
                  transition: 'all 0.35s',
                }}
              >
                {/* Accent glow */}
                {item.accent && (
                  <div style={{
                    position: 'absolute', top: -60, right: -60, width: 200, height: 200,
                    background: 'radial-gradient(circle, rgba(181,255,71,0.08) 0%, transparent 70%)',
                    pointerEvents: 'none',
                  }} />
                )}
                <div style={{
                  width: 42, height: 42, borderRadius: 12,
                  background: item.accent ? 'rgba(181,255,71,0.1)' : 'rgba(255,255,255,0.04)',
                  border: `1px solid ${item.accent ? 'rgba(181,255,71,0.22)' : 'rgba(255,255,255,0.08)'}`,
                  display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 22,
                }}>
                  <item.icon size={19} color={item.accent ? '#B5FF47' : 'rgba(255,255,255,0.5)'} />
                </div>
                <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: 22, letterSpacing: '-0.02em', color: '#fff', marginBottom: 10 }}>
                  {item.title}
                </h3>
                <p style={{ color: 'var(--text-secondary)', fontSize: 14, fontFamily: 'var(--font-body)', lineHeight: 1.65, maxWidth: 380 }}>
                  {item.body}
                </p>
                {item.prompt && (
                  <div style={{
                    marginTop: 22, background: 'rgba(181,255,71,0.06)',
                    border: '1px solid rgba(181,255,71,0.15)',
                    borderRadius: 12, padding: '12px 16px',
                    display: 'flex', alignItems: 'center', gap: 10,
                  }}>
                    <Sparkles size={14} color="var(--green)" />
                    <span style={{ fontSize: 13, color: 'rgba(255,255,255,0.38)', fontFamily: 'var(--font-ui)' }}>{item.prompt}</span>
                  </div>
                )}
                {item.gallery && (
                  <div style={{ display: 'flex', gap: 8, marginTop: 22 }}>
                    {[['#B5FF47', '#7EE83A'], ['#FF4D8D', '#F43F5E'], ['#6C5CE7', '#A855F7'], ['#E7C873', '#F59E0B']].map(([a, b], i) => (
                      <div key={i} style={{ flex: 1, aspectRatio: '3/4', borderRadius: 8, background: `linear-gradient(135deg, ${a}, ${b})`, border: '1px solid rgba(255,255,255,0.05)' }} />
                    ))}
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════
          HOW IT WORKS — 3 Steps
      ══════════════════════════════════════ */}
      <section id="process" style={{ padding: '100px 0', borderTop: '1px solid var(--border)' }}>
        <div className="container">
          {/* Header */}
          <div style={{ textAlign: 'center', marginBottom: 72 }}>
            <motion.p
              whileInView={{ opacity: 1 }} initial={{ opacity: 0 }} viewport={{ once: true }}
              style={{ fontFamily: 'var(--font-ui)', fontSize: 11, color: 'var(--text-muted)', letterSpacing: '0.14em', textTransform: 'uppercase', marginBottom: 16 }}
            >
              How It Works
            </motion.p>
            <motion.h2
              whileInView={{ opacity: 1, y: 0 }} initial={{ opacity: 0, y: 24 }} viewport={{ once: true }}
              style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: 'clamp(32px, 4vw, 52px)', letterSpacing: '-0.03em', lineHeight: 1.1 }}
            >
              Create your poster in{' '}
              <em style={{ fontStyle: 'italic', color: 'var(--green)' }}>three simple steps</em>
            </motion.h2>
          </div>

          {/* 3 Steps */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 20 }}>
            {[
              {
                num: '01',
                title: 'Describe Your Idea',
                body: 'Enter a prompt describing the poster you want.',
                listTitle: 'Example prompts:',
                ListIcon: Sparkles,
                list: ['Minimal coding poster', 'Cyberpunk anime poster', 'Startup motivation poster'],
              },
              {
                num: '02',
                title: 'Generate & Customize',
                body: 'Choose from multiple poster designs and customize them to match your style.',
                listTitle: 'You can adjust:',
                ListIcon: Frame,
                list: ['Color palettes & lighting', 'Typography & themes', 'Aspect ratios & layout'],
              },
              {
                num: '03',
                title: 'Download or Print',
                body: 'Download your poster instantly or order a premium print.',
                listTitle: 'Available options:',
                ListIcon: Download,
                list: ['High-res 4K downloads', 'Museum-quality canvas', 'Premium framed prints'],
              },
            ].map((step, i) => (
              <motion.div
                key={step.num}
                whileInView={{ opacity: 1, y: 0 }} initial={{ opacity: 0, y: 28 }}
                viewport={{ once: true }} transition={{ delay: i * 0.12 }}
                style={{
                  background: 'var(--card)', borderRadius: 22,
                  border: `1px solid ${i === 0 ? 'rgba(181,255,71,0.2)' : 'var(--border)'}`,
                  padding: '36px 30px', position: 'relative', overflow: 'hidden',
                }}
              >
                {/* Ghost number */}
                <div style={{
                  position: 'absolute', top: 16, right: 20,
                  fontFamily: 'var(--font-display)', fontWeight: 800,
                  fontSize: 80, lineHeight: 1, color: 'rgba(255,255,255,0.03)',
                  pointerEvents: 'none', userSelect: 'none',
                }}>
                  {step.num}
                </div>
                {/* Step number badge */}
                <div style={{
                  display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
                  width: 36, height: 36, borderRadius: '50%',
                  background: i === 0 ? 'var(--green)' : 'rgba(255,255,255,0.06)',
                  border: `1px solid ${i === 0 ? 'transparent' : 'rgba(255,255,255,0.1)'}`,
                  fontFamily: 'var(--font-display)', fontWeight: 700,
                  fontSize: 13, color: i === 0 ? '#080808' : 'rgba(255,255,255,0.5)',
                  marginBottom: 24,
                }}>
                  {i + 1}
                </div>
                <h3 style={{
                  fontFamily: 'var(--font-display)', fontWeight: 600,
                  fontSize: 22, letterSpacing: '-0.02em', color: '#fff', marginBottom: 12,
                }}>
                  {step.title}
                </h3>
                <p style={{ color: 'var(--text-secondary)', fontSize: 14, fontFamily: 'var(--font-body)', lineHeight: 1.65, marginBottom: step.list.length ? 24 : 0 }}>
                  {step.body}
                </p>
                {step.list.length > 0 && (
                  <div>
                    <p style={{ fontFamily: 'var(--font-ui)', fontSize: 11, color: 'var(--text-muted)', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 10 }}>
                      {step.listTitle}
                    </p>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 7 }}>
                      {step.list.map((item) => (
                        <div key={item} style={{
                          background: 'rgba(181,255,71,0.06)',
                          border: '1px solid rgba(181,255,71,0.15)',
                          borderRadius: 8, padding: '8px 12px',
                          fontFamily: 'var(--font-ui)', fontSize: 13,
                          color: 'rgba(255,255,255,0.45)',
                          display: 'flex', alignItems: 'center', gap: 8,
                        }}>
                          <step.ListIcon size={12} color="var(--green)" /> {item}
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════
          TESTIMONIALS
      ══════════════════════════════════════ */}
      <section style={{ padding: '100px 0' }}>
        <div className="container">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 56 }}>
            <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: 'clamp(28px, 3.5vw, 44px)', letterSpacing: '-0.025em' }}>
              What our creators say
            </h2>
            <span className="badge">
              <Star size={11} fill="currentColor" /> 4.9 / 5 Rating
            </span>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 16 }}>
            {TESTIMONIALS.map((t, i) => (
              <motion.div
                key={t.name}
                whileInView={{ opacity: 1, y: 0 }} initial={{ opacity: 0, y: 24 }}
                viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                style={{
                  background: 'var(--card)', borderRadius: 20,
                  border: '1px solid var(--border)', padding: '28px 24px', position: 'relative', overflow: 'hidden',
                }}
              >
                <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 1, background: i === 0 ? 'var(--green)' : 'rgba(255,255,255,0.06)' }} />
                <div style={{ display: 'flex', gap: 2, marginBottom: 16 }}>
                  {[...Array(5)].map((_, s) => <Star key={s} size={13} fill={i === 0 ? '#B5FF47' : '#E7C873'} color={i === 0 ? '#B5FF47' : '#E7C873'} />)}
                </div>
                <p style={{ color: 'var(--text-secondary)', fontSize: 14, fontFamily: 'var(--font-body)', lineHeight: 1.7, marginBottom: 22 }}>"{t.text}"</p>
                <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
                  <div style={{
                    width: 34, height: 34, borderRadius: '50%',
                    background: i === 0 ? 'var(--green)' : 'rgba(255,255,255,0.08)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 14,
                    color: i === 0 ? '#080808' : '#fff',
                  }}>{t.initial}</div>
                  <div>
                    <div style={{ fontFamily: 'var(--font-ui)', fontWeight: 600, fontSize: 13, color: '#fff' }}>{t.name}</div>
                    <div style={{ fontFamily: 'var(--font-ui)', fontSize: 11, color: 'var(--text-muted)' }}>{t.role}</div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════
          CINEMATIC GALLERY
      ══════════════════════════════════════ */}
      <CinematicGallery />

      {/* ══════════════════════════════════════
          FAQ
      ══════════════════════════════════════ */}
      <FaqSection />

      {/* ══════════════════════════════════════
          CTA
      ══════════════════════════════════════ */}
      <section style={{ padding: '40px 0 120px' }}>
        <div className="container">
          <motion.div
            whileInView={{ opacity: 1, scale: 1 }} initial={{ opacity: 0, scale: 0.97 }}
            viewport={{ once: true }}
            style={{
              position: 'relative', overflow: 'hidden',
              borderRadius: 28, background: 'var(--card)',
              border: '1px solid rgba(181,255,71,0.15)',
              padding: '80px 60px', textAlign: 'center',
              boxShadow: '0 0 80px rgba(181,255,71,0.04)',
            }}
          >
            <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 1, background: 'linear-gradient(90deg, transparent, var(--green), transparent)' }} />
            <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse 60% 50% at 50% 0%, rgba(181,255,71,0.06) 0%, transparent 70%)', pointerEvents: 'none' }} />
            <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', backgroundImage: `linear-gradient(rgba(181,255,71,0.02) 1px, transparent 1px), linear-gradient(90deg, rgba(181,255,71,0.02) 1px, transparent 1px)`, backgroundSize: '40px 40px' }} />

            <span className="badge" style={{ marginBottom: 24, position: 'relative', zIndex: 1 }}>
              <Sparkles size={11} /> Start Free Today
            </span>
            <h2 style={{
              fontFamily: 'var(--font-display)', fontWeight: 600,
              fontSize: 'clamp(32px, 5vw, 62px)',
              letterSpacing: '-0.03em', lineHeight: 1.08, marginBottom: 20, position: 'relative', zIndex: 1,
            }}>
              Your wall deserves<br />
              <em style={{ fontStyle: 'italic', color: 'var(--green)' }}>extraordinary art.</em>
            </h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: 17, fontFamily: 'var(--font-body)', maxWidth: 420, margin: '0 auto 40px', position: 'relative', zIndex: 1 }}>
              Join 10,000+ creators making stunning AI posters. No design skills needed.
            </p>
            <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap', position: 'relative', zIndex: 1 }}>
              <Link to="/auth" className="btn btn-primary" style={{ display: 'inline-flex', height: 64, padding: '0 40px', fontSize: 18, marginTop: 40 }}>
                Start Creating <ArrowRight size={24} />
              </Link>
              <Link to="/dashboard" className="btn btn-secondary btn-lg" style={{ textDecoration: 'none' }}>
                Browse Gallery <ArrowRight size={15} />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
