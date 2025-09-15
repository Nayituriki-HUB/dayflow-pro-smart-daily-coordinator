import React, { useRef } from 'react';
import { Task } from '../types';
import { TaskItem } from './TaskItem';

interface TaskListProps {
  tasks: Task[];
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onReorder: (draggedId: string, targetId: string) => void;
}

export const TaskList: React.FC<TaskListProps> = ({ tasks, onToggle, onDelete, onReorder }) => {
  const dragItem = useRef<string | null>(null);
  const dragOverItem = useRef<string | null>(null);

  const handleDragStart = (e: React.DragEvent<HTMLDivElement>, task: Task) => {
    dragItem.current = task.id;
  };
  
  const handleDragEnter = (e: React.DragEvent<HTMLDivElement>, task: Task) => {
    dragOverItem.current = task.id;
  };

  const handleDragEnd = () => {
    if (dragItem.current && dragOverItem.current && dragItem.current !== dragOverItem.current) {
      onReorder(dragItem.current, dragOverItem.current);
    }
    dragItem.current = null;
    dragOverItem.current = null;
  };

  return (
    <div>
      {tasks.length === 0 ? (
        <div className="text-center py-10 px-4 bg-slate-800/50 rounded-lg border-2 border-dashed border-slate-700">
            <h3 className="text-slate-300 font-semibold">No Tasks Found</h3>
            <p className="text-slate-500 mt-1">Try adjusting your search or add a new task.</p>
        </div>
      ) : (
        tasks.map((task) => (
          <div
            key={task.id}
            onDragStart={(e) => handleDragStart(e, task)}
            onDragEnter={(e) => handleDragEnter(e, task)}
            onDragEnd={handleDragEnd}
            onDragOver={(e) => e.preventDefault()}
            draggable
          >
            <TaskItem 
                task={task} 
                onToggle={onToggle} 
                onDelete={onDelete} 
                draggableProps={{}}
            />
          </div>
        ))
      )}
    </div>
  );
};
