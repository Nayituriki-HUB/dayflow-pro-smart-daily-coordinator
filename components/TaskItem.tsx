
import React from 'react';
import { Task } from '../types';
import { CATEGORY_COLORS, CATEGORY_TEXT_COLORS } from '../constants';

interface TaskItemProps {
  task: Task;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  draggableProps: object;
}

export const TaskItem: React.FC<TaskItemProps> = ({ task, onToggle, onDelete, draggableProps }) => {
  const categoryColor = CATEGORY_COLORS[task.category];
  const categoryTextColor = CATEGORY_TEXT_COLORS[task.category];

  return (
    <div
      {...draggableProps}
      className={`flex items-center p-4 bg-slate-800 rounded-lg border border-slate-700 mb-2 cursor-grab active:cursor-grabbing transition-all ${task.completed ? 'opacity-50' : ''}`}
    >
      <div className={`w-1.5 h-10 rounded-full ${categoryColor} mr-4`}></div>
      <input
        type="checkbox"
        checked={task.completed}
        onChange={() => onToggle(task.id)}
        className="form-checkbox h-5 w-5 rounded text-violet-600 bg-slate-700 border-slate-600 focus:ring-violet-500"
      />
      <div className="flex-grow mx-4">
        <p className={`font-medium text-slate-200 ${task.completed ? 'line-through' : ''}`}>
          {task.title}
        </p>
        <div className="flex items-center space-x-2 text-sm text-slate-400 flex-wrap">
           <span>{task.time}</span>
           <span className="text-slate-600">&bull;</span>
           <span className={categoryTextColor}>{task.category}</span>
           {task.location && (
            <>
              <span className="text-slate-600">&bull;</span>
              <span className="flex items-center">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1 text-slate-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                {task.location}
              </span>
            </>
           )}
        </div>
      </div>
      <button onClick={() => onDelete(task.id)} className="text-slate-500 hover:text-red-500 transition-colors">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
        </svg>
      </button>
    </div>
  );
};