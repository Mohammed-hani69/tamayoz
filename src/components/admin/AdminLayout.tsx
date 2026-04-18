import React, { useState } from 'react';
import { 
  LayoutDashboard, 
  PlusCircle, 
  BookOpen, 
  FileText, 
  CreditCard, 
  Users, 
  Settings, 
  LogOut,
  Bell,
  Search,
  User,
  ShieldCheck
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface AdminLayoutProps {
  children: React.ReactNode;
  activeTab: string;
  setActiveTab: (tab: string) => void;
  onLogout: () => void;
}

const AdminLayout: React.FC<AdminLayoutProps> = ({ children, activeTab, setActiveTab, onLogout }) => {
  const navItems = [
    { id: 'dashboard', label: 'لوحة التحكم', icon: LayoutDashboard },
    { id: 'tests', label: 'إنشاء الاختبارات', icon: PlusCircle },
    { id: 'bank', label: 'بنك الأسئلة', icon: BookOpen },
    { id: 'notes', label: 'المذكرات والكتب', icon: FileText },
    { id: 'payments', label: 'طلبات الدفع', icon: CreditCard },
    { id: 'students', label: 'إدارة الطلاب', icon: Users },
  ];

  return (
    <div className="flex h-screen w-full bg-[#f8fafc] font-sans overflow-hidden" dir="rtl">
      {/* Admin Sidebar */}
      <aside className="w-80 bg-slate-900 text-white flex flex-col shadow-2xl z-50">
        <div className="p-8 pb-12">
          <div className="flex items-center gap-3 mb-10">
            <div className="w-12 h-12 bg-indigo-500 rounded-2xl flex items-center justify-center shadow-lg shadow-indigo-500/30">
              <ShieldCheck className="w-7 h-7 text-white" />
            </div>
            <div>
              <h2 className="text-xl font-black tracking-tight">لوحة الإدارة</h2>
              <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">نظام تَميُّز التعليمي</p>
            </div>
          </div>

          <nav className="space-y-2">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center gap-4 px-6 py-4 rounded-2xl font-bold text-sm transition-all relative overflow-hidden group ${
                  activeTab === item.id 
                    ? 'bg-indigo-600 text-white shadow-xl shadow-indigo-900/50' 
                    : 'text-slate-400 hover:text-white hover:bg-slate-800'
                }`}
              >
                <item.icon className={`w-5 h-5 transition-transform duration-300 ${activeTab === item.id ? 'scale-110' : 'group-hover:scale-110'}`} />
                {item.label}
                {activeTab === item.id && (
                  <motion.div 
                    layoutId="activePill"
                    className="absolute right-0 top-0 bottom-0 w-1.5 bg-white rounded-l-full"
                  />
                )}
              </button>
            ))}
          </nav>
        </div>

        <div className="mt-auto p-8 space-y-4">
          <div className="p-4 bg-slate-800/50 rounded-2xl border border-slate-700/50">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 bg-slate-700 rounded-xl flex items-center justify-center">
                <User className="w-5 h-5 text-indigo-400" />
              </div>
              <div>
                <p className="text-xs font-black">أدمن النظام</p>
                <p className="text-[10px] text-slate-500 font-bold">متصل الآن</p>
              </div>
            </div>
            <button 
              onClick={onLogout}
              className="w-full flex items-center justify-center gap-2 py-3 bg-rose-500/10 text-rose-500 rounded-xl font-black text-xs hover:bg-rose-500 hover:text-white transition-all"
            >
              <LogOut className="w-4 h-4" />
              تسجيل الخروج
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col overflow-hidden">
        {/* Admin Header */}
        <header className="bg-white border-b border-slate-200 px-10 py-6 flex justify-between items-center shadow-sm z-40">
          <div className="relative w-96 max-w-full">
            <Search className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
            <input 
              type="text" 
              placeholder="ابحث عن اختبار، طالب أو مذكرات..." 
              className="w-full bg-slate-50 border border-slate-200 rounded-2xl py-3 pr-12 pl-4 outline-none focus:border-indigo-400 transition-all text-sm font-medium"
            />
          </div>

          <div className="flex items-center gap-6">
            <button className="relative w-12 h-12 bg-slate-50 rounded-2xl flex items-center justify-center text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 transition-all group">
              <Bell className="w-6 h-6" />
              <span className="absolute top-3 left-3 w-2.5 h-2.5 bg-rose-500 border-2 border-white rounded-full"></span>
            </button>
            <div className="h-8 w-[1px] bg-slate-200"></div>
            <div className="flex items-center gap-4">
              <div className="text-left md:text-right">
                <p className="text-sm font-black text-slate-900 leading-none">مدير النظام</p>
                <p className="text-[10px] text-slate-500 font-bold mt-1">المشرف العام</p>
              </div>
              <div className="w-12 h-12 bg-indigo-100 rounded-2xl flex items-center justify-center border-2 border-white shadow-md">
                <User className="w-7 h-7 text-indigo-600" />
              </div>
            </div>
          </div>
        </header>

        {/* Dynamic Content */}
        <div className="flex-1 overflow-y-auto p-10">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="h-full"
            >
              {children}
            </motion.div>
          </AnimatePresence>
        </div>
      </main>
    </div>
  );
};

export default AdminLayout;
