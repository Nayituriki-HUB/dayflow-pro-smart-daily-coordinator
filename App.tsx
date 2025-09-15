import React, { useState, useCallback } from 'react';
import { Header } from './components/Header';
import { AddTaskForm } from './components/AddTaskForm';
import { TaskList } from './components/TaskList';
import { ProModal } from './components/ProModal';
import { WellnessTip } from './components/WellnessTip';
import { CalendarView } from './components/CalendarView';
import { AnalyticsDashboard } from './components/AnalyticsDashboard';
import { SearchBar } from './components/SearchBar';
import { rescheduleDay } from './services/geminiService';
import { useTasks } from './hooks/useTasks';
import { View } from './types';
import { CalendarIcon, ChartBarIcon, ListBulletIcon, SparklesIcon, LockClosedIcon } from './components/icons';
import { FREE_PLAN_TASK_LIMIT } from './constants';


const App: React.FC = () => {
  const [isPro, setIsPro] = useState(false);
  const [showProModal, setShowProModal] = useState(false);
  const { tasks, setTasks, addTask, toggleTaskCompletion, deleteTask } = useTasks();
  const [currentView, setCurrentView] = useState<View>(View.Tasks);
  const [isRescheduling, setIsRescheduling] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const handleUpgrade = () => {
    setIsPro(true);
    setShowProModal(false);
  };
  
  const handleReschedule = async () => {
      if(!isPro) return;
      setIsRescheduling(true);
      const rescheduled = await rescheduleDay(tasks);
      setTasks(rescheduled);
      setIsRescheduling(false);
  };

  const handleReorder = useCallback((draggedId: string, targetId: string) => {
    const draggedIndex = tasks.findIndex(task => task.id === draggedId);
    const targetIndex = tasks.findIndex(task => task.id === targetId);
    if (draggedIndex === -1 || targetIndex === -1) return;

    const newTasks = [...tasks];
    const [draggedItem] = newTasks.splice(draggedIndex, 1);
    newTasks.splice(targetIndex, 0, draggedItem);
    setTasks(newTasks);
  }, [tasks, setTasks]);

  const filteredTasks = tasks.filter(task =>
    task.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    (task.location && task.location.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  const NavItem: React.FC<{ view: View; icon: React.ReactNode; children: React.ReactNode; isProFeature?: boolean }> = ({ view, icon, children, isProFeature }) => {
    const isActive = currentView === view;
    const isLocked = isProFeature && !isPro;

    return (
        <button 
            onClick={() => !isLocked && setCurrentView(view)}
            disabled={isLocked}
            className={`flex items-center w-full px-3 py-2.5 text-sm font-medium rounded-md transition-colors ${
                isActive ? 'bg-violet-600/20 text-violet-300' 
                : isLocked ? 'text-slate-500 cursor-not-allowed'
                : 'text-slate-400 hover:bg-slate-700/50 hover:text-slate-200'
            }`}
        >
            {icon}
            <span className="ml-3">{children}</span>
            {isLocked && <LockClosedIcon className="ml-auto w-4 h-4 text-slate-500" />}
        </button>
    )
  };

  const renderView = () => {
    switch(currentView) {
        case View.Calendar:
            return <CalendarView tasks={filteredTasks} />;
        case View.Analytics:
            if (!isPro) return <div className="text-center p-8 bg-slate-800/50 rounded-lg border-2 border-dashed border-slate-700">
                <h3 className="text-white font-semibold">This is a Pro Feature</h3>
                <p className="text-slate-400 mt-2">Upgrade to Pro to unlock detailed analytics and productivity reports.</p>
                <button onClick={() => setShowProModal(true)} className="mt-4 px-4 py-2 bg-violet-600 text-white rounded-lg">Upgrade Now</button>
            </div>
            return <AnalyticsDashboard tasks={filteredTasks} />;
        case View.Tasks:
        default:
            return (
                <>
                    <AddTaskForm onAddTask={addTask} tasks={tasks} isPro={isPro} />
                    {!isPro && <p className="text-center text-sm text-slate-400 mb-4">Free plan: {tasks.length}/{FREE_PLAN_TASK_LIMIT} tasks. Drag to reorder.</p>}
                    <TaskList tasks={filteredTasks} onToggle={toggleTaskCompletion} onDelete={deleteTask} onReorder={handleReorder} />
                </>
            );
    }
  };

  return (
    <div className="min-h-screen bg-slate-900 text-white font-sans">
      <Header isPro={isPro} onUpgradeClick={() => setShowProModal(true)} />
      <main className="p-4 md:p-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Sidebar */}
            <aside className="lg:col-span-3">
                <nav className="space-y-2 p-4 bg-slate-800/50 rounded-lg border border-slate-700">
                    <NavItem view={View.Tasks} icon={<ListBulletIcon className="w-5 h-5"/>}>Task List</NavItem>
                    <NavItem view={View.Calendar} icon={<CalendarIcon className="w-5 h-5"/>}>Calendar</NavItem>
                    <NavItem view={View.Analytics} icon={<ChartBarIcon className="w-5 h-5"/>} isProFeature>Analytics</NavItem>
                </nav>
                {isPro && <WellnessTip />}
            </aside>
            
            {/* Main Content */}
            <div className="lg:col-span-9">
                <div className="flex justify-between items-center mb-4">
                    <h2 className="text-3xl font-bold text-slate-100">{currentView}</h2>
                    {isPro && currentView === View.Tasks && (
                         <button 
                            onClick={handleReschedule} 
                            disabled={isRescheduling}
                            className="flex items-center px-4 py-2 bg-slate-600/50 hover:bg-slate-600 text-slate-200 text-sm font-semibold rounded-lg disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                         >
                            <SparklesIcon className="w-5 h-5 mr-2" />
                            {isRescheduling ? "Rescheduling..." : "AI Reschedule Assistant"}
                         </button>
                    )}
                </div>
                {currentView === View.Tasks && (
                  <SearchBar 
                    searchQuery={searchQuery} 
                    onSearchChange={setSearchQuery} 
                    placeholder="Search by title or location..."
                  />
                )}
                {renderView()}
            </div>
        </div>
      </main>
      {showProModal && <ProModal onClose={() => setShowProModal(false)} onUpgrade={handleUpgrade} />}
    </div>
  );
};

export default App;
