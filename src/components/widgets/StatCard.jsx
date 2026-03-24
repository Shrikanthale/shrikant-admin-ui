import TrendingDownRoundedIcon from '@mui/icons-material/TrendingDownRounded'
import TrendingUpRoundedIcon from '@mui/icons-material/TrendingUpRounded'
import { Card, CardContent, Stack, Typography } from '@mui/material'
import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'

function AnimatedNumber({ value, prefix = '', suffix = '' }) {
  const [display, setDisplay] = useState(0)

  useEffect(() => {
    let frame
    const duration = 900
    const start = performance.now()
    const from = 0

    const tick = (time) => {
      const progress = Math.min((time - start) / duration, 1)
      const eased = 1 - (1 - progress) ** 3
      setDisplay(from + (value - from) * eased)
      if (progress < 1) frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [value])

  return (
    <Typography variant="h5">
      {prefix}
      {Number(display).toLocaleString(undefined, { maximumFractionDigits: value % 1 ? 1 : 0 })}
      {suffix}
    </Typography>
  )
}

export default function StatCard({ item }) {
  const positive = item.delta >= 0
  const MotionDiv = motion.div

  return (
    <MotionDiv whileHover={{ y: -6, scale: 1.01 }} transition={{ duration: 0.2 }}>
      <Card
        sx={{
          background: 'linear-gradient(145deg, rgba(255,255,255,0.12), rgba(255,255,255,0.02))',
        }}
      >
        <CardContent>
          <Stack direction="row" alignItems="center" justifyContent="space-between" mb={1}>
            <Typography color="text.secondary">{item.title}</Typography>
            <Stack direction="row" spacing={0.5} alignItems="center" color={positive ? 'success.main' : 'error.main'}>
              {positive ? <TrendingUpRoundedIcon fontSize="small" /> : <TrendingDownRoundedIcon fontSize="small" />}
              <Typography variant="body2">{Math.abs(item.delta)}%</Typography>
            </Stack>
          </Stack>
          <AnimatedNumber value={item.value} prefix={item.prefix} suffix={item.suffix} />
        </CardContent>
      </Card>
    </MotionDiv>
  )
}
