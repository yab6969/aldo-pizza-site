import { motion } from 'framer-motion'

const defaultVariants = {
  hidden: { opacity: 0, y: 56, filter: 'blur(8px)' },
  show: { opacity: 1, y: 0, filter: 'blur(0px)' },
}

export function Reveal({ children, className = '', as = 'div', delay = 0, amount = 0.25, once = true }) {
  const Component = motion[as] || motion.div
  return (
    <Component
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={{ once, amount }}
      variants={defaultVariants}
      transition={{ duration: 0.85, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </Component>
  )
}

export function RevealGroup({ children, className = '', as = 'div', stagger = 0.12, amount = 0.2, once = true }) {
  const Component = motion[as] || motion.div
  return (
    <Component
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={{ once, amount }}
      variants={{ hidden: {}, show: { transition: { staggerChildren: stagger } } }}
    >
      {children}
    </Component>
  )
}

export function RevealItem({ children, className = '', as = 'div' }) {
  const Component = motion[as] || motion.div
  return (
    <Component
      className={className}
      variants={{
        hidden: { opacity: 0, y: 42, scale: 0.94 },
        show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.65, ease: [0.16, 1, 0.3, 1] } },
      }}
    >
      {children}
    </Component>
  )
}
