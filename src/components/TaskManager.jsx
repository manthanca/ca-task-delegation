import React, { useState } from 'react';
import { useTasks } from '../context/TaskContext';
import { useAuth } from '../context/AuthContext';
import { Plus, Play, Square, CheckCircle2, Clock, Trash2, Calendar, LayoutGrid, List, ClipboardList } from 'lucide-react';
import { jsPDF } from 'jspdf';
import 'jspdf-autotable';
import { Document, Packer, Paragraph, TextRun, Table, TableRow, TableCell, AlignmentType } from 'docx';

const TaskManager = () => {
  const { tasks, teamMembers, addTask, updateTaskStatus, startTask, endTask, deleteMember } = useTasks();
  const { user } = useAuth();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [viewMode, setViewMode] = useState('grid');
  
  const [newTask, setNewTask] = useState({
    title: 'ITR Filing',
    company: '',
    description: '',
    priority: 'Medium',
    dueDate: new Date().toISOString().split('T')[0],
    assignedTo: ''
  });

  const predefinedTasks = ['ITR Filing', 'GST Returns', 'Project Report', 'Consultancy', 'Accounting', 'Audits'];

  const handleSubmit = (e) => {
    e.preventDefault();
    addTask(newTask);
    setIsModalOpen(false);
    setNewTask({ title: 'ITR Filing', company: '', description: '', priority: 'Medium', dueDate: new Date().toISOString().split('T')[0], assignedTo: '' });
  };

  const handleDownloadPDF = (task) => {
    const doc = new jsPDF();
    doc.setFontSize(22);
    doc.setTextColor(30, 58, 138); // CA Primary
    doc.text('CA Manthan Ruparelia - Work Report', 105, 20, { align: 'center' });
    
    doc.setFontSize(14);
    doc.setTextColor(0, 0, 0);
    doc.text(`Task: ${task.title}`, 20, 40);
    doc.text(`Company: ${task.company}`, 20, 50);
    doc.text(`Assigned To: ${task.assignedTo}`, 20, 60);
    doc.text(`Status: ${task.status}`, 20, 70);
    doc.text(`Total Work Time: ${formatDuration(task.totalTime || 0)}`, 20, 80);
    
    doc.autoTable({
      startY: 100,
      head: [['Start Time', 'End Time', 'Duration']],
      body: (task.logs || []).map(log => [
        new Date(log.start).toLocaleString(),
        log.end ? new Date(log.end).toLocaleString() : 'Running...',
        log.end ? formatDuration((new Date(log.end) - new Date(log.start)) / 1000) : 'N/A'
      ])
    });
    
    doc.save(`Worksheet_${task.title}_${task.company}.pdf`);
  };

  const handleDownloadWord = async (task) => {
    const doc = new Document({
      sections: [{
        properties: {},
        children: [
          new Paragraph({
            children: [
              new TextRun({ text: "CA Manthan Ruparelia - Work Report", bold: true, size: 44, color: "1e3a8a" }),
            ],
            alignment: AlignmentType.CENTER,
          }),
          new Paragraph({ text: "" }),
          new Paragraph({ children: [new TextRun({ text: `Task: ${task.title}`, bold: true, size: 28 })] }),
          new Paragraph({ children: [new TextRun({ text: `Company: ${task.company}`, size: 24 })] }),
          new Paragraph({ children: [new TextRun({ text: `Status: ${task.status}`, size: 24 })] }),
          new Paragraph({ text: `Assigned To: ${task.assignedTo}` }),
          new Paragraph({ text: `Total Work Time: ${formatDuration(task.totalTime || 0)}` }),
          new Paragraph({ text: "" }),
          new Table({
            rows: [
              new TableRow({
                children: [
                  new TableCell({ children: [new Paragraph({ text: "Date", bold: true })] }),
                  new TableCell({ children: [new Paragraph({ text: "Duration", bold: true })] }),
                ]
              }),
              ...(task.logs || []).map(log => new TableRow({
                children: [
                  new TableCell({ children: [new Paragraph({ text: new Date(log.start).toLocaleDateString() })] }),
                  new TableCell({ children: [new Paragraph({ text: log.end ? formatDuration((new Date(log.end) - new Date(log.start)) / 1000) : "Running" })] }),
                ]
              }))
            ]
          })
        ]
      }]
    });

    const blob = await Packer.toBlob(doc);
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = `Worksheet_${task.title}.docx`;
    link.click();
  };

  const formatDuration = (seconds) => {
    const hrs = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    const secs = Math.floor(seconds % 60);
    return `${hrs}h ${mins}m ${secs}s`;
  };

  const filteredTasks = user.role === 'Admin' || user.role === 'Partner/Manager' 
    ? tasks 
    : tasks.filter(t => t.assignedTo === user.name);

  return (
    <div className="p-8 space-y-10 animate-fade-in relative">
      <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 border-b border-slate-200 pb-8">
        <div>
          <h2 className="text-4xl font-extrabold text-slate-800 tracking-tight">Task Repository</h2>
          <p className="text-slate-500 mt-2 text-lg">Manage, assign and track professional mandates.</p>
        </div>
        <div className="flex items-center gap-4">
           <div className="flex bg-slate-100 p-1 rounded-lg border border-slate-200">
             <button onClick={() => setViewMode('grid')} className={`p-2 rounded-md transition-all ${viewMode === 'grid' ? 'bg-white shadow text-ca-primary' : 'text-slate-400'}`}>
               <LayoutGrid size={20}/>
             </button>
             <button onClick={() => setViewMode('list')} className={`p-2 rounded-md transition-all ${viewMode === 'list' ? 'bg-white shadow text-ca-primary' : 'text-slate-400'}`}>
               <List size={20}/>
             </button>
           </div>
          {user.role !== 'Article/Intern' && (
            <button
              onClick={() => setIsModalOpen(true)}
              className="btn-primary"
            >
              <Plus size={20} /> Create New Mandate
            </button>
          )}
        </div>
      </header>

      <div className={`grid gap-8 ${viewMode === 'grid' ? 'grid-cols-1 md:grid-cols-2 xl:grid-cols-3' : 'grid-cols-1'}`}>
        {filteredTasks.length === 0 ? (
          <div className="col-span-full flex flex-col items-center justify-center py-20 bg-slate-50 rounded-2xl border-2 border-dashed border-slate-200">
            <ClipboardList size={64} className="text-slate-300 mb-4" />
            <p className="text-slate-400 font-medium text-xl italic">No tasks assigned yet.</p>
          </div>
        ) : (
          filteredTasks.map((task) => (
            <div key={task.id} className="card group hover:border-ca-primary/30 relative">
              <div className="flex justify-between items-start mb-6">
                 <div>
                    <span className={`px-2 py-0.5 rounded-full text-[10px] font-black uppercase tracking-widest border mb-3 inline-block ${
                      task.priority === 'High' ? 'bg-rose-50 border-rose-200 text-rose-600' : 
                      task.priority === 'Medium' ? 'bg-amber-50 border-amber-200 text-amber-600' :
                      'bg-indigo-50 border-indigo-200 text-indigo-600'
                    }`}>
                      {task.priority} Priority
                    </span>
                    <h3 className="text-2xl font-black text-slate-800 leading-tight group-hover:text-ca-primary transition-colors">{task.title}</h3>
                    <p className="text-slate-500 font-bold flex items-center gap-1.5 mt-1.5 bg-slate-50 w-fit px-2 py-0.5 rounded-md border border-slate-100">
                      🏢 {task.company || 'Private Client'}
                    </p>
                 </div>
                 <div className="flex flex-col items-end gap-1">
                    <span className={`text-xs font-black uppercase px-2 py-1 rounded-md ${
                      task.status === 'Completed' ? 'bg-emerald-100 text-emerald-700' : 
                      task.status === 'In Progress' ? 'bg-blue-100 text-blue-700' : 
                      'bg-slate-100 text-slate-700'
                    }`}>
                      {task.status}
                    </span>
                    <p className="text-[10px] font-bold text-slate-400 mt-2 flex items-center gap-1 uppercase tracking-tighter">
                      <Calendar size={12}/> {new Date(task.dueDate).toLocaleDateString()}
                    </p>
                 </div>
              </div>
              
              <p className="text-slate-600 text-sm line-clamp-3 mb-8 min-h-[4.5rem] leading-relaxed italic border-l-2 border-slate-100 pl-3">
                {task.description || 'Professional engagement for compliance and review services.'}
              </p>

              <div className="flex justify-between items-end border-t border-slate-100 pt-6">
                <div className="flex items-center gap-3">
                   <div className="w-8 h-8 rounded-full bg-slate-900 text-white flex items-center justify-center text-[10px] font-black uppercase shadow-inner">
                      {task.assignedTo?.[0] || '?'}
                   </div>
                   <div className="flex flex-col">
                      <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest leading-none">Assignee</p>
                      <p className="text-xs font-bold text-slate-700">{task.assignedTo || 'Unallocated'}</p>
                   </div>
                </div>

                <div className="flex gap-2">
                  {task.status !== 'Completed' && (
                    <>
                      {task.status !== 'In Progress' ? (
                        <button
                          onClick={() => startTask(task.id)}
                          className="p-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-all hover:scale-110 active:scale-95 shadow-lg shadow-blue-500/30"
                          title="Start Time Tracking"
                        >
                          <Play size={18} fill="currentColor" />
                        </button>
                      ) : (
                        <button
                          onClick={() => endTask(task.id)}
                          className="p-3 bg-amber-600 text-white rounded-xl hover:bg-amber-700 transition-all animate-pulse hover:scale-110 active:scale-95 shadow-lg shadow-amber-500/30"
                          title="Stop Time Tracking"
                        >
                          <Square size={18} fill="currentColor" />
                        </button>
                      )}
                    </>
                  )}
                  {task.status === 'Completed' && (
                    <div className="flex gap-2">
                      <button
                        onClick={() => handleDownloadPDF(task)}
                        className="p-3 bg-emerald-600 text-white rounded-xl hover:bg-emerald-700 transition-all hover:scale-110 active:scale-95 shadow-lg shadow-emerald-500/30"
                        title="Download PDF"
                      >
                        <CheckCircle2 size={18} />
                      </button>
                      <button
                        onClick={() => handleDownloadWord(task)}
                        className="p-3 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 transition-all hover:scale-110 active:scale-95 shadow-lg shadow-indigo-500/30"
                        title="Download Word"
                      >
                        <ClipboardList size={18} />
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-md flex items-center justify-center z-[100] p-4 animate-in fade-in duration-300">
          <div className="bg-white rounded-3xl p-10 w-full max-w-lg shadow-2xl border border-white/20 transform scale-100 animate-in zoom-in-95 duration-200">
            <div className="flex justify-between items-center mb-10 pb-4 border-b border-slate-100">
              <h3 className="text-3xl font-black text-slate-800 tracking-tight">New Mandate</h3>
              <button onClick={() => setIsModalOpen(false)} className="text-slate-400 hover:text-rose-500 transition-colors p-2 hover:bg-rose-50 rounded-full">✕</button>
            </div>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-1.5">
                <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">Engagement Type</label>
                <select
                  value={newTask.title}
                  onChange={(e) => setNewTask({ ...newTask, title: e.target.value })}
                  className="input-field font-bold bg-white"
                >
                  {predefinedTasks.map(t => <option key={t} value={t}>{t}</option>)}
                  <option value="Custom">Custom...</option>
                </select>
              </div>

              {newTask.title === 'Custom' && (
                <div className="space-y-1.5 animate-slide-up">
                  <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">Task Title</label>
                  <input
                    type="text"
                    required
                    placeholder="Enter Custom Task Title"
                    className="input-field"
                    onChange={(e) => setNewTask({ ...newTask, title: e.target.value })}
                  />
                </div>
              )}

              <div className="space-y-1.5">
                <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">Company / Client Name</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Acme Corp"
                  className="input-field"
                  value={newTask.company}
                  onChange={(e) => setNewTask({ ...newTask, company: e.target.value })}
                />
              </div>

              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-1.5">
                  <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">Assigned To</label>
                  <select
                    required
                    value={newTask.assignedTo}
                    onChange={(e) => setNewTask({ ...newTask, assignedTo: e.target.value })}
                    className="input-field bg-white"
                  >
                    <option value="">Select Member</option>
                    {teamMembers.map(m => <option key={m.id} value={m.name}>{m.name}</option>)}
                  </select>
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">Priority</label>
                  <select
                    value={newTask.priority}
                    onChange={(e) => setNewTask({ ...newTask, priority: e.target.value })}
                    className="input-field bg-white"
                  >
                    <option value="High">High</option>
                    <option value="Medium">Medium</option>
                    <option value="Low">Low</option>
                  </select>
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">Due Date</label>
                <input
                  type="date"
                  required
                  className="input-field"
                  value={newTask.dueDate}
                  onChange={(e) => setNewTask({ ...newTask, dueDate: e.target.value })}
                />
              </div>

              <div className="space-y-1.5 pt-4">
                <button type="submit" className="w-full btn-primary py-4 text-lg font-black tracking-wide shadow-xl shadow-blue-900/20">
                  Deploy Engagement
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default TaskManager;
