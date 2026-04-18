import React, { useState } from 'react';
import { 
  Users, 
  Search, 
  Filter, 
  MoreVertical, 
  UserPlus, 
  ShieldAlert, 
  ShieldCheck, 
  Mail, 
  Phone, 
  Calendar, 
  Trophy, 
  Coins, 
  ArrowUpRight, 
  Ban, 
  Edit3, 
  ChevronLeft,
  ChevronRight,
  Download,
  CheckCircle2,
  XCircle
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface Student {
  id: string;
  name: string;
  email: string;
  phone: string;
  grade: string;
  points: number;
  joinDate: string;
  status: 'active' | 'blocked';
  completedExams: number;
  averageScore: number;
}

const AdminStudents: React.FC = () => {
  const [selectedStudent, setSelectedStudent] = useState<Student | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterGrade, setFilterGrade] = useState('الكل');

  // Mock Data
  const students: Student[] = [
    { id: '1', name: 'أحمد محمود الخولي', email: 'ahmed.m@example.com', phone: '01012345678', grade: '3ث', points: 2500, joinDate: '2024-03-15', status: 'active', completedExams: 45, averageScore: 92 },
    { id: '2', name: 'سارة السيد علي', email: 'sara.s@example.com', phone: '01198765432', grade: '3ث', points: 1200, joinDate: '2024-02-20', status: 'active', completedExams: 32, averageScore: 88 },
    { id: '3', name: 'محمد خالد الحسيني', email: 'mo.khalid@example.com', phone: '01223344556', grade: '2ث', points: 500, joinDate: '2024-04-01', status: 'blocked', completedExams: 12, averageScore: 75 },
    { id: '4', name: 'ياسين كمال', email: 'y.kamal@example.com', phone: '01566778899', grade: '3ث', points: 7000, joinDate: '2023-11-10', status: 'active', completedExams: 120, averageScore: 96 },
    { id: '5', name: 'لجين إبراهيم', email: 'logain.i@example.com', phone: '01055443322', grade: '1ث', points: 300, joinDate: '2024-05-12', status: 'active', completedExams: 8, averageScore: 94 },
    { id: '6', name: 'عمر حسن', email: 'omar.h@example.com', phone: '01211223344', grade: '2ث', points: 150, joinDate: '2024-05-20', status: 'active', completedExams: 2, averageScore: 65 },
  ];

  const filteredStudents = students.filter(s => 
    (s.name.includes(searchQuery) || s.email.includes(searchQuery) || s.phone.includes(searchQuery)) &&
    (filterGrade === 'الكل' || s.grade === filterGrade)
  );

  return (
    <div className="space-y-10 pb-20 relative animate-in fade-in duration-500">
      {/* Header Section */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div>
          <h2 className="text-3xl font-black text-slate-900 mb-2 italic">إدارة الطلاب والمنتسبين 👥</h2>
          <p className="text-slate-500 font-bold">مراقبة الأداء الأكاديمي، إدارة الأرصدة، وتأمين الحسابات.</p>
        </div>
        <div className="flex gap-3">
          <button className="flex items-center gap-2 bg-slate-100 text-slate-600 px-6 py-4 rounded-2xl font-black text-sm hover:bg-slate-200 transition-all border border-slate-200">
            <Download className="w-5 h-5" />
            تصدير البيانات
          </button>
          <button className="flex items-center gap-2 bg-indigo-600 text-white px-8 py-4 rounded-2xl font-black text-sm hover:bg-indigo-700 shadow-xl shadow-indigo-100 transition-all">
            <UserPlus className="w-5 h-5" />
            إضافة طالب يدوياً
          </button>
        </div>
      </div>

      {/* Analytics Summary */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-8 rounded-[40px] border border-slate-200 shadow-sm flex items-center gap-6">
           <div className="w-16 h-16 bg-indigo-50 text-indigo-600 rounded-3xl flex items-center justify-center">
              <Users className="w-8 h-8" />
           </div>
           <div>
              <p className="text-[10px] text-slate-400 font-black uppercase tracking-[0.2em] mb-1">إجمالي الطلاب</p>
              <h4 className="text-3xl font-black text-slate-900">12,450</h4>
           </div>
        </div>
        <div className="bg-white p-8 rounded-[40px] border border-slate-200 shadow-sm flex items-center gap-6">
           <div className="w-16 h-16 bg-emerald-50 text-emerald-600 rounded-3xl flex items-center justify-center">
              <ShieldCheck className="w-8 h-8" />
           </div>
           <div>
              <p className="text-[10px] text-slate-400 font-black uppercase tracking-[0.2em] mb-1">نشط الآن</p>
              <h4 className="text-3xl font-black text-slate-900">845</h4>
           </div>
        </div>
        <div className="bg-white p-8 rounded-[40px] border border-slate-200 shadow-sm flex items-center gap-6">
           <div className="w-16 h-16 bg-rose-50 text-rose-600 rounded-3xl flex items-center justify-center">
              <ShieldAlert className="w-8 h-8" />
           </div>
           <div>
              <p className="text-[10px] text-slate-400 font-black uppercase tracking-[0.2em] mb-1">حسابات محظورة</p>
              <h4 className="text-3xl font-black text-slate-900">124</h4>
           </div>
        </div>
      </div>

      {/* Main Students Table Card */}
      <div className="bg-white rounded-[48px] border border-slate-200 shadow-sm overflow-hidden min-h-[600px] flex flex-col">
        {/* Table Filters & Search */}
        <div className="p-8 border-b border-slate-100 flex flex-col md:flex-row justify-between items-center gap-6 bg-slate-50/20">
           <div className="flex gap-4 items-center overflow-x-auto w-full md:w-auto scrollbar-hide pb-2 md:pb-0">
             {['الكل', '1ث', '2ث', '3ث'].map(g => (
               <button 
                 key={g}
                 onClick={() => setFilterGrade(g)}
                 className={`px-8 py-2.5 rounded-xl text-xs font-black transition-all border-2 whitespace-nowrap ${
                   filterGrade === g ? 'bg-indigo-600 border-indigo-600 text-white shadow-lg shadow-indigo-100' : 'bg-white border-slate-100 text-slate-400 hover:text-indigo-600'
                 }`}
               >
                 {g === 'الكل' ? 'جميع الصفوف' : g}
               </button>
             ))}
           </div>
           
           <div className="relative w-full md:w-96">
              <Search className="absolute right-5 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
              <input 
                type="text" 
                placeholder="ابحث بالاسم، الموبايل، أو الإيميل..." 
                className="w-full bg-slate-50 border border-slate-100 rounded-2xl py-4 pr-14 pl-6 outline-none font-bold text-sm focus:bg-white focus:border-indigo-400 transition-all shadow-inner"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
           </div>
        </div>

        {/* The Actual Table */}
        <div className="overflow-x-auto flex-1">
          <table className="w-full text-right" dir="rtl">
            <thead>
              <tr className="text-[10px] font-black text-slate-400 border-b border-slate-50 uppercase tracking-[0.2em] bg-slate-50/30">
                <th className="px-10 py-6">الملف الشخصي</th>
                <th className="px-10 py-6">الصف</th>
                <th className="px-10 py-6 text-center">النقاط</th>
                <th className="px-10 py-6 text-center">الأداء</th>
                <th className="px-10 py-6 text-center">تاريخ الانضمام</th>
                <th className="px-10 py-6 text-center">الحالة</th>
                <th className="px-10 py-6 text-center">الإجراءات</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {filteredStudents.map((student) => (
                <tr key={student.id} className="group hover:bg-slate-50/50 transition-colors">
                  <td className="px-10 py-6">
                    <div className="flex items-center gap-5">
                      <div className="w-14 h-14 bg-white border border-slate-200 rounded-2xl flex items-center justify-center shadow-lg shadow-slate-100 group-hover:scale-110 transition-transform">
                        <div className="w-10 h-10 bg-indigo-50 rounded-xl flex items-center justify-center font-black text-indigo-500">
                           {student.name[0]}
                        </div>
                      </div>
                      <div>
                        <h4 className="font-black text-slate-800 text-base mb-1">{student.name}</h4>
                        <p className="text-[10px] text-slate-400 font-bold flex items-center gap-2">
                          <Mail className="w-3 h-3" /> {student.email}
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="px-10 py-6">
                     <span className="bg-slate-100 px-4 py-1.5 rounded-lg text-xs font-black text-slate-600">{student.grade}</span>
                  </td>
                  <td className="px-10 py-6 text-center">
                    <div className="inline-flex items-center gap-2 bg-amber-50 px-4 py-2 rounded-xl border border-amber-100">
                      <Coins className="w-4 h-4 text-amber-500" />
                      <span className="font-black text-slate-900 text-sm">{student.points.toLocaleString()}</span>
                    </div>
                  </td>
                  <td className="px-10 py-6 text-center">
                     <div className="inline-flex flex-col items-center">
                        <span className="text-emerald-500 font-black text-sm">{student.averageScore}%</span>
                        <span className="text-[10px] text-slate-400 font-bold italic">{student.completedExams} اختبار</span>
                     </div>
                  </td>
                  <td className="px-10 py-6 text-center">
                     <div className="inline-flex flex-col items-center">
                        <span className="text-slate-900 font-bold text-sm tracking-tight">{student.joinDate}</span>
                        <span className="text-[10px] text-slate-400 font-bold italic">عضو منذ</span>
                     </div>
                  </td>
                  <td className="px-10 py-6 text-center">
                    <span className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest ${
                      student.status === 'active' ? 'bg-emerald-50 text-emerald-600 border border-emerald-100' : 'bg-rose-50 text-rose-600 border border-rose-100'
                    }`}>
                      {student.status === 'active' ? <CheckCircle2 className="w-3 h-3" /> : <XCircle className="w-3 h-3" />}
                      {student.status === 'active' ? 'نشط' : 'محظور'}
                    </span>
                  </td>
                  <td className="px-10 py-6 text-center">
                    <div className="flex items-center justify-center gap-2">
                       <button 
                         onClick={() => setSelectedStudent(student)}
                         className="p-3 bg-white text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 border border-slate-100 rounded-xl transition-all shadow-sm"
                        >
                         <Edit3 className="w-5 h-5" />
                       </button>
                       <button className="p-3 bg-white text-slate-400 hover:text-rose-500 hover:bg-rose-50 border border-slate-100 rounded-xl transition-all shadow-sm">
                         <Ban className="w-5 h-5" />
                       </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination Console */}
        <div className="p-8 bg-slate-50/50 border-t border-slate-100 flex items-center justify-between">
           <p className="text-xs text-slate-400 font-bold italic">عرض {filteredStudents.length} من أصل 12,450 طالب</p>
           <div className="flex gap-2">
             <button className="p-2 bg-white border border-slate-200 rounded-xl text-slate-400 hover:text-indigo-600 transition-all opacity-50 cursor-not-allowed">
               <ChevronRight className="w-5 h-5" />
             </button>
             {[1, 2, 3, '...', 124].map((p, i) => (
               <button 
                 key={i} 
                 className={`w-10 h-10 rounded-xl text-xs font-black transition-all ${
                   p === 1 ? 'bg-indigo-600 text-white shadow-lg' : 'bg-white border border-slate-200 text-slate-400 hover:border-indigo-400 hover:text-indigo-600'
                 }`}
               >
                 {p}
               </button>
             ))}
             <button className="p-2 bg-white border border-slate-200 rounded-xl text-slate-400 hover:text-indigo-600 transition-all">
               <ChevronLeft className="w-5 h-5" />
             </button>
           </div>
        </div>
      </div>

      {/* Student Detail Slide-Over / Modal */}
      <AnimatePresence>
        {selectedStudent && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedStudent(null)}
              className="fixed inset-0 z-[100] bg-slate-900/60 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed top-0 right-0 bottom-0 w-full max-w-lg bg-white z-[101] shadow-2xl flex flex-col font-sans"
              dir="rtl"
            >
              <div className="p-8 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
                 <h3 className="text-xl font-black text-slate-900">ملف الطالب</h3>
                 <button onClick={() => setSelectedStudent(null)} className="p-2 hover:bg-white rounded-xl transition-all"><ChevronLeft className="w-6 h-6 rotate-180" /></button>
              </div>

              <div className="flex-1 overflow-y-auto p-8 space-y-10">
                 {/* Profile Avatar & Quick Stats */}
                 <div className="flex flex-col items-center text-center">
                    <div className="w-32 h-32 bg-indigo-50 rounded-[40px] flex items-center justify-center border-8 border-white shadow-2xl mb-6 relative">
                       <span className="text-5xl font-black text-indigo-200">{selectedStudent.name[0]}</span>
                       <div className="absolute -bottom-2 -right-2 w-10 h-10 bg-emerald-500 border-4 border-white rounded-2xl flex items-center justify-center text-white">
                          <CheckCircle2 className="w-6 h-6" />
                       </div>
                    </div>
                    <h4 className="text-2xl font-black text-slate-900 mb-1">{selectedStudent.name}</h4>
                    <p className="text-slate-400 font-bold mb-6 italic tracking-tight">{selectedStudent.email}</p>
                    
                    <div className="grid grid-cols-2 gap-4 w-full">
                       <div className="p-6 bg-slate-50 rounded-[28px] border border-slate-100">
                          <p className="text-[10px] text-slate-400 font-black uppercase tracking-widest mb-1">نسبة النجاح</p>
                          <p className="text-2xl font-black text-emerald-500">{selectedStudent.averageScore}%</p>
                       </div>
                       <div className="p-6 bg-slate-50 rounded-[28px] border border-slate-100">
                          <p className="text-[10px] text-slate-400 font-black uppercase tracking-widest mb-1">الرصيد الحالي</p>
                          <p className="text-2xl font-black text-amber-500">{selectedStudent.points}</p>
                       </div>
                    </div>
                 </div>

                 {/* Contact Details */}
                 <section className="space-y-4">
                    <h5 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] px-2 mb-4">معلومات الدخول والاتصال</h5>
                    <div className="space-y-3">
                       <div className="flex justify-between items-center p-5 bg-white border border-slate-100 rounded-2xl shadow-sm">
                          <div className="flex items-center gap-3">
                             <Phone className="w-4 h-4 text-indigo-400" />
                             <span className="text-sm font-bold text-slate-500">رقم الموبايل</span>
                          </div>
                          <span className="text-sm font-black text-slate-900">{selectedStudent.phone}</span>
                       </div>
                       <div className="flex justify-between items-center p-5 bg-white border border-slate-100 rounded-2xl shadow-sm">
                          <div className="flex items-center gap-3">
                             <Calendar className="w-4 h-4 text-indigo-400" />
                             <span className="text-sm font-bold text-slate-500">تاريخ الانضمام</span>
                          </div>
                          <span className="text-sm font-black text-slate-900">{selectedStudent.joinDate}</span>
                       </div>
                       <div className="flex justify-between items-center p-5 bg-white border border-slate-100 rounded-2xl shadow-sm">
                          <div className="flex items-center gap-3">
                             <Trophy className="w-4 h-4 text-indigo-400" />
                             <span className="text-sm font-bold text-slate-500">الاختبارات المنجزة</span>
                          </div>
                          <span className="text-sm font-black text-slate-900">{selectedStudent.completedExams} اختبار</span>
                       </div>
                    </div>
                 </section>

                 {/* Critical Actions */}
                 <section className="bg-rose-50 rounded-[32px] p-8 border border-rose-100 space-y-6">
                    <div>
                       <h5 className="text-sm font-black text-rose-900 mb-1">منطقة العمليات الخطرة</h5>
                       <p className="text-[10px] text-rose-500 font-bold italic leading-relaxed">كن حذراً عند التعامل مع الحسابات، الحظر سيمنع الطالب من الوصول لكافة مواده التعليمية فوراً.</p>
                    </div>
                    <div className="flex flex-col gap-3">
                       <button className="w-full flex items-center justify-center gap-3 bg-white text-rose-600 py-4 rounded-2xl font-black text-sm border-2 border-rose-100 hover:bg-rose-600 hover:text-white transition-all shadow-sm">
                          <Ban className="w-5 h-5" />
                          حظر الطالب نهائياً
                       </button>
                       <button className="w-full flex items-center justify-center gap-3 bg-white text-slate-800 py-4 rounded-2xl font-black text-sm border-2 border-slate-100 hover:bg-slate-900 hover:text-white transition-all shadow-sm">
                          <Edit3 className="w-5 h-5" />
                          تعديل رصيد النقاط يدوياً
                       </button>
                    </div>
                 </section>
              </div>

              <div className="p-8 border-t border-slate-100 bg-slate-50/50">
                 <button className="w-full bg-indigo-600 text-white py-5 rounded-2xl font-black shadow-xl shadow-indigo-100 hover:bg-indigo-700 active:scale-[0.98] transition-all">تفعيل الحساب (Premium)</button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
};

export default AdminStudents;
