import { useEffect, useRef } from 'react'
import { motion, useInView, useMotionValue, useSpring, useTransform } from 'framer-motion'

export default function Counter({ value, suffix = '', prefix = '' }) {
  const ref = useRef(null)
  const motionValue = useMotionValue(0)
  const springValue = useSpring(motionValue, { damping: 22, stiffness: 80 })
  const isInView = useInView(ref, { once: true, amount: 0.6 })
  const display = useTransform(springValue, (latest) => `${prefix}${Math.round(latest)}${suffix}`)

  useEffect(() => {
    if (isInView) motionValue.set(value)
  }, [isInView, motionValue, value])

  return <motion.span ref={ref}>{display}</motion.span>
}
