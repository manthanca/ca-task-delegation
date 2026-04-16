import React, { useState } from 'react';
import { useAuth, AuthProvider } from './context/AuthContext';
import { TaskProvider } from './context/TaskContext';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import TaskManager from './components/TaskManager';
import TeamManagement from './components/TeamManagement';
import Analytics from './components/Analytics';
import Login from './components/Login';

const MainLayout = () => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const { user } = useAuth();

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard': return <Dashboard />;
      case 'tasks': return <TaskManager />;
      case 'team': return <TeamManagement />;
      case 'analytics': return <Analytics />;
      default: return <Dashboard />;
    }
  };

  return (
    <div className="flex bg-slate-50 min-h-screen font-sans selection:bg-ca-primary selection:text-white">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
      <main className="ml-64 flex-1 transition-all duration-300">
        <div className="max-w-[1600px] mx-auto min-h-screen relative">
           {renderContent()}
           
           {/* Decorative elements */}
           <div className="fixed bottom-10 right-10 text-[150px] font-black text-slate-100/50 pointer-events-none select-none z-0 tracking-tighter italic">
              MR
           </div>
        </div>
      </main>
    </div>
  );
};

const AppContent = () => {
  const { user, loading } = useAuth();

  if (loading) return (
    <div className="h-screen w-full flex flex-col items-center justify-center bg-slate-950">
       <div className="w-16 h-16 border-4 border-slate-800 border-t-amber-500 rounded-full animate-spin mb-6" />
       <p className="text-slate-500 font-bold uppercase tracking-[0.5em] text-xs">Initializing Secure Framework</p>
    </div>
  );
  
  return user ? <MainLayout /> : <Login />;
};

function App() {
  return (
    <AuthProvider>
      <TaskProvider>
        <AppContent />
      </TaskProvider>
    </AuthProvider>
  );
}

export default App;
