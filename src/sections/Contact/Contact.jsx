import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import './Contact.css'

// ─── Formsubmit.co ──────────────────────────────────────────────────────
// Zero-config email service. Emails go directly to bkeerthika39@gmail.com.
// First submission triggers a confirmation email — once confirmed, all
// future form submissions land in Keerthi's inbox automatically.
// ─────────────────────────────────────────────────────────────────────────
const FORM_ENDPOINT = 'https://formsubmit.co/ajax/bkeerthika39@gmail.com'

const initialForm = { name: '', email: '', phone: '', message: '' }

function SuccessCard({ onReset }) {
  return (
    <motion.div
      className="contact__success"
      initial={{ opacity: 0, scale: 0.92 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.92 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className="contact__success-icon">✓</div>
      <h3 className="contact__success-title">Message Sent!</h3>
      <p className="contact__success-desc">
        Thank you for reaching out! Keerthi Babu will get back to you soon.
        Let's create something beautiful together. ✦
      </p>
      <button className="btn btn-ghost contact__success-back" onClick={onReset}>
        Send Another Message
      </button>
    </motion.div>
  )
}

function FormField({ id, label, type = 'text', value, onChange, error, required, placeholder, textarea }) {
  const Tag = textarea ? 'textarea' : 'input'
  return (
    <div className={`contact__field ${error ? 'contact__field--error' : ''}`}>
      <label htmlFor={id} className="contact__label">
        {label} {required && <span aria-hidden="true">*</span>}
      </label>
      <Tag
        id={id}
        name={id}
        type={!textarea ? type : undefined}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        required={required}
        rows={textarea ? 5 : undefined}
        className="contact__input"
        aria-describedby={error ? `${id}-error` : undefined}
      />
      {error && (
        <span id={`${id}-error`} className="contact__error" role="alert">
          {error}
        </span>
      )}
    </div>
  )
}

function validate(form) {
  const errors = {}
  if (!form.name.trim()) errors.name = 'Name is required.'
  if (!form.email.trim()) {
    errors.email = 'Email is required.'
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
    errors.email = 'Please enter a valid email.'
  }
  if (form.phone && !/^[0-9+\-\s()]{7,15}$/.test(form.phone)) {
    errors.phone = 'Please enter a valid phone number.'
  }
  if (!form.message.trim()) errors.message = 'Please tell me what you need.'
  return errors
}

const infoItems = [
  {
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <rect x="2" y="4" width="20" height="16" rx="2"/>
        <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>
      </svg>
    ),
    label: 'Email',
    value: 'bkeerthika39@gmail.com',
    href: 'mailto:bkeerthika39@gmail.com',
  },
  {
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
        <circle cx="12" cy="12" r="4"/>
        <circle cx="17.5" cy="6.5" r="1" fill="currentColor" strokeWidth="0"/>
      </svg>
    ),
    label: 'Instagram',
    value: '@keerthii____21',
    href: 'https://www.instagram.com/keerthii____21?igsh=MXNncXVvM3JhbW9vbw==',
  },
  {
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z"/>
        <circle cx="12" cy="9" r="2.5"/>
      </svg>
    ),
    label: 'Location',
    value: 'Tamil Nadu, India',
  },
]

export default function Contact() {
  const [form, setForm]       = useState(initialForm)
  const [errors, setErrors]   = useState({})
  const [loading, setLoading] = useState(false)
  const [sent, setSent]       = useState(false)
  const [apiError, setApiErr] = useState('')

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }))
  }

  const handleSubmit = (e) => {
    // We are no longer using preventDefault() because Formsubmit.co requires a standard POST
    // for the very first submission to send a confirmation email.
    const errs = validate(form)
    if (Object.keys(errs).length) { 
      e.preventDefault()
      setErrors(errs)
    }
  }

  const handleReset = () => {
    setForm(initialForm)
    setErrors({})
    setSent(false)
    setApiErr('')
  }

  return (
    <section id="contact" className="contact section">
      <div className="container">
        <div className="contact__layout">
          {/* Left: Info */}
          <div className="contact__info">
            <motion.p
              className="section-label"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              Get in Touch
            </motion.p>
            <div className="divider" />
            <motion.h2
              className="section-title contact__title"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
            >
              Let's bring your<br />
              <em>vision to life</em>
            </motion.h2>
            <motion.p
              className="section-subtitle"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              Have a project in mind? Fill in the form and I'll get back to you
              shortly. All commissions, collaborations, and inquiries welcome.
            </motion.p>

            <motion.div
              className="contact__info-items"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
            >
              {infoItems.map((item) => (
                <div key={item.label} className="contact__info-item">
                  <div className="contact__info-icon">{item.icon}</div>
                  <div>
                    <p className="contact__info-label">{item.label}</p>
                    {item.href ? (
                      <a href={item.href} className="contact__info-value contact__info-link"
                        target={item.href.startsWith('http') ? '_blank' : undefined}
                        rel="noopener noreferrer"
                      >
                        {item.value}
                      </a>
                    ) : (
                      <p className="contact__info-value">{item.value}</p>
                    )}
                  </div>
                </div>
              ))}
            </motion.div>

            {/* DM callout */}
            <motion.div
              className="contact__dm-callout"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
            >
              <p className="contact__dm-text">
                📩 <strong>DM for Paid Promotions & Collaborations</strong>
              </p>
            </motion.div>
          </div>

          {/* Right: Form */}
          <motion.div
            className="contact__form-wrap"
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.15 }}
          >
            <AnimatePresence mode="wait">
              {sent ? (
                <SuccessCard key="success" onReset={handleReset} />
              ) : (
                <motion.div
                  key="form"
                  className="contact__form-inner"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  <div className="contact__form-header">
                    <p className="contact__form-title">Inquiry / Collaboration</p>
                    <p className="contact__form-note">Response within 24–48 hours ✦</p>
                  </div>

                  <form
                    action="https://formsubmit.co/bkeerthika39@gmail.com"
                    method="POST"
                    onSubmit={handleSubmit}
                    noValidate
                    className="contact__form"
                  >
                    <input type="hidden" name="_subject" value={`New Inquiry — Bk'spot`} />
                    <input type="hidden" name="_template" value="table" />
                    <input type="hidden" name="_captcha" value="false" />
                    <div className="contact__form-row">
                      <FormField
                        id="name"
                        label="Your Name"
                        value={form.name}
                        onChange={handleChange}
                        error={errors.name}
                        required
                        placeholder="Your name"
                      />
                      <FormField
                        id="email"
                        label="Email Address"
                        type="email"
                        value={form.email}
                        onChange={handleChange}
                        error={errors.email}
                        required
                        placeholder="you@example.com"
                      />
                    </div>

                    <FormField
                      id="phone"
                      label="Phone Number"
                      type="tel"
                      value={form.phone}
                      onChange={handleChange}
                      error={errors.phone}
                      placeholder="+91 98765 43210 (optional)"
                    />

                    <FormField
                      id="message"
                      label="Your Message"
                      value={form.message}
                      onChange={handleChange}
                      error={errors.message}
                      required
                      placeholder="Describe your project, commission, or collaboration idea..."
                      textarea
                    />

                    <button
                      type="submit"
                      className="btn btn-primary contact__submit"
                    >
                      Send Message
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M22 2L11 13M22 2 15 22l-4-9-9-4 20-7z"/>
                      </svg>
                    </button>
                  </form>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
