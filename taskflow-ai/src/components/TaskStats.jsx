import { CheckCircle2, Clock, AlertTriangle, ListTodo } from 'lucide-react';
import StatCard from './StatCard';

export default function TaskStats({ tasks }) {
  const total = tasks.length;
  const completed = tasks.filter((t) => t.status === 'Completed').length;
  const inProgress = tasks.filter((t) => t.status === 'In Progress').length;
  const highPriority = tasks.filter((t) => t.priority === 'High' && t.status !== 'Completed').length;
  const pct = total ? Math.round((completed / total) * 100) : 0;

  return (
    <div className="space-y-3">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <StatCard label="Total" value={total} icon={ListTodo} color="text-blue-600 bg-blue-50" />
        <StatCard label="In Progress" value={inProgress} icon={Clock} color="text-amber-600 bg-amber-50" />
        <StatCard label="High Priority" value={highPriority} icon={AlertTriangle} color="text-rose-600 bg-rose-50" />
        <StatCard label="Completed" value={`${completed} (${pct}%)`} icon={CheckCircle2} color="text-emerald-600 bg-emerald-50" />
      </div>

      <div className="bg-white p-3.5 rounded-xl border border-slate-200">
        <div className="flex justify-between text-xs font-medium text-slate-600 mb-1.5">
          <span>Overall Progress</span>
          <span>{pct}%</span>
        </div>
        <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
          <div className="bg-indigo-600 h-full transition-all duration-300" style={{ width: `${pct}%` }} />
        </div>
      </div>
    </div>
  );
}