export default function StatCard({ label, value, icon: Icon, color = 'text-indigo-600 bg-indigo-50' }) {
  return (
    <div className="bg-white p-4 rounded-xl border border-slate-200 flex items-center gap-3.5">
      {Icon && (
        <div className={`p-2.5 rounded-lg ${color}`}>
          <Icon className="w-5 h-5" />
        </div>
      )}
      <div>
        <p className="text-xs font-medium text-slate-500">{label}</p>
        <p className="text-xl font-bold text-slate-800">{value}</p>
      </div>
    </div>
  );
}