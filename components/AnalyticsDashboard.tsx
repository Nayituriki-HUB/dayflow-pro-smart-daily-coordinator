
import React from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { Task, Category } from '../types';
import { CATEGORIES } from '../constants';

interface AnalyticsDashboardProps {
  tasks: Task[];
}

const COLORS: { [key in Category]: string } = {
  [Category.Personal]: '#22c55e',
  [Category.Work]: '#3b82f6',
  [Category.Family]: '#a855f7',
  [Category.Errands]: '#eab308',
};

export const AnalyticsDashboard: React.FC<AnalyticsDashboardProps> = ({ tasks }) => {
  const tasksByCategory = CATEGORIES.map(category => ({
    name: category,
    tasks: tasks.filter(task => task.category === category).length,
  }));

  const completionData = [
    { name: 'Completed', value: tasks.filter(task => task.completed).length },
    { name: 'Pending', value: tasks.filter(task => !task.completed).length },
  ];
  
  const PIE_COLORS = ['#22c55e', '#64748b'];

  return (
    <div className="space-y-6">
      <div className="bg-slate-800/50 p-6 rounded-lg border border-slate-700">
        <h3 className="text-lg font-semibold text-white mb-4">Tasks by Category</h3>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={tasksByCategory}>
            <XAxis dataKey="name" stroke="#94a3b8" fontSize={12} />
            <YAxis stroke="#94a3b8" fontSize={12} />
            <Tooltip
              contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #334155', color: '#cbd5e1' }}
              cursor={{ fill: '#334155' }}
            />
            <Legend wrapperStyle={{fontSize: "14px"}}/>
            <Bar dataKey="tasks" fill="#8b5cf6" />
          </BarChart>
        </ResponsiveContainer>
      </div>
      <div className="bg-slate-800/50 p-6 rounded-lg border border-slate-700">
        <h3 className="text-lg font-semibold text-white mb-4">Task Completion Status</h3>
        <ResponsiveContainer width="100%" height={300}>
            <PieChart>
                <Pie data={completionData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={100} label>
                    {completionData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={PIE_COLORS[index % PIE_COLORS.length]} />
                    ))}
                </Pie>
                <Tooltip contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #334155' }} />
                <Legend />
            </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};
