import { useState } from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { CheckCircle2, Tag, Truck, Shield } from 'lucide-react'
import toast from 'react-hot-toast'

const SIZES = [
  { id: 'a5', label: 'A5', price: 199 },
  { id: 'a4', label: 'A4', price: 299 },
  { id: 'a3', label: 'A3', price: 449 },
  { id: 'a2', label: 'A2', price: 699 },
  { id: 'square', label: 'Square', price: 349 },
]

const FRAMES = [
  { id: 'none', label: 'No Frame', price: 0 },
  { id: 'black', label: 'Matte Black', price: 299 },
  { id: 'white', label: 'White Wood', price: 349 },
  { id: 'oak', label: 'Oak Wood', price: 449 },
  { id: 'gold', label: 'Gold Metal', price: 599 },
]

const PAPER = [
  { id: 'standard', label: 'Standard Gloss', desc: '200 gsm', price: 0 },
  { id: 'matte', label: 'Premium Matte', desc: '300 gsm', price: 99 },
  { id: 'museum', label: 'Museum Archival', desc: '400 gsm, archival', price: 299 },
  { id: 'canvas', label: 'Canvas Print', desc: 'Stretched canvas', price: 499 },
]

export default function CheckoutPage() {
  const [selectedSize, setSelectedSize] = useState(SIZES[1])
  const [selectedFrame, setSelectedFrame] = useState(FRAMES[0])
  const [selectedPaper, setSelectedPaper] = useState(PAPER[0])
  const [qty, setQty] = useState(1)
  const [step, setStep] = useState<'options' | 'address' | 'payment' | 'success'>('options')
  const [name, setName] = useState('')
  const [address, setAddress] = useState('')
  const [city, setCity] = useState('')
  const [pincode, setPincode] = useState('')

  const subtotal = (selectedSize.price + selectedFrame.price + selectedPaper.price) * qty
  const shipping = subtotal > 999 ? 0 : 99
  const total = subtotal + shipping

  const handleOrder = () => {
    toast.success('🎉 Order placed successfully!')
    setStep('success')
  }

  if (step === 'success') {
    return (
      <div style={{ minHeight: '100vh', background: 'var(--bg)', paddingTop: 72, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 200 }}
          style={{ textAlign: 'center', padding: '60px 40px', maxWidth: 480 }}
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: 'spring', stiffness: 260 }}
            style={{
              width: 88, height: 88, borderRadius: '50%',
              background: 'linear-gradient(135deg, #6C5CE7, #00D1FF)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              margin: '0 auto 28px',
              boxShadow: '0 20px 60px rgba(108,92,231,0.4)',
            }}
          >
            <CheckCircle2 size={44} color="#fff" />
          </motion.div>
          <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: '36px', marginBottom: 16 }}>
            Order Placed! 🎉
          </h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '16px', lineHeight: 1.7, marginBottom: 32 }}>
            Your museum-quality print is being prepared. Estimated delivery: <strong>3-5 business days</strong>.
          </p>
          <div style={{
            background: 'var(--card)', borderRadius: 16,
            border: '1px solid var(--border)', padding: '20px',
            display: 'flex', justifyContent: 'space-between', marginBottom: 32,
          }}>
            <div style={{ textAlign: 'left' }}>
              <div style={{ fontSize: '12px', color: 'var(--text-muted)', marginBottom: 4 }}>Order Total</div>
              <div style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: '24px' }}>₹{total}</div>
            </div>
            <div style={{ textAlign: 'right' }}>
              <div style={{ fontSize: '12px', color: 'var(--text-muted)', marginBottom: 4 }}>Tracking ID</div>
              <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '16px', color: 'var(--purple-light)' }}>
                PL-{Math.random().toString(36).substring(2, 8).toUpperCase()}
              </div>
            </div>
          </div>
          <div style={{ display: 'flex', gap: 12 }}>
            <Link to="/dashboard" className="btn btn-primary" style={{ flex: 1, justifyContent: 'center', textDecoration: 'none', position: 'relative', zIndex: 1 }}>
              View Dashboard
            </Link>
            <Link to="/generate" className="btn btn-secondary" style={{ flex: 1, justifyContent: 'center', textDecoration: 'none' }}>
              Create More
            </Link>
          </div>
        </motion.div>
      </div>
    )
  }

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg)', paddingTop: 72 }}>
      <div className="container" style={{ paddingTop: 48, paddingBottom: 80 }}>
        <div style={{ marginBottom: 40 }}>
          <h1 style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: '36px', marginBottom: 8 }}>
            Order Your Print
          </h1>
          <p style={{ color: 'var(--text-secondary)' }}>
            Museum-quality prints, delivered to your door
          </p>
        </div>

        {/* Progress steps */}
        <div style={{ display: 'flex', gap: 0, marginBottom: 48, maxWidth: 480 }}>
          {['Options', 'Address', 'Payment'].map((s, i) => {
            const stepId = ['options', 'address', 'payment'][i] as typeof step
            const isActive = step === stepId
            const isDone = ['options', 'address', 'payment'].indexOf(step) > i
            return (
              <div key={s} style={{ display: 'flex', alignItems: 'center', flex: 1 }}>
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6 }}>
                  <div style={{
                    width: 32, height: 32, borderRadius: '50%',
                    background: isDone ? 'var(--purple)' : isActive ? 'linear-gradient(135deg, #6C5CE7, #00D1FF)' : 'var(--card)',
                    border: `2px solid ${isActive || isDone ? 'var(--purple)' : 'var(--border)'}`,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: '13px', fontWeight: 700, color: isActive || isDone ? '#fff' : 'var(--text-muted)',
                    transition: 'all 0.3s',
                  }}>
                    {isDone ? <CheckCircle2 size={16} /> : i + 1}
                  </div>
                  <span style={{ fontSize: '11px', color: isActive ? 'var(--text-primary)' : 'var(--text-muted)', whiteSpace: 'nowrap' }}>
                    {s}
                  </span>
                </div>
                {i < 2 && <div style={{ flex: 1, height: 2, background: isDone ? 'var(--purple)' : 'var(--border)', margin: '0 8px', marginBottom: 20, transition: 'background 0.4s' }} />}
              </div>
            )
          })}
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 360px', gap: 32, alignItems: 'start' }}>
          {/* Left: Options */}
          <div>
            {step === 'options' && (
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>

                {/* Poster Size */}
                <div style={{ background: 'var(--card)', borderRadius: 20, border: '1px solid var(--border)', padding: '28px', marginBottom: 20 }}>
                  <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '18px', marginBottom: 20 }}>Poster Size</h3>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5,1fr)', gap: 10 }}>
                    {SIZES.map((sz) => (
                      <button key={sz.id} onClick={() => setSelectedSize(sz)} style={{
                        background: selectedSize.id === sz.id ? 'rgba(108,92,231,0.2)' : 'var(--surface)',
                        border: `1px solid ${selectedSize.id === sz.id ? 'rgba(108,92,231,0.5)' : 'var(--border)'}`,
                        borderRadius: 12, padding: '16px 8px', cursor: 'pointer',
                        textAlign: 'center', transition: 'all 0.2s',
                      }}>
                        <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '16px', color: selectedSize.id === sz.id ? 'var(--purple-light)' : 'var(--text-primary)', marginBottom: 4 }}>
                          {sz.label}
                        </div>
                        <div style={{ fontSize: '12px', color: 'var(--text-muted)' }}>₹{sz.price}</div>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Frame */}
                <div style={{ background: 'var(--card)', borderRadius: 20, border: '1px solid var(--border)', padding: '28px', marginBottom: 20 }}>
                  <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '18px', marginBottom: 20 }}>Frame Style</h3>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                    {FRAMES.map((f) => (
                      <button key={f.id} onClick={() => setSelectedFrame(f)} style={{
                        background: selectedFrame.id === f.id ? 'rgba(108,92,231,0.12)' : 'var(--surface)',
                        border: `1px solid ${selectedFrame.id === f.id ? 'rgba(108,92,231,0.4)' : 'var(--border)'}`,
                        borderRadius: 12, padding: '14px 18px', cursor: 'pointer', transition: 'all 0.2s',
                        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                      }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                          {selectedFrame.id === f.id ? (
                            <CheckCircle2 size={18} color="var(--purple-light)" />
                          ) : (
                            <div style={{ width: 18, height: 18, borderRadius: '50%', border: '1px solid var(--border)' }} />
                          )}
                          <span style={{ fontSize: '14px', fontWeight: 500, color: selectedFrame.id === f.id ? 'var(--purple-light)' : 'var(--text-secondary)' }}>
                            {f.label}
                          </span>
                        </div>
                        <span style={{ fontSize: '14px', color: f.price === 0 ? 'var(--text-muted)' : 'var(--text-primary)', fontWeight: 600 }}>
                          {f.price === 0 ? 'Free' : `+₹${f.price}`}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Paper */}
                <div style={{ background: 'var(--card)', borderRadius: 20, border: '1px solid var(--border)', padding: '28px', marginBottom: 28 }}>
                  <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '18px', marginBottom: 20 }}>Paper Quality</h3>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
                    {PAPER.map((p) => (
                      <button key={p.id} onClick={() => setSelectedPaper(p)} style={{
                        background: selectedPaper.id === p.id ? 'rgba(108,92,231,0.12)' : 'var(--surface)',
                        border: `1px solid ${selectedPaper.id === p.id ? 'rgba(108,92,231,0.4)' : 'var(--border)'}`,
                        borderRadius: 12, padding: '16px', cursor: 'pointer', textAlign: 'left', transition: 'all 0.2s',
                      }}>
                        <div style={{ fontWeight: 600, fontSize: '13px', color: selectedPaper.id === p.id ? 'var(--purple-light)' : 'var(--text-primary)', marginBottom: 4 }}>
                          {p.label}
                        </div>
                        <div style={{ fontSize: '11px', color: 'var(--text-muted)', marginBottom: 4 }}>{p.desc}</div>
                        <div style={{ fontSize: '13px', fontWeight: 700, color: p.price === 0 ? 'var(--text-muted)' : 'var(--text-primary)' }}>
                          {p.price === 0 ? 'Included' : `+₹${p.price}`}
                        </div>
                      </button>
                    ))}
                  </div>
                </div>

                <button className="btn btn-primary btn-lg" onClick={() => setStep('address')} style={{ width: '100%', justifyContent: 'center', position: 'relative', zIndex: 1 }}>
                  Continue to Address →
                </button>
              </motion.div>
            )}

            {step === 'address' && (
              <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
                <div style={{ background: 'var(--card)', borderRadius: 20, border: '1px solid var(--border)', padding: '28px', marginBottom: 20 }}>
                  <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '18px', marginBottom: 24 }}>Delivery Address</h3>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                    <div>
                      <label style={{ fontSize: '12px', color: 'var(--text-muted)', display: 'block', marginBottom: 6 }}>Full Name</label>
                      <input className="input" placeholder="Priya Mehta" value={name} onChange={(e) => setName(e.target.value)} />
                    </div>
                    <div>
                      <label style={{ fontSize: '12px', color: 'var(--text-muted)', display: 'block', marginBottom: 6 }}>Address</label>
                      <input className="input" placeholder="123, MG Road, Apt 4B" value={address} onChange={(e) => setAddress(e.target.value)} />
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                      <div>
                        <label style={{ fontSize: '12px', color: 'var(--text-muted)', display: 'block', marginBottom: 6 }}>City</label>
                        <input className="input" placeholder="Bangalore" value={city} onChange={(e) => setCity(e.target.value)} />
                      </div>
                      <div>
                        <label style={{ fontSize: '12px', color: 'var(--text-muted)', display: 'block', marginBottom: 6 }}>PIN Code</label>
                        <input className="input" placeholder="560001" value={pincode} onChange={(e) => setPincode(e.target.value)} />
                      </div>
                    </div>
                  </div>
                </div>
                <div style={{ display: 'flex', gap: 12 }}>
                  <button onClick={() => setStep('options')} className="btn btn-secondary" style={{ flex: 0 }}>← Back</button>
                  <button onClick={() => setStep('payment')} className="btn btn-primary" style={{ flex: 1, justifyContent: 'center', position: 'relative', zIndex: 1 }}>
                    Continue to Payment →
                  </button>
                </div>
              </motion.div>
            )}

            {step === 'payment' && (
              <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
                <div style={{ background: 'var(--card)', borderRadius: 20, border: '1px solid var(--border)', padding: '28px', marginBottom: 20 }}>
                  <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '18px', marginBottom: 24 }}>Payment</h3>
                  <div style={{ display: 'flex', gap: 10, marginBottom: 20 }}>
                    {['UPI', 'Card', 'Netbanking', 'Wallet'].map((m) => (
                      <button key={m} className="tag-btn active" style={{ fontSize: 13 }}>{m}</button>
                    ))}
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                    <input className="input" placeholder="UPI ID (e.g. phonpe@ybl)" />
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                      <input className="input" placeholder="Card Number" />
                      <input className="input" placeholder="CVV" />
                    </div>
                  </div>
                </div>
                <div style={{ display: 'flex', gap: 12 }}>
                  <button onClick={() => setStep('address')} className="btn btn-secondary">← Back</button>
                  <button onClick={handleOrder} className="btn btn-primary btn-lg" style={{ flex: 1, justifyContent: 'center', position: 'relative', zIndex: 1 }}>
                    Pay ₹{total} & Order
                  </button>
                </div>
              </motion.div>
            )}
          </div>

          {/* Right: Order Summary */}
          <div style={{ position: 'sticky', top: 100 }}>
            <div style={{ background: 'var(--card)', borderRadius: 20, border: '1px solid var(--border)', padding: '28px' }}>
              <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '17px', marginBottom: 24 }}>Order Summary</h3>

              {/* Poster thumbnail */}
              <div style={{
                height: 160, borderRadius: 12, marginBottom: 20,
                background: 'linear-gradient(135deg, #6C5CE7, #00D1FF)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontFamily: 'var(--font-display)', fontWeight: 700, color: 'rgba(255,255,255,0.9)',
              }}>
                Cosmic Dream
              </div>

              {[
                { label: `${selectedSize.label} Print`, val: `₹${selectedSize.price}` },
                { label: selectedFrame.label, val: selectedFrame.price === 0 ? 'Free' : `₹${selectedFrame.price}` },
                { label: selectedPaper.label, val: selectedPaper.price === 0 ? 'Included' : `₹${selectedPaper.price}` },
                { label: `Qty: ${qty}`, val: '' },
                { label: 'Shipping', val: shipping === 0 ? 'Free' : `₹${shipping}` },
              ].map(({ label, val }) => (
                <div key={label} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 12 }}>
                  <span style={{ fontSize: '13px', color: 'var(--text-muted)' }}>{label}</span>
                  <span style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>{val}</span>
                </div>
              ))}

              <div className="divider" style={{ margin: '16px 0' }} />
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '17px' }}>Total</span>
                <motion.span
                  key={total}
                  initial={{ scale: 1.2, color: '#6C5CE7' }}
                  animate={{ scale: 1, color: '#FFFFFF' }}
                  style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: '22px' }}
                >
                  ₹{total}
                </motion.span>
              </div>

              <div style={{ marginTop: 20, display: 'flex', flexDirection: 'column', gap: 8 }}>
                {[
                  { icon: Truck, text: 'Free delivery above ₹999' },
                  { icon: Shield, text: '100% secure checkout' },
                  { icon: Tag, text: '30-day return policy' },
                ].map(({ icon: Icon, text }) => (
                  <div key={text} style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                    <Icon size={14} color="var(--text-muted)" />
                    <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>{text}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
