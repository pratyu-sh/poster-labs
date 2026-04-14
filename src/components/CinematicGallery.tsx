import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'

const CINEMATIC_POSTERS = [
  { id: 1, title: 'No Risk No Story', category: 'Typography', img: 'https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=800&q=80', yOffset: 0, delay: 0 },
  { id: 2, title: 'Art Deconstructed', category: 'Modern Art', img: 'https://images.unsplash.com/photo-1550684848-fac1c5b4e853?w=800&q=80', yOffset: 80, delay: 0.1 },
  { id: 3, title: 'Create Create Create', category: 'Motivation', img: 'https://images.unsplash.com/photo-1593640408182-31c70c8268f5?w=800&q=80', yOffset: 40, delay: 0.2 },
  { id: 4, title: 'Art Deconstructed', category: 'Typography', img: 'https://images.unsplash.com/photo-1550684848-fac1c5b4e853?w=800&q=80', yOffset: 0, delay: 0.1 },
  { id: 5, title: 'Create Create Create', category: 'Modern Art', img: 'https://images.unsplash.com/photo-1593640408182-31c70c8268f5?w=800&q=80', yOffset: 120, delay: 0.2 },
  { id: 6, title: 'No Risk No Story', category: 'Design', img: 'https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=800&q=80', yOffset: 60, delay: 0.3 },
  { id: 7, title: 'Create Create Create', category: 'Typography', img: 'https://images.unsplash.com/photo-1593640408182-31c70c8268f5?w=800&q=80', yOffset: 0, delay: 0.2 },
  { id: 8, title: 'No Risk No Story', category: 'Modern Art', img: 'https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=800&q=80', yOffset: 80, delay: 0.3 },
  { id: 9, title: 'Art Deconstructed', category: 'Design', img: 'https://images.unsplash.com/photo-1550684848-fac1c5b4e853?w=800&q=80', yOffset: 40, delay: 0.4 },
]

export default function CinematicGallery() {
  const containerRef = useRef<HTMLDivElement>(null)
  
  // Overall scroll progress for the section
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start']
  })

  return (
    <section ref={containerRef} style={{ background: '#000000', padding: '160px 0', overflow: 'hidden' }}>
      <div className="container" style={{ maxWidth: 1280 }}>
        
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: 100 }}>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-10%' }}
            style={{ 
              fontFamily: 'Satoshi, var(--font-ui)', fontSize: 13, 
              color: 'var(--green)', letterSpacing: '0.15em', 
              textTransform: 'uppercase', marginBottom: 20,
              fontWeight: 600
            }}
          >
            Curated Collection
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-10%' }}
            transition={{ delay: 0.1, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            style={{ 
              fontFamily: 'Satoshi, var(--font-display)', 
              fontWeight: 500, fontSize: 'clamp(40px, 6vw, 72px)', 
              letterSpacing: '-0.04em', lineHeight: 1.1, color: '#fff',
              maxWidth: 800, margin: '0 auto'
            }}
          >
            Artworks that define spaces.
          </motion.h2>
        </div>

        {/* Gallery Grid */}
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', 
          gap: '40px 30px',
          padding: '0 20px'
        }}>
          {CINEMATIC_POSTERS.map((poster, i) => {
            // Create a staggered parallax effect for each column/item
            const yMove = useTransform(scrollYProgress, [0, 1], [150 + poster.yOffset, -150 - poster.yOffset])
            
            return (
              <motion.div
                key={poster.id}
                style={{ 
                  y: yMove,
                  marginTop: poster.yOffset, // Static stagger layout
                  position: 'relative'
                }}
                initial={{ opacity: 0, y: 100, scale: 0.9, filter: 'blur(10px)' }}
                whileInView={{ opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }}
                viewport={{ once: true, margin: '-10%' }}
                transition={{ 
                  duration: 1.2, 
                  delay: poster.delay, 
                  ease: [0.16, 1, 0.3, 1] 
                }}
              >
                {/* Image Container with Hover Effects */}
                <motion.div
                  whileHover="hover"
                  style={{
                    position: 'relative',
                    aspectRatio: '3/4',
                    borderRadius: 16,
                    overflow: 'hidden',
                    background: '#111',
                    border: '1px solid rgba(255,255,255,0.05)',
                    boxShadow: '0 20px 40px rgba(0,0,0,0.4), 0 0 40px rgba(181,255,71,0.03)',
                    transformStyle: 'preserve-3d',
                  }}
                >
                  <motion.img 
                    src={poster.img} 
                    alt={poster.title}
                    variants={{
                      hover: { scale: 1.05 }
                    }}
                    transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                    style={{ 
                      width: '100%', height: '100%', 
                      objectFit: 'cover',
                      display: 'block'
                    }}
                  />
                  
                  {/* Subtle Glow & Overlay on Hover */}
                  <motion.div 
                    variants={{
                      hover: { opacity: 1 }
                    }}
                    initial={{ opacity: 0 }}
                    transition={{ duration: 0.4 }}
                    style={{
                      position: 'absolute', inset: 0,
                      background: 'radial-gradient(circle at 50% 0%, rgba(255,255,255,0.1) 0%, transparent 60%)',
                      pointerEvents: 'none'
                    }}
                  />
                  
                  {/* Sweep Light Effect */}
                  <motion.div
                    variants={{
                      hover: { left: '150%', transition: { duration: 0.8, ease: "easeInOut" } }
                    }}
                    initial={{ left: '-100%' }}
                    style={{
                      position: 'absolute', top: 0, bottom: 0, width: '40%',
                      background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.1), transparent)',
                      transform: 'skewX(-20deg)',
                      pointerEvents: 'none'
                    }}
                  />
                </motion.div>

                {/* Meta details */}
                <motion.div 
                  style={{ marginTop: 24, paddingLeft: 8 }}
                >
                  <h3 style={{ 
                    fontFamily: 'Satoshi, var(--font-display)', 
                    fontWeight: 500, fontSize: 20, color: '#fff',
                    marginBottom: 6, letterSpacing: '-0.01em'
                  }}>
                    {poster.title}
                  </h3>
                  <p style={{ 
                    fontFamily: 'var(--font-ui)', fontSize: 13, 
                    color: 'rgba(255,255,255,0.4)',
                    textTransform: 'uppercase', letterSpacing: '0.05em'
                  }}>
                    {poster.category}
                  </p>
                </motion.div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
