
import React, { useState, useRef } from 'react';
import { Student, PortfolioItem, DailyFollowUp } from '../types';

interface StudentDetailsProps {
  student: Student;
  onBack: () => void;
  onAddNote: (note: { date: string; note: string; type: 'positive' | 'negative'; fileUrl?: string; fileName?: string; fileType?: string }) => void;
  onAddPortfolioItem: (item: Omit<PortfolioItem, 'id'>) => void;
  teacherName: string;
}

const StudentDetails: React.FC<StudentDetailsProps> = ({ student, onBack, onAddNote, onAddPortfolioItem, teacherName }) => {
  // States
  const [showNoteForm, setShowNoteForm] = useState(false);
  const [showPortfolioForm, setShowPortfolioForm] = useState(false);
  const [activeTab, setActiveTab] = useState<'portfolio' | 'history'>('portfolio');
  
  // Note Form States
  const [noteText, setNoteText] = useState('');
  const [noteType, setNoteType] = useState<'positive' | 'negative'>('positive');
  const [noteDate, setNoteDate] = useState(new Date().toISOString().split('T')[0]);
  const [noteFile, setNoteFile] = useState<{ url: string, name: string, type: string } | null>(null);
  const noteFileInputRef = useRef<HTMLInputElement>(null);
  
  // Portfolio Form States
  const [itemTitle, setItemTitle] = useState('');
  const [itemDesc, setItemDesc] = useState('');
  const [itemType, setItemType] = useState<'assignment' | 'project' | 'achievement'>('project');
  const [selectedMedia, setSelectedMedia] = useState<{ url: string, type: 'image' | 'video' } | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const portfolioUrl = `${window.location.origin}${window.location.pathname}?portfolio=${student.id}`;
  const qrCodeUrl = `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(portfolioUrl)}`;

  const handlePrint = () => {
    window.print();
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const base64 = event.target?.result as string;
      const type = file.type.startsWith('video/') ? 'video' : 'image';
      setSelectedMedia({ url: base64, type });
    };
    reader.readAsDataURL(file);
  };

  const handleNoteFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const base64 = event.target?.result as string;
      setNoteFile({ url: base64, name: file.name, type: file.type });
    };
    reader.readAsDataURL(file);
  };

  const handleAddPortfolioItem = (e: React.FormEvent) => {
    e.preventDefault();
    if (!itemTitle.trim()) return;
    onAddPortfolioItem({
      title: itemTitle,
      description: itemDesc,
      type: itemType,
      date: new Date().toISOString().split('T')[0],
      mediaUrl: selectedMedia?.url,
      mediaType: selectedMedia?.type
    });
    setItemTitle('');
    setItemDesc('');
    setSelectedMedia(null);
    setShowPortfolioForm(false);
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: `ملف الطالب: ${student.name}`,
        text: `إليك الملف الشخصي والأعمال الخاصة بالطالب ${student.name}`,
        url: portfolioUrl,
      });
    } else {
      navigator.clipboard.writeText(portfolioUrl);
      alert('تم نسخ الرابط لمشاركته');
    }
  };

  return (
    <div className="space-y-8 animate-in slide-in-from-left duration-500 pb-20 print-container">
      
      {/* 1. Header */}
      <div className="flex flex-col md:flex-row justify-between items-center gap-4 no-print">
        <button 
          onClick={onBack}
          className="flex items-center gap-2 text-black hover:text-blue-600 font-black transition-colors"
        >
          <span>➡️</span> العودة للقائمة
        </button>
        
        <div className="flex gap-3 bg-white p-2 rounded-2xl shadow-sm border border-slate-100">
          <button onClick={handlePrint} className="bg-slate-900 text-white px-6 py-2.5 rounded-xl text-xs font-black hover:bg-black transition-all flex items-center gap-2 shadow-lg shadow-slate-900/10">
            <span>📄</span> تصدير تقرير شامل PDF
          </button>
          <button onClick={handleShare} className="bg-indigo-600 text-white px-6 py-2.5 rounded-xl text-xs font-black hover:bg-indigo-700 transition-all flex items-center gap-2 shadow-lg shadow-indigo-600/10">
            <span>🔗</span> نسخ رابط الملف
          </button>
        </div>
      </div>

      {/* 2. Official Report Header (Print Only) */}
      <div className="hidden print:block mb-12 border-b-4 border-slate-900 pb-8">
        <div className="flex justify-between items-start">
          <div className="text-right">
            <h1 className="text-4xl font-black text-slate-900 mb-2">السجل الإلكتروني الرقمي</h1>
            <p className="text-slate-500 font-bold">وزارة التعليم - المملكة العربية السعودية</p>
            <p className="text-slate-500 font-bold">تقرير الأداء الشامل والنمو الأكاديمي</p>
          </div>
          <div className="flex flex-col items-center">
            <div className="w-16 h-16 bg-slate-900 text-white flex items-center justify-center rounded-2xl text-2xl mb-2">📖</div>
            <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">سجل رسمي</span>
          </div>
          <div className="text-left font-bold text-slate-600">
            <p>التاريخ: {new Date().toLocaleDateString('ar-EG')}</p>
            <p>الرقم المرجعي: {student.id.toUpperCase()}</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Profile Card */}
        <div className="space-y-8">
          <div className="bg-white rounded-[2.5rem] p-8 shadow-xl border border-slate-100 flex flex-col items-center text-center relative overflow-hidden report-card">
            <img src={student.avatar} alt={student.name} className="w-32 h-32 rounded-3xl object-cover shadow-2xl border-4 border-white" />
            <h2 className="text-3xl font-black text-black mt-6 tracking-tight">{student.name}</h2>
            <p className="text-slate-500 font-bold text-lg">{student.grade} - {student.section}</p>
          </div>

          <div className="bg-white rounded-[2.5rem] p-8 shadow-xl border border-slate-100 flex flex-col items-center report-card no-print">
            <h3 className="text-xl font-black text-black mb-6">الباركود الذكي 📱</h3>
            <div className="bg-slate-50 p-6 rounded-3xl border-2 border-dashed border-slate-200 shadow-inner">
               <img src={qrCodeUrl} alt="QR Code" className="w-44 h-44 mix-blend-multiply" />
            </div>
          </div>
        </div>

        {/* 3. Main Content Container */}
        <div className="lg:col-span-2 space-y-8">
          <div className="flex gap-4 no-print bg-white p-2 rounded-2xl shadow-sm border border-slate-100 inline-flex">
            <button onClick={() => setActiveTab('portfolio')} className={`px-6 py-2 rounded-xl text-sm font-black transition-all ${activeTab === 'portfolio' ? 'bg-black text-white shadow-lg' : 'text-slate-400 hover:bg-slate-50'}`}>📂 ملف الإنجاز</button>
            <button onClick={() => setActiveTab('history')} className={`px-6 py-2 rounded-xl text-sm font-black transition-all ${activeTab === 'history' ? 'bg-black text-white shadow-lg' : 'text-slate-400 hover:bg-slate-50'}`}>📅 سجل المتابعة اليومي</button>
          </div>

          {/* Combined Sections for Printing */}
          <div className={`bg-white rounded-[2.5rem] p-10 shadow-xl border border-slate-100 report-card ${activeTab !== 'portfolio' ? 'no-print' : 'block'}`}>
            <h3 className="text-2xl font-black text-black mb-8">سجل أعمال ومشاريع الطالب</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {student.portfolioItems.map((item) => (
                <div key={item.id} className="rounded-3xl border border-slate-100 bg-slate-50 p-6 border-b-4 border-b-blue-500">
                    <h4 className="font-black text-black text-lg mb-2">{item.title}</h4>
                    <p className="text-xs text-slate-500 mb-4">{item.date}</p>
                    <p className="text-sm text-black font-bold">{item.description}</p>
                </div>
              ))}
            </div>
          </div>

          <div className={`bg-white rounded-[2.5rem] p-10 shadow-xl border border-slate-100 report-card ${activeTab !== 'history' ? 'no-print' : 'block'} print:mt-12`}>
               <h3 className="text-2xl font-black text-black mb-8">الأرشيف التاريخي لمتابعة الطالب</h3>
               <div className="overflow-x-auto">
                 <table className="w-full text-right border-collapse">
                   <thead>
                      <tr className="bg-slate-50 border-b border-slate-100">
                         <th className="px-6 py-4 text-xs font-black text-slate-400">التاريخ</th>
                         <th className="px-4 py-4 text-center text-xs font-black text-slate-400">مشاركة</th>
                         <th className="px-4 py-4 text-center text-xs font-black text-slate-400">واجب</th>
                         <th className="px-6 py-4 text-xs font-black text-slate-400">ملاحظات المعلم</th>
                      </tr>
                   </thead>
                   <tbody>
                      {student.dailyFollowUp.map((f, i) => (
                        <tr key={i}>
                           <td className="px-6 py-5 font-black text-sm">{f.date}</td>
                           <td className="px-4 py-5 text-center font-bold">{f.participation > 0 ? '✓' : '✕'}</td>
                           <td className="px-4 py-5 text-center font-bold">{f.homework > 0 ? '✓' : '✕'}</td>
                           <td className="px-6 py-5 text-xs font-bold">{f.notes || "-"}</td>
                        </tr>
                      ))}
                   </tbody>
                 </table>
               </div>
          </div>

          {/* 4. Print Footer */}
          <div className="hidden print:block mt-20 pt-12 border-t-2 border-slate-100">
             <div className="grid grid-cols-3 gap-8 text-center">
                <div className="space-y-8">
                   <p className="font-black text-slate-900">المعلم المباشر</p>
                   <p className="text-lg font-black text-blue-600">{teacherName}</p>
                   <div className="h-1 bg-slate-200 w-32 mx-auto"></div>
                </div>
                <div className="flex flex-col items-center justify-center">
                   <div className="w-24 h-24 border-4 border-double border-slate-300 rounded-full flex items-center justify-center text-slate-300 font-black text-[10px] uppercase">الختم الرقمي</div>
                </div>
                <div className="space-y-8">
                   <p className="font-black text-slate-900">المشرف الأكاديمي</p>
                   <div className="h-1 bg-slate-200 w-32 mx-auto"></div>
                </div>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StudentDetails;
