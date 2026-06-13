'use client';

import { useTaskStore } from '@/store/useTaskStore';
import { CheckCircle2, Circle, ListTodo, AlertCircle } from 'lucide-react';

export default function TaskStats() {
  const tasks = useTaskStore((state) => state.tasks);
  
  const total = tasks.length;
  const completed = tasks.filter((t) => t.completed).length;
  const pending = total - completed;
  
  const completionRate = total > 0 ? Math.round((completed / total) * 100) : 0;
  
  const lowCount = tasks.filter((t) => t.priority === 'low').length;
  const mediumCount = tasks.filter((t) => t.priority === 'medium').length;
  const highCount = tasks.filter((t) => t.priority === 'high').length;

  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
      {/* Total Card */}
      <div className="bg-white border border-slate-200 rounded-2xl p-5 flex items-center justify-between shadow-sm">
        <div>
          <p className="text-sm text-slate-500 font-medium">Total Tasks</p>
          <h3 className="text-3xl font-bold text-slate-800 mt-1">{total}</h3>
        </div>
        <div className="p-3 bg-slate-100 rounded-xl text-slate-500">
          <ListTodo size={24} />
        </div>
      </div>

      {/* Completed Card */}
      <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm md:col-span-2">
        <div className="flex items-center justify-between mb-2">
          <div>
            <p className="text-sm text-slate-500 font-medium">Task Progress</p>
            <h3 className="text-3xl font-bold text-slate-800 mt-1">
              {completed} <span className="text-sm font-normal text-slate-400">/ {total} completed ({completionRate}%)</span>
            </h3>
          </div>
          <div className="p-3 bg-emerald-500/10 rounded-xl text-emerald-600">
            <CheckCircle2 size={24} />
          </div>
        </div>
        <div className="w-full bg-slate-100 rounded-full h-2 mt-4 overflow-hidden">
          <div 
            className="bg-gradient-to-r from-violet-500 to-indigo-500 h-2 rounded-full transition-all duration-500 ease-out"
            style={{ width: `${completionRate}%` }}
          />
        </div>
      </div>

      {/* Pending Card */}
      <div className="bg-white border border-slate-200 rounded-2xl p-5 flex items-center justify-between shadow-sm">
        <div>
          <p className="text-sm text-slate-500 font-medium">Pending Tasks</p>
          <h3 className="text-3xl font-bold text-slate-800 mt-1">{pending}</h3>
        </div>
        <div className="p-3 bg-amber-500/10 rounded-xl text-amber-600">
          <Circle size={24} />
        </div>
      </div>

      {/* Priority Breakdown */}
      <div className="md:col-span-4 bg-slate-100/50 border border-slate-200/60 rounded-2xl p-4 flex flex-wrap gap-6 items-center justify-between">
        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-400">
          <AlertCircle size={14} />
          <span>Priority Breakdown</span>
        </div>
        <div className="flex flex-wrap gap-4 md:gap-8 flex-1 md:justify-end">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
            <span className="text-sm text-slate-600 font-medium">Low: <strong className="text-slate-800">{lowCount}</strong></span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-amber-500" />
            <span className="text-sm text-slate-600 font-medium">Medium: <strong className="text-slate-800">{mediumCount}</strong></span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-rose-500" />
            <span className="text-sm text-slate-600 font-medium">High: <strong className="text-slate-800">{highCount}</strong></span>
          </div>
        </div>
      </div>
    </div>
  );
}
