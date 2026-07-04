export default function StatCard({ label, value, sub, subColor = "text-success" }) {
  return (
    <div className="flex-1 min-w-[180px] bg-surface border border-border rounded-xl px-5 py-4">
      <div className="text-xs font-medium text-muted mb-2">{label}</div>
      <div className="font-mono text-2xl font-semibold text-ink">{value}</div>
      {sub && <div className={`text-xs font-medium mt-1.5 ${subColor}`}>{sub}</div>}
    </div>
  );
}
