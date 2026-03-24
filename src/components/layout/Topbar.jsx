import {
  BedtimeRounded,
  LightModeRounded,
  NotificationsRounded,
  SearchRounded,
} from '@mui/icons-material'
import {
  Avatar,
  Badge,
  Box,
  IconButton,
  InputAdornment,
  Menu,
  MenuItem,
  Stack,
  TextField,
  Typography,
} from '@mui/material'
import { useState } from 'react'
import { useAppContext } from '../../context/AppContext.jsx'

function NotificationMenu() {
  const [anchorEl, setAnchorEl] = useState(null)
  const open = Boolean(anchorEl)
  return (
    <>
      <IconButton onClick={(e) => setAnchorEl(e.currentTarget)}>
        <Badge badgeContent={4} color="error">
          <NotificationsRounded />
        </Badge>
      </IconButton>
      <Menu anchorEl={anchorEl} open={open} onClose={() => setAnchorEl(null)}>
        <MenuItem>New enterprise subscription received</MenuItem>
        <MenuItem>Weekly report is ready</MenuItem>
        <MenuItem>System health: all services normal</MenuItem>
      </Menu>
    </>
  )
}

function ProfileMenu() {
  const [anchorEl, setAnchorEl] = useState(null)
  const open = Boolean(anchorEl)
  return (
    <>
      <IconButton onClick={(e) => setAnchorEl(e.currentTarget)}>
        <Avatar sx={{ width: 34, height: 34 }}>A</Avatar>
      </IconButton>
      <Menu anchorEl={anchorEl} open={open} onClose={() => setAnchorEl(null)}>
        <MenuItem>My profile</MenuItem>
        <MenuItem>Billing</MenuItem>
        <MenuItem>Sign out</MenuItem>
      </Menu>
    </>
  )
}

export default function Topbar() {
  const { mode, toggleMode } = useAppContext()

  return (
    <Box mb={3}>
      <Stack direction="row" alignItems="center" justifyContent="space-between" gap={2} flexWrap="wrap">
        <Stack>
          <Typography variant="h5">Welcome back, Admin</Typography>
          <Typography color="text.secondary" variant="body2">
            Your workspace performance at a glance
          </Typography>
        </Stack>
        <Stack direction="row" spacing={1.2} alignItems="center">
          <TextField
            size="small"
            placeholder="Search..."
            sx={{ minWidth: 220 }}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <SearchRounded fontSize="small" />
                </InputAdornment>
              ),
            }}
          />
          <IconButton onClick={toggleMode}>
            {mode === 'dark' ? <LightModeRounded /> : <BedtimeRounded />}
          </IconButton>
          <NotificationMenu />
          <ProfileMenu />
        </Stack>
      </Stack>
    </Box>
  )
}
