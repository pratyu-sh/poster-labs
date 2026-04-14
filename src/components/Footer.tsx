import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { Sparkles, Github, Twitter, Instagram, ArrowUpRight } from 'lucide-react'

const footerLinks = {
  Product: ['Generator', 'Editor', 'Preview', 'Marketplace', 'Pricing'],
  Company: ['About', 'Blog', 'Careers', 'Press', 'Contact'],
  Legal: ['Privacy', 'Terms', 'Cookies', 'GDPR'],
  Support: ['Help Center', 'API Docs', 'Status', 'Community'],
}

export default function Footer() {
  const navigate = useNavigate()
  return (
    <footer style={{
      background: 'var(--surface)',
      borderTop: '1px solid var(--border)',
      padding: '80px 0 40px',
    }}>
      <div className="container">
        {/* Top section */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr 2fr',
          gap: '60px',
          marginBottom: '60px',
        }}>
          {/* Brand */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 16 }}>
              <div style={{
                width: 40,
                height: 40,
                borderRadius: 12,
                background: 'linear-gradient(135deg, #6C5CE7, #00D1FF)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}>
                <Sparkles size={20} color="#fff" />
              </div>
              <span style={{
                fontFamily: 'var(--font-display)',
                fontWeight: 700,
                fontSize: '20px',
                color: '#fff',
              }}>PosterLabs</span>
            </div>
            <p style={{ color: 'var(--text-muted)', fontSize: '14px', lineHeight: 1.7, maxWidth: 280, marginBottom: 24 }}>
              AI-powered poster creation for creators, designers, and dreamers. Generate, preview, and print in minutes.
            </p>
            <div style={{ display: 'flex', gap: 12 }}>
              {[Twitter, Instagram, Github].map((Icon, i) => (
                <button key={i} style={{
                  width: 38, height: 38, borderRadius: 10,
                  background: 'var(--card)',
                  border: '1px solid var(--border)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  cursor: 'pointer', color: 'var(--text-muted)',
                  transition: 'all 0.2s',
                }}>
                  <Icon size={16} />
                </button>
              ))}
            </div>
          </div>

          {/* Links */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(4, 1fr)',
            gap: '40px',
          }}>
            {Object.entries(footerLinks).map(([category, links]) => (
              <div key={category}>
                <div style={{
                  fontFamily: 'var(--font-display)',
                  fontWeight: 600,
                  fontSize: '13px',
                  color: 'var(--text-primary)',
                  marginBottom: '16px',
                  textTransform: 'uppercase',
                  letterSpacing: '0.1em',
                }}>
                  {category}
                </div>
                {links.map((link) => (
                  <a key={link} href="#" style={{
                    display: 'block',
                    color: 'var(--text-muted)',
                    textDecoration: 'none',
                    fontSize: '14px',
                    marginBottom: '10px',
                    transition: 'color 0.2s',
                  }}
                  onMouseOver={(e) => (e.currentTarget.style.color = 'var(--text-secondary)')}
                  onMouseOut={(e) => (e.currentTarget.style.color = 'var(--text-muted)')}
                  >
                    {link}
                  </a>
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* Newsletter CTA */}
        <motion.div
          whileInView={{ opacity: 1, y: 0 }}
          initial={{ opacity: 0, y: 20 }}
          viewport={{ once: true }}
          style={{
            background: 'linear-gradient(135deg, rgba(108,92,231,0.15) 0%, rgba(0,209,255,0.08) 100%)',
            border: '1px solid rgba(108,92,231,0.25)',
            borderRadius: 20,
            padding: '32px 40px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 24,
            marginBottom: 40,
          }}
        >
          <div>
            <div style={{
              fontFamily: 'var(--font-display)',
              fontWeight: 700, fontSize: '22px', marginBottom: 6,
            }}>
              Stay in the loop
            </div>
            <p style={{ color: 'var(--text-muted)', fontSize: '14px' }}>
              Get notified about new features, trending posters and exclusive prints.
            </p>
          </div>
          <div style={{ display: 'flex', gap: 12, flexShrink: 0 }}>
            <input
              className="input"
              placeholder="your@email.com"
              style={{ width: 240 }}
            />
            <button className="btn btn-primary">
              Subscribe <ArrowUpRight size={16} />
            </button>
          </div>
        </motion.div>

        {/* Bottom bar */}
        <div className="divider" />
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          paddingTop: '24px',
          flexWrap: 'wrap',
          gap: 12,
        }}>
          <p style={{ color: 'var(--text-muted)', fontSize: '13px' }}>
            © 2024 PosterLabs. All rights reserved. Powered by Gemini AI.
          </p>
          <p style={{ color: 'var(--text-muted)', fontSize: '13px' }}>
            Designed with ♥ for creators.
          </p>
        </div>
      </div>
    </footer>
  )
}
