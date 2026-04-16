import React from 'react';
import { LayoutDashboard, CheckSquare, Users, BarChart3, LogOut, ClipboardList } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const Sidebar = ({ activeTab, setActiveTab }) => {
  const { user, logout } = useAuth();

  const menuItems = [
    { id: 'dashboard', icon: LayoutDashboard, label: 'Dashboard' },
    { id: 'tasks', icon: ClipboardList, label: 'Task Management' },
    ...(user.role === 'Admin' ? [{ id: 'team', icon: Users, label: 'Team Members' }] : []),
    { id: 'analytics', icon: BarChart3, label: 'Analytics' },
  ];

  return (
    <div className="w-64 bg-slate-900 h-screen text-white flex flex-col fixed left-0 top-0 z-50">
      <div className="p-6 flex flex-col items-center border-b border-slate-700">
        <div className="w-16 h-16 bg-white rounded-xl flex items-center justify-center mb-4 overflow-hidden border-2 border-amber-400">
           {/* Fallback to initials if logo is not loaded or for simplicity here */}
           <span className="text-2xl font-bold text-slate-900">MR</span>
        </div>
        <h1 className="text-lg font-bold text-center">CA Manthan Ruparelia</h1>
        <p className="text-xs text-slate-400 mt-1 uppercase tracking-widest">{user.role}</p>
      </div>

      <nav className="flex-1 mt-6 px-4">
        {menuItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setActiveTab(item.id)}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg mb-2 transition-all ${
              activeTab === item.id ? 'bg-ca-primary text-white shadow-lg' : 'hover:bg-slate-800 text-slate-300'
            }`}
          >
            <item.icon size={20} />
            <span className="font-medium">{item.label}</span>
          </button>
        ))}
      </nav>

      <div className="p-6 border-t border-slate-700">
        <div className="flex items-center gap-3 mb-6 p-2 rounded-lg bg-slate-800">
          <div className="w-10 h-10 rounded-full bg-blue-500 flex items-center justify-center font-bold">
            {user.name?.[0]}
          </div>
          <div className="overflow-hidden">
            <p className="font-bold truncate text-sm">{user.name}</p>
            <p className="text-xs text-slate-400 truncate">{user.email}</p>
          </div>
        </div>
        <button
          onClick={logout}
          className="w-full flex items-center justify-center gap-2 px-4 py-2 text-red-400 hover:bg-red-500/10 rounded-lg transition-colors border border-red-900/50"
        >
          <LogOut size={18} />
          <span>Logout</span>
        </button>
      </div>
    </div>
  );
};

export default Sidebar;
