
import React, { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import StudentDetails from './components/StudentDetails';
import StudentsManagement from './components/StudentsManagement';
import AttendanceManagement from './components/AttendanceManagement';
import PortfolioPublicView from './components/PortfolioPublicView';
import FollowUpSheet from './components/FollowUpSheet';
import { View, Student, PortfolioItem, DailyFollowUp } from './types';
import { MOCK_STUDENTS } from './constants';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<View>('dashboard');
  const [selectedStudent, setSelectedStudent] = useState<Student | null>(null);
  const [students, setStudents] = useState<Student[]>(MOCK_STUDENTS);
  const [sections, setSections] = useState<string[]>(['أ', 'ب', 'ج']);
  const [teacherName, setTeacherName] = useState<string | null>(localStorage.getItem('teacher_name'));
  const [tempName, setTempName] = useState('');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const today = new Date();
  const gregorianDate = new Intl.DateTimeFormat('ar-EG', { 
    weekday: 'short', 
    day: 'numeric', 
    month: 'short'
  }).format(today);

  const hijriDate = new Intl.DateTimeFormat('ar-SA-u-ca-islamic-uma', { 
    day: 'numeric', 
    month: 'short'
  }).format(today);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const portfolioId = params.get('portfolio');
    if (portfolioId) {
      const student = students.find(s => s.id === portfolioId);
      if (student) {
        setSelectedStudent(student);
        setCurrentView('portfolio-public');
      }
    }
  }, []);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (tempName.trim()) {
      localStorage.setItem('teacher_name', tempName.trim());
      setTeacherName(tempName.trim());
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('teacher_name');
    setTeacherName(null);
  };

  const handleSelectStudent = (student: Student) => {
    setSelectedStudent(student);
    setCurrentView('student-detail');
    setIsSidebarOpen(false);
  };

  const changeView = (view: View) => {
    setCurrentView(view);
    setIsSidebarOpen(false);
    window.scrollTo(0, 0);
  };

  const addStudent = (newStudent: any) => {
    const student: Student = {
      ...newStudent,
      id: Math.random().toString(36).substr(2, 9),
      avatar: `https://picsum.photos/seed/${Math.random()}/200`,
      attendanceRate: 100,
      averageGrade: 0,
      behaviorScore: 100,
      recentGrades: [],
      attendanceHistory: [],
      behavioralNotes: [],
      portfolioItems: [],
      dailyFollowUp: []
    };
    setStudents(prev => [...prev, student]);
  };

  const addBulkStudents = (newStudents: any[]) => {
    const processed = newStudents.map(s => ({
      ...s,
      id: Math.random().toString(36).substr(2, 9),
      avatar: `https://picsum.photos/seed/${Math.random()}/200`,
      attendanceRate: 100,
      averageGrade: 0,
      behaviorScore: 100,
      recentGrades: [],
      attendanceHistory: [],
      behavioralNotes: [],
      portfolioItems: [],
      dailyFollowUp: []
    }));
    setStudents(prev => [...prev, ...processed]);
  };

  const deleteStudents = (ids: string[]) => {
    setStudents(students.filter(s => !ids.includes(s.id)));
  };

  const addBehavioralNote = (studentId: string, note: any) => {
    const updated = students.map(s => {
      if (s.id === studentId) {
        const newScore = note.type === 'positive' ? Math.min(100, s.behaviorScore + 5) : Math.max(0, s.behaviorScore - 10);
        return {
          ...s,
          behaviorScore: newScore,
          behavioralNotes: [note, ...s.behavioralNotes]
        };
      }
      return s;
    });
    setStudents(updated);
    if (selectedStudent?.id === studentId) {
      setSelectedStudent(updated.find(s => s.id === studentId) || null);
    }
  };

  const addPortfolioItem = (studentId: string, item: Omit<PortfolioItem, 'id'>) => {
    const newItem: PortfolioItem = { ...item, id: Date.now().toString() };
    const updated = students.map(s => {
      if (s.id === studentId) {
        return { ...s, portfolioItems: [newItem, ...s.portfolioItems] };
      }
      return s;
    });
    setStudents(updated);
    if (selectedStudent?.id === studentId) {
      setSelectedStudent(updated.find(s => s.id === studentId) || null);
    }
  };

  const saveDailyFollowUp = (date: string, records: Record<string, DailyFollowUp>) => {
    const updated = students.map(s => {
      if (records[s.id]) {
        const history = s.dailyFollowUp.filter(h => h.date !== date);
        const currentData = records[s.id];
        
        const points = (currentData.participation || 0) + 
                       (currentData.homework || 0) + 
                       (currentData.book || 0) + 
                       (currentData.discipline || 0);

        const newNotes = [...s.behavioralNotes];
        let behaviorAdjustment = 0;

        if (points > 0) {
           behaviorAdjustment = points * 2;
           newNotes.unshift({ date, note: `رصد إيجابي في كشف المتابعة: +${points} نقاط لليوم`, type: 'positive' });
        } else if (points < 0) {
           behaviorAdjustment = points * 3;
           newNotes.unshift({ date, note: `رصد سلبي في كشف المتابعة: ${points} نقاط لليوم`, type: 'negative' });
        }
        
        return {
          ...s,
          dailyFollowUp: [...history, currentData],
          behaviorScore: Math.min(100, Math.max(0, s.behaviorScore + behaviorAdjustment)),
          behavioralNotes: newNotes.slice(0, 30)
        };
      }
      return s;
    });
    setStudents(updated);
    alert('تم ترحيل البيانات وتحديث درجات السلوك بنجاح 🚀');
  };

  const updateAttendance = (date: string, records: Record<string, 'present' | 'absent' | 'late'>) => {
    const updated = students.map(s => {
      if (records[s.id]) {
        const filtered = s.attendanceHistory.filter(h => h.date !== date);
        const newHistory = [...filtered, { date, status: records[s.id] }];
        const presentCount = newHistory.filter(h => h.status === 'present').length;
        const total = newHistory.length;
        return {
          ...s,
          attendanceHistory: newHistory,
          attendanceRate: total > 0 ? Math.round((presentCount / total) * 100) : 100
        };
      }
      return s;
    });
    setStudents(updated);
  };

  const renderView = () => {
    if (currentView === 'portfolio-public' && selectedStudent) {
      return <PortfolioPublicView student={selectedStudent} onExit={() => setCurrentView('dashboard')} />;
    }

    switch (currentView) {
      case 'dashboard':
        return <Dashboard students={students} onSelectStudent={handleSelectStudent} teacherName={teacherName || ''} />;
      case 'student-detail':
        return selectedStudent ? (
          <StudentDetails 
            student={selectedStudent} 
            onBack={() => setCurrentView('dashboard')} 
            onAddNote={(note) => addBehavioralNote(selectedStudent.id, note)}
            onAddPortfolioItem={(item) => addPortfolioItem(selectedStudent.id, item)}
            teacherName={teacherName || ''}
          />
        ) : <Dashboard students={students} onSelectStudent={handleSelectStudent} teacherName={teacherName || ''} />;
      case 'students':
        return (
          <StudentsManagement 
            students={students} 
            sections={sections}
            onAddStudent={addStudent}
            onAddBulkStudents={addBulkStudents}
            onDeleteStudents={deleteStudents}
            onAddSection={(name) => setSections([...sections, name])}
            onDeleteSection={(name) => setSections(sections.filter(s => s !== name))}
            onSelectStudent={handleSelectStudent}
          />
        );
      case 'follow-up':
        return <FollowUpSheet students={students} onSaveFollowUp={saveDailyFollowUp} onSelectStudent={handleSelectStudent} />;
      case 'attendance':
        return <AttendanceManagement students={students} onSaveAttendance={updateAttendance} />;
      default:
        return <Dashboard students={students} onSelectStudent={handleSelectStudent} teacherName={teacherName || ''} />;
    }
  };

  if (!teacherName) {
    return (
      <div className="min-h-screen bg-slate-900 flex items-center justify-center p-4 font-['Cairo'] relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full opacity-20 pointer-events-none">
           <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-500 blur-[150px] rounded-full"></div>
           <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-indigo-500 blur-[150px] rounded-full"></div>
        </div>
        
        <form onSubmit={handleLogin} className="relative z-10 w-full max-w-md bg-white/10 backdrop-blur-3xl p-8 md:p-12 rounded-[2.5rem] md:rounded-[3.5rem] border border-white/20 shadow-2xl animate-in zoom-in-95 duration-700 text-center space-y-6 md:space-y-8">
           <div className="w-16 h-16 md:w-24 md:h-24 bg-blue-600 rounded-2xl md:rounded-[2rem] flex items-center justify-center text-3xl md:text-4xl mx-auto shadow-2xl shadow-blue-500/50 mb-2">📖</div>
           <div>
              <h1 className="text-2xl md:text-3xl font-black text-white mb-2 tracking-tight">السجل الإلكتروني</h1>
              <p className="text-slate-300 font-bold text-sm md:text-base">أهلاً بك في نظام المتابعة الذكي</p>
           </div>
           
           <div className="space-y-4 text-right">
              <label className="block text-[10px] md:text-xs font-black text-slate-400 uppercase tracking-widest pr-4">اسم المعلم للمتابعة</label>
              <input 
                 required
                 autoFocus
                 type="text" 
                 value={tempName}
                 onChange={(e) => setTempName(e.target.value)}
                 placeholder="أ. ناصر الحربي"
                 className="w-full bg-white/10 border border-white/10 rounded-2xl md:rounded-[1.8rem] px-6 py-4 md:py-5 text-lg md:text-xl font-black text-white focus:ring-4 focus:ring-blue-500/30 outline-none transition-all placeholder:text-slate-500 text-center"
              />
           </div>

           <button 
              type="submit"
              className="w-full bg-white text-slate-900 font-black py-4 md:py-5 rounded-2xl md:rounded-[1.8rem] text-base md:text-lg hover:bg-blue-50 hover:shadow-xl hover:-translate-y-1 transition-all active:scale-95"
           >
              بدء الاستخدام 🚀
           </button>
        </form>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#f8fafc] flex flex-col md:flex-row">
      {/* Sidebar - Mobile Toggleable */}
      <Sidebar 
        currentView={currentView} 
        setView={changeView} 
        teacherName={teacherName} 
        onLogout={handleLogout} 
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
      />
      
      {/* Mobile Top Bar */}
      <div className="md:hidden flex items-center justify-between px-6 py-4 bg-white border-b border-slate-100 sticky top-0 z-40 no-print">
         <div className="flex items-center gap-2">
            <div className="bg-blue-600 p-1.5 rounded-lg text-white">📖</div>
            <span className="font-black text-slate-900">السجل الإلكتروني</span>
         </div>
         <button 
           onClick={() => setIsSidebarOpen(true)}
           className="p-2 text-slate-600 hover:bg-slate-50 rounded-xl"
         >
           <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16"></path></svg>
         </button>
      </div>

      <main className={`flex-1 ${currentView !== 'portfolio-public' ? 'md:mr-64' : ''} min-h-screen relative`}>
        {currentView !== 'portfolio-public' && (
          <div className="hidden md:block sticky top-0 z-[30] bg-[#f8fafc]/80 backdrop-blur-xl border-b border-slate-100 px-8 py-4 mb-6 no-print">
            <div className="max-w-7xl mx-auto flex justify-between items-center">
              <div className="flex items-center gap-6">
                <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-2xl shadow-sm border border-slate-100">
                  <span className="text-xl">📅</span>
                  <div className="flex flex-col">
                    <span className="text-[10px] font-black text-slate-400 uppercase leading-none mb-1">الميلادي</span>
                    <span className="text-xs font-black text-slate-800">{gregorianDate}</span>
                  </div>
                </div>
                <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-2xl shadow-sm border border-slate-100">
                  <span className="text-xl">🌙</span>
                  <div className="flex flex-col">
                    <span className="text-[10px] font-black text-slate-400 uppercase leading-none mb-1">الهجري</span>
                    <span className="text-xs font-black text-slate-800">{hijriDate}</span>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-4">
                 <div className="h-2 w-2 rounded-full bg-emerald-500 animate-ping"></div>
                 <span className="text-xs font-black text-slate-500">متصل ومحدث اللحظة</span>
              </div>
            </div>
          </div>
        )}

        <div className={`max-w-7xl mx-auto ${currentView === 'portfolio-public' ? '' : 'px-4 md:px-8 py-6 md:py-0'}`}>
          {renderView()}
        </div>
      </main>

      {/* Background Dimmer for Mobile Sidebar */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-[45] md:hidden animate-in fade-in duration-300" 
          onClick={() => setIsSidebarOpen(false)}
        />
      )}
    </div>
  );
};

export default App;
