import {
  Card,
  CardContent,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TablePagination,
  TableRow,
  TextField,
  Typography,
} from '@mui/material'
import { useMemo, useState } from 'react'
import { users } from '../data/mockData.js'

export default function UsersPage() {
  const [query, setQuery] = useState('')
  const [page, setPage] = useState(0)
  const [rowsPerPage, setRowsPerPage] = useState(5)
  const [sortBy, setSortBy] = useState('name')
  const [sortAsc, setSortAsc] = useState(true)

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return users
      .filter((u) => !q || `${u.name} ${u.email} ${u.role} ${u.plan}`.toLowerCase().includes(q))
      .sort((a, b) => {
        const va = a[sortBy].toString().toLowerCase()
        const vb = b[sortBy].toString().toLowerCase()
        if (va < vb) return sortAsc ? -1 : 1
        if (va > vb) return sortAsc ? 1 : -1
        return 0
      })
  }, [query, sortBy, sortAsc])

  const paginated = filtered.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
  const toggleSort = (key) => {
    if (sortBy === key) setSortAsc((prev) => !prev)
    else {
      setSortBy(key)
      setSortAsc(true)
    }
  }

  return (
    <Stack spacing={2}>
      <Typography variant="h5">Users</Typography>
      <Card>
        <CardContent>
          <Stack direction={{ xs: 'column', sm: 'row' }} justifyContent="space-between" mb={2}>
            <TextField
              size="small"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value)
                setPage(0)
              }}
              placeholder="Filter users..."
              sx={{ minWidth: 280 }}
            />
            <Typography variant="body2" color="text.secondary">
              Click column headers to sort
            </Typography>
          </Stack>
          <TableContainer>
            <Table size="small">
              <TableHead>
                <TableRow>
                  <TableCell onClick={() => toggleSort('name')} sx={{ cursor: 'pointer' }}>Name</TableCell>
                  <TableCell onClick={() => toggleSort('email')} sx={{ cursor: 'pointer' }}>Email</TableCell>
                  <TableCell onClick={() => toggleSort('role')} sx={{ cursor: 'pointer' }}>Role</TableCell>
                  <TableCell onClick={() => toggleSort('plan')} sx={{ cursor: 'pointer' }}>Plan</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {paginated.map((u) => (
                  <TableRow key={u.id} hover>
                    <TableCell>{u.name}</TableCell>
                    <TableCell>{u.email}</TableCell>
                    <TableCell>{u.role}</TableCell>
                    <TableCell>{u.plan}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
          <TablePagination
            component="div"
            count={filtered.length}
            page={page}
            rowsPerPage={rowsPerPage}
            onPageChange={(_, v) => setPage(v)}
            onRowsPerPageChange={(e) => {
              setRowsPerPage(Number(e.target.value))
              setPage(0)
            }}
            rowsPerPageOptions={[5, 10]}
          />
        </CardContent>
      </Card>
    </Stack>
  )
}
