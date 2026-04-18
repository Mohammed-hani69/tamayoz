import React, { useState } from 'react';
import { 
  Trophy, 
  Medal, 
  Crown, 
  TrendingUp, 
  Target, 
  Users, 
  Sparkles,
  ChevronLeft,
  ChevronRight,
  Search,
  School,
  Star
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface LeaderboardEntry {
  id: string;
  name: string;
  points: number;
  averageScore: number;
  completedExams: number;
  grade: string;
  rank: number;
  trend: 'up' | 'down' | 'stable';
}

const Leaderboard: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'points' | 'scores'>('points');
  const [selectedGrade, setSelectedGrade] = useState('الصف الثالث الثانوي');

  // Mock Data
  const leaderboardData: LeaderboardEntry[] = [
    { id: '1', name: 'ياسين كمال', points: 7450, averageScore: 98, completedExams: 42, grade: 'الصف الثالث الثانوي', rank: 1, trend: 'stable' },
    { id: '2', name: 'نور أحمد', points: 6820, averageScore: 96, completedExams: 38, grade: 'الصف الثالث الثانوي', rank: 2, trend: 'up' },
    { id: '3', name: 'أحمد محمود', points: 5900, averageScore: 94, completedExams: 35, grade: 'الصف الثالث الثانوي', rank: 3, trend: 'up' },
    { id: '4', name: 'سارة السيد', points: 5400, averageScore: 92, completedExams: 31, grade: 'الصف الثالث الثانوي', rank: 4, trend: 'down' },
    { id: '5', name: 'ليلى إبراهيم', points: 4800, averageScore: 91, completedExams: 28, grade: 'الصف الثالث الثانوي', rank: 5, trend: 'stable' },
    { id: '6', name: 'يوسف محمد', points: 4200, averageScore: 89, completedExams: 25, grade: 'الصف الثالث الثانوي', rank: 6, trend: 'up' },
    { id: '7', name: 'مريم خالد', points: 3950, averageScore: 88, completedExams: 22, grade: 'الصف الثالث الثانوي', rank: 7, trend: 'up' },
    { id: '8', name: 'عمر حسن', points: 3500, averageScore: 87, completedExams: 20, grade: 'الصف الثالث الثانوي', rank: 8, trend: 'down' },
  ];

  const topThree = leaderboardData.slice(0, 3);
  const others = leaderboardData.slice(3);

  return (
    <div className="space-y-6 md:space-y-12 pb-20 max-w-7xl mx-auto px-4 md:px-0" dir="rtl">
      {/* Hero Header */}
      <div className="relative bg-indigo-600 rounded-[32px] md:rounded-[50px] p-8 md:p-12 overflow-hidden shadow-2xl shadow-indigo-200">
        <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
          <div className="absolute top-[-20%] right-[-10%] w-[500px] h-[500px] bg-white/10 rounded-full blur-[100px]"></div>
          <div className="absolute bottom-[-20%] left-[-10%] w-[400px] h-[400px] bg-white/10 rounded-full blur-[80px]"></div>
        </div>

        <div className="relative z-10 text-center text-white space-y-4 md:space-y-6">
          <motion.div 
            initial={{ scale: 0 }} 
            animate={{ scale: 1 }}
            className="w-16 h-16 md:w-24 md:h-24 bg-white/20 backdrop-blur-md rounded-[20px] md:rounded-[32px] flex items-center justify-center mx-auto mb-4 md:mb-8 border border-white/30"
          >
            <Trophy className="w-8 h-8 md:w-12 md:h-12 text-white" />
          </motion.div>
          <h1 className="text-3xl md:text-5xl font-black italic tracking-tight">قائمة المتفوقين 🏆</h1>
          <p className="text-sm md:text-xl font-medium text-white/80 max-w-2xl mx-auto">
            من هم أساطير {selectedGrade}؟ استعرض قائمة الشرف واعرف ترتيبك بين أفضل الطلاب.
          </p>
        </div>
      </div>

      {/* Controls & Filters */}
      <div className="flex flex-col lg:flex-row justify-between items-center gap-4 md:gap-8 bg-white p-4 md:p-8 rounded-[32px] md:rounded-[40px] border border-slate-100 shadow-sm">
        <div className="flex bg-slate-100 p-1.5 md:p-2 rounded-2xl md:rounded-3xl w-full lg:w-auto">
          <button 
            onClick={() => setActiveTab('points')}
            className={`flex-1 lg:w-48 py-3 md:py-4 rounded-xl md:rounded-2xl font-black text-xs md:text-sm transition-all flex items-center justify-center gap-2 md:gap-3 ${
              activeTab === 'points' ? 'bg-white text-indigo-600 shadow-xl shadow-indigo-500/5' : 'text-slate-400 hover:text-slate-600'
            }`}
          >
            <Sparkles className="w-4 h-4 md:w-5 md:h-5" />
            تجميع النقاط
          </button>
          <button 
            onClick={() => setActiveTab('scores')}
            className={`flex-1 lg:w-48 py-3 md:py-4 rounded-xl md:rounded-2xl font-black text-xs md:text-sm transition-all flex items-center justify-center gap-2 md:gap-3 ${
              activeTab === 'scores' ? 'bg-white text-indigo-600 shadow-xl shadow-indigo-500/5' : 'text-slate-400 hover:text-slate-600'
            }`}
          >
            <Target className="w-4 h-4 md:w-5 md:h-5" />
            درجات الاختبارات
          </button>
        </div>

        <div className="flex items-center gap-4 w-full lg:w-auto">
          <div className="relative flex-1 lg:w-72">
            <School className="absolute right-5 top-1/2 -translate-y-1/2 w-4 h-4 md:w-5 md:h-5 text-indigo-400" />
            <select 
              className="w-full bg-slate-50 border-2 border-slate-50 rounded-xl md:rounded-2xl py-3 md:py-4 pr-12 md:pr-14 pl-6 outline-none font-bold text-xs md:text-sm appearance-none cursor-pointer focus:border-indigo-100 focus:bg-white transition-all"
              value={selectedGrade}
              onChange={(e) => setSelectedGrade(e.target.value)}
            >
              <option>الصف الأول الثانوي</option>
              <option>الصف الثاني الثانوي</option>
              <option>الصف الثالث الثانوي</option>
            </select>
          </div>
        </div>
      </div>

      {/* Podium Section */}
      <div className="flex flex-col md:grid md:grid-cols-3 gap-6 md:gap-10 items-center md:items-end px-4 md:px-10">
        {/* Silver - 2nd Place */}
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="order-2 md:order-1 flex flex-col items-center w-full max-w-[280px] md:max-w-none"
        >
          <div className="relative mb-4 md:mb-6">
            <div className="w-24 h-24 md:w-32 md:h-32 bg-slate-100 rounded-[24px] md:rounded-[40px] flex items-center justify-center border-4 border-white shadow-xl text-3xl md:text-4xl font-black text-slate-300">
               ن
            </div>
            <div className="absolute -bottom-2 -right-2 md:-bottom-3 md:-right-3 w-10 h-10 md:w-12 md:h-12 bg-slate-300 rounded-xl md:rounded-2xl flex items-center justify-center text-white border-4 border-white shadow-lg">
               <Medal className="w-5 h-5 md:w-6 md:h-6" />
            </div>
          </div>
          <div className="text-center bg-slate-50 border border-slate-100 p-6 md:p-8 rounded-[32px] md:rounded-[40px] w-full shadow-sm">
            <h3 className="text-lg md:text-xl font-black text-slate-800 mb-1 md:mb-2">{topThree[1].name}</h3>
            <div className="flex items-center justify-center gap-2 text-indigo-600 font-black">
              <span className="text-xl md:text-2xl">{activeTab === 'points' ? topThree[1].points.toLocaleString() : topThree[1].averageScore + '%'}</span>
              <span className="text-[10px] md:text-xs">{activeTab === 'points' ? 'نقطة' : 'متوسط'}</span>
            </div>
          </div>
        </motion.div>

        {/* Gold - 1st Place */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.9, y: 50 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          className="order-1 md:order-2 flex flex-col items-center w-full max-w-[320px] md:max-w-none"
        >
          <div className="relative mb-6 md:mb-8 scale-100 md:scale-110">
            <div className="absolute -top-10 md:-top-12 left-1/2 -translate-x-1/2">
              <Crown className="w-12 h-12 md:w-16 md:h-16 text-amber-500 fill-amber-500/20 drop-shadow-2xl animate-bounce" />
            </div>
            <div className="w-32 h-32 md:w-40 md:h-40 bg-indigo-50 rounded-[32px] md:rounded-[50px] flex items-center justify-center border-4 border-white shadow-2xl text-4xl md:text-5xl font-black text-indigo-400">
               ي
            </div>
            <div className="absolute -bottom-3 -right-3 md:-bottom-4 md:-right-4 w-14 h-14 md:w-16 md:h-16 bg-amber-400 rounded-2xl md:rounded-3xl flex items-center justify-center text-white border-4 border-white shadow-2xl">
               <Star className="w-6 h-6 md:w-8 md:h-8 fill-current" />
            </div>
          </div>
          <div className="text-center bg-indigo-600 p-8 md:p-10 rounded-[40px] md:rounded-[50px] w-full shadow-2xl shadow-indigo-100">
            <h3 className="text-xl md:text-2xl font-black text-white mb-2 md:mb-3">{topThree[0].name}</h3>
            <div className="flex items-center justify-center gap-2 text-white font-black">
              <span className="text-3xl md:text-4xl">{activeTab === 'points' ? topThree[0].points.toLocaleString() : topThree[0].averageScore + '%'}</span>
              <span className="text-xs md:text-sm opacity-80">{activeTab === 'points' ? 'نقطة' : 'متوسط'}</span>
            </div>
          </div>
        </motion.div>

        {/* Bronze - 3rd Place */}
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="order-3 flex flex-col items-center w-full max-w-[280px] md:max-w-none"
        >
          <div className="relative mb-4 md:mb-6">
            <div className="w-24 h-24 md:w-32 md:h-32 bg-amber-50 rounded-[24px] md:rounded-[40px] flex items-center justify-center border-4 border-white shadow-xl text-3xl md:text-4xl font-black text-amber-200">
               أ
            </div>
            <div className="absolute -bottom-2 -right-2 md:-bottom-3 md:-right-3 w-10 h-10 md:w-12 md:h-12 bg-amber-700 rounded-xl md:rounded-2xl flex items-center justify-center text-white border-4 border-white shadow-lg">
               <Medal className="w-5 h-5 md:w-6 md:h-6" />
            </div>
          </div>
          <div className="text-center bg-amber-50/30 border border-amber-100 p-6 md:p-8 rounded-[32px] md:rounded-[40px] w-full shadow-sm">
            <h3 className="text-lg md:text-xl font-black text-slate-800 mb-1 md:mb-2">{topThree[2].name}</h3>
            <div className="flex items-center justify-center gap-2 text-indigo-600 font-black">
              <span className="text-xl md:text-2xl">{activeTab === 'points' ? topThree[2].points.toLocaleString() : topThree[2].averageScore + '%'}</span>
              <span className="text-[10px] md:text-xs">{activeTab === 'points' ? 'نقطة' : 'متوسط'}</span>
            </div>
          </div>
        </motion.div>
      </div>

      {/* List Section */}
      <div className="bg-white rounded-[32px] md:rounded-[50px] border border-slate-100 shadow-sm overflow-hidden">
        <div className="p-6 md:p-10 border-b border-slate-50 flex justify-between items-center bg-slate-50/30">
           <h2 className="text-xl md:text-2xl font-black text-slate-900 flex items-center gap-3">
             <Users className="text-indigo-400 w-6 h-6 md:w-7 md:h-7" />
             بقية العمالقة
           </h2>
           <span className="hidden sm:inline text-xs md:text-sm font-bold text-slate-400">جميع الطلاب المتميزين</span>
        </div>

        <div className="divide-y divide-slate-50/50">
          {others.map((entry, idx) => (
            <motion.div 
              key={entry.id}
              whileHover={{ x: -10 }}
              className="p-5 md:p-8 flex items-center gap-4 md:gap-8 group hover:bg-slate-50/50 transition-all"
            >
              <div className="w-8 md:w-12 text-lg md:text-2xl font-black text-slate-300 group-hover:text-indigo-600 transition-colors">#{entry.rank}</div>
              
              <div className="flex items-center gap-3 md:gap-6 flex-1">
                <div className="w-12 h-12 md:w-16 md:h-16 bg-white border border-slate-100 rounded-xl md:rounded-2xl flex items-center justify-center shadow-md md:shadow-xl shadow-slate-100 transition-transform group-hover:scale-110">
                   <div className="w-8 h-8 md:w-12 md:h-12 bg-slate-50 rounded-lg md:rounded-xl flex items-center justify-center font-black text-slate-400 text-sm md:text-base group-hover:text-indigo-500 group-hover:bg-indigo-50">
                     {entry.name[0]}
                   </div>
                </div>
                <div>
                  <h4 className="text-base md:text-xl font-black text-slate-800 mb-0.5 md:mb-1 leading-tight">{entry.name}</h4>
                  <p className="text-[9px] md:text-xs text-slate-400 font-bold uppercase tracking-tight md:tracking-widest">{entry.completedExams} اختبار</p>
                </div>
              </div>

              <div className="text-left md:text-right hidden sm:block px-6 md:px-12 border-x border-slate-50">
                <p className="text-[8px] md:text-[10px] text-slate-400 font-black uppercase tracking-widest mb-1">النسبة</p>
                <p className="text-base md:text-lg font-black text-emerald-500">{entry.averageScore}%</p>
              </div>

              <div className="text-right min-w-[80px] md:min-w-[150px]">
                <div className="flex items-center justify-end gap-1.5 md:gap-3 text-indigo-600 font-black">
                   <span className="text-xl md:text-3xl">{activeTab === 'points' ? entry.points.toLocaleString() : entry.averageScore + '%'}</span>
                   <span className="text-[8px] md:text-[10px] uppercase">{activeTab === 'points' ? 'نقطة' : 'متوسط'}</span>
                </div>
              </div>

              <div className="w-6 md:w-10 flex justify-center">
                 {entry.trend === 'up' && <TrendingUp className="w-4 h-4 md:w-6 md:h-6 text-emerald-500" />}
                 {entry.trend === 'down' && <TrendingUp className="w-4 h-4 md:w-6 md:h-6 text-rose-500 rotate-180" />}
                 {entry.trend === 'stable' && <div className="w-3 md:w-4 h-0.5 md:h-1 bg-slate-200 rounded-full"></div>}
              </div>
            </motion.div>
          ))}
        </div>

        <div className="p-10 bg-slate-50/50 flex justify-center border-t border-slate-50">
           <button className="flex items-center gap-2 px-10 py-5 bg-white border-2 border-indigo-50 text-indigo-600 rounded-3xl font-black shadow-sm hover:bg-indigo-600 hover:text-white transition-all scale-100 active:scale-95">
             تحميل الترتيب كاملاً (PDF)
           </button>
        </div>
      </div>
    </div>
  );
};

export default Leaderboard;
