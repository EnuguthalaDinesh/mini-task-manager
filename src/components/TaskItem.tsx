'use client';

import { Task, useTaskStore } from '@/store/useTaskStore';
import { Trash2, Calendar, Check } from 'lucide-react';

interface TaskItemProps {
  task: Task;
}

export default function TaskItem({ task }: TaskItemProps) {
  const toggleDone = useTaskStore((state) => state.toggleDone);
  const deleteTask = useTaskStore((state) => state.deleteTask);

  const priorityStyles = {
    low: 'bg-emerald-500/10 text-emerald-600 border-emerald-500/20',
    medium: 'bg-amber-500/10 text-amber-600 border-amber-500/20',
    high: 'bg-rose-500/10 text-rose-600 border-rose-500/20',
  };

  const formattedDate = new Date(task.createdAt).toLocaleDateString(undefined, {
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });

  return (
    <div
      className={`group flex items-center justify-between p-4 bg-white border rounded-2xl task-transition hover:bg-slate-50 hover:scale-[1.01] hover:shadow-sm animate-task-in ${
        task.completed ? 'border-slate-200/60 bg-slate-100/40' : 'border-slate-200'
      }`}
    >
      <div className="flex items-center gap-3.5 flex-1 min-w-0">
        {/* Custom Toggle Checkbox */}
        <button
          onClick={() => toggleDone(task.id)}
          className={`flex items-center justify-center w-5.5 h-5.5 rounded-lg border-2 task-transition cursor-pointer shrink-0 ${
            task.completed
              ? 'bg-violet-600 border-violet-600 text-white'
              : 'border-slate-300 hover:border-violet-500/80 hover:bg-violet-500/5'
          }`}
          aria-label={task.completed ? 'Mark task as pending' : 'Mark task as completed'}
        >
          {task.completed && <Check size={12} strokeWidth={3} className="animate-[scaleIn_0.15s_ease-out]" />}
        </button>

        {/* Task Details */}
        <div className="flex-1 min-w-0" onClick={() => toggleDone(task.id)}>
          <p
            className={`text-sm font-medium truncate cursor-pointer select-none ${
              task.completed ? 'text-slate-400 line-through decoration-slate-300' : 'text-slate-700'
            }`}
          >
            {task.title}
          </p>
          <div className="flex items-center gap-1.5 mt-1 text-[10px] text-slate-400">
            <Calendar size={10} />
            <span>{formattedDate}</span>
          </div>
        </div>
      </div>

      {/* Badges & Actions */}
      <div className="flex items-center gap-3 ml-4 shrink-0">
        {/* Priority Badge */}
        <span
          className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider border capitalize ${
            priorityStyles[task.priority]
          }`}
        >
          {task.priority}
        </span>

        {/* Delete Button */}
        <button
          onClick={() => deleteTask(task.id)}
          className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-500/5 opacity-0 group-hover:opacity-100 focus:opacity-100 transition-all duration-200 cursor-pointer"
          title="Delete task"
        >
          <Trash2 size={14} />
        </button>
      </div>
    </div>
  );
}
