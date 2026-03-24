import CircleIcon from '@mui/icons-material/Circle'
import { Card, CardContent, Stack, Typography } from '@mui/material'
import { motion } from 'framer-motion'
import { activityFeed } from '../../data/mockData.js'

export default function ActivityTimeline() {
  const MotionDiv = motion.div
  return (
    <Card>
      <CardContent>
        <Typography variant="h6" mb={2}>
          Activity Timeline
        </Typography>
        <Stack spacing={2}>
          {activityFeed.map((item, index) => (
            <MotionDiv
              key={item.id}
              initial={{ opacity: 0, x: -10 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.08 }}
            >
              <Stack direction="row" spacing={1.2} alignItems="center">
                <CircleIcon sx={{ fontSize: 10, color: 'secondary.main' }} />
                <Stack>
                  <Typography variant="body2">{item.text}</Typography>
                  <Typography variant="caption" color="text.secondary">
                    {item.time}
                  </Typography>
                </Stack>
              </Stack>
            </MotionDiv>
          ))}
        </Stack>
      </CardContent>
    </Card>
  )
}
