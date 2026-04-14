import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { useState, useRef } from 'react'
import { Download, ShoppingBag, Heart, Eye } from 'lucide-react'

interface PosterCardProps {
  id: string
  title: string
  style: string
  gradient: string[]
  likes?: number
  price?: number
  size?: string
  delay?: number
  onClick?: () => void
}

export default function PosterCard({
  title,
  style,
  gradient,
  likes = 0,
  price,
  size = 'A4',
  delay = 0,
  onClick,
}: PosterCardProps) {
  const [liked, setLiked] = useState(false)
  const [isHovered, setIsHovered] = useState(false)
  const cardRef = useRef<HTMLDivElement>(null)

  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)

  const rotateX = useSpring(useTransform(mouseY, [-100, 100], [8, -8]), { stiffness: 200, damping: 20 })
  const rotateY = useSpring(useTransform(mouseX, [-100, 100], [-8, 8]), { stiffness: 200, damping: 20 })

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return
    const rect = cardRef.current.getBoundingClientRect()
    const x = e.clientX - rect.left - rect.width / 2
    const y = e.clientY - rect.top - rect.height / 2
    mouseX.set(x)
    mouseY.set(y)
  }

  const handleMouseLeave = () => {
    mouseX.set(0)
    mouseY.set(0)
    setIsHovered(false)
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay, ease: [0.16, 1, 0.3, 1] }}
      ref={cardRef}
      style={{
        perspective: 1000,
        cursor: 'pointer',
      }}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
    >
      <motion.div
        style={{
          rotateX,
          rotateY,
          transformStyle: 'preserve-3d',
          borderRadius: 20,
          overflow: 'hidden',
          background: 'var(--card)',
          border: '1px solid rgba(255,255,255,0.06)',
          boxShadow: isHovered
            ? '0 30px 60px rgba(0,0,0,0.6), 0 0 0 1px rgba(255,255,255,0.1)'
            : '0 8px 32px rgba(0,0,0,0.4)',
          transition: 'box-shadow 0.4s, border-color 0.4s',
        }}
      >
        {/* Poster Artwork */}
        <div style={{ position: 'relative', aspectRatio: '3/4', overflow: 'hidden' }}>
          {/* Generated Gradient Art */}
          <div style={{
            position: 'absolute',
            inset: 0,
            background: `linear-gradient(135deg, ${gradient[0]} 0%, ${gradient[1]} 50%, ${gradient[2] || gradient[1]} 100%)`,
          }} />

          {/* Shimmer overlay on hover */}
          <motion.div
            animate={{ opacity: isHovered ? 1 : 0, x: isHovered ? '100%' : '-100%' }}
            transition={{ duration: 0.6 }}
            style={{
              position: 'absolute',
              inset: 0,
              background: 'linear-gradient(105deg, transparent 40%, rgba(255,255,255,0.08) 50%, transparent 60%)',
              pointerEvents: 'none',
            }}
          />

          {/* Inner content */}
          <div style={{
            position: 'absolute',
            inset: 0,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '24px',
          }}>
            <div style={{
              fontFamily: 'var(--font-display)',
              fontSize: '18px',
              fontWeight: 700,
              color: 'rgba(255,255,255,0.9)',
              textAlign: 'center',
              lineHeight: 1.3,
              textShadow: '0 2px 20px rgba(0,0,0,0.5)',
            }}>
              {title}
            </div>
          </div>

          {/* Size badge */}
          <div style={{
            position: 'absolute',
            top: 12,
            left: 12,
            background: 'rgba(0,0,0,0.5)',
            backdropFilter: 'blur(10px)',
            padding: '4px 10px',
            borderRadius: '100px',
            fontSize: '11px',
            color: 'rgba(255,255,255,0.7)',
            fontWeight: 600,
            border: '1px solid rgba(255,255,255,0.1)',
          }}>
            {size}
          </div>

          {/* Heart */}
          <button
            onClick={(e) => { e.stopPropagation(); setLiked(!liked) }}
            style={{
              position: 'absolute',
              top: 12,
              right: 12,
              background: 'rgba(0,0,0,0.5)',
              backdropFilter: 'blur(10px)',
              border: '1px solid rgba(255,255,255,0.1)',
              borderRadius: '50%',
              width: 36,
              height: 36,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              transition: 'all 0.2s',
            }}
          >
            <Heart
              size={16}
              fill={liked ? '#FF4D8D' : 'none'}
              color={liked ? '#FF4D8D' : 'rgba(255,255,255,0.7)'}
            />
          </button>

          {/* Hover overlay with actions */}
          <motion.div
            animate={{ opacity: isHovered ? 1 : 0, y: isHovered ? 0 : 20 }}
            transition={{ duration: 0.3 }}
            style={{
              position: 'absolute',
              bottom: 0,
              left: 0,
              right: 0,
              padding: '16px',
              background: 'linear-gradient(transparent, rgba(0,0,0,0.85))',
              display: 'flex',
              gap: '8px',
            }}
          >
            <button className="btn btn-primary btn-sm" style={{ flex: 1, justifyContent: 'center', position: 'relative', zIndex: 1 }}>
              <ShoppingBag size={13} />
              Buy
            </button>
            <button className="btn btn-secondary btn-sm" style={{ justifyContent: 'center', position: 'relative', zIndex: 1 }}>
              <Download size={13} />
            </button>
            <button className="btn btn-secondary btn-sm" style={{ justifyContent: 'center', position: 'relative', zIndex: 1 }}>
              <Eye size={13} />
            </button>
          </motion.div>
        </div>

        {/* Card Footer */}
        <div style={{
          padding: '16px 18px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}>
          <div>
            <div style={{
              fontFamily: 'var(--font-display)',
              fontWeight: 600,
              fontSize: '14px',
              color: 'var(--text-primary)',
              marginBottom: '2px',
            }}>
              {style}
            </div>
            <div style={{ fontSize: '12px', color: 'var(--text-muted)' }}>
              <Heart size={10} style={{ display: 'inline', marginRight: 4 }} />
              {liked ? likes + 1 : likes} likes
            </div>
          </div>
          {price && (
            <div style={{
              fontFamily: 'var(--font-display)',
              fontWeight: 700,
              fontSize: '16px',
              background: 'linear-gradient(135deg, #6C5CE7, #00D1FF)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            }}>
              ₹{price}
            </div>
          )}
        </div>
      </motion.div>
    </motion.div>
  )
}
