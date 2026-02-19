
import React, { useState } from 'react';
import { Student } from '../types';

interface PortfolioPublicViewProps {
  student: Student;
  onExit: () => void;
}

const PortfolioPublicView: React.FC<PortfolioPublicViewProps> = ({ student, onExit }) => {
  // Calculate some simple stats for visual impact
  const positiveNotes = student.behavioralNotes.filter(n => n.type === 'positive').length;
  const [activeTab, setActiveTab] = useState<'works' | 'daily'>('works');
  
  return (
    <div className="min-h-screen bg-slate-50 text-right pb-24 font-['Cairo']">
      {/* Premium Header/Cover */}
      <div className="relative h-64 bg-slate-900 overflow-hidden">
        <div className="absolute inset-0 opacity-30">
          <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_120%,rgba(59,130,246,0.5),transparent)]"></div>
          <div className="grid grid-cols-8 gap-4 p-4 opacity-10">
            {Array.from({ length: 32 }).map((_, i) => (
              <div key={i} className="h-12 w-12 border border-white rounded-lg"></div>
            ))}
          </div>
        </div>
        
        <button 
          onClick={onExit}
          className="absolute top-6 right-6 z-50 bg-white/10 backdrop-blur-md text-white px-5 py-2 rounded-2xl text-xs font-black hover:bg-white/20 transition-all border border-white/10"
        >
          العودة للمنصة ⬅️
        </button>
      </div>

      {/* Profile Info Overlay */}
      <div className="max-w-5xl mx-auto px-6 -mt-32 relative z-10">
        <div className="bg-white/70 backdrop-blur-2xl rounded-[3.5rem] p-10 shadow-2xl border border-white flex flex-col items-center text-center">
          <div className="relative">
            <div className="absolute -inset-1 bg-gradient-to-tr from-blue-500 to-indigo-500 rounded-[2.5rem] blur-md opacity-50 animate-pulse"></div>
            <img 
              src={student.avatar} 
              className="relative w-40 h-40 rounded-[2.3rem] object-cover border-8 border-white shadow-2xl" 
              alt={student.name}
            />
            <div className="absolute -bottom-2 -right-2 bg-emerald-500 text-white w-10 h-10 rounded-2xl flex items-center justify-center border-4 border-white shadow-lg text-xl">
              ✓
            </div>
          </div>
          
          <h1 className="mt-8 text-4xl font-black text-slate-900 tracking-tight">{student.name}</h1>
          <div className="flex items-center gap-3 mt-3">
             <span className="bg-blue-50 text-blue-600 px-5 py-1.5 rounded-full text-sm font-black border border-blue-100">{student.grade}</span>
             <span className="bg-slate-100 text-slate-600 px-5 py-1.5 rounded-full text-sm font-black border border-slate-200">فصل {student.section}</span>
          </div>

          {/* Quick Metrics Cards */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 w-full mt-12">
            {[
              { label: 'المعدل العام', val: `${student.averageGrade}%`, icon: '📈', color: 'blue' },
              { label: 'نسبة الحضور', val: `${student.attendanceRate}%`, icon: '📅', color: 'emerald' },
              { label: 'نقاط السلوك', val: student.behaviorScore, icon: '⭐', color: 'amber' },
              { label: 'أوسمة التميز', val: positiveNotes, icon: '🏆', color: 'purple' },
            ].map((stat, i) => (
              <div key={i} className="bg-white/50 border border-white p-5 rounded-[2rem] shadow-sm hover:shadow-xl transition-all group">
                <span className="text-2xl mb-2 block group-hover:scale-125 transition-transform">{stat.icon}</span>
                <p className="text-2xl font-black text-slate-900">{stat.val}</p>
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-1">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Dynamic Content Sections */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mt-12">
          
          {/* Right Column: Academic & Behavior */}
          <div className="lg:col-span-1 space-y-8">
            {/* Academic Performance */}
            <div className="bg-white rounded-[2.5rem] p-8 shadow-xl border border-white">
               <h3 className="text-xl font-black text-slate-900 mb-6 flex items-center gap-3">
                  <span className="w-10 h-10 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center">🎓</span>
                  الأداء الدراسي الأخير
               </h3>
               <div className="space-y-4">
                 {student.recentGrades.map((g, i) => (
                   <div key={i} className="group">
                     <div className="flex justify-between items-center mb-2">
                        <span className="text-sm font-black text-slate-700">{g.subject}</span>
                        <span className="text-sm font-black text-blue-600">{g.score}%</span>
                     </div>
                     <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                        <div 
                          className="h-full bg-blue-500 rounded-full group-hover:bg-blue-600 transition-all duration-1000" 
                          style={{ width: `${g.score}%` }}
                        ></div>
                     </div>
                   </div>
                 ))}
               </div>
            </div>

            {/* Participation & Medals */}
            <div className="bg-gradient-to-br from-indigo-600 to-blue-800 rounded-[2.5rem] p-8 shadow-xl text-white">
               <h3 className="text-xl font-black mb-6 flex items-center gap-3">
                  <span className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center">🌟</span>
                  سجل التميز
               </h3>
               <div className="space-y-4">
                 {student.behavioralNotes.filter(n => n.type === 'positive').slice(0, 3).map((n, i) => (
                   <div key={i} className="bg-white/10 backdrop-blur-md p-4 rounded-2xl border border-white/10">
                      <p className="text-sm font-bold leading-relaxed">{n.note}</p>
                      <span className="text-[10px] opacity-60 block mt-2">{n.date}</span>
                   </div>
                 ))}
                 {positiveNotes === 0 && (
                   <p className="text-center py-4 opacity-60 text-sm font-bold">لا توجد ملاحظات سلوكية حالياً.</p>
                 )}
               </div>
            </div>
          </div>

          {/* Left Column: Portfolio & Daily Follow-up */}
          <div className="lg:col-span-2 space-y-8">
             <div className="bg-white rounded-[3rem] p-10 shadow-xl border border-white min-h-[600px]">
                {/* Tabs Selector */}
                <div className="flex gap-4 mb-10 p-2 bg-slate-50 rounded-[1.8rem] border border-slate-100 w-fit">
                   <button 
                      onClick={() => setActiveTab('works')}
                      className={`px-8 py-3 rounded-[1.4rem] text-sm font-black transition-all ${activeTab === 'works' ? 'bg-white text-blue-600 shadow-xl shadow-blue-500/10' : 'text-slate-400 hover:text-slate-600'}`}
                   >
                      🎨 معرض الإنجازات
                   </button>
                   <button 
                      onClick={() => setActiveTab('daily')}
                      className={`px-8 py-3 rounded-[1.4rem] text-sm font-black transition-all ${activeTab === 'daily' ? 'bg-white text-emerald-600 shadow-xl shadow-emerald-500/10' : 'text-slate-400 hover:text-slate-600'}`}
                   >
                      📝 سجل المتابعة اليومي
                   </button>
                </div>

                {activeTab === 'works' ? (
                  <div className="animate-in fade-in slide-in-from-left duration-500">
                    <div className="flex justify-between items-center mb-10">
                       <h3 className="text-2xl font-black text-slate-900 flex items-center gap-4">
                          الأعمال والابتكارات
                       </h3>
                       <span className="bg-slate-50 px-4 py-2 rounded-xl text-xs font-black text-slate-400">إجمالي الأعمال: {student.portfolioItems.length}</span>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                       {student.portfolioItems.map((item) => (
                         <div key={item.id} className="group relative bg-slate-50 rounded-[2.5rem] overflow-hidden border border-slate-100 transition-all duration-500 hover:shadow-2xl hover:-translate-y-2">
                            {item.mediaUrl ? (
                              <div className="h-56 relative overflow-hidden">
                                 {item.mediaType === 'image' ? (
                                   <img src={item.mediaUrl} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                                 ) : (
                                   <video src={item.mediaUrl} className="w-full h-full object-cover" controls />
                                 )}
                                 <div className="absolute top-4 left-4">
                                    <span className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-tighter shadow-lg backdrop-blur-md ${
                                       item.type === 'project' ? 'bg-blue-600/90 text-white' : 
                                       item.type === 'assignment' ? 'bg-amber-600/90 text-white' : 'bg-emerald-600/90 text-white'
                                    }`}>
                                       {item.type === 'project' ? 'مشروع' : item.type === 'assignment' ? 'واجب' : 'إنجاز'}
                                    </span>
                                 </div>
                              </div>
                            ) : (
                              <div className="h-20 bg-slate-200 flex items-center justify-center text-4xl">📄</div>
                            )}
                            <div className="p-8">
                               <span className="text-[10px] font-black text-slate-400 mb-2 block">{item.date}</span>
                               <h4 className="text-xl font-black text-slate-900 mb-3 group-hover:text-blue-600 transition-colors">{item.title}</h4>
                               <p className="text-slate-600 text-sm leading-relaxed font-bold line-clamp-3">{item.description}</p>
                            </div>
                         </div>
                       ))}
                    </div>

                    {student.portfolioItems.length === 0 && (
                       <div className="py-24 text-center">
                          <div className="w-24 h-24 bg-slate-50 rounded-full flex items-center justify-center text-5xl mx-auto mb-6">🔭</div>
                          <h4 className="text-xl font-black text-slate-900">لم يتم إضافة أعمال بعد</h4>
                          <p className="text-slate-500 font-bold mt-2">ترقبوا إبداعات الطالب قريباً في هذا القسم.</p>
                       </div>
                    )}
                  </div>
                ) : (
                  <div className="animate-in fade-in slide-in-from-right duration-500">
                    <div className="flex justify-between items-center mb-10">
                       <h3 className="text-2xl font-black text-slate-900">سجل التفاعل داخل الحصة</h3>
                       <span className="text-xs font-black text-emerald-600 bg-emerald-50 px-3 py-1 rounded-lg">تحديث مباشر من المعلم</span>
                    </div>

                    <div className="space-y-4">
                      {student.dailyFollowUp.length > 0 ? student.dailyFollowUp.slice().reverse().map((f, i) => (
                        <div key={i} className="bg-slate-50 rounded-[2rem] p-6 border border-slate-100 hover:bg-white hover:shadow-xl transition-all group">
                           <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
                              <span className="font-black text-slate-900 text-lg flex items-center gap-2">
                                 <span className="w-2 h-8 bg-blue-500 rounded-full"></span>
                                 {f.date}
                              </span>
                              <div className="flex flex-wrap gap-2">
                                 {[
                                   { id: 'participation', label: 'المشاركة', icon: '🙋‍♂️', val: f.participation },
                                   { id: 'homework', label: 'الواجب', icon: '🏠', val: f.homework },
                                   { id: 'book', label: 'الكتاب', icon: '📖', val: f.book },
                                   { id: 'discipline', label: 'الانضباط', icon: '✨', val: f.discipline }
                                 ].map(crit => (
                                   <div key={crit.id} className={`flex items-center gap-2 px-3 py-1.5 rounded-xl border text-[10px] font-black transition-all ${
                                      crit.val > 0 ? 'bg-emerald-50 border-emerald-100 text-emerald-700' : 
                                      crit.val < 0 ? 'bg-rose-50 border-rose-100 text-rose-700' : 'bg-white border-slate-100 text-slate-400 opacity-60'
                                   }`}>
                                      <span>{crit.icon}</span>
                                      <span>{crit.label}: {crit.val > 0 ? 'مكتمل' : crit.val < 0 ? 'ناقص' : 'لم يرصد'}</span>
                                   </div>
                                 ))}
                              </div>
                           </div>
                           {f.notes && (
                             <div className="bg-white p-4 rounded-2xl border border-slate-100 text-sm font-bold text-slate-600 italic">
                                "{f.notes}"
                             </div>
                           )}
                        </div>
                      )) : (
                        <div className="py-24 text-center">
                           <div className="w-24 h-24 bg-slate-50 rounded-full flex items-center justify-center text-5xl mx-auto mb-6">📝</div>
                           <h4 className="text-xl font-black text-slate-900">سجل المتابعة فارغ</h4>
                           <p className="text-slate-500 font-bold mt-2">سيظهر هنا تفصيل أداء الطالب اليومي بمجرد رصده من قبل المعلم.</p>
                        </div>
                      )}
                    </div>
                  </div>
                )}
             </div>
          </div>
        </div>
      </div>

      {/* Footer / Branding */}
      <footer className="mt-20 py-12 text-center border-t border-slate-200">
         <div className="flex flex-col items-center gap-4">
            <div className="flex items-center gap-2 text-2xl font-black text-slate-900">
               <span className="bg-blue-600 p-2 rounded-xl text-white text-base">📖</span>
               السجل الإلكتروني
            </div>
            <p className="text-slate-500 font-bold text-sm">منصة متابعة الطلاب الذكية - تقرير الأداء الرقمي الموحد</p>
            <div className="flex gap-4 mt-6">
               <div className="w-10 h-10 bg-white shadow-sm border border-slate-100 rounded-xl flex items-center justify-center text-slate-400 hover:text-blue-600 transition-all cursor-pointer">🐦</div>
               <div className="w-10 h-10 bg-white shadow-sm border border-slate-100 rounded-xl flex items-center justify-center text-slate-400 hover:text-blue-600 transition-all cursor-pointer">📸</div>
               <div className="w-10 h-10 bg-white shadow-sm border border-slate-100 rounded-xl flex items-center justify-center text-slate-400 hover:text-blue-600 transition-all cursor-pointer">🔗</div>
            </div>
         </div>
      </footer>
    </div>
  );
};

export default PortfolioPublicView;
