
import React from 'react';
import { Task } from '../types';
import { CATEGORY_COLORS, CATEGORY_TEXT_COLORS } from '../constants';

interface CalendarViewProps {
  tasks: Task[];
}

const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

export const CalendarView: React.FC<CalendarViewProps> = ({ tasks }) => {
    // This is a simplified simulation. We'll place all tasks on "today" for demonstration.
    const todayIndex = new Date().getDay();

  return (
    <div className="bg-slate-800/50 p-4 rounded-lg border border-slate-700">
        <div className="grid grid-cols-7 gap-2 text-center text-xs font-semibold text-slate-400 mb-2">
            {DAYS.map(day => <div key={day}>{day}</div>)}
        </div>
        <div className="grid grid-cols-7 gap-px bg-slate-700 rounded-md overflow-hidden">
            {DAYS.map((_, index) => (
                <div key={index} className="bg-slate-800 min-h-[120px] p-2">
                    <span className={`text-sm ${index === todayIndex ? 'font-bold text-violet-400' : 'text-slate-500'}`}>
                        {new Date().getDate() - todayIndex + index}
                    </span>
                    {index === todayIndex && (
                         <div className="mt-2 space-y-1">
                            {tasks.slice(0, 4).map(task => (
                                <div key={task.id} className={`p-1 rounded-md text-xs ${CATEGORY_COLORS[task.category]} bg-opacity-30 ${CATEGORY_TEXT_COLORS[task.category]} font-medium truncate`}>
                                   <span className="font-bold">{task.time}</span> {task.title}
                                </div>
                            ))}
                            {tasks.length > 4 && <div className="text-xs text-slate-400 text-center pt-1">+{tasks.length - 4} more</div>}
                        </div>
                    )}
                </div>
            ))}
        </div>
        <div className="text-xs text-slate-500 mt-2 text-center">*Calendar sync with Google, Outlook, and Apple is a Pro feature. This is a simplified view of today's tasks.</div>
    </div>
  );
};
