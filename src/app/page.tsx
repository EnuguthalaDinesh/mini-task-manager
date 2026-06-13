'use client';

import { useEffect, useState } from 'react';
import TaskStats from '@/components/TaskStats';
import TaskForm from '@/components/TaskForm';
import TaskFilters from '@/components/TaskFilters';
import TaskList from '@/components/TaskList';
import { CheckSquare, Info } from 'lucide-react';

export default function Home() {
  const [mounted, setMounted] = useState(false);

  // Prevent SSR hydration mismatch when loading persisted localStorage store
  useEffect(() => {
    const handle = requestAnimationFrame(() => {
      setMounted(true);
    });
    return () => cancelAnimationFrame(handle);
  }, []);

  if (!mounted) {
    return (
      <main className="flex-1 flex flex-col items-center justify-center p-6 bg-slate-50">
        <div className="w-10 h-10 border-4 border-slate-200 border-t-violet-600 rounded-full animate-spin" />
        <p className="text-slate-400 text-xs mt-3 font-medium animate-pulse">Initializing Dashboard...</p>
      </main>
    );
  }

  return (
    <main className="flex-1 w-full max-w-4xl mx-auto px-4 py-8 md:py-12 flex flex-col gap-6">
      {/* Top Banner - Interview Context */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 bg-violet-50 border border-violet-100 rounded-2xl shadow-sm">
        <div className="flex items-start gap-2.5">
          <Info size={18} className="text-violet-500 mt-0.5 shrink-0" />
          <div>
            <h4 className="text-xs font-bold text-violet-800">Clary Team React Engineer Interview Task</h4>
            <p className="text-[11px] text-slate-600 mt-0.5">
              Built with Next.js App Router, Zustand Store (Persisted), and Tailwind CSS.
            </p>
          </div>
        </div>
        <div className="flex gap-2">
          <span className="px-2.5 py-1 bg-white border border-slate-200 rounded-lg text-[10px] font-bold text-slate-500 tracking-wider shadow-sm">
            60 MINS
          </span>
          <span className="px-2.5 py-1 bg-white border border-slate-200 rounded-lg text-[10px] font-bold text-slate-500 tracking-wider shadow-sm">
            LOCAL STORAGE
          </span>
        </div>
      </div>

      {/* Header */}
      <header className="flex items-center gap-3 mt-4 mb-2">
        <div className="p-2.5 bg-gradient-to-tr from-violet-600 to-indigo-600 rounded-2xl text-white shadow-[0_4px_14px_rgba(109,40,217,0.2)]">
          <CheckSquare size={26} strokeWidth={2.5} />
        </div>
        <div>
          <h1 className="text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight">
            Taskly
          </h1>
          <p className="text-xs text-slate-500 font-medium">
            Manage your daily tasks with priority filtering & instant persistence.
          </p>
        </div>
      </header>

      {/* Statistics dashboard */}
      <section aria-label="Task statistics">
        <TaskStats />
      </section>

      {/* Task input form */}
      <section aria-label="Create task">
        <TaskForm />
      </section>

      {/* Tasks listing area */}
      <section aria-label="Tasks list" className="flex-1 flex flex-col">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-sm font-bold text-slate-500 uppercase tracking-wider">
            Your Tasks
          </h3>
        </div>
        <TaskFilters />
        <TaskList />
      </section>

      {/* Footer */}
      <footer className="mt-12 pt-6 border-t border-slate-200 text-center flex flex-col sm:flex-row sm:justify-between items-center gap-2">
        <p className="text-[10px] text-slate-400 font-medium">
          Taskly Task Manager • Designed & Built for React Engineer Interview
        </p>
        <div className="flex gap-4 text-[10px] font-bold text-slate-500">
          <span>Zustand Persistence</span>
          <span>Tailwind v4</span>
        </div>
      </footer>
    </main>
  );
}
