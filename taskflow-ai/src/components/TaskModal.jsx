import { useState, useEffect } from 'react';
import { X, Sparkles, Loader2, Trash } from 'lucide-react';
import { taskService } from '../services/taskService';

const EMPTY_FORM = {
  title: '',
  description: '',
  priority: 'Medium',
  status: 'Todo',
  category: 'Work',
  deadline: '',
  subtasks: [],
};

export default function TaskModal({ isOpen, onClose, onSave, editingTask }) {
  const [form, setForm] = useState(EMPTY_FORM);
  const [aiLoading, setAiLoading] = useState(false);
  const [aiError, setAiError] = useState('');

  useEffect(() => {
    setForm(editingTask || EMPTY_FORM);
    setAiError('');
  }, [editingTask, isOpen]);

  if (!isOpen) return null;

  const update = (key, val) => setForm((prev) => ({ ...prev, [key]: val }));

  const handleAI = async () => {
    setAiError('');
    setAiLoading(true);
    try {
      const res = await taskService.generateAIPlan(form.title, form.category);
      setForm((prev) => ({ ...prev, description: res.description, subtasks: res.subtasks }));
    } catch (err) {
      setAiError(err.message);
    } finally {
      setAiLoading(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.title.trim()) return;
    onSave(form);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl w-full max-w-md border border-slate-200 shadow-xl overflow-hidden">
        <div className="flex items-center justify-between px-5 py-3.5 border-b border-slate-100">
          <h2 className="font-bold text-slate-800">{editingTask ? 'Edit Task' : 'New Task'}</h2>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-600">
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-5 space-y-3.5 max-h-[85vh] overflow-y-auto">
          {/* Title + AI Trigger */}
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Title *</label>
            <div className="flex gap-2">
              <input
                type="text"
                required
                placeholder="e.g., Implement JWT Authentication"
                value={form.title}
                onChange={(e) => update('title', e.target.value)}
                className="flex-1 px-3 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
              <button
                type="button"
                onClick={handleAI}
                disabled={aiLoading}
                className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-white bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 rounded-lg shrink-0"
              >
                {aiLoading ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Sparkles className="w-3.5 h-3.5" />}
                {aiLoading ? 'Working...' : 'AI Assist'}
              </button>
            </div>
            {aiError && <p className="text-xs text-rose-600 mt-1">{aiError}</p>}
          </div>

          {/* Description */}
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Description</label>
            <textarea
              rows={2}
              placeholder="Task details or click AI Assist..."
              value={form.description}
              onChange={(e) => update('description', e.target.value)}
              className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          {/* AI Generated Subtasks */}
          {form.subtasks.length > 0 && (
            <div className="bg-indigo-50/70 p-3 rounded-lg border border-indigo-100 space-y-1.5">
              <p className="text-xs font-semibold text-indigo-800">AI Actionable Steps</p>
              {form.subtasks.map((step, i) => (
                <div key={i} className="flex items-center justify-between gap-2 bg-white px-2.5 py-1.5 rounded border border-indigo-100 text-xs text-slate-700">
                  <span>{step}</span>
                  <button
                    type="button"
                    onClick={() => update('subtasks', form.subtasks.filter((_, idx) => idx !== i))}
                    className="text-slate-400 hover:text-rose-500"
                  >
                    <Trash className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>
          )}

          {/* Priority, Status, Category, Deadline */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Priority</label>
              <select
                value={form.priority}
                onChange={(e) => update('priority', e.target.value)}
                className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg bg-white"
              >
                <option value="Low">Low</option>
                <option value="Medium">Medium</option>
                <option value="High">High</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Status</label>
              <select
                value={form.status}
                onChange={(e) => update('status', e.target.value)}
                className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg bg-white"
              >
                <option value="Todo">Todo</option>
                <option value="In Progress">In Progress</option>
                <option value="Completed">Completed</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Category</label>
              <input
                type="text"
                placeholder="e.g., Backend"
                value={form.category}
                onChange={(e) => update('category', e.target.value)}
                className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Deadline</label>
              <input
                type="date"
                value={form.deadline}
                onChange={(e) => update('deadline', e.target.value)}
                className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg"
              />
            </div>
          </div>

          <div className="flex justify-end gap-2 pt-3 border-t border-slate-100">
            <button type="button" onClick={onClose} className="px-4 py-2 text-sm text-slate-600 hover:bg-slate-100 rounded-lg">
              Cancel
            </button>
            <button type="submit" className="px-4 py-2 text-sm font-semibold text-white bg-indigo-600 hover:bg-indigo-700 rounded-lg">
              {editingTask ? 'Save' : 'Create'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}