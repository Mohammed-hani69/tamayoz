import React, { useState } from 'react';
import { 
  CreditCard, 
  Check, 
  X, 
  Search, 
  Clock, 
  Smartphone, 
  Wallet, 
  ShieldCheck, 
  Mail, 
  User,
  Filter,
  ArrowUpRight,
  TrendingUp,
  AlertCircle
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface PaymentRequest {
  id: string;
  name: string;
  phone: string;
  points: number;
  price: string;
  method: string;
  time: string;
  status: 'pending' | 'success' | 'rejected';
}

const AdminPayments: React.FC = () => {
  const [requests, setRequests] = useState<PaymentRequest[]>([
    { id: '1', name: 'أحمد محمود الخولي', phone: '01012345678', points: 2500, price: '100 ج.م', method: 'فودافون كاش', time: 'منذ 5 دقائق', status: 'pending' },
    { id: '2', name: 'سارة السيد علي', phone: '01198765432', points: 5000, price: '240 ج.م', method: 'فوري (كود: 9875)', time: 'منذ 12 دقيقة', status: 'pending' },
    { id: '3', name: 'محمد خالد الحسيني', phone: '01223344556', points: 1200, price: '50 ج.م', method: 'محفظة بنكية', time: 'منذ 45 دقيقة', status: 'pending' },
    { id: '4', name: 'ياسين كمال', phone: '01566778899', points: 7000, price: '240 ج.م', method: 'فوري (كود: 4562)', time: 'منذ ساعتين', status: 'success' },
    { id: '5', name: 'لجين إبراهيم', phone: '01055443322', points: 3000, price: '110 ج.م', method: 'فودافون كاش', time: 'أمس الساعة 9م', status: 'success' },
  ]);

  const [filter, setFilter] = useState<'all' | 'pending' | 'success'>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const handleStatusChange = (id: string, newStatus: 'success' | 'rejected') => {
    if (window.confirm(`هل أنت متأكد من ${newStatus === 'success' ? 'تأكيد' : 'رفض'} هذا الطلب؟`)) {
      setRequests(requests.map(req => req.id === id ? { ...req, status: newStatus } : req));
    }
  };

  const filteredRequests = requests.filter(req => {
    const matchStatus = filter === 'all' || req.status === filter;
    const matchSearch = req.name.toLowerCase().includes(searchQuery.toLowerCase()) || req.phone.includes(searchQuery);
    return matchStatus && matchSearch;
  });

  const pendingCount = requests.filter(r => r.status === 'pending').length;

  return (
    <div className="space-y-10 pb-20" dir="rtl">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div>
          <h2 className="text-3xl font-black text-slate-900 mb-2 italic tracking-tight">إدارة طلبات شحن النقاط 💰</h2>
          <p className="text-slate-500 font-bold">راجع طلبات الشحن وأكد وصول المبالغ المالية لتفعيل النقاط للطلاب فوراً.</p>
        </div>
        <div className="flex gap-4">
          <div className="bg-white px-8 py-5 rounded-[32px] border border-slate-200 flex items-center gap-6 shadow-sm">
             <div className="w-12 h-12 bg-emerald-50 text-emerald-600 rounded-[20px] flex items-center justify-center shadow-inner">
                <Check className="w-6 h-6" />
             </div>
             <div>
                <p className="text-[10px] text-slate-400 font-black uppercase tracking-[0.2em] mb-1">معدل الانجاز</p>
                <div className="flex items-center gap-2">
                   <p className="text-xl font-black text-slate-900">98.5%</p>
                   <span className="text-[10px] text-emerald-500 font-black bg-emerald-50 px-2 py-0.5 rounded-lg flex items-center gap-1">
                      <ArrowUpRight className="w-3 h-3" /> +2%
                   </span>
                </div>
             </div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-[48px] border border-slate-200 shadow-sm overflow-hidden">
        <div className="p-8 md:p-12 border-b border-slate-100 flex flex-col xl:flex-row justify-between items-center gap-8 bg-slate-50/30">
           <div className="flex gap-4 items-center bg-white p-2 rounded-[24px] shadow-inner border border-slate-100">
             <button 
              onClick={() => setFilter('all')}
              className={`px-8 py-3 rounded-2xl text-xs font-black transition-all ${filter === 'all' ? 'bg-indigo-600 text-white shadow-xl shadow-indigo-100' : 'text-slate-400 hover:text-slate-600'}`}
             >
               الكل ({requests.length})
             </button>
             <button 
              onClick={() => setFilter('pending')}
              className={`px-8 py-3 rounded-2xl text-xs font-black transition-all ${filter === 'pending' ? 'bg-amber-500 text-white shadow-xl shadow-amber-100' : 'text-slate-400 hover:text-slate-600'}`}
             >
               المعلقة ({pendingCount})
             </button>
             <button 
              onClick={() => setFilter('success')}
              className={`px-8 py-3 rounded-2xl text-xs font-black transition-all ${filter === 'success' ? 'bg-emerald-500 text-white shadow-xl shadow-emerald-100' : 'text-slate-400 hover:text-slate-600'}`}
             >
               المكتملة ({requests.filter(r => r.status === 'success').length})
             </button>
           </div>
           
           <div className="relative w-full xl:w-96 group">
              <Search className="absolute right-6 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-300 group-focus-within:text-indigo-500 transition-colors" />
              <input 
                type="text" 
                placeholder="ابحث باسم الطالب أو رقم الموبايل..." 
                className="w-full bg-white border border-slate-200 rounded-[24px] py-4.5 pr-14 pl-6 outline-none font-bold text-sm focus:border-indigo-300 focus:shadow-xl focus:shadow-indigo-500/5 transition-all"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
           </div>
        </div>

        <div className="overflow-x-auto scrollbar-hide">
          <table className="w-full text-right">
            <thead>
              <tr className="text-[10px] font-black text-slate-400 border-b border-slate-50 uppercase tracking-[0.2em] bg-slate-50/20 italic">
                <th className="px-10 py-6">الطالب والمستندات</th>
                <th className="px-10 py-6 text-center">الكمية</th>
                <th className="px-10 py-6">المبلغ وطريقة الدفع</th>
                <th className="px-10 py-6">توقيت الطلب</th>
                <th className="px-10 py-6 text-center">الحالة / الإجراءات</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              <AnimatePresence>
                {filteredRequests.map((req) => (
                  <motion.tr 
                    key={req.id}
                    layout
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className={`group hover:bg-slate-50/50 transition-all ${req.status === 'pending' ? 'bg-indigo-50/5' : ''}`}
                  >
                    <td className="px-10 py-10">
                      <div className="flex items-center gap-6">
                        <div className="w-16 h-16 bg-white border border-slate-100 rounded-3xl flex items-center justify-center shadow-sm group-hover:scale-110 transition-transform">
                          <User className="w-8 h-8 text-slate-200" />
                        </div>
                        <div>
                          <h4 className="font-black text-slate-800 text-lg mb-1 leading-tight">{req.name}</h4>
                          <div className="flex items-center gap-3">
                            <span className="text-[10px] text-slate-400 font-bold flex items-center gap-1 bg-slate-100 px-2 py-0.5 rounded-lg">
                              <Smartphone className="w-3 h-3 text-indigo-400" /> {req.phone}
                            </span>
                            <span className="text-[10px] text-indigo-400 font-black uppercase tracking-widest flex items-center gap-1 underline decoration-indigo-100 italic">طالب جامعي</span>
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="px-10 py-10 text-center">
                      <div className="inline-flex flex-col items-center gap-1">
                         <div className="flex items-center gap-2 px-4 py-2 bg-slate-900 text-white rounded-2xl shadow-xl shadow-slate-200">
                            <TrendingUp className="w-4 h-4 text-emerald-400" />
                            <span className="font-black text-base tracking-tighter">{req.points.toLocaleString()}</span>
                         </div>
                         <span className="text-[9px] font-black text-slate-300 uppercase tracking-widest mt-1">نقطة رصيد</span>
                      </div>
                    </td>
                    <td className="px-10 py-10">
                      <div className="flex items-center gap-6">
                         <div className={`w-14 h-14 rounded-2xl flex items-center justify-center shadow-inner ${req.method.includes('فوري') ? 'bg-amber-50 text-amber-600' : 'bg-rose-50 text-rose-600'}`}>
                            {req.method.includes('فوري') ? <CreditCard className="w-7 h-7" /> : <Wallet className="w-7 h-7" />}
                         </div>
                         <div>
                            <p className="font-black text-slate-900 text-base mb-0.5">{req.price}</p>
                            <p className="text-[10px] text-slate-400 font-black uppercase tracking-widest italic">{req.method}</p>
                         </div>
                      </div>
                    </td>
                    <td className="px-10 py-10">
                       <div className="flex items-center gap-2 text-slate-400 font-bold text-xs italic">
                          <Clock className="w-4 h-4 text-indigo-200" />
                          {req.time}
                       </div>
                    </td>
                    <td className="px-10 py-10">
                      <div className="flex justify-center gap-4">
                        {req.status === 'pending' ? (
                          <>
                            <button 
                              onClick={() => handleStatusChange(req.id, 'success')}
                              className="flex items-center gap-3 px-8 py-3.5 bg-emerald-500 text-white rounded-[24px] text-xs font-black hover:bg-emerald-600 shadow-xl shadow-emerald-100 transition-all hover:scale-105 active:scale-95"
                            >
                               <Check className="w-4 h-4" />
                               تأكيد الدفع
                            </button>
                            <button 
                              onClick={() => handleStatusChange(req.id, 'rejected')}
                              className="p-4 text-slate-300 hover:text-rose-500 bg-white border border-slate-100 rounded-[20px] hover:bg-rose-50 hover:border-rose-100 transition-all hover:scale-105 active:scale-95"
                            >
                               <X className="w-5 h-5" />
                            </button>
                          </>
                        ) : (
                          <div className={`flex items-center gap-3 px-8 py-3 rounded-[24px] text-[10px] font-black uppercase tracking-widest ${req.status === 'success' ? 'bg-emerald-50 text-emerald-600 border border-emerald-100' : 'bg-rose-50 text-rose-600 border border-rose-100'}`}>
                             {req.status === 'success' ? (
                               <>
                                 <ShieldCheck className="w-4 h-4" />
                                 تم تأكيد الشحن بنجاح
                               </>
                             ) : (
                               <>
                                 <AlertCircle className="w-4 h-4" />
                                 تم رفض طلب الشحن
                               </>
                             )}
                          </div>
                        )}
                      </div>
                    </td>
                  </motion.tr>
                ))}
              </AnimatePresence>
              {filteredRequests.length === 0 && (
                <tr>
                   <td colSpan={5} className="py-24 text-center">
                      <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-6">
                        <Filter className="w-10 h-10 text-slate-200" />
                      </div>
                      <h4 className="text-2xl font-black text-slate-400">لا توجد طلبات تطابق الفلاتر</h4>
                   </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AdminPayments;
