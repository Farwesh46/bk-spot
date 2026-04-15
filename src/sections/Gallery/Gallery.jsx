import { useState, useRef, useCallback } from 'react'
import { motion, useInView } from 'framer-motion'
import Lightbox from 'yet-another-react-lightbox'
import 'yet-another-react-lightbox/styles.css'
import './Gallery.css'

// Explicit map — handles mixed .jpg/.png and any missing files
// image7 and image42 are .jpg; image44 is missing so we skip it
const EXT_OVERRIDES = { 7: 'jpg', 42: 'jpg' }
const SKIP = new Set([44])

const slides = Array.from({ length: 50 }, (_, i) => {
  const num = i + 1
  if (SKIP.has(num)) return null
  const ext = EXT_OVERRIDES[num] ?? 'png'
  return {
    src: `/images/image${num}.${ext}`,
    alt: `Bk'spot artwork ${num}`,
    index: i,
  }
}).filter(Boolean)

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.04 } },
}

const itemVariants = {
  hidden: { opacity: 0, scale: 0.92 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] } },
}

function GalleryItem({ slide, onClick }) {
  const [loaded, setLoaded] = useState(false)
  const [error, setError] = useState(false)

  return (
    <motion.div
      className="gallery__item"
      variants={itemVariants}
      onClick={onClick}
      role="button"
      tabIndex={0}
      aria-label={slide.alt}
      onKeyDown={(e) => e.key === 'Enter' && onClick()}
    >
      {/* Placeholder while loading */}
      {!loaded && !error && (
        <div className="gallery__placeholder">
          <div className="gallery__placeholder-inner">
            <span className="gallery__placeholder-num">
              {String(slide.index + 1).padStart(2, '0')}
            </span>
            <span className="gallery__placeholder-label">Artwork</span>
          </div>
        </div>
      )}

      {/* Error fallback */}
      {error && (
        <div className="gallery__placeholder">
          <div className="gallery__placeholder-inner">
            <span className="gallery__placeholder-icon">✦</span>
            <span className="gallery__placeholder-num">
              {String(slide.index + 1).padStart(2, '0')}
            </span>
          </div>
        </div>
      )}

      <img
        src={slide.src}
        alt={slide.alt}
        loading="lazy"
        decoding="async"
        onLoad={() => setLoaded(true)}
        onError={() => setError(true)}
        style={{ opacity: loaded ? 1 : 0, transition: 'opacity 0.3s ease' }}
      />

      {/* Hover overlay */}
      <div className="gallery__overlay">
        <div className="gallery__overlay-inner">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <circle cx="11" cy="11" r="8"/>
            <path d="m21 21-4.35-4.35M11 8v6M8 11h6"/>
          </svg>
          <span>View</span>
        </div>
      </div>
    </motion.div>
  )
}

export default function Gallery() {
  const [open, setOpen] = useState(false)
  const [currentIndex, setCurrentIndex] = useState(0)
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })

  const openLightbox = useCallback((index) => {
    setCurrentIndex(index)
    setOpen(true)
  }, [])

  return (
    <section id="gallery" className="gallery section">
      <div className="container">
        {/* Header */}
        <div className="gallery__header">
          <motion.p
            className="section-label"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            Portfolio
          </motion.p>
          <div className="divider" />
          <motion.h2
            className="section-title"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
          >
            The Art Collection
          </motion.h2>
          <motion.p
            className="section-subtitle gallery__subtitle"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            Explore 300+ original artworks — each piece a unique expression of creativity,
            culture, and craft. Click any artwork to explore in full detail.
          </motion.p>
        </div>

        {/* Grid */}
        <motion.div
          ref={ref}
          className="gallery__grid"
          variants={containerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
        >
          {slides.map((slide, arrayIndex) => (
            <GalleryItem
              key={slide.index}
              slide={slide}
              onClick={() => openLightbox(arrayIndex)}
            />
          ))}
        </motion.div>
      </div>

      {/* Lightbox */}
      <Lightbox
        open={open}
        close={() => setOpen(false)}
        slides={slides}
        index={currentIndex}
        styles={{
          container: { backgroundColor: 'rgba(10, 10, 10, 0.95)' },
        }}
      />
    </section>
  )
}
