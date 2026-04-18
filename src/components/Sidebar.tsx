import { 
  LayoutDashboard, 
  LogOut,
  LucideIcon,
  Coins
} from 'lucide-react';

interface NavItem {
  name: string;
  icon: LucideIcon;
}

interface SidebarProps {
  navItems: NavItem[];
  activeTab: string;
  setActiveTab: (tab: string) => void;
  selectedGrade: string | null;
  onLogout: () => void;
  isOpen?: boolean;
  onClose?: () => void;
  points: number;
  onPointsClick: () => void;
}

export function Sidebar({ 
  navItems, 
  activeTab, 
  setActiveTab, 
  selectedGrade, 
  onLogout,
  isOpen,
  onClose,
  points,
  onPointsClick
}: SidebarProps) {
  return (
    <>
      {/* Mobile Overlay */}
      <div 
        className={`fixed inset-0 bg-gray-900/50 backdrop-blur-sm z-[60] lg:hidden transition-opacity duration-300 ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
        onClick={onClose}
      />

      <aside className={`fixed lg:static inset-y-0 right-0 w-72 sidebar-gradient text-white flex flex-col p-8 shadow-2xl z-[70] transition-transform duration-300 lg:translate-x-0 ${isOpen ? 'translate-x-0' : 'translate-x-full lg:translate-x-0'}`}>
        <div className="flex items-center justify-between mb-10">
          <div className="flex items-center gap-3 group cursor-pointer">
            <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center shadow-lg transition-transform group-hover:scale-110">
              <LayoutDashboard className="text-primary w-6 h-6" />
            </div>
            <span className="text-2xl font-extrabold tracking-tight">تَميُّز</span>
          </div>
          <button onClick={onClose} className="lg:hidden p-2 hover:bg-white/10 rounded-xl transition-all">
            <LogOut className="w-6 h-6 rotate-180" />
          </button>
        </div>

        <button 
          onClick={onPointsClick}
          className="bg-white/10 hover:bg-white/20 transition-all rounded-3xl p-5 mb-10 flex items-center justify-between group border border-white/5"
        >
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-amber-500 rounded-2xl flex items-center justify-center shadow-lg shadow-amber-500/20 group-hover:scale-110 transition-transform">
              <Coins className="w-6 h-6 text-white" />
            </div>
            <div className="text-right">
              <p className="text-[10px] uppercase font-black tracking-widest text-amber-300/80 mb-0.5">رصيد النقاط</p>
              <p className="text-xl font-black">{points.toLocaleString()}</p>
            </div>
          </div>
          <div className="text-[10px] font-black bg-white/10 px-3 py-1.5 rounded-xl uppercase tracking-widest text-white/40 group-hover:bg-white/20 group-hover:text-white transition-all">تفاصيل</div>
        </button>

      <nav className="flex-1 space-y-2">
        {navItems.map((item) => (
          <button
            key={item.name}
            onClick={() => setActiveTab(item.name)}
            className={`w-full flex items-center gap-4 px-4 py-3 rounded-xl transition-all duration-200 ${
              activeTab === item.name 
                ? 'bg-white/20 shadow-inner' 
                : 'hover:bg-white/10 opacity-80 hover:opacity-100'
            }`}
          >
            <item.icon className="w-5 h-5" />
            <span className="font-medium text-sm">{item.name}</span>
          </button>
        ))}
      </nav>

      <div className="mt-auto pt-6 border-t border-white/10">
        <div className="bg-white/5 rounded-xl p-4 mb-4">
          <p className="text-[10px] uppercase tracking-widest opacity-60 mb-1">نسخة الطالب</p>
          <p className="text-xs font-semibold">{selectedGrade || 'الصف الثالث الثانوي'}</p>
        </div>
        <button 
          onClick={onLogout} 
          className="w-full flex items-center gap-4 px-4 py-3 rounded-xl text-white/70 hover:text-white hover:bg-white/10 transition-colors"
        >
          <LogOut className="w-5 h-5" />
          <span className="text-sm font-medium">تسجيل الخروج</span>
        </button>
      </div>
    </aside>
    </>
  );
}
