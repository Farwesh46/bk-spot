import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import './Cursor.css'

export default function Cursor() {
  const [pos, setPos] = useState({ x: -100, y: -100 })
  const [trail, setTrail] = useState({ x: -100, y: -100 })
  const [hovered, setHovered] = useState(false)

  useEffect(() => {
    const move = (e) => setPos({ x: e.clientX, y: e.clientY })
    window.addEventListener('mousemove', move)
    return () => window.removeEventListener('mousemove', move)
  }, [])

  useEffect(() => {
    let frame
    const lerp = (a, b, t) => a + (b - a) * t
    const loop = () => {
      setTrail((prev) => ({
        x: lerp(prev.x, pos.x, 0.12),
        y: lerp(prev.y, pos.y, 0.12),
      }))
      frame = requestAnimationFrame(loop)
    }
    frame = requestAnimationFrame(loop)
    return () => cancelAnimationFrame(frame)
  }, [pos])

  useEffect(() => {
    const onEnter = () => setHovered(true)
    const onLeave = () => setHovered(false)
    const els = document.querySelectorAll('a, button, .gallery__item')
    els.forEach((el) => {
      el.addEventListener('mouseenter', onEnter)
      el.addEventListener('mouseleave', onLeave)
    })
    return () => {
      els.forEach((el) => {
        el.removeEventListener('mouseenter', onEnter)
        el.removeEventListener('mouseleave', onLeave)
      })
    }
  }, [])

  return (
    <>
      <motion.div
        className="cursor-dot"
        style={{ left: pos.x, top: pos.y }}
        animate={{ scale: hovered ? 1.8 : 1 }}
        transition={{ duration: 0.15 }}
      />
      <div
        className="cursor-trail"
        style={{ left: trail.x, top: trail.y }}
      />
    </>
  )
}
