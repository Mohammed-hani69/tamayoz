import React, { useState } from 'react';
import { 
  FileText, 
  Plus, 
  Search, 
  Trash2, 
  Edit2, 
  Coins, 
  UploadCloud, 
  CheckCircle2, 
  BookOpen, 
  Monitor, 
  Download,
  AlertCircle
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface Note {
  id: string;
  title: string;
  subject: string;
  grade: string;
  price: number;
  downloads: number;
  fileSize: string;
}

const AdminNotes: React.FC = () => {
  const [notes, setNotes] = useState<Note[]>([
    { id: '1', title: 'كتاب التفوق في الفيزياء', subject: 'الفيزياء', grade: '3ث', price: 1500, downloads: 450, fileSize: '12.5 MB' },
    { id: '2', title: 'ملزمة مراجعة النحو الشاملة', subject: 'اللغة العربية', grade: '3ث', price: 500, downloads: 1240, fileSize: '4.2 MB' },
    { id: '3', title: 'قوانين الحركة والنيوتن', subject: 'الفيزياء', grade: '2ث', price: 0, downloads: 890, fileSize: '1.8 MB' },
  ]);

  const [isEditing, setIsEditing] = useState(false);
  const [currentNote, setCurrentNote] = useState<Note | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  const handleCreate = () => {
    const newNote: Note = {
      id: Date.now().toString(),
      title: '',
      subject: 'الفيزياء',
      grade: 'الكل',
      price: 0,
      downloads: 0,
      fileSize: '0.0 MB'
    };
    setCurrentNote(newNote);
    setIsEditing(true);
  };

  const handleEdit = (note: Note) => {
    setCurrentNote({ ...note });
    setIsEditing(true);
  };

  const handleSave = () => {
    if (!currentNote) return;
    const exists = notes.find(n => n.id === currentNote.id);
    if (exists) {
      setNotes(notes.map(n => n.id === currentNote.id ? currentNote : n));
    } else {
      setNotes([...notes, { ...currentNote, fileSize: '5.4 MB' }]); // Simulated size
    }
    setIsEditing(false);
    setCurrentNote(null);
  };

  const handleDelete = (id: string) => {
    if (window.confirm('هل أنت متأكد من حذف هذه المذكرة؟')) {
      setNotes(notes.filter(n => n.id !== id));
    }
  };

  const filteredNotes = notes.filter(n => 
    n.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    n.subject.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-10 pb-20" dir="rtl">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div>
          <h2 className="text-3xl font-black text-slate-900 mb-2 italic">المذكرات والكتب الرقمية 📖</h2>
          <p className="text-slate-500 font-bold">ارفع الملازم والمذكرات وحدد تكلفة الوصول إليها بالنقاط لجذب طلابك.</p>
        </div>
        <button 
          onClick={handleCreate}
          className="bg-indigo-600 text-white px-10 py-4 rounded-[28px] font-black text-sm hover:bg-indigo-700 shadow-xl shadow-indigo-100 transition-all flex items-center gap-3 active:scale-95"
        >
          <Plus className="w-5 h-5" />
          رفع مذكرة جديدة
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* Statistics or Search Section */}
        <div className="lg:col-span-4 space-y-8">
           <div className="bg-white p-8 rounded-[40px] border border-slate-200 shadow-sm space-y-8">
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-lg font-black text-slate-800 flex items-center gap-3">
                  <BookOpen className="text-indigo-600 w-6 h-6" />
                  فلترة المذكرات
                </h3>
              </div>
              
              <div className="relative">
                <Search className="absolute right-5 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-300" />
                <input 
                  type="text" 
                  placeholder="ابحث بالعنوان أو المادة..." 
                  className="w-full bg-slate-50 border border-slate-100 rounded-2xl py-4 pr-14 pl-6 outline-none font-bold text-sm focus:border-indigo-200 focus:bg-white transition-all shadow-inner"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>

              <div className="p-6 bg-indigo-50 border border-indigo-100 rounded-3xl space-y-4">
                 <div className="flex justify-between items-center">
                    <span className="text-xs font-black text-indigo-900">إجمالي الملفات</span>
                    <span className="text-xl font-black text-indigo-600">{notes.length}</span>
                 </div>
                 <div className="flex justify-between items-center">
                    <span className="text-xs font-black text-indigo-900">إجمالي التحميلات</span>
                    <span className="text-xl font-black text-indigo-600">{notes.reduce((acc, n) => acc + n.downloads, 0).toLocaleString()}</span>
                 </div>
              </div>
           </div>

           <div className="bg-slate-900 text-white p-10 rounded-[48px] shadow-2xl relative overflow-hidden">
               <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500 rounded-full blur-[80px] opacity-20 -mr-16 -mt-16"></div>
               <h3 className="text-xl font-black mb-4 relative z-10 flex items-center gap-3">
                  <Monitor className="text-indigo-400 w-6 h-6" />
                  رؤية المنصة
               </h3>
               <p className="text-sm font-medium text-slate-400 leading-relaxed italic relative z-10">
                 "المحتوى المتميز هو وقود النجاح. اجعل مذكراتك هي المرجع الأول لطلابك عبر تقديم مادة علمية منظمة وجذابة."
               </p>
           </div>
        </div>

        {/* Content Section */}
        <div className="lg:col-span-8 space-y-8">
           <AnimatePresence mode="wait">
             {isEditing ? (
               <motion.div 
                key="edit"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="bg-white rounded-[48px] border border-slate-200 shadow-xl p-10 md:p-14 space-y-10"
               >
                 <div className="flex justify-between items-center border-b border-slate-50 pb-8">
                    <h3 className="text-2xl font-black text-slate-800 flex items-center gap-4">
                      <div className="w-12 h-12 bg-indigo-50 text-indigo-600 rounded-2xl flex items-center justify-center">
                        <UploadCloud className="w-6 h-6" />
                      </div>
                      {currentNote?.title ? 'تعديل المذكرة' : 'رفع مذكرة جديدة'}
                    </h3>
                    <button onClick={() => setIsEditing(false)} className="text-slate-300 hover:text-rose-500 font-black text-sm transition-colors">إلغاء</button>
                 </div>

                 <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                    <div className="space-y-3">
                      <label className="text-xs font-black text-slate-400 mr-2">اسم المذكرة</label>
                      <input 
                        type="text" 
                        placeholder="مثلاً: دليل الفيزياء للثانوية"
                        className="w-full bg-slate-50 border border-slate-100 rounded-2xl px-6 py-4 outline-none font-bold text-sm focus:bg-white focus:border-indigo-200 transition-all shadow-inner"
                        value={currentNote?.title}
                        onChange={e => setCurrentNote(prev => prev ? {...prev, title: e.target.value} : null)}
                      />
                    </div>
                    <div className="space-y-3">
                      <label className="text-xs font-black text-slate-400 mr-2">المادة</label>
                      <select 
                        className="w-full bg-slate-50 border border-slate-100 rounded-2xl px-6 py-4 outline-none font-black text-sm focus:bg-white focus:border-indigo-200 transition-all shadow-inner cursor-pointer"
                        value={currentNote?.subject}
                        onChange={e => setCurrentNote(prev => prev ? {...prev, subject: e.target.value} : null)}
                      >
                         {['الفيزياء', 'الرياضيات', 'اللغة العربية', 'الكيمياء', 'الأحياء'].map(s => (
                           <option key={s}>{s}</option>
                         ))}
                      </select>
                    </div>
                    <div className="space-y-3">
                      <label className="text-xs font-black text-slate-400 mr-2">الصف الدراسي</label>
                      <input 
                        type="text" 
                        placeholder="مثلاً: 3ث"
                        className="w-full bg-slate-50 border border-slate-100 rounded-2xl px-6 py-4 outline-none font-bold text-sm focus:bg-white focus:border-indigo-200 transition-all shadow-inner"
                        value={currentNote?.grade}
                        onChange={e => setCurrentNote(prev => prev ? {...prev, grade: e.target.value} : null)}
                      />
                    </div>
                    <div className="space-y-3">
                      <label className="text-xs font-black text-slate-400 mr-2">السعر (بالنقاط)</label>
                      <div className="relative">
                        <Coins className="absolute right-5 top-1/2 -translate-y-1/2 w-4 h-4 text-amber-500" />
                        <input 
                          type="number" 
                          placeholder="500"
                          className="w-full bg-slate-50 border border-slate-100 rounded-2xl pr-14 pl-6 py-4 outline-none font-black text-sm focus:bg-white focus:border-indigo-200 transition-all shadow-inner"
                          value={currentNote?.price}
                          onChange={e => setCurrentNote(prev => prev ? {...prev, price: parseInt(e.target.value) || 0} : null)}
                        />
                      </div>
                    </div>
                 </div>

                 <div className="p-8 border-2 border-dashed border-slate-100 rounded-[32px] flex flex-col items-center justify-center text-center group hover:bg-indigo-50/20 hover:border-indigo-200 transition-all cursor-pointer">
                    <div className="w-20 h-20 bg-white rounded-3xl flex items-center justify-center mb-6 shadow-xl shadow-slate-200/50 group-hover:scale-110 group-hover:rotate-6 transition-all">
                       <FileText className="w-10 h-10 text-slate-200 group-hover:text-indigo-600" />
                    </div>
                    <p className="text-lg font-black text-slate-800 mb-2">اضغط لاختيار ملف PDF</p>
                    <p className="text-xs font-bold text-slate-400 italic">سيظهر الحجم تلقائياً بعد المعالجة</p>
                 </div>

                 <button 
                  onClick={handleSave}
                  className="w-full bg-indigo-600 text-white py-5 rounded-[28px] font-black text-base shadow-2xl shadow-indigo-100 hover:bg-indigo-700 hover:scale-[1.01] active:scale-[0.99] transition-all flex items-center justify-center gap-3"
                 >
                   <CheckCircle2 className="w-6 h-6" />
                   حفظ ونشر المذكرة الآن
                 </button>
               </motion.div>
             ) : (
               <motion.div 
                key="list"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="bg-white p-6 md:p-10 rounded-[48px] border border-slate-200 shadow-sm"
               >
                 <div className="overflow-x-auto scrollbar-hide">
                    <table className="w-full text-right">
                       <thead>
                         <tr className="text-[10px] font-black text-slate-400 border-b border-slate-50 uppercase tracking-[0.2em] italic">
                            <th className="px-8 py-6">المذكرة والبيانات</th>
                            <th className="px-8 py-6 text-center">التكلفة</th>
                            <th className="px-8 py-6 text-center">إحصائيات</th>
                            <th className="px-8 py-6 text-center">العمليات</th>
                         </tr>
                       </thead>
                       <tbody className="divide-y divide-slate-50">
                         {filteredNotes.map((note) => (
                           <tr key={note.id} className="group hover:bg-slate-50/50 transition-all">
                             <td className="px-8 py-8">
                               <div className="flex items-center gap-6">
                                  <div className="w-16 h-16 bg-white border border-slate-100 rounded-3xl flex items-center justify-center shadow-sm group-hover:rotate-6 transition-all">
                                     <FileText className="w-8 h-8 text-rose-500" />
                                  </div>
                                  <div>
                                     <h4 className="text-lg font-black text-slate-800 mb-1 leading-tight">{note.title || 'بدون عنوان'}</h4>
                                     <div className="flex items-center gap-2">
                                        <span className="text-[10px] font-black text-indigo-500 bg-indigo-50 px-2 py-0.5 rounded-lg">{note.subject}</span>
                                        <div className="w-1 h-1 bg-slate-200 rounded-full"></div>
                                        <span className="text-[10px] font-black text-slate-400">{note.grade}</span>
                                        <div className="w-1 h-1 bg-slate-200 rounded-full"></div>
                                        <span className="text-[10px] font-bold text-slate-300 italic">{note.fileSize}</span>
                                     </div>
                                  </div>
                               </div>
                             </td>
                             <td className="px-8 py-8">
                               <div className="flex flex-col items-center justify-center gap-1">
                                  <div className="flex items-center gap-2 px-4 py-1.5 bg-amber-50 rounded-2xl border border-amber-100/50">
                                    <Coins className="w-4 h-4 text-amber-500" />
                                    <span className="font-black text-amber-600 text-sm">{note.price === 0 ? 'مجاني' : note.price.toLocaleString()}</span>
                                  </div>
                               </div>
                             </td>
                             <td className="px-8 py-8">
                               <div className="flex flex-col items-center justify-center gap-2">
                                  <div className="flex items-center gap-2 text-slate-400">
                                     <Download className="w-3.5 h-3.5" />
                                     <span className="text-xs font-black">{note.downloads.toLocaleString()}</span>
                                  </div>
                                  <div className="w-16 h-1 bg-slate-100 rounded-full overflow-hidden">
                                     <div className="h-full bg-emerald-400 w-2/3"></div>
                                  </div>
                               </div>
                             </td>
                             <td className="px-8 py-8">
                               <div className="flex items-center justify-center gap-3">
                                  <button 
                                    onClick={() => handleEdit(note)}
                                    className="p-3 bg-white border border-slate-100 rounded-xl text-slate-400 hover:text-indigo-600 hover:shadow-lg transition-all"
                                  >
                                    <Edit2 className="w-4 h-4" />
                                  </button>
                                  <button 
                                    onClick={() => handleDelete(note.id)}
                                    className="p-3 bg-white border border-slate-100 rounded-xl text-slate-400 hover:text-rose-500 hover:shadow-lg transition-all"
                                  >
                                    <Trash2 className="w-4 h-4" />
                                  </button>
                               </div>
                             </td>
                           </tr>
                         ))}
                         {filteredNotes.length === 0 && (
                           <tr>
                              <td colSpan={4} className="py-20 text-center">
                                 <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-4">
                                    <AlertCircle className="w-8 h-8 text-slate-200" />
                                 </div>
                                 <h4 className="text-xl font-black text-slate-300">لا توجد مذكرات تطابق بحثك</h4>
                              </td>
                           </tr>
                         )}
                       </tbody>
                    </table>
                 </div>
               </motion.div>
             )}
           </AnimatePresence>
        </div>
      </div>
    </div>
  );
};

export default AdminNotes;
