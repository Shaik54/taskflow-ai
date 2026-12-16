import { Search } from 'lucide-react';

export default function TaskFilters({ filters, onChange }) {
  const update = (key, value) => onChange({ ...filters, [key]: value });

  return (
    <div className="bg-white p-3.5 rounded-xl border border-slate-200 flex flex-col sm:flex-row gap-2.5">
      <div className="relative flex-1">
        <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
        <input
          type="text"
          placeholder="Search title or category..."
          value={filters.search}
          onChange={(e) => update('search', e.target.value)}
          className="w-full pl-9 pr-3 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
        />
      </div>

      <select
        value={filters.status}
        onChange={(e) => update('status', e.target.value)}
        className="px-3 py-2 text-sm border border-slate-200 rounded-lg bg-white text-slate-700"
      >
        <option value="All">Status: All</option>
        <option value="Todo">Todo</option>
        <option value="In Progress">In Progress</option>
        <option value="Completed">Completed</option>
      </select>

      <select
        value={filters.priority}
        onChange={(e) => update('priority', e.target.value)}
        className="px-3 py-2 text-sm border border-slate-200 rounded-lg bg-white text-slate-700"
      >
        <option value="All">Priority: All</option>
        <option value="High">High</option>
        <option value="Medium">Medium</option>
        <option value="Low">Low</option>
      </select>

      <select
        value={filters.sort}
        onChange={(e) => update('sort', e.target.value)}
        className="px-3 py-2 text-sm border border-slate-200 rounded-lg bg-white text-slate-700"
      >
        <option value="deadline">Sort: Deadline</option>
        <option value="priority">Sort: Priority</option>
      </select>
    </div>
  );
}