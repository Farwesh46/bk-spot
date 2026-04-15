import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import './About.css'

const traits = [
  { icon: '✦', title: 'Digital Artistry', desc: 'Imaginative digital illustrations crafted from emotion and vision.' },
  { icon: '◈', title: 'Lippan Art', desc: 'Traditional Lippan mirror craft blended with modern aesthetics.' },
  { icon: '❋', title: 'Custom Designs', desc: 'Every piece is uniquely crafted for your story and style.' },
]

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.15 } },
}

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } },
}

export default function About() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="about" className="about section">
      <div className="container">
        <motion.div
          ref={ref}
          className="about__grid"
          variants={containerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
        >
          {/* Left: Text */}
          <div className="about__text">
            <motion.p className="section-label" variants={fadeUp}>About the Artist</motion.p>
            <div className="divider" />
            <motion.h2 className="section-title about__title" variants={fadeUp}>
              Creating art from<br />
              <em>the heart</em>
            </motion.h2>
            <motion.p className="section-subtitle about__desc" variants={fadeUp}>
              Hi, I'm <strong>Keerthi Babu</strong> — an independent artist
              with a passion for transforming ideas into beautiful, meaningful art. Under the brand
              <strong> Bk'spot</strong>, I create everything from soulful digital illustrations and
              elegant e-invitations to handcrafted Lippan art and custom craft pieces.
            </motion.p>
            <motion.p className="section-subtitle about__desc" variants={fadeUp} style={{ marginTop: 16 }}>
              My mission is simple: to bring your vision to life through art that feels personal,
              polished, and unforgettable. Whether it's a wedding invitation, a custom gift, or a
              digital creation — every piece is made with love and intention.
            </motion.p>
            <motion.div className="about__cta-row" variants={fadeUp}>
              <a href="#gallery" className="btn btn-primary">View My Work</a>
              <a href="#contact" className="btn btn-ghost">Let's Connect</a>
            </motion.div>
          </div>

          {/* Right: Traits + decorative */}
          <div className="about__right">
            <motion.div className="about__card-stack" variants={fadeUp}>
              <div className="about__portrait-card">
                <div className="about__portrait-inner">
                  <div className="about__portrait-initials">KB</div>
                  <p className="about__portrait-name">Keerthi Babu</p>
                  <p className="about__portrait-brand">Bk'spot</p>
                  <div className="about__portrait-divider" />
                  <p className="about__portrait-location">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z"/>
                      <circle cx="12" cy="9" r="2.5"/>
                    </svg>
                    Tamil Nadu, India
                  </p>
                </div>
                <div className="about__portrait-badge">Available for commissions</div>
              </div>
            </motion.div>

            <div className="about__traits">
              {traits.map((t, i) => (
                <motion.div
                  key={t.title}
                  className="about__trait"
                  variants={fadeUp}
                  custom={i}
                >
                  <span className="about__trait-icon">{t.icon}</span>
                  <div>
                    <p className="about__trait-title">{t.title}</p>
                    <p className="about__trait-desc">{t.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
