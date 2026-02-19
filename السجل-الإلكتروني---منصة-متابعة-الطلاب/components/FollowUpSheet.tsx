
import React, { useState, useEffect } from 'react';
import { Student, DailyFollowUp } from '../types';

interface FollowUpSheetProps {
  students: Student[];
  onSaveFollowUp: (date: string, records: Record<string, DailyFollowUp>) => void;
  onSelectStudent?: (student: Student) => void;
}

const FollowUpSheet: React.FC<FollowUpSheetProps> = ({ students, onSaveFollowUp, onSelectStudent }) => {
  const [selectedSection, setSelectedSection] = useState<string>('الكل');
  const [selectedDate, setSelectedDate] = useState<string>(new Date().toISOString().split('T')[0]);
  const [marks, setMarks] = useState<Record<string, DailyFollowUp>>({});
  const [isSaved, setIsSaved] = useState(false);

  const sections = ['الكل', ...Array.from(new Set(students.map(s => s.section)))];
  
  const criteriaList = [
    { id: 'participation', label: 'مشاركة', icon: '🙋‍♂️', max: 1, min: -1 },
    { id: 'homework', label: 'واجب', icon: '🏠', max: 1, min: -1 },
    { id: 'book', label: 'كتاب', icon: '📖', max: 1, min: -1 },
    { id: 'discipline', label: 'انضباط', icon: '✨', max: 1, min: -1 },
  ];

  useEffect(() => {
    const newMarks: Record<string, DailyFollowUp> = {};
    let alreadyExists = false;
    
    students.forEach(s => {
      const existing = s.dailyFollowUp.find(f => f.date === selectedDate);
      if (existing) {
        newMarks[s.id] = existing;
        alreadyExists = true;
      } else {
        newMarks[s.id] = {
          date: selectedDate,
          participation: 0,
          homework: 0,
          book: 0,
          discipline: 0,
          notes: ''
        };
      }
    });
    setMarks(newMarks);
    setIsSaved(alreadyExists);
  }, [selectedDate, students]);

  const filteredStudents = selectedSection === 'الكل' 
    ? students 
    : students.filter(s => s.section === selectedSection);

  const updateMark = (studentId: string, criteriaId: string, score: number) => {
    setMarks(prev => ({
      ...prev,
      [studentId]: {
        ...prev[studentId],
        [criteriaId]: score
      }
    }));
    setIsSaved(false);
  };

  const handleNoteChange = (studentId: string, note: string) => {
    setMarks(prev => ({
      ...prev,
      [studentId]: {
        ...prev[studentId],
        notes: note
      }
    }));
    setIsSaved(false);
  };

  const handleFinalSave = () => {
    onSaveFollowUp(selectedDate, marks);
    setIsSaved(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="space-y-6 md:space-y-10 animate-in fade-in slide-in-from-bottom-5 duration-1000 pb-32 text-right">
      <header className="flex flex-col xl:flex-row justify-between items-start xl:items-center gap-6">
        <div className="space-y-1">
          <h2 className="text-2xl md:text-4xl font-black text-slate-900 tracking-tight">كشف المتابعة اليومي</h2>
          <p className="text-slate-500 font-bold text-sm md:text-lg flex items-center gap-2">
            <span className={`w-2 h-2 rounded-full ${isSaved ? 'bg-emerald-500' : 'bg-amber-500'} animate-pulse`}></span>
            {isSaved ? 'تم الحفظ بنجاح' : 'لم يتم الحفظ بعد'}
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full xl:w-auto bg-white/40 backdrop-blur-md p-2 rounded-2xl md:rounded-[2.5rem] shadow-xl border border-white">
          <input 
            type="date" 
            value={selectedDate}
            onChange={(e) => setSelectedDate(e.target.value)}
            className="bg-white border border-slate-100 rounded-xl px-4 py-2.5 text-slate-900 font-black focus:ring-2 focus:ring-blue-500 outline-none text-sm"
          />
          <div className="flex gap-2 overflow-x-auto pb-1 sm:pb-0 scrollbar-hide">
            {sections.map(sec => (
              <button
                key={sec}
                onClick={() => setSelectedSection(sec)}
                className={`px-4 py-2.5 rounded-xl text-[10px] md:text-xs font-black transition-all whitespace-nowrap ${
                  selectedSection === sec 
                  ? 'bg-slate-900 text-white shadow-lg' 
                  : 'bg-white text-slate-600 border border-slate-100'
                }`}
              >
                {sec === 'الكل' ? 'الكل' : `فصل ${sec}`}
              </button>
            ))}
          </div>
        </div>
      </header>

      <div className="relative group">
        <div className="relative bg-white/80 backdrop-blur-2xl rounded-2xl md:rounded-[3rem] shadow-2xl border border-white overflow-hidden">
          {/* Scroll instruction for mobile */}
          <div className="md:hidden p-2 bg-blue-50 text-blue-600 text-[9px] font-black text-center flex items-center justify-center gap-2">
             <span>← اسحب لليسار لرؤية المزيد من المعايير →</span>
          </div>
          
          <div className="overflow-x-auto scrollbar-thin">
            <table className="w-full text-right border-collapse min-w-[700px] md:min-w-full">
              <thead>
                <tr className="bg-slate-50/50 border-b border-slate-100">
                  <th className="px-4 md:px-10 py-6 md:py-8 text-slate-400 font-black text-[10px] uppercase tracking-wider sticky right-0 bg-white/95 backdrop-blur-md z-20">الطالب</th>
                  {criteriaList.map(c => (
                    <th key={c.id} className="px-2 py-6 md:py-8 text-center min-w-[100px]">
                      <span className="text-slate-900 font-black text-xs md:text-sm flex flex-col items-center gap-1">
                        <span className="text-xl">{c.icon}</span>
                        {c.label}
                      </span>
                    </th>
                  ))}
                  <th className="px-4 py-6 md:py-8 text-slate-400 font-black text-[10px] uppercase tracking-wider min-w-[150px]">الملاحظات</th>
                  <th className="px-4 md:px-10 py-6 md:py-8 text-center text-slate-400 font-black text-[10px] tracking-wider">الأثر</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {filteredStudents.map((student) => {
                  const studentData = marks[student.id] || { participation: 0, homework: 0, book: 0, discipline: 0, notes: '' };
                  const currentTotal = (studentData.participation || 0) + (studentData.homework || 0) + (studentData.book || 0) + (studentData.discipline || 0);
                  
                  return (
                    <tr key={student.id} className="hover:bg-blue-50/30 transition-all group">
                      <td className="px-4 md:px-10 py-4 md:py-6 sticky right-0 bg-white/90 group-hover:bg-blue-50/30 z-10 transition-colors shadow-sm md:shadow-none">
                        <div 
                           className="flex items-center gap-3 md:gap-4 cursor-pointer"
                           onClick={() => onSelectStudent && onSelectStudent(student)}
                        >
                          <img src={student.avatar} className="w-10 h-10 md:w-14 md:h-14 rounded-xl md:rounded-[1.4rem] object-cover border-2 border-white shadow-md" />
                          <div className="min-w-0">
                            <p className="font-black text-slate-900 text-xs md:text-base truncate group-hover:text-blue-600">{student.name}</p>
                            <span className="text-[8px] md:text-[9px] font-black text-slate-400">فصل {student.section}</span>
                          </div>
                        </div>
                      </td>
                      
                      {criteriaList.map(c => {
                        const score = (studentData as any)[c.id] || 0;
                        return (
                          <td key={c.id} className="px-1 py-4">
                            <div className="flex items-center justify-center gap-1">
                              <button 
                                onClick={() => updateMark(student.id, c.id, score === 1 ? 0 : 1)}
                                className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all ${score === 1 ? 'bg-emerald-500 text-white shadow-md scale-105' : 'bg-slate-50 text-slate-300 hover:bg-emerald-50 hover:text-emerald-500'}`}
                              >
                                <span className="text-base font-black">✓</span>
                              </button>
                              <button 
                                onClick={() => updateMark(student.id, c.id, score === -1 ? 0 : -1)}
                                className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all ${score === -1 ? 'bg-rose-600 text-white shadow-md scale-105' : 'bg-slate-50 text-slate-300 hover:bg-rose-50 hover:text-rose-600'}`}
                              >
                                <span className="text-base font-black">✕</span>
                              </button>
                            </div>
                          </td>
                        );
                      })}

                      <td className="px-2 py-4">
                         <input 
                            type="text"
                            value={studentData.notes || ''}
                            onChange={(e) => handleNoteChange(student.id, e.target.value)}
                            placeholder="ملاحظة..."
                            className="w-full bg-slate-50 border border-slate-100 rounded-xl px-4 py-2 text-[10px] md:text-xs font-bold text-slate-700 focus:bg-white focus:ring-2 focus:ring-blue-500/20 outline-none transition-all"
                         />
                      </td>

                      <td className="px-4 py-4 text-center">
                        <div className={`w-10 h-10 md:w-12 md:h-12 rounded-xl mx-auto flex items-center justify-center font-black text-sm md:text-base transition-all ${currentTotal > 0 ? 'bg-blue-100 text-blue-600' : currentTotal < 0 ? 'bg-rose-100 text-rose-600' : 'bg-slate-100 text-slate-400 opacity-50'}`}>
                           {currentTotal > 0 ? `+${currentTotal}` : currentTotal}
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <div className="fixed bottom-6 left-4 right-4 z-[40] md:static">
        <button 
          onClick={handleFinalSave}
          className="w-full md:w-auto md:float-left bg-slate-900 text-white px-8 py-4 rounded-2xl font-black text-base shadow-2xl hover:bg-black transition-all active:scale-95 flex items-center justify-center gap-3"
        >
          <span>🚀</span> اعتماد وترحيل البيانات
        </button>
      </div>
    </div>
  );
};

export default FollowUpSheet;
