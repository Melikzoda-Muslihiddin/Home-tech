import { useCallback, useEffect, useMemo, useState } from 'react'
import { MenuItem, TextField } from '@mui/material'
import usersJson from '../data/users.json'
import { User } from '../models/User'
import UserTable from '../components/UserTable'
import StatCard from '../components/StatCard'

export default function UsersPage() {
  const [users, setUsers] = useState([])
  const [search, setSearch] = useState('')
  const [status, setStatus] = useState('All')

  useEffect(() => {
    const timer = setTimeout(() => {
      setUsers(usersJson.map((item) => new User(item)))
    }, 350)

    return () => clearTimeout(timer)
  }, [])

  const handleSearchChange = useCallback((event) => {
    setSearch(event.target.value)
  }, [])

  const handleStatusChange = useCallback((event) => {
    setStatus(event.target.value)
  }, [])

  const filteredUsers = useMemo(() => {
    return users.filter((user) => {
      const query = search.toLowerCase()
      const matchesSearch =
        user.fullName.toLowerCase().includes(query) ||
        user.profession.toLowerCase().includes(query) ||
        user.city.toLowerCase().includes(query)

      const matchesStatus = status === 'All' ? true : user.status === status

      return matchesSearch && matchesStatus
    })
  }, [users, search, status])

  const stats = useMemo(() => {
    return {
      total: users.length,
      active: users.filter((user) => user.isActive).length,
      inactive: users.filter((user) => !user.isActive).length,
    }
  }, [users])

  return (
    <section className="space-y-6">
      <div className="glass-card overflow-hidden rounded-[32px] shadow-neon">
        <div className="grid gap-6 px-6 py-8 md:grid-cols-[1.6fr_1fr] md:px-8">
          <div>
            <span className="inline-flex rounded-full border border-indigo-400/30 bg-indigo-500/10 px-4 py-1 text-sm font-semibold text-indigo-300">
              Team control center
            </span>
            <h1 className="mt-4 text-4xl font-black tracking-tight text-white md:text-5xl">
              Smart users dashboard with futuristic design
            </h1>
            <p className="mt-4 max-w-2xl text-slate-400">
              Another version of the same project, but with a different dark neon visual style. It still uses OOP,
              useState, useEffect, useMemo, useCallback, TailwindCSS and MUI.
            </p>
          </div>

          <div className="rounded-[28px] border border-white/10 bg-white/5 p-5">
            <p className="text-sm text-slate-400">Quick view</p>
            <div className="mt-4 space-y-4 text-sm text-slate-300">
              <div className="flex items-center justify-between rounded-2xl bg-slate-950/50 px-4 py-3">
                <span>Search</span>
                <span className="font-semibold text-white">{search || 'Empty'}</span>
              </div>
              <div className="flex items-center justify-between rounded-2xl bg-slate-950/50 px-4 py-3">
                <span>Status filter</span>
                <span className="font-semibold text-white">{status}</span>
              </div>
              <div className="flex items-center justify-between rounded-2xl bg-slate-950/50 px-4 py-3">
                <span>Visible users</span>
                <span className="font-semibold text-white">{filteredUsers.length}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <StatCard label="Total users" value={stats.total} helper="All profiles loaded from local JSON" />
        <StatCard label="Active users" value={stats.active} helper="Currently marked as active" />
        <StatCard label="Inactive users" value={stats.inactive} helper="Profiles with disabled status" />
      </div>

      <div className="glass-card grid gap-4 rounded-[28px] p-6 md:grid-cols-2">
        <TextField
          label="Search by name, profession, city"
          value={search}
          onChange={handleSearchChange}
          fullWidth
          InputLabelProps={{ style: { color: '#94a3b8' } }}
          InputProps={{ style: { color: '#e2e8f0', borderRadius: 18 } }}
          sx={{
            '& .MuiOutlinedInput-root fieldset': { borderColor: 'rgba(148,163,184,0.25)' },
            '& .MuiOutlinedInput-root:hover fieldset': { borderColor: '#6366f1' },
          }}
        />

        <TextField
          select
          label="Filter by status"
          value={status}
          onChange={handleStatusChange}
          fullWidth
          InputLabelProps={{ style: { color: '#94a3b8' } }}
          InputProps={{ style: { color: '#e2e8f0', borderRadius: 18 } }}
          sx={{
            '& .MuiOutlinedInput-root fieldset': { borderColor: 'rgba(148,163,184,0.25)' },
            '& .MuiOutlinedInput-root:hover fieldset': { borderColor: '#6366f1' },
          }}
        >
          <MenuItem value="All">All</MenuItem>
          <MenuItem value="Active">Active</MenuItem>
          <MenuItem value="Inactive">Inactive</MenuItem>
        </TextField>
      </div>

      <UserTable users={filteredUsers} />
    </section>
  )
}
