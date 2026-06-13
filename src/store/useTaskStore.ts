import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export type Priority = 'low' | 'medium' | 'high';
export type TaskFilter = 'all' | 'pending' | 'done';

export interface Task {
  id: string;
  title: string;
  priority: Priority;
  completed: boolean;
  createdAt: number;
}

export interface TaskState {
  tasks: Task[];
  activeFilter: TaskFilter;
  addTask: (title: string, priority: Priority) => void;
  toggleDone: (id: string) => void;
  deleteTask: (id: string) => void;
  setFilter: (filter: TaskFilter) => void;
  clearCompleted: () => void;
}

export const useTaskStore = create<TaskState>()(
  persist(
    (set) => ({
      tasks: [],
      activeFilter: 'all',
      
      addTask: (title, priority) =>
        set((state) => ({
          tasks: [
            {
              id: Math.random().toString(36).substring(2, 9),
              title: title.trim(),
              priority,
              completed: false,
              createdAt: Date.now(),
            },
            ...state.tasks,
          ],
        })),

      toggleDone: (id) =>
        set((state) => ({
          tasks: state.tasks.map((task) =>
            task.id === id ? { ...task, completed: !task.completed } : task
          ),
        })),

      deleteTask: (id) =>
        set((state) => ({
          tasks: state.tasks.filter((task) => task.id !== id),
        })),

      setFilter: (activeFilter) =>
        set({ activeFilter }),

      clearCompleted: () =>
        set((state) => ({
          tasks: state.tasks.filter((task) => !task.completed),
        })),
    }),
    {
      name: 'task-manager-storage',
    }
  )
);
