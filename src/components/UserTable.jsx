import { memo } from 'react'
import { Link } from 'react-router-dom'
import {
  Avatar,
  Button,
  Chip,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
} from '@mui/material'

const muiCellSx = {
  borderColor: 'rgba(148,163,184,0.12)',
  color: '#e2e8f0',
}

const UserTable = memo(function UserTable({ users }) {
  return (
    <TableContainer
      component={Paper}
      elevation={0}
      sx={{
        borderRadius: 6,
        background: 'rgba(15,23,42,0.7)',
        border: '1px solid rgba(148,163,184,0.12)',
        backdropFilter: 'blur(12px)',
      }}
    >
      <Table>
        <TableHead>
          <TableRow>
            <TableCell sx={muiCellSx}>User</TableCell>
            <TableCell sx={muiCellSx}>Profession</TableCell>
            <TableCell sx={muiCellSx}>City</TableCell>
            <TableCell sx={muiCellSx}>Status</TableCell>
            <TableCell sx={muiCellSx}>Age</TableCell>
            <TableCell sx={muiCellSx}>Salary</TableCell>
            <TableCell align="right" sx={muiCellSx}>Action</TableCell>
          </TableRow>
        </TableHead>

        <TableBody>
          {users.map((user) => (
            <TableRow
              key={user.id}
              hover
              sx={{
                '& .MuiTableCell-root': { borderColor: 'rgba(148,163,184,0.08)' },
                '&:hover': { backgroundColor: 'rgba(99,102,241,0.08)' },
              }}
            >
              <TableCell sx={muiCellSx}>
                <div className="flex items-center gap-3">
                  <Avatar src={user.avatar} alt={user.fullName} />
                  <div>
                    <p className="m-0 font-semibold text-white">{user.fullName}</p>
                    <p className="m-0 text-sm text-slate-400">{user.email}</p>
                  </div>
                </div>
              </TableCell>
              <TableCell sx={muiCellSx}>{user.profession}</TableCell>
              <TableCell sx={muiCellSx}>{user.city}</TableCell>
              <TableCell sx={muiCellSx}>
                <Chip
                  label={user.status}
                  size="small"
                  color={user.isActive ? 'success' : 'default'}
                  variant={user.isActive ? 'filled' : 'outlined'}
                />
              </TableCell>
              <TableCell sx={muiCellSx}>{user.age}</TableCell>
              <TableCell sx={muiCellSx}>${user.salary}</TableCell>
              <TableCell align="right" sx={muiCellSx}>
                <Button
                  component={Link}
                  to={`/users/${user.id}`}
                  variant="contained"
                  sx={{ borderRadius: 999, textTransform: 'none' }}
                >
                  View profile
                </Button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  )
})

export default UserTable
