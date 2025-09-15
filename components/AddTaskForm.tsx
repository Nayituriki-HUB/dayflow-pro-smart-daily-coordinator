
import React, { useState } from 'react';
import { Task, Category } from '../types';
import { CATEGORIES, FREE_PLAN_TASK_LIMIT } from '../constants';
import { suggestTimeSlot } from '../services/geminiService';
import { PlusIcon, SparklesIcon, LockClosedIcon } from './icons';

interface AddTaskFormProps {
  onAddTask: (task: Omit<Task, 'id' | 'completed'>) => void;
  tasks: Task[];
  isPro: boolean;
}

export const AddTaskForm: React.FC<AddTaskFormProps> = ({ onAddTask, tasks, isPro }) => {
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<Category>(Category.Personal);
  const [time, setTime] = useState('');
  const [location, setLocation] = useState('');
  const [suggestedTimes, setSuggestedTimes] = useState<string[]>([]);
  const [isSuggesting, setIsSuggesting] = useState(false);

  const atTaskLimit = !isPro && tasks.length >= FREE_PLAN_TASK_LIMIT;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (title.trim() && !atTaskLimit) {
      onAddTask({ title, category, time, location });
      setTitle('');
      setTime('');
      setLocation('');
      setSuggestedTimes([]);
    }
  };

  const handleSuggestTime = async () => {
      if(!title.trim()) return;
      setIsSuggesting(true);
      const suggestions = await suggestTimeSlot(tasks, title);
      setSuggestedTimes(suggestions);
      setIsSuggesting(false);
  }

  return (
    <div className="p-4 bg-slate-800/50 border border-slate-700 rounded-lg mb-6">
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
            <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder={atTaskLimit ? "Upgrade to Pro to add more tasks" : "Add a new task..."}
                className="w-full bg-slate-700 text-white p-3 rounded-md border border-slate-600 focus:ring-2 focus:ring-violet-500 focus:outline-none placeholder-slate-400"
                disabled={atTaskLimit}
            />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <select
                value={category}
                onChange={(e) => setCategory(e.target.value as Category)}
                className="w-full bg-slate-700 text-white p-3 rounded-md border border-slate-600 focus:ring-2 focus:ring-violet-500 focus:outline-none"
                disabled={atTaskLimit}
            >
                {CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>{cat}</option>
                ))}
            </select>
            <input
                type="text"
                value={time}
                onChange={(e) => setTime(e.target.value)}
                placeholder="Time (e.g., 10:30 AM)"
                className="w-full bg-slate-700 text-white p-3 rounded-md border border-slate-600 focus:ring-2 focus:ring-violet-500 focus:outline-none"
                disabled={atTaskLimit}
            />
        </div>
        <div>
            <input
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="Location (optional)"
                className="w-full bg-slate-700 text-white p-3 rounded-md border border-slate-600 focus:ring-2 focus:ring-violet-500 focus:outline-none placeholder-slate-400"
                disabled={atTaskLimit}
            />
        </div>
        {suggestedTimes.length > 0 && (
            <div className="flex flex-wrap gap-2 pt-2">
                <span className="text-sm text-slate-400 self-center">Suggestions:</span>
                {suggestedTimes.map((suggestion, index) => (
                    <button key={index} type="button" onClick={() => setTime(suggestion)} className="px-3 py-1 bg-slate-600 hover:bg-violet-500 text-slate-200 rounded-full text-sm transition-colors">
                        {suggestion}
                    </button>
                ))}
            </div>
        )}
        <div className="flex justify-between items-center pt-2">
            <button
                type="button"
                onClick={handleSuggestTime}
                disabled={isSuggesting || atTaskLimit || !title.trim()}
                className="flex items-center px-4 py-2 bg-slate-600/50 hover:bg-slate-600 text-slate-200 text-sm font-semibold rounded-lg disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
                <SparklesIcon className="w-5 h-5 mr-2" />
                {isSuggesting ? 'Thinking...' : 'Suggest Time'}
            </button>
            <button
                type="submit"
                disabled={atTaskLimit}
                className="flex items-center px-6 py-2 bg-violet-600 hover:bg-violet-700 text-white font-bold rounded-lg disabled:bg-slate-700 disabled:cursor-not-allowed disabled:text-slate-400 transition-colors"
            >
                {atTaskLimit ? <LockClosedIcon className="w-5 h-5 mr-2" /> : <PlusIcon className="w-5 h-5 mr-2" />}
                {atTaskLimit ? 'Limit Reached' : 'Add Task'}
            </button>
        </div>
      </form>
    </div>
  );
};