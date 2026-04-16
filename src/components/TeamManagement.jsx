import React, { useState } from 'react';
import { useTasks } from '../context/TaskContext';
import { UserPlus, UserMinus, Shield, ShieldCheck, UserCircle2, Mail, Briefcase, Plus } from 'lucide-react';

const TeamManagement = () => {
  const { teamMembers, addMember, deleteMember } = useTasks();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newMember, setNewMember] = useState({
    name: '',
    email: '',
    role: 'Article/Intern',
    password: 'password123'
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    addMember(newMember);
    setIsModalOpen(false);
    setNewMember({ name: '', email: '', role: 'Article/Intern', password: 'password123' });
  };

  const getRoleIcon = (role) => {
    if (role === 'Admin') return <ShieldCheck className="text-rose-600" size={18} />;
    if (role === 'Partner/Manager') return <Shield className="text-amber-600" size={18} />;
    return <UserCircle2 className="text-slate-400" size={18} />;
  };

  return (
    <div className="p-8 space-y-10 animate-fade-in relative">
      <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 border-b border-slate-200 pb-8">
        <div>
          <h2 className="text-4xl font-extrabold text-slate-800 tracking-tight">Organization Matrix</h2>
          <p className="text-slate-500 mt-2 text-lg">Manage human capital and access privileges for CA Manthan Ruparelia.</p>
        </div>
        <button
          onClick={() => setIsModalOpen(true)}
          className="btn-primary"
        >
          <UserPlus size={20} /> Onboard Member
        </button>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
        {teamMembers.map((member) => (
          <div key={member.id} className="card group relative overflow-hidden flex flex-col items-center text-center p-10 hover:border-ca-primary/30 transition-all">
            <div className="absolute top-4 right-4 text-emerald-500 bg-emerald-50 px-2 py-1 rounded-full text-[10px] font-black uppercase border border-emerald-100 animate-pulse">
              Active Session
            </div>
            
            <div className="w-24 h-24 rounded-3xl bg-slate-900 flex items-center justify-center font-black text-3xl text-white mb-6 transform group-hover:rotate-12 transition-transform shadow-2xl">
              {member.name[0]}
            </div>
            
            <h3 className="text-2xl font-black text-slate-800 mb-1 group-hover:text-ca-primary transition-colors">{member.name}</h3>
            <div className="flex items-center gap-2 mb-6">
               <Mail className="text-slate-400" size={14} />
               <p className="text-slate-400 font-bold text-sm tracking-tight">{member.email}</p>
            </div>

            <div className={`flex items-center gap-2 px-5 py-2.5 rounded-2xl w-full justify-center mb-8 border border-slate-100 ${
              member.role === 'Admin' ? 'bg-rose-50 border-rose-100' :
              member.role === 'Partner/Manager' ? 'bg-amber-50 border-amber-100' :
              'bg-slate-50 border-slate-100 text-slate-600'
            }`}>
              {getRoleIcon(member.role)}
              <span className={`font-black text-xs uppercase tracking-widest ${
                member.role === 'Admin' ? 'text-rose-700' :
                member.role === 'Partner/Manager' ? 'text-amber-700' :
                'text-slate-700'
              }`}>{member.role}</span>
            </div>

            <button
              onClick={() => deleteMember(member.id)}
              className="w-full border-t border-slate-100 pt-6 mt-2 flex items-center justify-center gap-2 text-slate-300 hover:text-rose-500 transition-colors font-black text-xs uppercase tracking-widest group/del"
            >
              <UserMinus size={16} className="group-hover/del:scale-125 transition-transform" /> 
              Decommission Profile
            </button>
          </div>
        ))}
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-md flex items-center justify-center z-[100] p-4 animate-in fade-in duration-300">
          <div className="bg-white rounded-3xl p-10 w-full max-w-lg shadow-2xl border border-white/20 transform scale-100 animate-in zoom-in-95 duration-200">
             <div className="flex justify-between items-center mb-10 pb-4 border-b border-slate-100">
               <h3 className="text-3xl font-black text-slate-800 tracking-tight">Onboard New Talent</h3>
               <button onClick={() => setIsModalOpen(false)} className="text-slate-400 hover:text-rose-500 transition-colors p-2 hover:bg-rose-50 rounded-full">✕</button>
            </div>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-1.5">
                <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">Full Legal Name</label>
                <div className="relative group">
                   <UserCircle2 className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-ca-primary transition-colors" size={20} />
                   <input
                    type="text"
                    required
                    placeholder="Enter full name"
                    className="input-field pl-12"
                    value={newMember.name}
                    onChange={(e) => setNewMember({ ...newMember, name: e.target.value })}
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">Email Alias</label>
                <div className="relative group">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-ca-primary transition-colors" size={20} />
                  <input
                    type="email"
                    required
                    placeholder="name@ca.com"
                    className="input-field pl-12"
                    value={newMember.email}
                    onChange={(e) => setNewMember({ ...newMember, email: e.target.value })}
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">Organizational Hub</label>
                <div className="relative group">
                  <Briefcase className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-ca-primary transition-colors" size={20} />
                  <select
                    required
                    className="input-field pl-12 bg-white"
                    value={newMember.role}
                    onChange={(e) => setNewMember({ ...newMember, role: e.target.value })}
                  >
                    <option value="Admin">Head of Firm (Admin)</option>
                    <option value="Partner/Manager">Management / Partner</option>
                    <option value="Article/Intern">Execution / Intern</option>
                  </select>
                </div>
              </div>

              <div className="space-y-1.5 pt-4">
                <button type="submit" className="w-full btn-primary py-4 text-lg font-black tracking-wide shadow-xl shadow-blue-900/20">
                  Instantiate Access
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default TeamManagement;
