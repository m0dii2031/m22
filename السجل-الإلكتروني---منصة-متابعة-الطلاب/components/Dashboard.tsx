
import React, { useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell, PieChart, Pie } from 'recharts';
import { Student } from '../types';

interface DashboardProps {
  students: Student[];
  onSelectStudent: (student: Student) => void;
  teacherName: string;
}

const Dashboard: React.FC<DashboardProps> = ({ students, onSelectStudent, teacherName }) => {
  const [selectedSection, setSelectedSection] = useState<string>('الكل');

  const sections = ['الكل', ...Array.from(new Set(students.map(s => s.section)))];
  
  const filteredStudents = selectedSection === 'الكل' 
    ? students 
    : students.filter(s => s.section === selectedSection);

  const stats = {
    totalStudents: filteredStudents.length,
    avgAttendance: filteredStudents.length > 0 ? Math.round(filteredStudents.reduce((acc, s) => acc + s.attendanceRate, 0) / filteredStudents.length) : 0,
    avgGrades: filteredStudents.length > 0 ? Math.round(filteredStudents.reduce((acc, s) => acc + s.averageGrade, 0) / filteredStudents.length) : 0,
    critical: filteredStudents.filter(s => s.averageGrade < 60 || s.attendanceRate < 80).length
  };

  const chartData = filteredStudents.slice(0, 10).map(s => ({
    name: s.name.split(' ')[0],
    grade: s.averageGrade,
    attendance: s.attendanceRate
  }));

  const pieData = [
    { name: 'منتظم', value: filteredStudents.filter(s => s.attendanceRate >= 90).length, color: '#10b981' },
    { name: 'متذبذب', value: filteredStudents.filter(s => s.attendanceRate < 90 && s.attendanceRate >= 80).length, color: '#f59e0b' },
    { name: 'حرج', value: filteredStudents.filter(s => s.attendanceRate < 80).length, color: '#ef4444' },
  ];

  const hour = new Date().getHours();
  const greeting = hour < 12 ? 'صباح الخير' : 'مساء الخير';

  return (
    <div className="space-y-6 md:space-y-10 animate-in fade-in duration-700 pb-12">
      <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div className="space-y-1">
          <h2 className="text-2xl md:text-4xl font-black text-black tracking-tight">{greeting}، {teacherName.split(' ')[0]} 👋</h2>
          <p className="text-slate-600 font-bold text-sm md:text-lg">نظرة سريعة على أداء طلابك.</p>
        </div>
        
        <div className="flex overflow-x-auto gap-2 bg-white/80 backdrop-blur-md p-2 rounded-2xl md:rounded-[2rem] shadow-lg border border-white w-full md:w-auto scrollbar-hide">
          {sections.map(sec => (
            <button
              key={sec}
              onClick={() => setSelectedSection(sec)}
              className={`px-5 py-2 rounded-full text-[10px] md:text-sm font-black transition-all whitespace-nowrap ${
                selectedSection === sec 
                ? 'bg-black text-white shadow-lg scale-105' 
                : 'text-slate-600 hover:bg-slate-50'
              }`}
            >
              {sec === 'الكل' ? 'الكل' : `فصل ${sec}`}
            </button>
          ))}
        </div>
      </header>

      {/* Stats Grid - Mobile Optimized */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-6">
        {[
          { label: 'الطلاب', val: stats.totalStudents, icon: '👥', color: 'blue' },
          { label: 'الحضور', val: `${stats.avgAttendance}%`, icon: '📅', color: 'emerald' },
          { label: 'الدرجات', val: `${stats.avgGrades}%`, icon: '📈', color: 'purple' },
          { label: 'حالات حرجة', val: stats.critical, icon: '⚠️', color: 'rose' },
        ].map((item, idx) => (
          <div key={idx} className="bg-white p-4 md:p-7 rounded-2xl md:rounded-[2.5rem] shadow-xl border border-slate-50 group hover:-translate-y-1 transition-all">
            <div className="flex flex-col gap-2 md:gap-4">
              <div className="w-10 h-10 md:w-14 md:h-14 bg-slate-50 text-xl md:text-2xl flex items-center justify-center rounded-xl md:rounded-2xl group-hover:bg-blue-50 transition-colors">
                {item.icon}
              </div>
              <div>
                <p className="text-slate-400 text-[9px] md:text-xs font-black uppercase tracking-wider">{item.label}</p>
                <h3 className="text-lg md:text-3xl font-black text-black mt-0.5">{item.val}</h3>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-8">
        <div className="lg:col-span-2 bg-white p-6 md:p-8 rounded-[2rem] md:rounded-[3rem] shadow-xl border border-slate-50">
          <h3 className="text-lg md:text-xl font-black text-black mb-6 flex items-center gap-3">
            <span className="p-2 bg-indigo-50 text-indigo-600 rounded-xl">📊</span>
            الأداء {selectedSection !== 'الكل' && `(فصل ${selectedSection})`}
          </h3>
          <div className="h-[250px] md:h-[350px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#000', fontSize: 10, fontWeight: 900}} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#000', fontSize: 10, fontWeight: 900}} />
                <Tooltip 
                  contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 30px rgba(0,0,0,0.1)', fontSize: '12px' }}
                />
                <Bar dataKey="grade" radius={[6, 6, 0, 0]} barSize={25}>
                  {chartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.grade > 85 ? '#2563eb' : '#94a3b8'} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-6 md:p-8 rounded-[2rem] md:rounded-[3rem] shadow-xl border border-slate-50 flex flex-col items-center">
          <h3 className="text-lg md:text-xl font-black text-black mb-6 self-start flex items-center gap-3">
            <span className="p-2 bg-emerald-50 text-emerald-600 rounded-xl">🎯</span>
            الانضباط
          </h3>
          <div className="h-[200px] w-full relative">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={pieData} innerRadius={60} outerRadius={80} paddingAngle={5} dataKey="value" stroke="none">
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                <span className="text-2xl font-black text-black">{stats.avgAttendance}%</span>
            </div>
          </div>
          <div className="w-full mt-6 space-y-2">
            {pieData.map((item, idx) => (
              <div key={idx} className="flex justify-between items-center p-2.5 rounded-xl bg-slate-50/50 border border-slate-100">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full" style={{backgroundColor: item.color}}></div>
                  <span className="text-black font-black text-[10px] md:text-xs">{item.name}</span>
                </div>
                <span className="font-black text-black text-[10px] md:text-xs">{item.value} طالب</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="bg-white rounded-[2rem] md:rounded-[3rem] shadow-xl border border-slate-100 overflow-hidden">
        <div className="p-6 md:p-8 border-b border-slate-100 bg-slate-50/30">
          <h3 className="text-xl md:text-2xl font-black text-black">سجل الطلاب</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-right">
            <thead className="bg-slate-50/50 text-black text-[10px] md:text-sm uppercase font-black border-b border-slate-100">
              <tr>
                <th className="px-6 py-4">الطالب</th>
                <th className="px-6 py-4 hidden md:table-cell">المعدل</th>
                <th className="px-6 py-4 text-center">الفصل</th>
                <th className="px-6 py-4">الإجراء</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {filteredStudents.map((student) => (
                <tr key={student.id} className="hover:bg-blue-50/30 transition-all group">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <img src={student.avatar} alt="" className="w-10 h-10 md:w-12 md:h-12 rounded-xl object-cover border-2 border-white shadow-md" />
                      <div>
                        <p className="font-black text-black text-xs md:text-base">{student.name.split(' ').slice(0, 2).join(' ')}</p>
                        <p className="text-[9px] text-slate-400 font-bold md:hidden">{student.averageGrade}% معدل</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 hidden md:table-cell">
                    <span className="font-black text-lg text-black">{student.averageGrade}%</span>
                  </td>
                  <td className="px-6 py-4 text-center">
                    <span className="px-3 py-1 bg-black text-white rounded-lg text-[10px] font-black">فصل {student.section}</span>
                  </td>
                  <td className="px-6 py-4">
                    <button onClick={() => onSelectStudent(student)} className="p-2.5 bg-slate-100 rounded-xl hover:bg-black hover:text-white transition-all text-xs">
                      🔍
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
