import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Link } from 'react-router-dom'
import {
  LayoutGrid, Download, ShoppingBag, Heart, Settings,
  Plus, Package, Sparkles
} from 'lucide-react'
import PosterCard from '../components/PosterCard'

type Tab = 'posters' | 'downloads' | 'orders' | 'collections' | 'settings'

const MY_POSTERS = [
  { id: 'p1', title: 'Cosmic Dream', style: 'Cyberpunk', gradient: ['#6C5CE7', '#00D1FF', '#A855F7'], likes: 42, price: 299, size: 'A4' },
  { id: 'p2', title: 'Cherry Blossom', style: 'Japanese Art', gradient: ['#FF4D8D', '#F43F5E', '#FB923C'], likes: 18, size: 'A3' },
  { id: 'p3', title: 'Golden Hour', style: 'Warm Tones', gradient: ['#E7C873', '#F59E0B', '#FF4D8D'], likes: 74, price: 249, size: 'Square' },
  { id: 'p4', title: 'Deep Space', style: 'Cosmic', gradient: ['#0A0A0A', '#6C5CE7', '#00D1FF'], likes: 11, price: 399, size: 'A2' },
]

const RECENT_ORDERS = [
  { id: 'ORD-001', title: 'Cosmic Dream', size: 'A4', frame: 'Matte Black', status: 'Delivered', date: '8 Mar 2024', amount: 599 },
  { id: 'ORD-002', title: 'Cherry Blossom', size: 'A3', frame: 'Oak Wood', status: 'In Transit', date: '10 Mar 2024', amount: 898 },
  { id: 'ORD-003', title: 'Golden Hour', size: 'Square', frame: 'No Frame', status: 'Processing', date: '12 Mar 2024', amount: 349 },
]

const COLLECTIONS = [
  { name: 'Cyberpunk City', count: 8, gradient: ['#6C5CE7', '#00D1FF'] },
  { name: 'Nature & Botanicals', count: 5, gradient: ['#10B981', '#059669'] },
  { name: 'Abstract Series', count: 12, gradient: ['#FF4D8D', '#F43F5E'] },
  { name: 'Minimalist Favorites', count: 3, gradient: ['#E7C873', '#F59E0B'] },
]

const STATUS_COLORS: Record<string, string> = {
  'Delivered': '#10B981',
  'In Transit': '#00D1FF',
  'Processing': '#E7C873',
}

