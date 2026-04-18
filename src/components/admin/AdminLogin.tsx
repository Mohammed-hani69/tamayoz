import React, { useState } from 'react';
import { ShieldCheck, Lock, User, ArrowRight, LayoutDashboard, AlertCircle, Eye, EyeOff } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface AdminLoginProps {
  onLogin: () => void;
  onBack: () => void;
}

const AdminLogin: React.FC<AdminLoginProps> = ({ onLogin, onBack }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    
    if (!username || !password) {
      setError('يرجى إدخال اسم المستخدم وكلمة المرور');
      return;
    }

    setLoading(true);
    
    // Simulated admin login
    setTimeout(() => {
      if (username === 'admin' && password === 'admin123') {
        onLogin();
      } else {
        setError('اسم المستخدم أو كلمة المرور غير صحيحة');
        setLoading(false);
      }
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center p-6 relative overflow-hidden" dir="rtl">
      {/* Abstract Background Decorations */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
        <div className="absolute top-[-10%] right-[-10%] w-[50%] h-[50%] bg-indigo-600 rounded-full blur-[120px] opacity-10"></div>
        <div className="absolute bottom-[-10%] left-[-10%] w-[50%] h-[50%] bg-blue-600 rounded-full blur-[120px] opacity-10"></div>
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-[0.03]"></div>
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md relative z-10"
      >
        <div className="bg-slate-900 border border-slate-800 rounded-[48px] p-10 md:p-12 shadow-2xl shadow-black/50 overflow-hidden group">
          <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500 rounded-full blur-[80px] opacity-10 -mr-16 -mt-16 group-hover:opacity-20 transition-opacity"></div>
          
          <div className="flex flex-col items-center mb-10 text-center">
            <motion.div 
              whileHover={{ rotate: [0, -10, 10, 0] }}
              className="w-20 h-20 bg-indigo-600 text-white rounded-[24px] flex items-center justify-center mb-6 shadow-2xl shadow-indigo-500/20"
            >
              <LayoutDashboard className="w-10 h-10" />
            </motion.div>
            <h2 className="text-3xl font-black text-white mb-2 italic">بوابـة المديـر 🛡️</h2>
            <p className="text-slate-400 font-bold text-sm">أهلاً بك مجدداً، يرجى تسجيل الدخول للتحكم بالمنصة.</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em] mr-4">اسم المستخدم</label>
              <div className="relative group">
                <User className="absolute right-5 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500 group-focus-within:text-indigo-400 transition-colors" />
                <input 
                  type="text" 
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="admin"
                  className="w-full bg-slate-800/50 border border-slate-700/50 focus:border-indigo-500 text-white rounded-3xl py-4.5 pr-14 pl-6 outline-none font-bold transition-all focus:bg-slate-800"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em] mr-4">كلمة المرور</label>
              <div className="relative group">
                <Lock className="absolute right-5 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500 group-focus-within:text-indigo-400 transition-colors" />
                <input 
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full bg-slate-800/50 border border-slate-700/50 focus:border-indigo-500 text-white rounded-3xl py-4.5 pr-14 pl-14 outline-none font-bold transition-all focus:bg-slate-800"
                />
                <button 
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-600 hover:text-white transition-colors"
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
            </div>

            <AnimatePresence>
              {error && (
                <motion.div 
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="flex items-center gap-3 bg-rose-500/10 border border-rose-500/20 p-4 rounded-2xl"
                >
                  <AlertCircle className="w-5 h-5 text-rose-500" />
                  <p className="text-rose-500 text-xs font-black">{error}</p>
                </motion.div>
              )}
            </AnimatePresence>

            <button 
              type="submit"
              disabled={loading}
              className={`w-full py-5 rounded-[28px] font-black text-sm flex items-center justify-center gap-3 transition-all ${
                loading 
                ? 'bg-slate-800 text-slate-500 cursor-not-allowed' 
                : 'bg-indigo-600 text-white hover:bg-indigo-500 shadow-xl shadow-indigo-500/20 hover:scale-[1.02] active:scale-[0.98]'
              }`}
            >
              {loading ? (
                <>
                  <div className="w-5 h-5 border-2 border-slate-500 border-t-white rounded-full animate-spin"></div>
                  جاري تسجيل الدخول...
                </>
              ) : (
                <>
                  <ShieldCheck className="w-5 h-5" />
                  دخول لوحة التحكم
                </>
              )}
            </button>
          </form>

          <button 
            onClick={onBack}
            className="w-full mt-6 py-4 rounded-[28px] font-black text-xs text-slate-500 hover:text-white transition-colors flex items-center justify-center gap-2 group"
          >
            <ArrowRight className="w-4 h-4 rotate-180 group-hover:-translate-x-1 transition-transform" />
            العودة للرئيسية
          </button>
        </div>

        <div className="mt-8 text-center">
          <p className="text-slate-600 text-[10px] uppercase font-black tracking-[0.4em]">Distinctive Learning Platform • Admin Portal</p>
        </div>
      </motion.div>
    </div>
  );
};

export default AdminLogin;
