export default function StatCard({ label, value, helper }) {
  return (
    <div className="glass-card rounded-[28px] p-5 shadow-neon">
      <p className="text-sm text-slate-400">{label}</p>
      <h2 className="mt-2 text-4xl font-black text-white">{value}</h2>
      <p className="mt-2 text-sm text-slate-500">{helper}</p>
    </div>
  )
}
