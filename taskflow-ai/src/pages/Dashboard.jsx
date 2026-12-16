import { useState, useEffect, useMemo } from 'react';
import { Plus, Sparkles, Loader2, FolderOpen, LogOut } from 'lucide-react';
import { taskService } from '../services/taskService';
import TaskStats from '../components/TaskStats';
import TaskFilters from '../components/TaskFilters';
import TaskCard from '../components/TaskCard';
import TaskModal from '../components/TaskModal';

const WEIGHT = { High: 3, Medium: 2, Low: 1 };

export default function Dashboard({ user, onLogout }) {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [filters, setFilters] = useState({ search: '', status: 'All', priority: 'All', sort: 'deadline' });
  const [modalOpen, setModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState(null);

  useEffect(() => {
    taskService
      .getAll()
      .then(setTasks)
      .catch((err) => setError(err.message || 'Failed to load tasks.'))
      .finally(() => setLoading(false));
  }, []);

  const handleSave = async (data) => {
    try {
      if (editingTask) {
        const updated = await taskService.update(editingTask.id, data);
        setTasks((prev) => prev.map((t) => (t.id === updated.id ? updated : t)));
      } else {
        const created = await taskService.create(data);
        setTasks((prev) => [created, ...prev]);
      }
      setEditingTask(null);
    } catch (err) {
      setError(err.message);
    }
  };

  const handleDelete = async (id) => {
    try {
      await taskService.remove(id);
      setTasks((prev) => prev.filter((t) => t.id !== id));
    } catch (err) {
      setError(err.message);
    }
  };

  const handleStatusChange = async (id, status) => {
    try {
      const updated = await taskService.update(id, { status });
      setTasks((prev) => prev.map((t) => (t.id === updated.id ? updated : t)));
    } catch (err) {
      setError(err.message);
    }
  };

  const visibleTasks = useMemo(() => {
    return tasks
      .filter((t) => {
        const q = filters.search.toLowerCase();
        const matchText = t.title.toLowerCase().includes(q) || t.category?.toLowerCase().includes(q);
        const matchStatus = filters.status === 'All' || t.status === filters.status;
        const matchPriority = filters.priority === 'All' || t.priority === filters.priority;
        return matchText && matchStatus && matchPriority;
      })
      .sort((a, b) => {
        if (filters.sort === 'priority') return WEIGHT[b.priority] - WEIGHT[a.priority];
        if (!a.deadline) return 1;
        if (!b.deadline) return -1;
        return new Date(a.deadline) - new Date(b.deadline);
      });
  }, [tasks, filters]);

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="bg-white border-b border-slate-200 sticky top-0 z-10">
        <div className="max-w-5xl mx-auto px-4 h-14 flex items-center justify-between">
          <div className="flex items-center gap-2 font-bold text-slate-800">
            <Sparkles className="w-5 h-5 text-indigo-600" />
            <span>TaskFlow AI</span>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-xs font-medium text-slate-500 hidden sm:inline">
              Hi, {user?.name}
            </span>
            <button
              onClick={() => {
                setEditingTask(null);
                setModalOpen(true);
              }}
              className="inline-flex items-center gap-1.5 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold px-3.5 py-1.5 rounded-lg"
            >
              <Plus className="w-4 h-4" /> New Task
            </button>
            <button
              onClick={onLogout}
              title="Logout"
              className="p-2 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 py-6 space-y-5">
        <TaskStats tasks={tasks} />
        <TaskFilters filters={filters} onChange={setFilters} />

        {loading ? (
          <div className="py-16 text-center text-slate-500">
            <Loader2 className="w-7 h-7 animate-spin text-indigo-600 mx-auto mb-2" />
            <p className="text-sm">Loading tasks...</p>
          </div>
        ) : error ? (
          <div className="bg-rose-50 text-rose-700 p-4 rounded-xl text-sm border border-rose-200">{error}</div>
        ) : visibleTasks.length === 0 ? (
          <div className="bg-white border border-dashed border-slate-300 rounded-xl p-10 text-center">
            <FolderOpen className="w-8 h-8 text-slate-400 mx-auto mb-2" />
            <p className="text-sm font-medium text-slate-700">No tasks found</p>
            <p className="text-xs text-slate-400 mt-0.5">Create a task or clear your filters.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {visibleTasks.map((task) => (
              <TaskCard
                key={task.id}
                task={task}
                onEdit={(t) => {
                  setEditingTask(t);
                  setModalOpen(true);
                }}
                onDelete={handleDelete}
                onStatusChange={handleStatusChange}
              />
            ))}
          </div>
        )}
      </main>

      <TaskModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        onSave={handleSave}
        editingTask={editingTask}
      />
    </div>
  );
}