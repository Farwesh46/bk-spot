import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import './Hero.css'

const words = ['Artistic', 'Minimal', 'Expressive', 'Timeless']

function AnimatedWord() {
  const ref = useRef(null)
  const idx = useRef(0)

  useEffect(() => {
    if (!ref.current) return

    const el = ref.current
    el.textContent = words[0]

    const interval = setInterval(() => {
      el.style.opacity = '0'
      el.style.transform = 'translateY(12px)'
      setTimeout(() => {
        idx.current = (idx.current + 1) % words.length
        el.textContent = words[idx.current]
        el.style.opacity = '1'
        el.style.transform = 'translateY(0)'
      }, 400)
    }, 2400)

    return () => clearInterval(interval)
  }, [])

  return (
    <span
      ref={ref}
      className="hero__animated-word"
      style={{ transition: 'opacity 0.4s ease, transform 0.4s ease', display: 'inline-block' }}
    />
  )
}

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
}

const itemVariants = {
  hidden: { opacity: 0, y: 32 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } },
}

export default function Hero() {
  return (
    <section id="hero" className="hero">
      {/* Background decoration */}
      <div className="hero__bg-gradient" aria-hidden="true" />
      <div className="hero__bg-circle hero__bg-circle--1" aria-hidden="true" />
      <div className="hero__bg-circle hero__bg-circle--2" aria-hidden="true" />

      {/* Vertical line */}
      <motion.div
        className="hero__line"
        initial={{ scaleY: 0 }}
        animate={{ scaleY: 1 }}
        transition={{ duration: 1.2, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
      />

      <div className="container">
        <motion.div
          className="hero__content"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {/* Label */}
          <motion.p className="section-label" variants={itemVariants}>
            Every Stroke Tells a Story
          </motion.p>

          {/* Heading */}
          <motion.h1 className="hero__title" variants={itemVariants}>
            Where art becomes<br />
            <span className="hero__title-brand">Bk<span className="hero__title-accent">'</span>spot</span>
          </motion.h1>

          {/* Animated descriptor */}
          <motion.p className="hero__descriptor" variants={itemVariants}>
            <AnimatedWord /> · Original · Handcrafted
          </motion.p>

          {/* Sub */}
          <motion.p className="hero__sub" variants={itemVariants}>
            Curated artistry by <strong>Keerthi Babu</strong> — digital creations, Lippan art,
            e-invitations & custom designs tailored to your vision.
          </motion.p>

          {/* CTAs */}
          <motion.div className="hero__ctas" variants={itemVariants}>
            <a href="#gallery" className="btn btn-primary">
              Explore Artwork
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M5 12h14M12 5l7 7-7 7"/>
              </svg>
            </a>
            <a href="#contact" className="btn btn-ghost">
              Get in Touch
            </a>
          </motion.div>

          {/* Stats */}
          <motion.div className="hero__stats" variants={itemVariants}>
            {[
              { num: '300+', label: 'Artworks' },
              { num: '5+', label: 'Art Styles' },
              { num: '100%', label: 'Custom' },
            ].map((s) => (
              <div key={s.label} className="hero__stat">
                <span className="hero__stat-num">{s.num}</span>
                <span className="hero__stat-label">{s.label}</span>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="hero__scroll-hint"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6, duration: 0.8 }}
      >
        <div className="hero__scroll-line" />
        <span>Scroll</span>
      </motion.div>
    </section>
  )
}
