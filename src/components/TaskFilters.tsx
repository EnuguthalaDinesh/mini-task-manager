'use client';

import { useTaskStore, TaskFilter } from '@/store/useTaskStore';
import { Trash2 } from 'lucide-react';

export default function TaskFilters() {
  const activeFilter = useTaskStore((state) => state.activeFilter);
  const setFilter = useTaskStore((state) => state.setFilter);
  const tasks = useTaskStore((state) => state.tasks);
  const clearCompleted = useTaskStore((state) => state.clearCompleted);

  const totalCount = tasks.length;
  const pendingCount = tasks.filter((t) => !t.completed).length;
  const doneCount = tasks.filter((t) => t.completed).length;

  const filters: { id: TaskFilter; label: string; count: number }[] = [
    { id: 'all', label: 'All', count: totalCount },
    { id: 'pending', label: 'Pending', count: pendingCount },
    { id: 'done', label: 'Done', count: doneCount },
  ];

  return (
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
      {/* Filters Toggle Group */}
      <div className="flex bg-slate-200/50 border border-slate-200/80 p-1 rounded-xl w-fit">
        {filters.map((filter) => {
          const isActive = activeFilter === filter.id;
          return (
            <button
              key={filter.id}
              onClick={() => setFilter(filter.id)}
              className={`px-4 py-2 rounded-lg text-xs font-bold transition-all duration-200 flex items-center gap-2 cursor-pointer ${
                isActive
                  ? 'bg-white text-slate-800 shadow-sm border border-slate-200/60'
                  : 'text-slate-500 hover:text-slate-700'
              }`}
            >
              <span>{filter.label}</span>
              <span
                className={`px-1.5 py-0.5 rounded-full text-[10px] ${
                  isActive ? 'bg-violet-500/10 text-violet-600' : 'bg-slate-300/40 text-slate-500'
                }`}
              >
                {filter.count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Clear Completed Action */}
      {doneCount > 0 && (
        <button
          onClick={clearCompleted}
          className="flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-semibold text-rose-500 hover:text-rose-600 hover:bg-rose-500/5 rounded-xl transition-all duration-200 cursor-pointer border border-transparent hover:border-rose-500/20"
        >
          <Trash2 size={13} />
          <span>Clear Completed</span>
        </button>
      )}
    </div>
  );
}
