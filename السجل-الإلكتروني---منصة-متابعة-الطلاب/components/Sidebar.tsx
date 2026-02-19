
import React from 'react';
import { View } from '../types';

interface SidebarProps {
  currentView: View;
  setView: (view: View) => void;
  teacherName: string;
  onLogout: () => void;
  isOpen?: boolean;
  onClose?: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ currentView, setView, teacherName, onLogout, isOpen, onClose }) => {
  const menuItems: { id: View; label: string; icon: string }[] = [
    { id: 'dashboard', label: 'لوحة التحكم', icon: '📊' },
    { id: 'students', label: 'الطلاب', icon: '👥' },
    { id: 'follow-up', label: 'كشف المتابعة', icon: '📝' },
    { id: 'attendance', label: 'التحضير', icon: '📅' },
    { id: 'reports', label: 'التقارير', icon: '📑' },
  ];

  return (
    <aside className={`
      w-64 bg-slate-900 text-white min-h-screen flex flex-col p-4 fixed right-0 top-0 h-full shadow-2xl z-[50] transition-transform duration-300 no-print
      ${isOpen ? 'translate-x-0' : 'translate-x-full md:translate-x-0'}
    `}>
      <div className="flex items-center justify-between mb-10 px-2">
        <div className="flex items-center gap-3">
          <div className="bg-blue-500 p-2 rounded-lg text-2xl">📖</div>
          <h1 className="text-xl font-black tracking-wider">السجل الإلكتروني</h1>
        </div>
        <button onClick={onClose} className="md:hidden p-2 text-slate-400 hover:text-white">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
        </button>
      </div>
      
      <nav className="flex-1 space-y-2">
        {menuItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setView(item.id)}
            className={`w-full flex items-center gap-4 px-4 py-3.5 rounded-xl transition-all duration-300 ${
              currentView === item.id 
              ? 'bg-blue-600 shadow-lg shadow-blue-500/30 text-white' 
              : 'hover:bg-slate-800 text-slate-400 hover:text-white'
            }`}
          >
            <span className="text-xl">{item.icon}</span>
            <span className="font-black text-sm">{item.label}</span>
          </button>
        ))}
      </nav>

      <div className="mt-auto pt-6 border-t border-slate-800">
        <div className="flex items-center justify-between group p-2">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-slate-700 overflow-hidden border-2 border-slate-600 flex-shrink-0">
              <img src={`https://picsum.photos/seed/${teacherName}/100`} alt="Admin" className="w-full h-full object-cover" />
            </div>
            <div className="flex flex-col min-w-0">
              <span className="text-sm font-black text-white truncate w-24">{teacherName}</span>
              <span className="text-[9px] text-slate-500 font-bold uppercase">معلم المادة</span>
            </div>
          </div>
          <button 
            onClick={onLogout}
            title="تسجيل خروج"
            className="p-2 text-slate-500 hover:text-rose-500 transition-colors bg-white/5 rounded-lg"
          >
            🚪
          </button>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