export default function DashboardPage() {
  const [activeTab, setActiveTab] = useState<Tab>('posters')

  const tabs: { id: Tab; label: string; icon: React.ElementType }[] = [
    { id: 'posters', label: 'My Posters', icon: LayoutGrid },
    { id: 'downloads', label: 'Downloads', icon: Download },
    { id: 'orders', label: 'Orders', icon: ShoppingBag },
    { id: 'collections', label: 'Collections', icon: Heart },
    { id: 'settings', label: 'Settings', icon: Settings },
  ]

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg)', paddingTop: 72 }}>
      <div style={{ display: 'grid', gridTemplateColumns: '240px 1fr', minHeight: 'calc(100vh - 72px)' }}>
        {/* Sidebar */}
        <div style={{
          background: 'rgba(255,255,255,0.01)',
          borderRight: '1px solid var(--border)',
          padding: '40px 0',
          display: 'flex', flexDirection: 'column',
        }}>
          {/* User card */}
          <div style={{ padding: '0 24px 32px', borderBottom: '1px solid var(--border)', marginBottom: 24 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
              <div style={{
                width: 56, height: 56, borderRadius: '50%',
                background: 'linear-gradient(135deg, #fff, #a0a0a0)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: '24px', color: '#000',
              }}>
                P
              </div>
              <div>
                <div style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: '16px', color: '#fff', letterSpacing: '-0.01em' }}>Priya M.</div>
                <div style={{ fontSize: '13px', color: 'var(--text-muted)', fontFamily: 'var(--font-ui)' }}>Pro Creator</div>
              </div>
            </div>
            <div style={{
              marginTop: 24, background: 'rgba(255,255,255,0.03)',
              border: '1px solid rgba(255,255,255,0.05)', borderRadius: 16,
              padding: '16px', display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 8,
            }}>
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: '20px', color: '#fff' }}>24</div>
                <div style={{ fontSize: '11px', color: 'var(--text-muted)', fontFamily: 'var(--font-ui)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Posters</div>
              </div>
              <div style={{ textAlign: 'center', borderLeft: '1px solid rgba(255,255,255,0.05)', borderRight: '1px solid rgba(255,255,255,0.05)' }}>
                <div style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: '20px', color: '#fff' }}>6</div>
                <div style={{ fontSize: '11px', color: 'var(--text-muted)', fontFamily: 'var(--font-ui)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Orders</div>
              </div>
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: '20px', color: '#fff' }}>145</div>
                <div style={{ fontSize: '11px', color: 'var(--text-muted)', fontFamily: 'var(--font-ui)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Likes</div>
              </div>
            </div>
          </div>

          {/* Nav tabs */}
          <div style={{ padding: '0 16px', flex: 1, display: 'flex', flexDirection: 'column', gap: 4 }}>
            {tabs.map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                onClick={() => setActiveTab(id)}
                style={{
                  width: '100%', display: 'flex', alignItems: 'center', gap: 14,
                  padding: '14px 20px', borderRadius: 12,
                  background: activeTab === id ? 'rgba(255,255,255,0.06)' : 'transparent',
                  border: `1px solid ${activeTab === id ? 'rgba(255,255,255,0.08)' : 'transparent'}`,
                  cursor: 'pointer', transition: 'all 0.2s', textAlign: 'left',
                  color: activeTab === id ? '#fff' : 'var(--text-muted)',
                }}
              >
                <Icon size={18} opacity={activeTab === id ? 1 : 0.7} />
                <span style={{ fontSize: '14px', fontFamily: 'var(--font-ui)', fontWeight: activeTab === id ? 500 : 400 }}>{label}</span>
              </button>
            ))}
          </div>

          <div style={{ padding: '24px 24px 0', borderTop: '1px solid var(--border)' }}>
            <Link to="/generate" style={{
              width: '100%', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 8,
              textDecoration: 'none', background: '#fff', color: '#000', padding: '14px 24px', borderRadius: 100,
              fontFamily: 'var(--font-ui)', fontWeight: 500, fontSize: 14, transition: 'all 0.2s',
            }}
            onMouseEnter={(e) => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = '0 8px 20px rgba(255,255,255,0.2)'; }}
            onMouseLeave={(e) => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = 'none'; }}
            >
              <Plus size={18} /> New Poster
            </Link>
          </div>
        </div>

        {/* Main content */}
        <div style={{ overflow: 'auto', padding: '36px 40px' }}>
          <AnimatePresence mode="wait">
            {activeTab === 'posters' && (
              <motion.div key="posters" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 40, borderBottom: '1px solid var(--border)', paddingBottom: 24 }}>
                  <div>
                    <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: '32px', letterSpacing: '-0.02em', color: '#fff', marginBottom: 6 }}>
                      Gallery
                    </h2>
                    <p style={{ color: 'var(--text-muted)', fontSize: '14px', fontFamily: 'var(--font-ui)' }}>Manage your 24 beautifully generated artworks</p>
                  </div>
                  <div style={{ display: 'flex', gap: 8 }}>
                    {['All', 'A4', 'A3', 'Square'].map((f) => (
                      <button key={f} style={{
                        background: f === 'All' ? '#fff' : 'rgba(255,255,255,0.05)',
                        border: '1px solid',
                        borderColor: f === 'All' ? '#fff' : 'rgba(255,255,255,0.1)',
                        color: f === 'All' ? '#000' : 'rgba(255,255,255,0.7)',
                        borderRadius: 100, padding: '6px 16px',
                        fontFamily: 'var(--font-ui)', fontSize: 13, fontWeight: 500,
                        cursor: 'pointer', transition: 'all 0.2s',
                      }}>
                        {f}
                      </button>
                    ))}
                  </div>
                </div>

                {MY_POSTERS.length > 0 ? (
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(140px, 1fr))', gap: '24px 16px' }}>
                    {MY_POSTERS.map((p, i) => (
                      <PosterCard key={p.id} {...p} delay={i * 0.08} />
                    ))}
                  </div>
                ) : (
                  <div style={{ 
                    textAlign: 'center', padding: '80px 20px', 
                    background: 'rgba(255,255,255,0.02)', borderRadius: 24, 
                    border: '1px dashed rgba(255,255,255,0.1)' 
                  }}>
                    <div style={{ width: 64, height: 64, borderRadius: '50%', background: 'rgba(255,255,255,0.05)', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', marginBottom: 20 }}>
                      <Sparkles size={24} color="var(--green)" />
                    </div>
                    <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 20, color: '#fff', marginBottom: 8 }}>Your canvas is blank</h3>
                    <p style={{ color: 'var(--text-muted)', fontSize: 14, marginBottom: 24 }}>Generate your first masterpiece using AI.</p>
                    <Link to="/generate" className="btn btn-primary">Start Creating</Link>
                  </div>
                )}
              </motion.div>
            )}

            {activeTab === 'downloads' && (
              <motion.div key="downloads" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}>
                <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: '28px', marginBottom: 28 }}>Downloads</h2>
                {MY_POSTERS.slice(0, 2).map((p) => (
                  <div key={p.id} style={{
                    background: 'var(--card)', borderRadius: 16,
                    border: '1px solid var(--border)', padding: '20px',
                    display: 'flex', gap: 20, alignItems: 'center', marginBottom: 16,
                  }}>
                    <div style={{
                      width: 56, aspectRatio: '3/4', borderRadius: 8, flexShrink: 0,
                      background: `linear-gradient(135deg, ${p.gradient.join(',')})`,
                    }} />
                    <div style={{ flex: 1 }}>
                      <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '16px', marginBottom: 4 }}>{p.title}</div>
                      <div style={{ fontSize: '13px', color: 'var(--text-muted)' }}>{p.size} · 4K PNG · 11.2 MB</div>
                    </div>
                    <button className="btn btn-secondary btn-sm">
                      <Download size={14} /> Re-download
                    </button>
                  </div>
                ))}
              </motion.div>
            )}

            {activeTab === 'orders' && (
              <motion.div key="orders" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 40, borderBottom: '1px solid var(--border)', paddingBottom: 24 }}>
                  <div>
                    <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: '32px', letterSpacing: '-0.02em', color: '#fff', marginBottom: 6 }}>
                      Order History
                    </h2>
                    <p style={{ color: 'var(--text-muted)', fontSize: '14px', fontFamily: 'var(--font-ui)' }}>Track and manage your physical prints</p>
                  </div>
                </div>

                {RECENT_ORDERS.length > 0 ? (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                    {RECENT_ORDERS.map((order) => (
                      <div key={order.id} style={{
                        background: 'rgba(255,255,255,0.02)', borderRadius: 20,
                        border: '1px solid var(--border)', padding: '28px 32px',
                        display: 'flex', gap: 24, alignItems: 'center',
                        transition: 'all 0.3s',
                      }}
                      onMouseEnter={(e) => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.15)'; e.currentTarget.style.background = 'rgba(255,255,255,0.04)'; }}
                      onMouseLeave={(e) => { e.currentTarget.style.borderColor = 'var(--border)'; e.currentTarget.style.background = 'rgba(255,255,255,0.02)'; }}
                      >
                        <div style={{ flex: 1 }}>
                          <div style={{ display: 'flex', gap: 12, alignItems: 'center', marginBottom: 12 }}>
                            <span style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: '18px', color: '#fff' }}>{order.id}</span>
                            <span style={{
                              padding: '4px 12px', borderRadius: 100, fontSize: '11px', fontWeight: 600,
                              background: `${STATUS_COLORS[order.status]}15`,
                              color: STATUS_COLORS[order.status],
                              border: `1px solid ${STATUS_COLORS[order.status]}40`,
                              display: 'inline-flex', alignItems: 'center', gap: 6,
                              fontFamily: 'var(--font-ui)', textTransform: 'uppercase', letterSpacing: '0.05em'
                            }}>
                              <Package size={12} /> {order.status}
                            </span>
                          </div>
                          <div style={{ fontSize: '14px', color: 'var(--text-muted)', fontFamily: 'var(--font-ui)' }}>
                            <strong style={{ color: '#fff', fontWeight: 500 }}>{order.title}</strong>{' '}
                            <span style={{ opacity: 0.5 }}>—</span> {order.size} <span style={{ opacity: 0.5 }}>—</span> {order.frame}
                            <div style={{ marginTop: 8, fontSize: '13px', display: 'flex', alignItems: 'center', gap: 8 }}>
                              <span style={{ opacity: 0.5 }}>Placed on</span> {order.date}
                            </div>
                          </div>
                        </div>
                        <div style={{ textAlign: 'right' }}>
                          <div style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: '24px', color: '#fff', marginBottom: 12 }}>
                            ₹{order.amount.toLocaleString()}
                          </div>
                          <button style={{
                            background: 'transparent', border: '1px solid rgba(255,255,255,0.2)',
                            color: '#fff', padding: '8px 20px', borderRadius: 100,
                            fontFamily: 'var(--font-ui)', fontSize: 13, fontWeight: 500,
                            cursor: 'pointer', transition: 'all 0.2s',
                          }}
                          onMouseEnter={(e) => { e.currentTarget.style.background = 'rgba(255,255,255,0.1)'; }}
                          onMouseLeave={(e) => { e.currentTarget.style.background = 'transparent'; }}
                          >
                            Track Order
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div style={{ 
                    textAlign: 'center', padding: '80px 20px', 
                    background: 'rgba(255,255,255,0.02)', borderRadius: 24, 
                    border: '1px dashed rgba(255,255,255,0.1)' 
                  }}>
                    <div style={{ width: 64, height: 64, borderRadius: '50%', background: 'rgba(255,255,255,0.05)', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', marginBottom: 20 }}>
                      <ShoppingBag size={24} color="var(--text-muted)" />
                    </div>
                    <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 20, color: '#fff', marginBottom: 8 }}>No orders yet</h3>
                    <p style={{ color: 'var(--text-muted)', fontSize: 14, marginBottom: 24 }}>You haven't ordered any physical prints.</p>
                    <Link to="/#gallery" className="btn btn-secondary">Explore Gallery</Link>
                  </div>
                )}
              </motion.div>
            )}

            {activeTab === 'collections' && (
              <motion.div key="collections" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 40, borderBottom: '1px solid var(--border)', paddingBottom: 24 }}>
                  <div>
                    <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: '32px', letterSpacing: '-0.02em', color: '#fff', marginBottom: 6 }}>
                      Collections
                    </h2>
                    <p style={{ color: 'var(--text-muted)', fontSize: '14px', fontFamily: 'var(--font-ui)' }}>Organize your artworks efficiently</p>
                  </div>
                  <button style={{
                    background: '#fff', border: 'none', color: '#000', padding: '10px 20px', borderRadius: 100,
                    fontFamily: 'var(--font-ui)', fontSize: 13, fontWeight: 500, cursor: 'pointer', transition: 'all 0.2s',
                    display: 'flex', alignItems: 'center', gap: 8
                  }}>
                    <Plus size={16} /> New Collection
                  </button>
                </div>
                
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))', gap: 16 }}>
                  {COLLECTIONS.map((c, i) => (
                    <motion.div
                      key={c.name}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.1, duration: 0.4 }}
                      style={{
                        background: 'rgba(255,255,255,0.02)', borderRadius: 24, padding: 8,
                        border: '1px solid var(--border)', overflow: 'hidden',
                        cursor: 'pointer', transition: 'all 0.3s',
                      }}
                      onMouseEnter={(e) => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.15)'; e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.boxShadow = '0 12px 32px rgba(0,0,0,0.5)'; }}
                      onMouseLeave={(e) => { e.currentTarget.style.borderColor = 'var(--border)'; e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = 'none'; }}
                    >
                      <div style={{
                        height: 140, borderRadius: 16, marginBottom: 16,
                        background: `linear-gradient(135deg, ${c.gradient[0]}, ${c.gradient[1]})`,
                      }} />
                      <div style={{ padding: '0 12px 12px' }}>
                        <div style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: '18px', color: '#fff', marginBottom: 4 }}>
                          {c.name}
                        </div>
                        <div style={{ fontSize: '14px', color: 'var(--text-muted)', fontFamily: 'var(--font-ui)' }}>{c.count} posters</div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            )}

            {activeTab === 'settings' && (
              <motion.div key="settings" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 40, borderBottom: '1px solid var(--border)', paddingBottom: 24 }}>
                  <div>
                    <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: '32px', letterSpacing: '-0.02em', color: '#fff', marginBottom: 6 }}>
                      Settings
                    </h2>
                    <p style={{ color: 'var(--text-muted)', fontSize: '14px', fontFamily: 'var(--font-ui)' }}>Manage your account preferences</p>
                  </div>
                </div>

                <div style={{ maxWidth: 600 }}>
                  {[
                    { label: 'Profile', fields: ['Display Name', 'Email', 'Bio'] },
                    { label: 'AI Preferences', fields: ['Gemini API Key', 'Default Style', 'Preferred Resolution'] },
                    { label: 'Notifications', fields: ['Email Updates', 'Order Status', 'New Features'] },
                  ].map((section) => (
                    <div key={section.label} style={{
                      background: 'rgba(255,255,255,0.02)', borderRadius: 24,
                      border: '1px solid var(--border)', padding: '32px', marginBottom: 24,
                    }}>
                      <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: '20px', color: '#fff', marginBottom: 24 }}>
                        {section.label}
                      </h3>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
                        {section.fields.map((f) => (
                          <div key={f}>
                            <label style={{ fontSize: '13px', color: 'var(--text-muted)', display: 'block', marginBottom: 8, fontFamily: 'var(--font-ui)', fontWeight: 500 }}>{f}</label>
                            <input 
                              style={{ 
                                width: '100%', background: 'rgba(0,0,0,0.2)', border: '1px solid rgba(255,255,255,0.1)', 
                                padding: '12px 16px', borderRadius: 12, color: '#fff', fontSize: 14, fontFamily: 'var(--font-ui)',
                                transition: 'border-color 0.2s'
                              }} 
                              placeholder={`Enter ${f.toLowerCase()}`} 
                              onFocus={(e) => e.target.style.borderColor = 'rgba(255,255,255,0.3)'}
                              onBlur={(e) => e.target.style.borderColor = 'rgba(255,255,255,0.1)'}
                            />
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                  
                  <button style={{
                    background: '#fff', border: 'none', color: '#000', padding: '14px 32px', borderRadius: 100,
                    fontFamily: 'var(--font-ui)', fontSize: 14, fontWeight: 600, cursor: 'pointer', transition: 'all 0.2s', marginTop: 12
                  }}>
                    Save Changes
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  )
}
