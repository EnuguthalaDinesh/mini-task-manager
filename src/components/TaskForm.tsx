'use client';

import React, { useState } from 'react';
import { useTaskStore, Priority } from '@/store/useTaskStore';
import { Plus, AlertCircle } from 'lucide-react';

export default function TaskForm() {
  const addTask = useTaskStore((state) => state.addTask);
  const [title, setTitle] = useState('');
  const [priority, setPriority] = useState<Priority>('medium');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) {
      setError('Task title is required');
      return;
    }
    setError('');
    addTask(title, priority);
    setTitle('');
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm mb-8">
      <h2 className="text-lg font-semibold text-slate-800 mb-4 flex items-center gap-2">
        Create New Task
      </h2>

      <div className="space-y-4">
        {/* Title Input */}
        <div>
          <label htmlFor="task-title" className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
            Task Title
          </label>
          <div className="relative">
            <input
              type="text"
              id="task-title"
              value={title}
              onChange={(e) => {
                setTitle(e.target.value);
                if (e.target.value.trim()) setError('');
              }}
              placeholder="e.g. Complete Clary Team take-home task..."
              className={`w-full bg-slate-50 text-slate-900 placeholder-slate-400 rounded-xl px-4 py-3 border text-sm focus:outline-none focus:ring-4 focus:ring-violet-500/5 focus:border-violet-500 focus:bg-white transition-all duration-200 ${
                error ? 'border-rose-500 focus:border-rose-500 focus:ring-rose-500/5' : 'border-slate-200'
              }`}
            />
          </div>
          {error && (
            <div className="flex items-center gap-1.5 mt-2 text-xs text-rose-500 animate-pulse">
              <AlertCircle size={14} />
              <span>{error}</span>
            </div>
          )}
        </div>

        {/* Priority Selector & Submit Button Row */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="flex-1">
            <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
              Priority Level
            </label>
            <div className="grid grid-cols-3 gap-2">
              {(['low', 'medium', 'high'] as Priority[]).map((p) => {
                const colors = {
                  low: {
                    active: 'bg-emerald-500/10 border-emerald-500 text-emerald-700 shadow-sm',
                    inactive: 'border-slate-200 text-slate-500 hover:border-emerald-500/30 hover:text-emerald-600',
                  },
                  medium: {
                    active: 'bg-amber-500/10 border-amber-500 text-amber-700 shadow-sm',
                    inactive: 'border-slate-200 text-slate-500 hover:border-amber-500/30 hover:text-amber-600',
                  },
                  high: {
                    active: 'bg-rose-500/10 border-rose-500 text-rose-700 shadow-sm',
                    inactive: 'border-slate-200 text-slate-500 hover:border-rose-500/30 hover:text-rose-600',
                  },
                };

                const isSelected = priority === p;

                return (
                  <button
                    key={p}
                    type="button"
                    onClick={() => setPriority(p)}
                    className={`py-2 px-3 border rounded-xl text-xs font-bold capitalize transition-all duration-200 cursor-pointer ${
                      isSelected ? colors[p].active : colors[p].inactive
                    }`}
                  >
                    {p}
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <button
              type="submit"
              className="w-full md:w-auto bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 active:scale-95 text-white font-semibold text-sm rounded-xl px-5 py-3 flex items-center justify-center gap-2 cursor-pointer shadow-[0_4px_12px_rgba(109,40,217,0.15)] hover:shadow-[0_4px_20px_rgba(109,40,217,0.25)] transition-all duration-200"
            >
              <Plus size={16} />
              <span>Add Task</span>
            </button>
          </div>
        </div>
      </div>
    </form>
  );
}
