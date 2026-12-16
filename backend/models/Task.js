import mongoose from 'mongoose';

const taskSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    title: { type: String, required: true, trim: true },
    description: { type: String, default: '' },
    priority: { type: String, enum: ['Low', 'Medium', 'High'], default: 'Medium' },
    status: { type: String, enum: ['Todo', 'In Progress', 'Completed'], default: 'Todo' },
    category: { type: String, default: 'General', trim: true },
    deadline: { type: String, default: '' },
    subtasks: [{ type: String }],
  },
  { timestamps: true }
);

export default mongoose.model('Task', taskSchema);