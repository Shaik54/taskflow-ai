import { Calendar, Pencil, Trash2, CheckSquare, Sparkles } from 'lucide-react';
import Badge from './Badge';

export default function TaskCard({ task, onEdit, onDelete, onStatusChange }) {
  const isDone = task.status === 'Completed';

  return (
    <div className={`bg-white p-4 rounded-xl border border-slate-200 flex flex-col justify-between gap-3 ${isDone ? 'opacity-75' : ''}`}>
      <div className="space-y-2">
        {/* Badges + Actions */}
        <div className="flex items-start justify-between gap-2">
          <div className="flex flex-wrap gap-1.5">
            <Badge text={task.priority} />
            <Badge text={task.status} />
            {task.category && <Badge text={task.category} />}
          </div>
          <div className="flex items-center gap-1 shrink-0">
            <button onClick={() => onEdit(task)} className="p-1.5 text-slate-400 hover:text-indigo-600 rounded-lg">
              <Pencil className="w-4 h-4" />
            </button>
            <button onClick={() => onDelete(task.id)} className="p-1.5 text-slate-400 hover:text-rose-600 rounded-lg">
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Title & Description */}
        <h3 className={`font-semibold text-slate-800 ${isDone ? 'line-through text-slate-400' : ''}`}>
          {task.title}
        </h3>
        {task.description && <p className="text-sm text-slate-600">{task.description}</p>}

        {/* AI Actionable Subtasks */}
        {task.subtasks?.length > 0 && (
          <div className="pt-2 border-t border-slate-100 space-y-1">
            <p className="text-xs font-medium text-indigo-600 flex items-center gap-1">
              <Sparkles className="w-3.5 h-3.5" /> Action Steps
            </p>
            {task.subtasks.map((step, i) => (
              <p key={i} className="text-xs text-slate-600 flex items-start gap-1.5">
                <CheckSquare className="w-3.5 h-3.5 text-slate-400 shrink-0 mt-0.5" />
                <span>{step}</span>
              </p>
            ))}
          </div>
        )}
      </div>

      {/* Footer */}
      <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
        <span className="inline-flex items-center gap-1">
          <Calendar className="w-3.5 h-3.5" />
          {task.deadline || 'No deadline'}
        </span>
        <select
          value={task.status}
          onChange={(e) => onStatusChange(task.id, e.target.value)}
          className="border border-slate-200 rounded-md px-2 py-1 text-xs bg-slate-50 text-slate-700"
        >
          <option value="Todo">Todo</option>
          <option value="In Progress">In Progress</option>
          <option value="Completed">Completed</option>
        </select>
      </div>
    </div>
  );
}