import React from 'react';
import { useTasks } from '../context/TaskContext';
import { useAuth } from '../context/AuthContext';
import { FileCheck, Clock, AlertTriangle, ListChecks, ArrowUpRight, TrendingUp, ClipboardList } from 'lucide-react';
import { useLiveQuery } from 'dexie-react-hooks';
import { db } from '../lib/db';

const StatCard = ({ label, value, icon: Icon, color, trend }) => (
  <div className="card group relative overflow-hidden flex flex-col justify-between">
    <div className={`absolute top-0 right-0 w-24 h-24 rounded-full opacity-10 bg-${color}-500 -mr-10 -mt-10 group-hover:scale-125 transition-transform duration-500`} />
    <div className="flex justify-between items-start relative z-10">
      <div className={`p-4 rounded-xl bg-slate-50 border border-slate-100 group-hover:border-${color}-200 transition-colors`}>
        <Icon className={`text-${color}-600`} size={28} />
      </div>
      <div className="flex flex-col items-end">
        <span className="text-sm font-medium text-slate-500 uppercase tracking-wider">{label}</span>
        <h3 className="text-4xl font-black text-slate-800 mt-2">{value}</h3>
      </div>
    </div>
    <div className="mt-6 flex items-center justify-between relative z-10">
      <div className="flex items-center gap-1 text-emerald-600 font-bold text-sm bg-emerald-50 px-2 py-1 rounded-full border border-emerald-100">
        <TrendingUp size={14} />
        <span>{trend || '8%'}</span>
      </div>
      <p className="text-xs text-slate-400 font-medium">Updated just now</p>
    </div>
  </div>
);

const Dashboard = () => {
  const { tasks } = useTasks();
  const { user } = useAuth();
  
  // Extra formatting for stats
  const stats = [
    { label: 'Total Tasks', value: tasks.length, icon: ListChecks, color: 'blue', trend: '+12%' },
    { label: 'Completed', value: tasks.filter(t => t.status === 'Completed').length, icon: FileCheck, color: 'emerald', trend: '+18%' },
    { label: 'Pending', value: tasks.filter(t => t.status === 'Pending').length, icon: Clock, color: 'amber', trend: '-5%' },
    { label: 'Overdue', value: tasks.filter(t => t.dueDate && new Date(t.dueDate) < new Date() && t.status !== 'Completed').length, icon: AlertTriangle, color: 'rose', trend: '+2%' },
  ];

  const recentTasks = [...tasks].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)).slice(0, 5);

  return (
    <div className="p-8 space-y-10 animate-fade-in">
      <header className="flex justify-between items-end border-b border-slate-200 pb-8 mb-4">
        <div>
          <h2 className="text-4xl font-extrabold text-slate-800 tracking-tight">Overview</h2>
          <p className="text-slate-500 mt-2 text-lg">Good day, <span className="text-ca-primary font-bold">{user.name}</span>. Here's what's happening at CA Manthan Ruparelia.</p>
        </div>
        <div className="flex flex-col items-end">
           <span className="px-4 py-2 bg-indigo-50 border border-indigo-100 text-indigo-700 rounded-full font-bold text-sm shadow-sm flex items-center gap-2">
             <Clock size={16}/> {new Date().toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long' })}
           </span>
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-8">
        {stats.map((s, idx) => <StatCard key={idx} {...s} />)}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 card border-l-4 border-l-ca-primary">
          <div className="flex justify-between items-center mb-8">
            <h3 className="text-2xl font-black text-slate-800 flex items-center gap-3">
              <ClipboardList className="text-ca-primary" /> Recent Activities
            </h3>
            <button className="text-ca-primary hover:underline hover:text-blue-800 font-bold transition-all flex items-center gap-1 group">
               View All <ArrowUpRight className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
            </button>
          </div>
          <div className="space-y-4">
            {recentTasks.length === 0 ? (
              <p className="text-slate-400 italic text-center py-10">No recent tasks found. Start by assigning one!</p>
            ) : (
              recentTasks.map(task => (
                <div key={task.id} className="group p-4 rounded-xl border border-slate-100 hover:bg-slate-50 transition-all flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className={`w-12 h-12 rounded-full flex items-center justify-center font-bold border-2 transition-transform group-hover:scale-110 ${
                      task.status === 'Completed' ? 'bg-emerald-50 border-emerald-200 text-emerald-600' : 
                      task.status === 'In Progress' ? 'bg-amber-50 border-amber-200 text-amber-600' : 
                      'bg-slate-50 border-slate-200 text-slate-600'
                    }`}>
                      {task.title[0]}
                    </div>
                    <div>
                      <p className="font-bold text-slate-800 group-hover:text-ca-primary transition-colors">{task.title}</p>
                      <p className="text-xs text-slate-400 font-medium">Assigned to <span className="text-slate-600 font-bold">{task.assignedTo || 'Unassigned'}</span></p>
                    </div>
                  </div>
                  <div className="flex flex-col items-end">
                    <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest border ${
                      task.priority === 'High' ? 'bg-rose-50 border-rose-200 text-rose-600' : 
                      task.priority === 'Medium' ? 'bg-amber-50 border-amber-200 text-amber-600' :
                      'bg-indigo-50 border-indigo-200 text-indigo-600'
                    }`}>
                      {task.priority}
                    </span>
                    <p className="text-xs text-slate-400 mt-2 font-medium">Due {new Date(task.dueDate).toLocaleDateString()}</p>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        <div className="card overflow-visible">
          <h3 className="text-2xl font-black text-slate-800 mb-8 border-b border-slate-100 pb-4">Efficiency Gauge</h3>
          <div className="flex flex-col items-center justify-center h-64 relative">
             <div className="w-48 h-48 rounded-full border-[12px] border-slate-100 relative flex items-center justify-center overflow-hidden">
                <div 
                  className="absolute bottom-0 w-full bg-ca-primary transition-all duration-1000 ease-out shadow-[0_-10px_20px_rgba(30,58,138,0.2)]"
                  style={{ height: `${(tasks.filter(t => t.status === 'Completed').length / (tasks.length || 1)) * 100}%` }}
                />
                <span className="text-5xl font-black text-slate-800 relative z-10 drop-shadow-sm">
                  {Math.round((tasks.filter(t => t.status === 'Completed').length / (tasks.length || 1)) * 100)}%
                </span>
             </div>
             <p className="text-sm font-bold text-slate-500 mt-8 text-center uppercase tracking-widest leading-relaxed">Overall Completion Rate</p>
             <p className="text-xs text-emerald-600 mt-2 font-black inline-flex items-center gap-1">
               <TrendingUp size={12}/> Trending +8% vs last week
             </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
