import { Button, Card, CardContent, FormControlLabel, Stack, Switch, TextField, Typography } from '@mui/material'
import { useState } from 'react'
import { useAppContext } from '../context/AppContext.jsx'

export default function SettingsPage() {
  const { mode, toggleMode } = useAppContext()
  const [company, setCompany] = useState('Nova Systems')
  const [emailReports, setEmailReports] = useState(true)

  return (
    <Stack spacing={2}>
      <Typography variant="h5">Settings</Typography>
      <Card>
        <CardContent>
          <Stack spacing={2.5}>
            <TextField label="Workspace Name" value={company} onChange={(e) => setCompany(e.target.value)} />
            <FormControlLabel
              control={<Switch checked={emailReports} onChange={(e) => setEmailReports(e.target.checked)} />}
              label="Enable weekly email reports"
            />
            <FormControlLabel
              control={<Switch checked={mode === 'dark'} onChange={toggleMode} />}
              label="Dark mode"
            />
            <Stack direction="row" spacing={1}>
              <Button variant="contained">Save Changes</Button>
              <Button variant="outlined">Reset</Button>
            </Stack>
          </Stack>
        </CardContent>
      </Card>
    </Stack>
  )
}
