import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import './Services.css'

const services = [
  {
    id: 'digital-art',
    icon: '🎨',
    title: 'Digital Imaginary Art',
    desc: 'Unique digital illustrations that bring imaginative worlds to life. From portraits to fantasy scenes, each piece is custom-crafted for your vision.',
    tags: ['Illustration', 'Portrait', 'Fantasy', 'Character Art'],
  },
  {
    id: 'e-invitations',
    icon: '✉️',
    title: 'E-Invitations',
    desc: 'Elegant, personalized digital invitations for weddings, birthdays, and celebrations. Beautiful designs that make your event unforgettable.',
    tags: ['Wedding', 'Birthday', 'Events', 'Personalized'],
  },
  {
    id: 'lippan-art',
    icon: '◈',
    title: 'Lippan Art',
    desc: 'Handcrafted traditional Lippan mirror work art from Kutch, modernized with contemporary design sensibilities. Stunning wall decor pieces.',
    tags: ['Traditional', 'Handcrafted', 'Wall Decor', 'Mirrors'],
  },
  {
    id: 'crafts',
    icon: '✦',
    title: 'Crafts',
    desc: 'Handmade craft items crafted with precision and love — perfect as gifts, home décor, or keepsakes that stand the test of time.',
    tags: ['Handmade', 'Gift', 'Home Décor', 'Keepsakes'],
  },
  {
    id: 'custom-orders',
    icon: '❋',
    title: 'Custom Orders',
    desc: "Have something specific in mind? We'll bring your unique idea to life. No vision is too ambitious — let's create something extraordinary together.",
    tags: ['Bespoke', 'Any Medium', 'Fully Custom', 'Unique'],
    featured: true,
  },
]

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
}

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] } },
}

export default function Services() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="services" className="services section">
      <div className="container">
        {/* Header */}
        <div className="services__header">
          <motion.p
            className="section-label"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            What I Offer
          </motion.p>
          <div className="divider" />
          <motion.h2
            className="section-title"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
          >
            Services & Specialties
          </motion.h2>
          <motion.p
            className="section-subtitle"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            From digital creations to handcrafted masterpieces — every service is
            delivered with passion, quality, and personal attention.
          </motion.p>
        </div>

        {/* Cards */}
        <motion.div
          ref={ref}
          className="services__grid"
          variants={containerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
        >
          {services.map((svc) => (
            <motion.div
              key={svc.id}
              id={`service-${svc.id}`}
              className={`services__card ${svc.featured ? 'services__card--featured' : ''}`}
              variants={cardVariants}
              whileHover={{ y: -6, transition: { duration: 0.3 } }}
            >
              {svc.featured && (
                <span className="services__card-badge">Most Popular</span>
              )}
              <span className="services__card-icon" aria-hidden="true">{svc.icon}</span>
              <h3 className="services__card-title">{svc.title}</h3>
              <p className="services__card-desc">{svc.desc}</p>
              <div className="services__card-tags">
                {svc.tags.map((tag) => (
                  <span key={tag} className="services__card-tag">{tag}</span>
                ))}
              </div>
              <a href="#contact" className="services__card-cta">
                Enquire Now
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M5 12h14M12 5l7 7-7 7"/>
                </svg>
              </a>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
