import { Box, Grid, Stack, Typography } from '@mui/material'
import { motion } from 'framer-motion'
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { monthlyPerformance, salesTrend } from '../data/mockData.js'

export default function AnalyticsPage() {
  const MotionDiv = motion.div
  return (
    <Stack spacing={2.5}>
      <Typography variant="h5">Analytics Deep Dive</Typography>
      <Grid container spacing={2}>
        <Grid size={{ xs: 12, lg: 6 }}>
          <MotionDiv whileInView={{ opacity: [0, 1], y: [14, 0] }} viewport={{ once: true }}>
            <Box sx={{ p: 2, borderRadius: 4, bgcolor: 'background.paper', height: 340 }}>
              <Typography variant="subtitle2" mb={2}>
                Revenue Momentum
              </Typography>
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={salesTrend}>
                  <CartesianGrid strokeDasharray="3 3" opacity={0.2} />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="revenue" fill="#7f8cff" radius={[12, 12, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </Box>
          </MotionDiv>
        </Grid>
        <Grid size={{ xs: 12, lg: 6 }}>
          <MotionDiv whileInView={{ opacity: [0, 1], y: [14, 0] }} viewport={{ once: true }}>
            <Box sx={{ p: 2, borderRadius: 4, bgcolor: 'background.paper', height: 340 }}>
              <Typography variant="subtitle2" mb={2}>
                Team Performance
              </Typography>
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={monthlyPerformance}>
                  <CartesianGrid strokeDasharray="3 3" opacity={0.2} />
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="value" fill="#32d7ff" radius={[12, 12, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </Box>
          </MotionDiv>
        </Grid>
      </Grid>
    </Stack>
  )
}
