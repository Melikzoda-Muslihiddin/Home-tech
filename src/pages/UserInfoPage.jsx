import { Avatar, Button, Chip } from '@mui/material'
import { Link, useParams } from 'react-router-dom'
import usersJson from '../data/users.json'
import { User } from '../models/User'

function InfoCard({ label, value }) {
  return (
    <div className="rounded-[24px] border border-white/10 bg-slate-950/40 p-4">
      <p className="text-sm text-slate-400">{label}</p>
      <p className="mt-2 text-lg font-semibold text-white">{value}</p>
    </div>
  )
}

export default function UserInfoPage() {
  const { id } = useParams()
  const user = usersJson.map((item) => new User(item)).find((item) => String(item.id) === id)

  if (!user) {
    return (
      <div className="glass-card rounded-[28px] p-10 text-center">
        <h1 className="text-3xl font-bold text-white">User not found</h1>
        <div className="mt-6">
          <Button component={Link} to="/" variant="contained">
            Back to dashboard
          </Button>
        </div>
      </div>
    )
  }

  return (
    <section className="grid gap-6 lg:grid-cols-[330px_1fr]">
      <div className="glass-card rounded-[30px] p-6 shadow-neon">
        <div className="flex flex-col items-center text-center">
          <Avatar src={user.avatar} alt={user.fullName} sx={{ width: 136, height: 136, border: '4px solid rgba(99,102,241,0.55)' }} />
          <h1 className="mt-4 text-3xl font-black text-white">{user.fullName}</h1>
          <p className="mt-1 text-slate-400">{user.profession}</p>
          <div className="mt-4">
            <Chip label={user.status} color={user.isActive ? 'success' : 'default'} />
          </div>
          <Button component={Link} to="/" variant="outlined" sx={{ marginTop: 3, borderRadius: 999, color: '#e2e8f0', borderColor: 'rgba(148,163,184,0.28)' }}>
            Back
          </Button>
        </div>
      </div>

      <div className="space-y-6">
        <div className="glass-card rounded-[30px] p-6 shadow-neon">
          <h2 className="mb-4 text-2xl font-black text-white">Profile analytics</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            <InfoCard label="Age" value={`${user.age} years`} />
            <InfoCard label="City" value={user.city} />
            <InfoCard label="Email" value={user.email} />
            <InfoCard label="Phone" value={user.phone} />
            <InfoCard label="Monthly salary" value={`$${user.salary}`} />
            <InfoCard label="Yearly salary" value={`$${user.yearlySalary}`} />
          </div>
        </div>

        <div className="glass-card rounded-[30px] p-6 shadow-neon">
          <h2 className="mb-4 text-2xl font-black text-white">About user</h2>
          <p className="leading-8 text-slate-300">{user.bio}</p>
        </div>
      </div>
    </section>
  )
}
