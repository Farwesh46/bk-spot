import { motion } from 'framer-motion'
import './Collaboration.css'

const platforms = [
  {
    name: 'Instagram',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
        <circle cx="12" cy="12" r="4"/>
        <circle cx="17.5" cy="6.5" r="1" fill="currentColor" strokeWidth="0"/>
      </svg>
    ),
    handle: '@keerthii____21',
    href: 'https://www.instagram.com/keerthii____21?igsh=MXNncXVvM3JhbW9vbw==',
  },
  {
    name: 'Email',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="4" width="20" height="16" rx="2"/>
        <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>
      </svg>
    ),
    handle: 'bkeerthika39@gmail.com',
    href: 'mailto:bkeerthika39@gmail.com',
  },
]

const perks = [
  {
    icon: '◈',
    title: 'Paid Promotions',
    desc: 'Showcase your brand through beautifully crafted art content.',
  },
  {
    icon: '✦',
    title: 'Art Collaborations',
    desc: 'Co-create unique projects that merge two creative visions.',
  },
  {
    icon: '❋',
    title: 'Brand Partnerships',
    desc: 'Long-term partnerships with aligned brands and businesses.',
  },
  {
    icon: '◇',
    title: 'Gifting & Events',
    desc: 'Custom art pieces for corporate gifting and event branding.',
  },
]

export default function Collaboration() {
  return (
    <section id="collaboration" className="collab section">
      {/* Background */}
      <div className="collab__bg" aria-hidden="true" />

      <div className="container">
        <div className="collab__inner">
          {/* Left: Text */}
          <div className="collab__text">
            <motion.p
              className="section-label"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              Work With Me
            </motion.p>
            <div className="divider" />
            <motion.h2
              className="section-title collab__title"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
            >
              Let's create<br />
              <em>together</em>
            </motion.h2>
            <motion.p
              className="section-subtitle"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              I'm open for paid promotions, brand collaborations, and creative partnerships.
              Whether you're a brand, business, or fellow artist — let's build something beautiful.
            </motion.p>

            {/* Perks */}
            <motion.div
              className="collab__perks"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
            >
              {perks.map((p) => (
                <div key={p.title} className="collab__perk">
                  <span className="collab__perk-icon">{p.icon}</span>
                  <div>
                    <p className="collab__perk-title">{p.title}</p>
                    <p className="collab__perk-desc">{p.desc}</p>
                  </div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right: DM Card */}
          <motion.div
            className="collab__card-wrap"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="collab__card">
              <div className="collab__card-header">
                <div className="collab__card-avatar">✦</div>
                <div>
                  <p className="collab__card-name">Bk'spot</p>
                  <p className="collab__card-status">
                    <span className="collab__status-dot" />
                    Open for collaborations
                  </p>
                </div>
              </div>

              <div className="collab__card-message">
                <p className="collab__card-tagline">
                  "DM for Paid Promotions<br />&amp; Collaborations"
                </p>
              </div>

              <div className="collab__card-platforms">
                {platforms.map((p) => (
                  <motion.a
                    key={p.name}
                    href={p.href}
                    className="collab__platform"
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ x: 4 }}
                    transition={{ duration: 0.2 }}
                  >
                    <span className="collab__platform-icon">{p.icon}</span>
                    <div>
                      <p className="collab__platform-name">{p.name}</p>
                      <p className="collab__platform-handle">{p.handle}</p>
                    </div>
                    <svg className="collab__platform-arrow" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M5 12h14M12 5l7 7-7 7"/>
                    </svg>
                  </motion.a>
                ))}
              </div>

              <a href="#contact" className="btn btn-primary collab__card-cta">
                Send a Message
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
