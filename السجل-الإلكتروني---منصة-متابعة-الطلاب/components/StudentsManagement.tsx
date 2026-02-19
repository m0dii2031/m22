
import React, { useState, useRef } from 'react';
import { Student } from '../types';

interface StudentsManagementProps {
  students: Student[];
  sections: string[];
  onAddStudent: (student: any) => void;
  onAddBulkStudents: (students: any[]) => void;
  onDeleteStudents: (ids: string[]) => void;
  onAddSection: (name: string) => void;
  onDeleteSection: (name: string) => void;
  onSelectStudent: (student: Student) => void;
}

const StudentsManagement: React.FC<StudentsManagementProps> = ({ 
  students, 
  sections, 
  onAddStudent, 
  onAddBulkStudents,
  onDeleteStudents,
  onAddSection,
  onDeleteSection,
  onSelectStudent
}) => {
  const [showAddModal, setShowAddModal] = useState(false);
  const [showQuickAddModal, setShowQuickAddModal] = useState(false);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [newSectionName, setNewSectionName] = useState('');
  const [filterSection, setFilterSection] = useState<string>('الكل');
  const [searchTerm, setSearchTerm] = useState('');
  
  const [formName, setFormName] = useState('');
  const [formGrade, setFormGrade] = useState('العاشر');
  const [formSection, setFormSection] = useState(sections[0] || '');
  const [formContact, setFormContact] = useState('');
  const [quickNames, setQuickNames] = useState('');

  const filteredStudents = students.filter(s => {
    const matchesSection = filterSection === 'الكل' || s.section === filterSection;
    const matchesSearch = s.name.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesSection && matchesSearch;
  });

  const handleToggleSelect = (id: string) => {
    setSelectedIds(prev => 
      prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
    );
  };

  const handleBulkDelete = () => {
    if (confirm(`هل أنت متأكد من حذف ${selectedIds.length} طالب؟`)) {
      onDeleteStudents(selectedIds);
      setSelectedIds([]);
    }
  };

  const handleSubmitStudent = (e: React.FormEvent) => {
    e.preventDefault();
    onAddStudent({ 
      name: formName, 
      grade: formGrade, 
      section: formSection, 
      parentContact: formContact,
      email: '' 
    });
    setFormName('');
    setFormContact('');
    setShowAddModal(false);
  };

  const handleQuickGroupAdd = () => {
    if (!quickNames.trim()) return;
    const lines = quickNames.trim().split('\n');
    const newStudents = lines.map(line => {
      const parts = line.split(/,|،|\t/);
      return {
        name: parts[0]?.trim() || 'طالب جديد',
        grade: formGrade,
        section: formSection,
        parentContact: parts[1]?.trim() || '0500000000',
        email: ''
      };
    });
    onAddBulkStudents(newStudents);
    setQuickNames('');
    setShowQuickAddModal(false);
  };

  const handleQuickWhatsApp = (student: Student) => {
    let phone = student.parentContact;
    if (phone.startsWith('0')) phone = '966' + phone.substring(1);
    window.open(`https://wa.me/${phone}`, '_blank');
  };

  return (
    <div className="space-y-10 animate-in fade-in slide-in-from-bottom-5 duration-1000 pb-20 text-right">
      {/* Dynamic Header Section */}
      <header className="flex flex-col xl:flex-row justify-between items-start xl:items-center gap-8">
        <div className="space-y-2">
          <h2 className="text-5xl font-black text-slate-900 tracking-tight">إدارة شؤون الطلاب</h2>
          <p className="text-slate-500 font-bold text-xl">تحكم كامل في بيانات فصولك وطلابك بلمسة عصرية.</p>
        </div>
        
        <div className="flex flex-wrap gap-4 w-full xl:w-auto">
          {selectedIds.length > 0 && (
            <button 
              onClick={handleBulkDelete}
              className="flex-1 xl:flex-none bg-rose-50 text-rose-600 px-8 py-4 rounded-[1.8rem] font-black hover:bg-rose-600 hover:text-white transition-all duration-500 flex items-center justify-center gap-3 border border-rose-100 shadow-2xl shadow-rose-500/10"
            >
              <span>🗑️</span> حذف المحددين ({selectedIds.length})
            </button>
          )}
          <button 
            onClick={() => setShowQuickAddModal(true)}
            className="flex-1 xl:flex-none bg-indigo-600 text-white px-8 py-4 rounded-[1.8rem] font-black shadow-2xl shadow-indigo-600/30 hover:bg-indigo-700 hover:-translate-y-1 transition-all duration-500 flex items-center justify-center gap-3"
          >
            <span>✨</span> إضافة مجموعة
          </button>
          <button 
            onClick={() => setShowAddModal(true)}
            className="flex-1 xl:flex-none bg-slate-900 text-white px-8 py-4 rounded-[1.8rem] font-black shadow-2xl shadow-slate-900/30 hover:bg-black hover:-translate-y-1 transition-all duration-500 flex items-center justify-center gap-3"
          >
            <span>➕</span> طالب جديد
          </button>
        </div>
      </header>

      {/* Main Container: Filters & Grid */}
      <div className="flex flex-col lg:flex-row gap-10">
        
        {/* Sidebar Filters */}
        <aside className="lg:w-80 space-y-8 flex-shrink-0">
          <div className="bg-white p-8 rounded-[3rem] shadow-2xl shadow-slate-200/50 border border-slate-50 sticky top-32 overflow-hidden">
             <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/5 -mr-16 -mt-16 rounded-full"></div>
             <h3 className="text-xl font-black text-slate-900 mb-8 flex items-center gap-4">
                <span className="p-3 bg-blue-50 text-blue-600 rounded-2xl text-xl">🏫</span>
                الفصول الدراسية
             </h3>
             <div className="space-y-3">
                {['الكل', ...sections].map(sec => {
                  const count = sec === 'الكل' ? students.length : students.filter(s => s.section === sec).length;
                  return (
                    <button 
                      key={sec}
                      onClick={() => setFilterSection(sec)}
                      className={`w-full group flex items-center justify-between px-6 py-5 rounded-[1.8rem] text-sm font-black transition-all duration-500 ${
                        filterSection === sec 
                        ? 'bg-slate-900 text-white shadow-2xl -translate-x-2' 
                        : 'bg-slate-50 text-slate-600 hover:bg-white hover:shadow-xl border border-transparent hover:border-slate-100'
                      }`}
                    >
                      <span className="flex items-center gap-4">
                        <span className={`w-3 h-3 rounded-full ${filterSection === sec ? 'bg-blue-400' : 'bg-slate-300'}`}></span>
                        {sec === 'الكل' ? 'جميع الطلاب' : `فصل ${sec}`}
                      </span>
                      <span className={`px-3 py-1 rounded-xl text-[10px] ${filterSection === sec ? 'bg-white/20 text-white' : 'bg-slate-200 text-slate-500 font-bold'}`}>
                        {count}
                      </span>
                    </button>
                  );
                })}
             </div>

             <div className="mt-10 pt-8 border-t border-slate-100">
                <div className="flex gap-3 bg-slate-50 p-2 rounded-2xl">
                  <input 
                    type="text" 
                    placeholder="فصل جديد.."
                    className="flex-1 bg-transparent px-4 py-2 text-xs focus:outline-none text-black font-black"
                    value={newSectionName}
                    onChange={(e) => setNewSectionName(e.target.value)}
                  />
                  <button 
                    onClick={() => { if(newSectionName) { onAddSection(newSectionName); setNewSectionName(''); } }}
                    className="bg-blue-600 text-white w-10 h-10 rounded-xl flex items-center justify-center hover:bg-blue-700 transition-all shadow-lg"
                  >
                    ➕
                  </button>
                </div>
             </div>
          </div>
        </aside>

        {/* Search & Student Cards Grid */}
        <div className="flex-1 space-y-8">
          <div className="relative group">
            <div className="absolute inset-y-0 right-0 pr-8 flex items-center pointer-events-none text-slate-400 group-focus-within:text-blue-600 transition-colors">
              <span className="text-3xl">🔍</span>
            </div>
            <input 
              type="text"
              placeholder="ابحث عن اسم الطالب..."
              className="w-full bg-white border border-slate-100 rounded-[3rem] pr-16 pl-16 py-8 text-2xl font-black text-slate-900 focus:ring-8 focus:ring-blue-500/5 focus:border-blue-500 outline-none transition-all shadow-2xl shadow-slate-200/40 placeholder:text-slate-300"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
            {filteredStudents.map((student) => {
              const isSelected = selectedIds.includes(student.id);
              return (
                <div 
                  key={student.id} 
                  className={`relative bg-white rounded-[3rem] p-8 border border-slate-100 shadow-xl hover:shadow-[0_30px_60px_-15px_rgba(0,0,0,0.1)] hover:-translate-y-3 transition-all duration-500 group overflow-hidden ${isSelected ? 'ring-4 ring-blue-500 ring-offset-8 bg-blue-50/20' : ''}`}
                >
                  {/* Card Background Pattern */}
                  <div className="absolute top-0 left-0 w-full h-24 bg-gradient-to-br from-slate-50 to-slate-100 -z-10 opacity-50 group-hover:from-blue-50 group-hover:to-blue-100/50 transition-colors"></div>
                  
                  {/* Checkbox and Fast Actions */}
                  <div className="flex justify-between items-start mb-6">
                    <input 
                      type="checkbox" 
                      checked={isSelected}
                      onChange={() => handleToggleSelect(student.id)}
                      className="w-7 h-7 rounded-xl border-2 border-slate-200 text-blue-600 focus:ring-blue-500 cursor-pointer shadow-sm"
                    />
                    <div className="flex gap-2">
                      <button 
                        onClick={() => handleQuickWhatsApp(student)}
                        className="w-10 h-10 rounded-xl bg-white shadow-md border border-slate-100 flex items-center justify-center text-emerald-500 hover:bg-emerald-500 hover:text-white transition-all duration-300"
                      >
                         <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24"><path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.539 2.016 2.041-.54c.947.527 1.997.801 3.245.802l.003-.001c3.182 0 5.767-2.587 5.768-5.766 0-3.18-2.585-5.764-5.768-5.764zm3.377 8.272c-.14.393-.813.73-1.111.772-.299.042-.589.044-1.757-.431-1.346-.548-2.222-1.921-2.289-2.011-.067-.09-.542-.721-.542-1.378 0-.657.343-.981.465-1.111.123-.13.267-.162.356-.162h.256c.081 0 .189-.031.295.223l.412 1.017c.046.107.075.231.004.373l-.203.411c-.071.142-.148.238-.01.478.138.24.612 1.01 1.314 1.634.903.803 1.662 1.05 1.896 1.164.233.114.37.094.508-.063.138-.157.589-.688.746-.921.157-.233.314-.196.531-.116l1.114.542c.217.107.362.162.417.256.056.094.056.546-.084.939zM12 2C6.477 2 2 6.477 2 12c0 1.891.524 3.66 1.434 5.176L2 22l4.953-1.313A9.956 9.956 0 0012 22c5.523 0 10-4.477 10-10S17.523 2 12 2zm0 18c-1.704 0-3.296-.534-4.607-1.441l-.33-.227-2.738.726.738-2.759-.25-.401A7.954 7.954 0 014 12c0-4.411 3.589-8 8-8s8 3.589 8 8-3.589 8-8 8z"/></svg>
                      </button>
                      <button 
                        onClick={() => { if(confirm('حذف الطالب؟')) onDeleteStudents([student.id]) }}
                        className="w-10 h-10 rounded-xl bg-white shadow-md border border-slate-100 flex items-center justify-center text-rose-500 hover:bg-rose-500 hover:text-white transition-all duration-300"
                      >
                         🗑️
                      </button>
                    </div>
                  </div>

                  {/* Student Identity */}
                  <div className="flex flex-col items-center text-center">
                    <div className="relative mb-6">
                      <img src={student.avatar} className="w-28 h-28 rounded-[2.2rem] object-cover border-4 border-white shadow-2xl group-hover:scale-110 group-hover:rotate-3 transition-transform duration-700" alt="" />
                      <div className={`absolute -bottom-2 -right-2 px-3 py-1 rounded-xl text-[10px] font-black text-white shadow-lg border-2 border-white ${student.attendanceRate > 90 ? 'bg-emerald-500' : 'bg-rose-500'}`}>
                        {student.attendanceRate > 90 ? 'منتظم' : 'متغيب'}
                      </div>
                    </div>
                    <h3 className="text-2xl font-black text-slate-900 mb-2 tracking-tight group-hover:text-blue-600 transition-colors">{student.name}</h3>
                    <div className="flex gap-2 mb-8">
                       <span className="bg-slate-100 text-slate-500 px-3 py-1 rounded-lg text-[9px] font-black uppercase tracking-widest">فصل {student.section}</span>
                       <span className="bg-blue-50 text-blue-600 px-3 py-1 rounded-lg text-[9px] font-black uppercase tracking-widest">{student.grade}</span>
                    </div>

                    {/* Quick Metrics Progress Bars */}
                    <div className="w-full space-y-5 mb-8">
                       <div className="space-y-1.5">
                          <div className="flex justify-between items-center text-[10px] font-black">
                             <span className="text-slate-400">نسبة الحضور</span>
                             <span className="text-slate-900">{student.attendanceRate}%</span>
                          </div>
                          <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                             <div className={`h-full rounded-full transition-all duration-1000 ${student.attendanceRate > 90 ? 'bg-emerald-500' : 'bg-rose-500'}`} style={{ width: `${student.attendanceRate}%` }}></div>
                          </div>
                       </div>
                       <div className="space-y-1.5">
                          <div className="flex justify-between items-center text-[10px] font-black">
                             <span className="text-slate-400">نقاط السلوك</span>
                             <span className="text-slate-900">{student.behaviorScore}/100</span>
                          </div>
                          <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                             <div className="h-full bg-blue-500 rounded-full transition-all duration-1000" style={{ width: `${student.behaviorScore}%` }}></div>
                          </div>
                       </div>
                    </div>

                    {/* Footer Button */}
                    <button 
                      onClick={() => onSelectStudent(student)}
                      className="w-full bg-slate-50 text-slate-900 font-black py-4 rounded-2xl hover:bg-slate-900 hover:text-white transition-all duration-500 group-hover:shadow-xl flex items-center justify-center gap-3 border border-slate-100 group-hover:border-transparent"
                    >
                      فتح الملف الشخصي
                      <span className="text-lg">➡️</span>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          {filteredStudents.length === 0 && (
            <div className="p-32 text-center flex flex-col items-center gap-6 bg-white rounded-[3rem] border-2 border-dashed border-slate-100">
              <div className="text-8xl grayscale opacity-30">🔍</div>
              <div>
                <h4 className="text-2xl font-black text-slate-900 mb-2">لا يوجد طلاب مطابقين للبحث</h4>
                <p className="text-slate-400 font-bold">حاول تغيير الفصل أو البحث عن اسم آخر.</p>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Modals remain with their premium design but centered text */}
      {showQuickAddModal && (
        <div className="fixed inset-0 bg-slate-900/90 backdrop-blur-2xl z-[200] flex items-center justify-center p-4">
          <div className="bg-white rounded-[4rem] w-full max-w-2xl p-12 shadow-2xl animate-in zoom-in-95 duration-500 relative overflow-hidden text-right">
            <div className="absolute top-0 left-0 w-full h-4 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500"></div>
            <div className="flex justify-between items-center mb-10">
              <h3 className="text-3xl font-black text-slate-900">إضافة مجموعة طلاب</h3>
              <button onClick={() => setShowQuickAddModal(false)} className="text-slate-400 hover:text-slate-900 text-4xl font-black">✕</button>
            </div>

            <div className="grid grid-cols-2 gap-6 mb-8">
              <div>
                <label className="block text-xs font-black text-slate-400 uppercase mb-3 tracking-widest">المرحلة</label>
                <select 
                  className="w-full bg-slate-50 border border-slate-100 rounded-2xl px-6 py-4 focus:ring-4 focus:ring-indigo-500/10 outline-none text-slate-900 font-black transition-all"
                  value={formGrade}
                  onChange={(e) => setFormGrade(e.target.value)}
                >
                  <option>العاشر</option>
                  <option>الحادي عشر</option>
                  <option>الثاني عشر</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-black text-slate-400 uppercase mb-3 tracking-widest">الفصل</label>
                <select 
                  className="w-full bg-slate-50 border border-slate-100 rounded-2xl px-6 py-4 focus:ring-4 focus:ring-indigo-500/10 outline-none text-slate-900 font-black transition-all"
                  value={formSection}
                  onChange={(e) => setFormSection(e.target.value)}
                >
                  {sections.map(s => <option key={s} value={s}>فصل {s}</option>)}
                </select>
              </div>
            </div>

            <div className="space-y-4">
              <label className="block text-sm font-black text-slate-900">الأسماء (اسم في كل سطر):</label>
              <textarea 
                className="w-full h-56 bg-slate-50 border border-slate-100 rounded-[2.5rem] p-8 text-lg font-bold focus:ring-8 focus:ring-indigo-500/5 outline-none resize-none shadow-inner text-slate-900 placeholder:text-slate-300 transition-all"
                placeholder="أحمد علي..."
                value={quickNames}
                onChange={(e) => setQuickNames(e.target.value)}
              />
            </div>

            <button 
              onClick={handleQuickGroupAdd}
              disabled={!quickNames.trim()}
              className="w-full mt-10 bg-indigo-600 disabled:bg-slate-200 text-white font-black py-6 rounded-[2rem] hover:bg-indigo-700 hover:-translate-y-2 transition-all shadow-2xl shadow-indigo-600/30 text-xl"
            >
              حفظ المجموعة في النظام
            </button>
          </div>
        </div>
      )}

      {showAddModal && (
        <div className="fixed inset-0 bg-slate-900/80 backdrop-blur-2xl z-[200] flex items-center justify-center p-4">
          <div className="bg-white rounded-[4rem] w-full max-w-xl p-12 shadow-2xl animate-in zoom-in-95 duration-500 relative overflow-hidden text-right">
            <div className="absolute top-0 left-0 w-full h-3 bg-gradient-to-r from-blue-500 to-indigo-600"></div>
            <div className="flex justify-between items-center mb-10">
              <h3 className="text-3xl font-black text-slate-900">طالب جديد</h3>
              <button onClick={() => setShowAddModal(false)} className="text-slate-400 hover:text-slate-900 text-4xl font-black">✕</button>
            </div>
            
            <form onSubmit={handleSubmitStudent} className="space-y-6">
              <div>
                <label className="block text-xs font-black text-slate-400 uppercase mb-3 tracking-widest">الاسم الكامل</label>
                <input required type="text" className="w-full bg-slate-50 border border-slate-100 rounded-2xl px-6 py-4 outline-none text-slate-900 font-black text-xl" value={formName} onChange={(e) => setFormName(e.target.value)} />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-black text-slate-400 uppercase mb-3 tracking-widest">المرحلة</label>
                  <select className="w-full bg-slate-50 border border-slate-100 rounded-2xl px-6 py-4 font-black" value={formGrade} onChange={(e) => setFormGrade(e.target.value)}>
                    <option>العاشر</option><option>الحادي عشر</option><option>الثاني عشر</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-black text-slate-400 uppercase mb-3 tracking-widest">الفصل</label>
                  <select className="w-full bg-slate-50 border border-slate-100 rounded-2xl px-6 py-4 font-black" value={formSection} onChange={(e) => setFormSection(e.target.value)}>
                    {sections.map(s => <option key={s} value={s}>{s}</option>)}
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-xs font-black text-slate-400 uppercase mb-3 tracking-widest">جوال ولي الأمر</label>
                <input required type="tel" className="w-full bg-slate-50 border border-slate-100 rounded-2xl px-6 py-4 text-left font-black" value={formContact} onChange={(e) => setFormContact(e.target.value)} placeholder="05xxxxxxxx" />
              </div>
              <button type="submit" className="w-full bg-slate-900 text-white font-black py-6 rounded-[2rem] hover:bg-black transition-all shadow-2xl shadow-slate-900/30 text-xl mt-6">
                إضافة الطالب
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default StudentsManagement;
