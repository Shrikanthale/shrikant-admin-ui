import { motion } from 'framer-motion'

export default function PageTransition({ children }) {
  const MotionDiv = motion.div
  return (
    <MotionDiv
      initial={{ opacity: 0, y: 14, scale: 0.99 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.35, ease: 'easeOut' }}
    >
      {children}
    </MotionDiv>
  )
}
