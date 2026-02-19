
import React, { useState } from 'react';
import { Student } from '../types';

interface AttendanceManagementProps {
  students: Student[];
  onSaveAttendance: (date: string, records: Record<string, 'present' | 'absent' | 'late'>) => void;
}

const AttendanceManagement: React.FC<AttendanceManagementProps> = ({ students, onSaveAttendance }) => {
  const [attendanceDate, setAttendanceDate] = useState(new Date().toISOString().split('T')[0]);
  const [selectedSection, setSelectedSection] = useState<string>('الكل');
  
  const sections = ['الكل', ...Array.from(new Set(students.map(s => s.section)))];
  
  const filteredStudents = selectedSection === 'الكل' 
    ? students 
    : students.filter(s => s.section === selectedSection);

  const [currentRecords, setCurrentRecords] = useState<Record<string, 'present' | 'absent' | 'late'>>(() => {
    const initial: Record<string, 'present' | 'absent' | 'late'> = {};
    students.forEach(s => {
      initial[s.id] = 'present';
    });
    return initial;
  });

  const handleStatusChange = (studentId: string, status: 'present' | 'absent' | 'late') => {
    setCurrentRecords(prev => ({
      ...prev,
      [studentId]: status
    }));
  };

  const handleSave = () => {
    onSaveAttendance(attendanceDate, currentRecords);
    alert('تم حفظ كشف التحضير بنجاح');
  };

  const handleQuickMarkAll = (status: 'present' | 'absent' | 'late') => {
    const updated: Record<string, 'present' | 'absent' | 'late'> = { ...currentRecords };
    filteredStudents.forEach(s => {
      updated[s.id] = status;
    });
    setCurrentRecords(updated);
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-3xl font-black text-black">تحضير الطلاب اليومي</h2>
          <p className="text-slate-600 mt-1 font-bold">رصد الحضور والغياب لجميع الفصول.</p>
        </div>
        
        <div className="flex flex-wrap items-center gap-4">
          <div className="flex items-center gap-3 bg-white p-2 rounded-2xl shadow-sm border border-slate-100">
            <span className="text-xs font-black text-slate-500 px-2">الفصل:</span>
            <select 
              value={selectedSection}
              onChange={(e) => setSelectedSection(e.target.value)}
              className="bg-slate-50 border-none rounded-xl px-4 py-2 text-sm font-black focus:ring-2 focus:ring-black outline-none text-black"
            >
              {sections.map(sec => <option key={sec} value={sec}>{sec === 'الكل' ? 'جميع الفصول' : `فصل ${sec}`}</option>)}
            </select>
          </div>

          <div className="flex items-center gap-4 bg-white p-2 rounded-2xl shadow-sm border border-slate-100">
            <label className="text-xs font-black text-slate-500 px-2">التاريخ:</label>
            <input 
              type="date" 
              value={attendanceDate}
              onChange={(e) => setAttendanceDate(e.target.value)}
              className="bg-slate-50 border-none rounded-xl px-4 py-2 text-sm font-black focus:ring-2 focus:ring-black outline-none text-black"
            />
          </div>
        </div>
      </header>

      {/* Bulk Actions */}
      <div className="bg-blue-50 p-6 rounded-3xl border border-blue-100 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <span className="text-black font-black">إجراءات سريعة لـ {selectedSection === 'الكل' ? 'جميع الطلاب' : `طلاب فصل ${selectedSection}`}:</span>
        </div>
        <div className="flex gap-2">
          <button 
            onClick={() => handleQuickMarkAll('present')}
            className="px-6 py-2 bg-emerald-600 text-white rounded-xl font-black hover:bg-emerald-700 transition-all shadow-md shadow-emerald-600/20"
          >
            الكل حاضر ✅
          </button>
          <button 
            onClick={() => handleQuickMarkAll('absent')}
            className="px-6 py-2 bg-rose-600 text-white rounded-xl font-black hover:bg-rose-700 transition-all shadow-md shadow-rose-600/20"
          >
            الكل غائب ❌
          </button>
        </div>
      </div>

      {/* Attendance List */}
      <div className="bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-right">
            <thead className="bg-slate-50 text-black text-sm">
              <tr>
                <th className="px-8 py-4 font-black">الطالب</th>
                <th className="px-8 py-4 font-black text-center">الفصل</th>
                <th className="px-8 py-4 font-black text-center">حالة الحضور</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredStudents.map((student) => (
                <tr key={student.id} className="hover:bg-slate-50/50 transition-colors">
                  <td className="px-8 py-5">
                    <div className="flex items-center gap-4">
                      <img src={student.avatar} alt="" className="w-12 h-12 rounded-2xl object-cover border-2 border-white shadow-sm" />
                      <div>
                        <p className="font-black text-black text-base">{student.name}</p>
                        <p className="text-xs text-slate-500 font-bold">{student.grade}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-8 py-5 text-center">
                    <span className="px-3 py-1 bg-slate-100 text-black rounded-lg text-xs font-black">فصل {student.section}</span>
                  </td>
                  <td className="px-8 py-5">
                    <div className="flex justify-center gap-2">
                      {[
                        { id: 'present', label: 'حاضر', color: 'emerald' },
                        { id: 'absent', label: 'غائب', color: 'rose' },
                        { id: 'late', label: 'متأخر', color: 'amber' }
                      ].map((status) => (
                        <button
                          key={status.id}
                          onClick={() => handleStatusChange(student.id, status.id as any)}
                          className={`px-5 py-2 rounded-xl text-xs font-black border-2 transition-all ${
                            currentRecords[student.id] === status.id
                              ? `bg-${status.color === 'emerald' ? 'emerald-600' : status.color === 'rose' ? 'rose-600' : 'amber-500'} border-transparent text-white shadow-lg`
                              : `bg-white border-slate-100 text-slate-400 hover:border-slate-300 hover:text-black`
                          }`}
                        >
                          {status.label}
                        </button>
                      ))}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {filteredStudents.length === 0 && (
            <div className="p-20 text-center text-slate-500 font-bold">لا يوجد طلاب لعرضهم في هذا الفصل.</div>
          )}
        </div>
      </div>

      {/* Save Button */}
      <div className="flex justify-end pt-4 pb-12">
        <button 
          onClick={handleSave}
          className="bg-black text-white px-12 py-4 rounded-2xl font-black text-lg shadow-xl shadow-black/20 hover:bg-slate-800 transition-all flex items-center gap-3 transform hover:-translate-y-1 active:scale-95"
        >
          <span>💾</span> اعتماد التحضير
        </button>
      </div>
    </div>
  );
};

export default AttendanceManagement;
