import {
  AnalyticsRounded,
  DashboardRounded,
  PeopleAltRounded,
  SettingsRounded,
  SpaceDashboardRounded,
} from '@mui/icons-material'
import { Box, IconButton, Stack, Tooltip, Typography } from '@mui/material'
import { motion } from 'framer-motion'
import { NavLink } from 'react-router-dom'
import { useAppContext } from '../../context/AppContext.jsx'

const navItems = [
  { to: '/dashboard', label: 'Dashboard', icon: <DashboardRounded /> },
  { to: '/analytics', label: 'Analytics', icon: <AnalyticsRounded /> },
  { to: '/users', label: 'Users', icon: <PeopleAltRounded /> },
  { to: '/settings', label: 'Settings', icon: <SettingsRounded /> },
]

export default function Sidebar() {
  const { sidebarOpen, toggleSidebar } = useAppContext()
  const MotionDiv = motion.div

  return (
    <MotionDiv animate={{ width: sidebarOpen ? 244 : 84 }} transition={{ duration: 0.25 }}>
      <Box
        sx={{
          p: 2,
          height: '100vh',
          position: 'sticky',
          top: 0,
          borderRight: '1px solid',
          borderColor: 'divider',
          background: 'linear-gradient(160deg, rgba(113,92,255,0.16), rgba(24,30,48,0.12))',
        }}
      >
        <Stack direction="row" alignItems="center" justifyContent="space-between" mb={4}>
          <Stack direction="row" spacing={1} alignItems="center">
            <SpaceDashboardRounded color="secondary" />
            {sidebarOpen && <Typography variant="h6">NovaPanel</Typography>}
          </Stack>
          <IconButton onClick={toggleSidebar} size="small">
            <span>{sidebarOpen ? '<<' : '>>'}</span>
          </IconButton>
        </Stack>

        <Stack spacing={1}>
          {navItems.map((item) => (
            <Tooltip key={item.to} title={!sidebarOpen ? item.label : ''} placement="right">
              <NavLink
                to={item.to}
                style={({ isActive }) => ({
                  display: 'flex',
                  alignItems: 'center',
                  gap: 12,
                  padding: '10px 12px',
                  borderRadius: 12,
                  textDecoration: 'none',
                  color: 'inherit',
                  background: isActive ? 'rgba(128,137,255,0.2)' : 'transparent',
                })}
              >
                {item.icon}
                {sidebarOpen && <Typography variant="body2">{item.label}</Typography>}
              </NavLink>
            </Tooltip>
          ))}
        </Stack>
      </Box>
    </MotionDiv>
  )
}
