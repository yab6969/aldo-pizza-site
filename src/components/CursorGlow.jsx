import { useEffect } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'

export default function CursorGlow() {
  const x = useMotionValue(-300)
  const y = useMotionValue(-300)
  const springX = useSpring(x, { damping: 32, stiffness: 200 })
  const springY = useSpring(y, { damping: 32, stiffness: 200 })

  useEffect(() => {
    function handleMove(event) {
      x.set(event.clientX)
      y.set(event.clientY)
    }
    window.addEventListener('pointermove', handleMove)
    return () => window.removeEventListener('pointermove', handleMove)
  }, [x, y])

  return <motion.div className="cursor-glow" style={{ translateX: springX, translateY: springY }} aria-hidden="true" />
}
