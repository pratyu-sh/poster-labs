import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import { ArrowLeft, Mail, Lock, User, Github, Sparkles } from 'lucide-react'
import { useAuth } from '../contexts/AuthContext'

export default function AuthPage() {
  const [isLogin, setIsLogin] = useState(false)
  const [email, setEmail] = useState('')
  const [name, setName] = useState('')
  const [password, setPassword] = useState('')
  const navigate = useNavigate()
  const location = useLocation()
  const { login, signup } = useAuth()

  const handleAuth = (e: React.FormEvent) => {
    e.preventDefault()
    
    if (isLogin) {
      login(email)
    } else {
      signup(email, name)
    }

    const from = location.state?.from?.pathname || '/dashboard'
    navigate(from, { replace: true })
  }

  return (
    <div style={{
      minHeight: '100vh',
      background: '#050505',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '24px',
      position: 'relative',
      overflow: 'hidden'
    }}>
      {/* Background Glows */}
      <div style={{
        position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)',
        width: '100vw', height: '100vh', pointerEvents: 'none', zIndex: 0
      }}>
        <div style={{
          position: 'absolute', top: '20%', left: '30%', width: '40vw', height: '40vw',
          background: 'radial-gradient(circle, rgba(108,92,231,0.08) 0%, transparent 60%)',
          filter: 'blur(60px)'
        }} />
        <div style={{
          position: 'absolute', bottom: '10%', right: '20%', width: '35vw', height: '35vw',
          background: 'radial-gradient(circle, rgba(0,209,255,0.05) 0%, transparent 70%)',
          filter: 'blur(60px)'
        }} />
      </div>

      <nav style={{ position: 'absolute', top: 32, left: 32, zIndex: 10 }}>
        <Link to="/" style={{
          display: 'flex', alignItems: 'center', gap: 8, color: 'var(--text-muted)',
          textDecoration: 'none', fontFamily: 'var(--font-ui)', fontSize: 14, fontWeight: 500,
          transition: 'color 0.2s'
        }}
        onMouseEnter={(e) => e.currentTarget.style.color = '#fff'}
        onMouseLeave={(e) => e.currentTarget.style.color = 'var(--text-muted)'}>
          <ArrowLeft size={16} /> Back to home
        </Link>
      </nav>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        style={{
          width: '100%', maxWidth: 380,
          background: 'rgba(255,255,255,0.02)',
          border: '1px solid rgba(255,255,255,0.06)',
          borderRadius: 24, padding: '40px 32px',
          backdropFilter: 'blur(20px)',
          position: 'relative', zIndex: 1,
          boxShadow: '0 24px 80px rgba(0,0,0,0.4)',
        }}
      >
        <div style={{ textAlign: 'center', marginBottom: 40 }}>
          <div style={{ 
            display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
            width: 48, height: 48, borderRadius: 12, background: 'rgba(255,255,255,0.05)',
            marginBottom: 20
          }}>
            <Sparkles size={24} color="#fff" />
          </div>
          <h1 style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: '32px', letterSpacing: '-0.02em', color: '#fff', marginBottom: 12 }}>
            {isLogin ? 'Welcome back' : 'Start creating'}
          </h1>
          <p style={{ color: 'var(--text-muted)', fontSize: '15px', fontFamily: 'var(--font-ui)' }}>
            {isLogin ? 'Sign in to access your gallery and orders.' : 'Sign up to generate and print AI artworks.'}
          </p>
        </div>

        <form onSubmit={handleAuth} style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          <AnimatePresence mode="popLayout">
            {!isLogin && (
              <motion.div
                key="name"
                initial={{ opacity: 0, height: 0, scale: 0.95 }}
                animate={{ opacity: 1, height: 'auto', scale: 1 }}
                exit={{ opacity: 0, height: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
              >
                <label style={{ fontSize: '13px', color: 'var(--text-muted)', display: 'block', marginBottom: 8, fontFamily: 'var(--font-ui)', fontWeight: 500 }}>Full Name</label>
                <div style={{ position: 'relative' }}>
                  <User size={18} style={{ position: 'absolute', left: 16, top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                  <input
                    type="text"
                    required={!isLogin}
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    style={{
                      width: '100%', background: 'rgba(0,0,0,0.2)', border: '1px solid rgba(255,255,255,0.1)',
                      padding: '14px 16px 14px 44px', borderRadius: 12, color: '#fff', fontSize: 15, fontFamily: 'var(--font-ui)',
                      transition: 'all 0.2s', outline: 'none'
                    }}
                    placeholder="Enter your name"
                    onFocus={(e) => { e.target.style.borderColor = 'rgba(255,255,255,0.3)'; e.target.style.background = 'rgba(255,255,255,0.03)'; }}
                    onBlur={(e) => { e.target.style.borderColor = 'rgba(255,255,255,0.1)'; e.target.style.background = 'rgba(0,0,0,0.2)'; }}
                  />
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <div>
            <label style={{ fontSize: '13px', color: 'var(--text-muted)', display: 'block', marginBottom: 8, fontFamily: 'var(--font-ui)', fontWeight: 500 }}>Email Address</label>
            <div style={{ position: 'relative' }}>
              <Mail size={18} style={{ position: 'absolute', left: 16, top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                style={{
                  width: '100%', background: 'rgba(0,0,0,0.2)', border: '1px solid rgba(255,255,255,0.1)',
                  padding: '14px 16px 14px 44px', borderRadius: 12, color: '#fff', fontSize: 15, fontFamily: 'var(--font-ui)',
                  transition: 'all 0.2s', outline: 'none'
                }}
                placeholder="you@example.com"
                onFocus={(e) => { e.target.style.borderColor = 'rgba(255,255,255,0.3)'; e.target.style.background = 'rgba(255,255,255,0.03)'; }}
                onBlur={(e) => { e.target.style.borderColor = 'rgba(255,255,255,0.1)'; e.target.style.background = 'rgba(0,0,0,0.2)'; }}
              />
            </div>
          </div>

          <div>
            <label style={{ fontSize: '13px', color: 'var(--text-muted)', display: 'block', marginBottom: 8, fontFamily: 'var(--font-ui)', fontWeight: 500 }}>Password</label>
            <div style={{ position: 'relative' }}>
              <Lock size={18} style={{ position: 'absolute', left: 16, top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                style={{
                  width: '100%', background: 'rgba(0,0,0,0.2)', border: '1px solid rgba(255,255,255,0.1)',
                  padding: '14px 16px 14px 44px', borderRadius: 12, color: '#fff', fontSize: 15, fontFamily: 'var(--font-ui)',
                  transition: 'all 0.2s', outline: 'none'
                }}
                placeholder="••••••••"
                onFocus={(e) => { e.target.style.borderColor = 'rgba(255,255,255,0.3)'; e.target.style.background = 'rgba(255,255,255,0.03)'; }}
                onBlur={(e) => { e.target.style.borderColor = 'rgba(255,255,255,0.1)'; e.target.style.background = 'rgba(0,0,0,0.2)'; }}
              />
            </div>
          </div>

          <button
            type="submit"
            style={{
              width: '100%', background: '#fff', color: '#000', border: 'none',
              padding: '14px', borderRadius: 12, marginTop: 12, cursor: 'pointer',
              fontFamily: 'var(--font-ui)', fontWeight: 600, fontSize: 15, transition: 'all 0.2s'
            }}
            onMouseEnter={(e) => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = '0 8px 24px rgba(255,255,255,0.2)'; }}
            onMouseLeave={(e) => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = 'none'; }}
          >
            {isLogin ? 'Sign In' : 'Create Account'}
          </button>
        </form>

        <div style={{ marginTop: 24, display: 'flex', alignItems: 'center', gap: 16 }}>
          <div style={{ flex: 1, height: 1, background: 'rgba(255,255,255,0.06)' }} />
          <span style={{ fontSize: 12, color: 'var(--text-muted)', fontFamily: 'var(--font-ui)' }}>OR</span>
          <div style={{ flex: 1, height: 1, background: 'rgba(255,255,255,0.06)' }} />
        </div>

        <button
          type="button"
          style={{
            width: '100%', background: 'transparent', color: '#fff', border: '1px solid rgba(255,255,255,0.1)',
            padding: '14px', borderRadius: 12, marginTop: 24, cursor: 'pointer',
            fontFamily: 'var(--font-ui)', fontWeight: 500, fontSize: 15, transition: 'all 0.2s',
            display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 12
          }}
          onMouseEnter={(e) => { e.currentTarget.style.background = 'rgba(255,255,255,0.05)'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.2)'; }}
          onMouseLeave={(e) => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)'; }}
        >
          <Github size={18} /> Continue with Github
        </button>

        <div style={{ marginTop: 32, textAlign: 'center', fontSize: 14, color: 'var(--text-muted)', fontFamily: 'var(--font-ui)' }}>
          {isLogin ? "Don't have an account? " : "Already have an account? "}
          <button
            onClick={() => setIsLogin(!isLogin)}
            style={{
              background: 'none', border: 'none', color: '#fff', cursor: 'pointer',
              fontFamily: 'var(--font-ui)', fontWeight: 500, padding: 0, textDecoration: 'underline',
              textUnderlineOffset: 4
            }}
          >
            {isLogin ? 'Sign up' : 'Sign in'}
          </button>
        </div>
      </motion.div>
    </div>
  )
}
