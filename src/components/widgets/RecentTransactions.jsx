import { Chip, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Typography, Card, CardContent } from '@mui/material'
import { transactions } from '../../data/mockData.js'

const colorByStatus = {
  Paid: 'success',
  Pending: 'warning',
  Failed: 'error',
}

export default function RecentTransactions() {
  return (
    <Card>
      <CardContent>
        <Typography variant="h6" mb={2}>
          Recent Transactions
        </Typography>
        <TableContainer>
          <Table size="small">
            <TableHead>
              <TableRow>
                <TableCell>ID</TableCell>
                <TableCell>Customer</TableCell>
                <TableCell>Amount</TableCell>
                <TableCell align="right">Status</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {transactions.map((txn) => (
                <TableRow key={txn.id}>
                  <TableCell>{txn.id}</TableCell>
                  <TableCell>{txn.customer}</TableCell>
                  <TableCell>{txn.amount}</TableCell>
                  <TableCell align="right">
                    <Chip size="small" color={colorByStatus[txn.status]} label={txn.status} />
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </CardContent>
    </Card>
  )
}
