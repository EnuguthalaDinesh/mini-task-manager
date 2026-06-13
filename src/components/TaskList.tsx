'use client';

import { useTaskStore } from '@/store/useTaskStore';
import TaskItem from './TaskItem';
import { ClipboardList, Sparkles } from 'lucide-react';

export default function TaskList() {
  const tasks = useTaskStore((state) => state.tasks);
  const activeFilter = useTaskStore((state) => state.activeFilter);

  const filteredTasks = tasks.filter((task) => {
    if (activeFilter === 'pending') return !task.completed;
    if (activeFilter === 'done') return task.completed;
    return true; // 'all'
  });

  if (filteredTasks.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-12 px-4 bg-slate-100/30 border border-slate-200 border-dashed rounded-3xl text-center shadow-inner">
        {/* Modern Illustration */}
        <div className="w-16 h-16 rounded-2xl bg-white flex items-center justify-center text-slate-400 mb-4 border border-slate-200 shadow-sm relative">
          <ClipboardList size={28} className="text-slate-300" />
          {activeFilter === 'pending' && tasks.length > 0 && (
            <Sparkles size={16} className="absolute -top-1 -right-1 text-violet-500 animate-pulse" />
          )}
        </div>
        
        <h3 className="text-sm font-bold text-slate-600">
          {activeFilter === 'all'
            ? 'No Tasks Found'
            : activeFilter === 'pending'
            ? 'All Caught Up!'
            : 'No Completed Tasks'}
        </h3>
        <p className="text-xs text-slate-400 mt-1 max-w-[280px]">
          {activeFilter === 'all'
            ? 'Get started by creating your first task using the input field above.'
            : activeFilter === 'pending'
            ? 'You have completed all your tasks! Enjoy your free time.'
            : 'Tasks you mark as done will show up here.'}
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {filteredTasks.map((task) => (
        <TaskItem key={task.id} task={task} />
      ))}
    </div>
  );
}
