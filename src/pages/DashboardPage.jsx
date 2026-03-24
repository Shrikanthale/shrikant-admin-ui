import { Box, Grid, Skeleton, Stack, Typography } from '@mui/material'
import { useEffect, useState } from 'react'
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import ActivityTimeline from '../components/widgets/ActivityTimeline.jsx'
import RecentTransactions from '../components/widgets/RecentTransactions.jsx'
import StatCard from '../components/widgets/StatCard.jsx'
import {
  categoryDistribution,
  kpis,
  monthlyPerformance,
  salesTrend,
  userGrowth,
} from '../data/mockData.js'

function ChartPanel({ title, children }) {
  return (
    <Box
      sx={{
        p: 2,
        borderRadius: 4,
        bgcolor: 'background.paper',
        border: '1px solid',
        borderColor: 'divider',
      }}
    >
      <Typography variant="subtitle2" sx={{ mb: 2 }}>
        {title}
      </Typography>
      <Box height={260}>{children}</Box>
    </Box>
  )
}

export default function DashboardPage() {
  const [loading, setLoading] = useState(true)
  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 700)
    return () => clearTimeout(timer)
  }, [])

  return (
    <Stack spacing={2.5}>
      <Grid container spacing={2}>
        {kpis.map((item) => (
          <Grid key={item.title} size={{ xs: 12, sm: 6, lg: 3 }}>
            {loading ? <Skeleton variant="rounded" height={120} /> : <StatCard item={item} />}
          </Grid>
        ))}
      </Grid>

      <Grid container spacing={2}>
        <Grid size={{ xs: 12, lg: 8 }}>
          <ChartPanel title="Revenue & Sales Trend (Line)">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={salesTrend}>
                <CartesianGrid strokeDasharray="3 3" opacity={0.2} />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Line type="monotone" dataKey="revenue" stroke="#7f8cff" strokeWidth={3} dot={false} />
                <Line type="monotone" dataKey="sales" stroke="#32d7ff" strokeWidth={2} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </ChartPanel>
        </Grid>
        <Grid size={{ xs: 12, lg: 4 }}>
          <ChartPanel title="Category Distribution (Donut)">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={categoryDistribution}
                  dataKey="value"
                  innerRadius={66}
                  outerRadius={95}
                  paddingAngle={4}
                  fill="#8a83ff"
                />
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </ChartPanel>
        </Grid>
      </Grid>

      <Grid container spacing={2}>
        <Grid size={{ xs: 12, md: 6 }}>
          <ChartPanel title="Monthly Performance (Bar)">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={monthlyPerformance}>
                <CartesianGrid strokeDasharray="3 3" opacity={0.2} />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="value" fill="#5f7bff" radius={[10, 10, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </ChartPanel>
        </Grid>
        <Grid size={{ xs: 12, md: 6 }}>
          <ChartPanel title="User Growth (Area)">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={userGrowth}>
                <defs>
                  <linearGradient id="growth" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#32d7ff" stopOpacity={0.65} />
                    <stop offset="100%" stopColor="#32d7ff" stopOpacity={0.03} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" opacity={0.2} />
                <XAxis dataKey="week" />
                <YAxis />
                <Tooltip />
                <Area type="monotone" dataKey="users" stroke="#32d7ff" fill="url(#growth)" strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </ChartPanel>
        </Grid>
      </Grid>

      <Grid container spacing={2}>
        <Grid size={{ xs: 12, md: 5 }}>
          <ActivityTimeline />
        </Grid>
        <Grid size={{ xs: 12, md: 7 }}>
          <RecentTransactions />
        </Grid>
      </Grid>
    </Stack>
  )
}
