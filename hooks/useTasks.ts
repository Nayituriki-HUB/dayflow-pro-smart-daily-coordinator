
import { useState, useCallback } from 'react';
import { Task, Category } from '../types';

const initialTasks: Task[] = [
  { id: '1', title: 'Morning Stand-up Meeting', category: Category.Work, time: '09:00 AM', completed: false },
  { id: '2', title: 'Buy groceries', category: Category.Errands, time: '11:30 AM', completed: false },
  { id: '3', title: 'Call mom', category: Category.Family, time: '01:00 PM', completed: false },
  { id: '4', title: '30-minute workout', category: Category.Personal, time: '05:30 PM', completed: true },
  { id: '5', title: 'Work on Q3 report', category: Category.Work, time: '02:00 PM', completed: false },
];

export const useTasks = () => {
  const [tasks, setTasks] = useState<Task[]>(initialTasks);

  const addTask = useCallback((task: Omit<Task, 'id' | 'completed'>) => {
    const newTask: Task = {
      ...task,
      id: new Date().toISOString(),
      completed: false,
    };
    setTasks(prevTasks => [...prevTasks, newTask]);
  }, []);

  const updateTask = useCallback((updatedTask: Task) => {
    setTasks(prevTasks => prevTasks.map(task => (task.id === updatedTask.id ? updatedTask : task)));
  }, []);

  const deleteTask = useCallback((taskId: string) => {
    setTasks(prevTasks => prevTasks.filter(task => task.id !== taskId));
  }, []);

  const toggleTaskCompletion = useCallback((taskId: string) => {
    setTasks(prevTasks =>
      prevTasks.map(task =>
        task.id === taskId ? { ...task, completed: !task.completed } : task
      )
    );
  }, []);
  
  const reorderTasks = useCallback((reorderedTasks: Task[]) => {
      setTasks(reorderedTasks);
  }, []);

  return {
    tasks,
    setTasks,
    addTask,
    updateTask,
    deleteTask,
    toggleTaskCompletion,
    reorderTasks
  };
};
