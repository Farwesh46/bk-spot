import './Footer.css'
import { motion } from 'framer-motion'

const socials = [
  {
    name: 'Instagram',
    href: 'https://www.instagram.com/keerthii____21?igsh=MXNncXVvM3JhbW9vbw==',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
        <circle cx="12" cy="12" r="4"/>
        <circle cx="17.5" cy="6.5" r="1" fill="currentColor" strokeWidth="0"/>
      </svg>
    ),
  },
  {
    name: 'Email',
    href: 'mailto:bkeerthika39@gmail.com',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="4" width="20" height="16" rx="2"/>
        <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>
      </svg>
    ),
  },
]

const footerLinks = [
  { label: 'About', href: '#about' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Services', href: '#services' },
  { label: 'Contact', href: '#contact' },
]

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer__top container">
        <div className="footer__brand">
          <a href="#hero" className="footer__logo">
            Bk<span>'</span>spot
          </a>
          <p className="footer__tagline">
            Art that speaks. Designs that inspire.<br />
            Handcrafted with love from Tamil Nadu.
          </p>
          <div className="footer__socials">
            {socials.map((s) => (
              <motion.a
                key={s.name}
                href={s.href}
                className="footer__social-link"
                aria-label={s.name}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ y: -3, color: 'var(--color-accent)' }}
                transition={{ duration: 0.2 }}
              >
                {s.icon}
              </motion.a>
            ))}
          </div>
        </div>

        <div className="footer__links">
          <p className="footer__links-title">Navigate</p>
          <ul>
            {footerLinks.map((l) => (
              <li key={l.label}>
                <a href={l.href} className="footer__link">{l.label}</a>
              </li>
            ))}
          </ul>
        </div>

        <div className="footer__contact">
          <p className="footer__links-title">Contact</p>
          <p className="footer__contact-item">📧 bkeerthika39@gmail.com</p>
          <p className="footer__contact-item">📍 Tamil Nadu, India</p>
          <p className="footer__contact-item">📩 DM for Paid Promotions</p>
        </div>
      </div>

      <div className="footer__bottom container">
        <p className="footer__copy">
          © {new Date().getFullYear()} Bk'spot · Keerthi Babu · All rights reserved.
        </p>
        <p className="footer__made">
          Developed by{' '}
          <a
            href="https://www.linkedin.com/in/farwesh-k-n-05838b226"
            target="_blank"
            rel="noopener noreferrer"
            className="footer__dev-link"
          >
            Farwesh K N
          </a>
        </p>
      </div>
    </footer>
  )
}
