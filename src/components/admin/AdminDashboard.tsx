import React from 'react';
import { Users, BookOpen, CreditCard, Star, TrendingUp, ArrowUpRight, ArrowDownRight, Clock } from 'lucide-react';
import { motion } from 'motion/react';

const AdminDashboard: React.FC = () => {
  const stats = [
    { label: 'إجمالي الطلاب', value: '12,450', change: '+12%', icon: Users, color: 'text-blue-600', bg: 'bg-blue-50' },
    { label: 'الاختبارات النشطة', value: '458', change: '+5%', icon: BookOpen, color: 'text-indigo-600', bg: 'bg-indigo-50' },
    { label: 'طلبات الدفع المعلقة', value: '24', change: '-2%', icon: CreditCard, color: 'text-amber-600', bg: 'bg-amber-50', urgent: true },
    { label: 'إيرادات الشهر', value: '142,500', change: '+18%', icon: TrendingUp, color: 'text-emerald-600', bg: 'bg-emerald-50' },
  ];

  return (
    <div className="space-y-10">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, i) => (
          <motion.div
            key={i}
            whileHover={{ y: -5 }}
            className="bg-white p-8 rounded-[32px] border border-slate-200 shadow-sm hover:shadow-xl hover:shadow-indigo-500/5 transition-all group"
          >
            <div className="flex justify-between items-start mb-6">
              <div className={`w-14 h-14 ${stat.bg} ${stat.color} rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform`}>
                <stat.icon className="w-7 h-7" />
              </div>
              <div className={`flex items-center gap-1 text-xs font-black p-1.5 rounded-lg ${stat.change.startsWith('+') ? 'bg-emerald-50 text-emerald-600' : 'bg-rose-50 text-rose-600'}`}>
                {stat.change.startsWith('+') ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
                {stat.change}
              </div>
            </div>
            <p className="text-slate-400 font-bold text-sm mb-1 uppercase tracking-widest">{stat.label}</p>
            <h3 className="text-3xl font-black text-slate-900">{stat.value}</h3>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Recent Payment Requests */}
        <section className="bg-white rounded-[40px] border border-slate-200 overflow-hidden shadow-sm">
          <div className="p-8 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
            <h2 className="text-xl font-black text-slate-900 flex items-center gap-3">
              <CreditCard className="text-indigo-600 w-6 h-6" />
              طلبات شحن نقاط حديثة
            </h2>
            <button className="text-indigo-600 font-bold text-xs hover:underline">عرض الكل</button>
          </div>
          <div className="divide-y divide-slate-100">
            {[
              { student: 'أحمد محمود', amount: '2000 نقطة', price: '100 ج.م', method: 'فودافون كاش', time: 'منذ 5 دقائق' },
              { student: 'سارة علي', amount: '5000 نقطة', price: '240 ج.م', method: 'فوري', time: 'منذ 12 دقيقة' },
              { student: 'محمد خالد', amount: '1200 نقطة', price: '50 ج.م', method: 'محفظة بنكية', time: 'منذ 45 دقيقة' },
              { student: 'منى يوسف', amount: '3000 نقطة', price: '110 ج.م', method: 'فودافون كاش', time: 'منذ ساعة' },
            ].map((req, i) => (
              <div key={i} className="p-6 hover:bg-slate-50 transition-colors flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-slate-100 rounded-xl flex items-center justify-center font-black text-slate-400">
                    {req.student.split(' ')[0][0]}
                  </div>
                  <div>
                    <h4 className="font-black text-slate-800 text-sm mb-1">{req.student}</h4>
                    <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">{req.method} • {req.time}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-black text-indigo-600 text-sm">{req.amount}</p>
                  <p className="text-[10px] text-slate-400 font-bold italic">{req.price}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Popular Tests */}
        <section className="bg-white rounded-[40px] border border-slate-200 overflow-hidden shadow-sm">
          <div className="p-8 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
            <h2 className="text-xl font-black text-slate-900 flex items-center gap-3">
              <Star className="text-amber-500 w-6 h-6" />
              الاختبارات الأكثر طلباً
            </h2>
            <button className="text-indigo-600 font-bold text-xs hover:underline">الإحصائيات الكاملة</button>
          </div>
          <div className="divide-y divide-slate-100">
            {[
              { title: 'مراجعة الفيزياء الحديثة', subject: 'الفيزياء', takes: '1,245', rating: 4.8 },
              { title: 'أساسيات النحو والصرف', subject: 'اللغة العربية', takes: '986', rating: 4.9 },
              { title: 'تفاضل وتكامل متقدم', subject: 'الرياضيات', takes: '845', rating: 4.7 },
              { title: 'الكيمياء العضوية الشامل', subject: 'الكيمياء', takes: '720', rating: 4.6 },
            ].map((test, i) => (
              <div key={i} className="p-6 hover:bg-slate-50 transition-colors flex items-center justify-between">
                <div>
                  <h4 className="font-black text-slate-800 text-sm mb-1">{test.title}</h4>
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] bg-indigo-50 text-indigo-600 px-2 py-0.5 rounded-full font-black uppercase tracking-widest">{test.subject}</span>
                    <span className="text-[10px] text-slate-400 font-bold flex items-center gap-1">
                      <Clock className="w-3 h-3" /> {test.takes} مشاركة
                    </span>
                  </div>
                </div>
                <div className="flex items-center gap-1">
                  <Star className="w-4 h-4 text-amber-500 fill-current" />
                  <span className="font-black text-slate-800 text-xs">{test.rating}</span>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};

export default AdminDashboard;
