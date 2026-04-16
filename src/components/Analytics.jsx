import React from 'react';
import { useTasks } from '../context/TaskContext';
import { PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, Legend, CartesianGrid } from 'recharts';
import { TrendingUp, Award, BarChart4, PieChart as PieIcon, Activity, Zap } from 'lucide-react';

const Analytics = () => {
  const { tasks, teamMembers } = useTasks();

  const statusData = [
    { name: 'Pending', value: tasks.filter(t => t.status === 'Pending').length },
    { name: 'In Progress', value: tasks.filter(t => t.status === 'In Progress').length },
    { name: 'Completed', value: tasks.filter(t => t.status === 'Completed').length },
  ];

  const COLORS = ['#94a3b8', '#3b82f6', '#10b981'];

  const memberData = teamMembers.map(member => {
    const memberTasks = tasks.filter(t => t.assignedTo === member.name);
    const completed = memberTasks.filter(t => t.status === 'Completed').length;
    return {
      name: member.name,
      total: memberTasks.length,
      completed: completed,
      rate: memberTasks.length > 0 ? (completed / memberTasks.length) * 100 : 0
    };
  });

  const priorityData = [
    { name: 'High', value: tasks.filter(t => t.priority === 'High').length },
    { name: 'Medium', value: tasks.filter(t => t.priority === 'Medium').length },
    { name: 'Low', value: tasks.filter(t => t.priority === 'Low').length },
  ];

  return (
    <div className="p-8 space-y-12 animate-fade-in pb-20">
      <header className="border-b border-slate-200 pb-8">
        <h2 className="text-4xl font-extrabold text-slate-800 tracking-tight">Governance Intelligence</h2>
        <p className="text-slate-500 mt-2 text-lg">Statistical evaluation of firm engagements and performance metrics.</p>
      </header>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-10">
        <div className="card overflow-hidden">
          <div className="flex items-center gap-3 mb-10 border-b border-slate-50 pb-4">
             <div className="p-2.5 bg-blue-50 text-ca-primary rounded-xl border border-blue-100">
                <PieIcon size={24} />
             </div>
             <div>
                <h3 className="text-xl font-black text-slate-800">Status Distribution</h3>
                <p className="text-xs text-slate-400 font-bold uppercase tracking-widest">Global engagement states</p>
             </div>
          </div>
          <div className="h-80 w-full relative">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={statusData}
                  cx="50%"
                  cy="50%"
                  innerRadius={80}
                  outerRadius={120}
                  paddingAngle={8}
                  dataKey="value"
                >
                  {statusData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.1)', fontStyle: 'italic', fontWeight: 'bold' }} 
                />
                <Legend iconType="circle" />
              </PieChart>
            </ResponsiveContainer>
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center pointer-events-none">
               <span className="block text-4xl font-black text-slate-800">{tasks.length}</span>
               <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Total Active</span>
            </div>
          </div>
        </div>

        <div className="card overflow-hidden">
          <div className="flex items-center gap-3 mb-10 border-b border-slate-50 pb-4">
             <div className="p-2.5 bg-amber-50 text-amber-600 rounded-xl border border-amber-100">
                <Award size={24} />
             </div>
             <div>
                <h3 className="text-xl font-black text-slate-800">Resource Evaluation</h3>
                <p className="text-xs text-slate-400 font-bold uppercase tracking-widest">Member completion efficiency</p>
             </div>
          </div>
          <div className="h-80 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={memberData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} style={{ fontSize: '12px', fontWeight: 'bold', fill: '#94a3b8' }} />
                <YAxis axisLine={false} tickLine={false} style={{ fontSize: '12px', fontWeight: 'bold', fill: '#94a3b8' }} />
                <Tooltip cursor={{ fill: '#f8fafc' }} contentStyle={{ borderRadius: '16px', boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.1)' }} />
                <Bar dataKey="completed" fill="#3b82f6" radius={[6, 6, 0, 0]} barSize={40} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="card xl:col-span-2">
           <div className="flex items-center gap-3 mb-10 border-b border-slate-50 pb-4">
             <div className="p-2.5 bg-emerald-50 text-emerald-600 rounded-xl border border-emerald-100">
                <Zap size={24} />
             </div>
             <div>
                <h3 className="text-xl font-black text-slate-800">Real-time Performance Metrics</h3>
                <p className="text-xs text-slate-400 font-bold uppercase tracking-widest">Detailed efficiency tracking per associate</p>
             </div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b border-slate-100">
                  <th className="pb-4 font-black text-[10px] text-slate-400 uppercase tracking-[0.2em] w-1/3">Professional Associate</th>
                  <th className="pb-4 font-black text-[10px] text-slate-400 uppercase tracking-[0.2em]">Mandates</th>
                  <th className="pb-4 font-black text-[10px] text-slate-400 uppercase tracking-[0.2em]">Compliance Rate</th>
                  <th className="pb-4 font-black text-[10px] text-slate-400 uppercase tracking-[0.2em]">Trajectory</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {memberData.map((member, idx) => (
                  <tr key={idx} className="group hover:bg-slate-50/50 transition-colors">
                    <td className="py-6 flex items-center gap-4">
                       <div className="w-10 h-10 rounded-2xl bg-slate-900 text-white flex items-center justify-center font-black text-xs group-hover:scale-110 transition-transform shadow-lg">
                          {member.name[0]}
                       </div>
                       <div>
                          <p className="font-black text-slate-800 group-hover:text-ca-primary transition-colors">{member.name}</p>
                          <p className="text-[10px] text-slate-400 font-bold uppercase tracking-tighter">Verified Associate</p>
                       </div>
                    </td>
                    <td className="py-6">
                      <div className="flex flex-col">
                        <span className="font-black text-slate-800 text-lg">{member.completed} <span className="text-slate-300">/ {member.total}</span></span>
                      </div>
                    </td>
                    <td className="py-6">
                      <div className="w-full max-w-xs bg-slate-100 h-2.5 rounded-full overflow-hidden border border-slate-200 shadow-inner">
                        <div 
                          className={`h-full transition-all duration-1000 ease-out shadow-[0_0_10px_rgba(0,0,0,0.1)] ${member.rate > 70 ? 'bg-emerald-500' : member.rate > 40 ? 'bg-amber-500' : 'bg-rose-500'}`}
                          style={{ width: `${member.rate}%` }}
                        />
                      </div>
                      <p className="text-[10px] font-black mt-2 text-slate-400 uppercase tracking-widest">{Math.round(member.rate)}% Compliance Attained</p>
                    </td>
                    <td className="py-6">
                       <div className="flex items-center gap-1 text-emerald-600 font-black text-xs bg-emerald-50 px-3 py-1.5 rounded-xl border border-emerald-100 w-fit">
                          <TrendingUp size={14} />
                          <span>STABLE</span>
                       </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Analytics;
