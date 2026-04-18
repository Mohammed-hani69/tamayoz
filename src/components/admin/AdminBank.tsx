import React, { useState } from 'react';
import { 
  BookOpen, 
  Search, 
  Plus, 
  Edit2, 
  Trash2, 
  CheckCircle2, 
  AlertCircle, 
  Bookmark, 
  ArrowRight,
  ChevronLeft,
  Brain,
  Sparkles,
  Zap,
  Target,
  Clock,
  Layout,
  Book,
  Coins,
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface Question {
  q: string;
  a: string;
  explanation: string;
  level: 'سهل' | 'متوسط' | 'صعب';
}

interface QuestionBank {
  id: string;
  title: string;
  subject: string;
  grade: string;
  qCount: number;
  solved: number;
  difficulty: 'سهل' | 'متوسط' | 'صعب';
  questions: Question[];
}

const AdminBank: React.FC = () => {
  const [subscriptionPrice, setSubscriptionPrice] = useState(2500);
  const [subjects, setSubjects] = useState<string[]>(['الفيزياء', 'الرياضيات', 'اللغة العربية', 'الكيمياء', 'الأحياء']);
  const [banks, setBanks] = useState<QuestionBank[]>([
    { 
      id: 'qb1', 
      title: 'أسئلة الفيزياء - الفصل الأول', 
      subject: 'الفيزياء', 
      grade: 'الصف الثالث الثانوي',
      qCount: 3, 
      solved: 0, 
      difficulty: 'متوسط',
      questions: [
        { q: 'ما هو قانون أوم؟', a: 'V = I * R', explanation: 'الجهد يساوي التيار مضروباً في المقاومة.', level: 'متوسط' },
        { q: 'ما هي وحدة قياس الشحنة الكهربية؟', a: 'كولوم', explanation: 'الكولوم هو كمية الشحنة التي تمر خلال مقطع عرضي لموصل في ثانية واحدة بمعدل أمبير واحد.', level: 'سهل' },
        { q: 'احسب المقاومة المكافئة لمقاومتين 10 و 20 أوم على التوالي.', a: '30 أوم', explanation: 'في حالة التوالي نجمع المقاومات: R1 + R2 = 10 + 20 = 30.', level: 'سهل' }
      ]
    },
    { 
      id: 'qb2', 
      title: 'بنك أسئلة الكيمياء العضوية', 
      subject: 'الكيمياء', 
      grade: 'الصف الثالث الثانوي',
      qCount: 2, 
      solved: 0, 
      difficulty: 'صعب',
      questions: [
        { q: 'ما هي الصيغة العامة للألكانات؟', a: 'CnH2n+2', explanation: 'الألكانات هي هيدروكربونات مشبعة ترتبط ذرات الكربون فيها بروابط أحادية.', level: 'سهل' },
        { q: 'ما هو أبسط الألكينات؟', a: 'الإيثين (C2H4)', explanation: 'يحتوي على رابطة تساهمية ثنائية بين ذرتي الكربون.', level: 'متوسط' }
      ]
    }
  ]);

  const [activeSubject, setActiveSubject] = useState('الكل');
  const [activeGrade, setActiveGrade] = useState('الكل');
  const [searchQuery, setSearchQuery] = useState('');
  const [view, setView] = useState<'list' | 'edit-bank' | 'manage-questions'>('list');
  const [currentBank, setCurrentBank] = useState<QuestionBank | null>(null);

  const filteredBanks = banks.filter(bank => {
    const matchSubject = activeSubject === 'الكل' || bank.subject === activeSubject;
    const matchGrade = activeGrade === 'الكل' || bank.grade === activeGrade;
    const matchSearch = bank.title.toLowerCase().includes(searchQuery.toLowerCase());
    return matchSubject && matchGrade && matchSearch;
  });

  const handleCreateBank = () => {
    const newBank: QuestionBank = {
      id: Date.now().toString(),
      title: '',
      subject: 'الفيزياء',
      grade: 'الصف الثالث الثانوي',
      qCount: 0,
      solved: 0,
      difficulty: 'متوسط',
      questions: []
    };
    setCurrentBank(newBank);
    setView('edit-bank');
  };

  const handleEditBank = (bank: QuestionBank) => {
    setCurrentBank({ ...bank });
    setView('edit-bank');
  };

  const handleManageQuestions = (bank: QuestionBank) => {
    setCurrentBank({ ...bank });
    setView('manage-questions');
  };

  const saveBankMetadata = () => {
    if (!currentBank) return;
    const exists = banks.find(b => b.id === currentBank.id);
    if (exists) {
      setBanks(banks.map(b => b.id === currentBank.id ? currentBank : b));
    } else {
      setBanks([...banks, currentBank]);
    }
    setView('list');
    setCurrentBank(null);
  };

  const deleteBank = (id: string) => {
    if (window.confirm('هل أنت متأكد من حذف هذا البنك نهائياً؟')) {
      setBanks(banks.filter(b => b.id !== id));
    }
  };

  const addQuestion = () => {
    if (!currentBank) return;
    const newQ: Question = { q: '', a: '', explanation: '', level: 'متوسط' };
    setCurrentBank({
      ...currentBank,
      questions: [...currentBank.questions, newQ],
      qCount: currentBank.questions.length + 1
    });
  };

  const updateQuestion = (idx: number, data: Partial<Question>) => {
    if (!currentBank) return;
    const updatedQs = [...currentBank.questions];
    updatedQs[idx] = { ...updatedQs[idx], ...data };
    setCurrentBank({ ...currentBank, questions: updatedQs });
  };

  const removeQuestion = (idx: number) => {
    if (!currentBank) return;
    const updatedQs = currentBank.questions.filter((_, i) => i !== idx);
    setCurrentBank({ 
      ...currentBank, 
      questions: updatedQs,
      qCount: updatedQs.length 
    });
  };

  const saveQuestions = () => {
    if (!currentBank) return;
    setBanks(banks.map(b => b.id === currentBank.id ? currentBank : b));
    setView('list');
    setCurrentBank(null);
  };

  const renderListView = () => (
    <div className="space-y-10">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div>
          <h2 className="text-3xl font-black text-slate-900 mb-2 italic tracking-tight">إدارة بنك الأسئلة 📚</h2>
          <p className="text-slate-500 font-bold">صمم محتوى تعليمي تفاعلي ينمي مهارات طلابك.</p>
        </div>
        <button 
          onClick={handleCreateBank}
          className="bg-indigo-600 text-white px-8 py-4 rounded-3xl font-black text-sm hover:bg-indigo-700 shadow-xl shadow-indigo-100 transition-all flex items-center gap-3 active:scale-95"
        >
          <Plus className="w-5 h-5" />
          إنشاء بنك أسئلة جديد
        </button>
      </div>

      {/* Global Subscription Settings */}
      <div className="bg-slate-900 text-white rounded-[40px] p-8 md:p-10 shadow-2xl relative overflow-hidden group">
        <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500 rounded-full blur-[120px] opacity-20 -mr-32 -mt-32 group-hover:opacity-30 transition-opacity"></div>
        <div className="relative z-10 flex flex-col lg:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-6">
            <div className="w-16 h-16 bg-white/10 rounded-2xl flex items-center justify-center backdrop-blur-md">
              <Zap className="w-8 h-8 text-amber-400 fill-amber-400" />
            </div>
            <div>
              <h3 className="text-2xl font-black mb-1">إعدادات الاشتراك الشهري</h3>
              <p className="text-indigo-200 font-bold text-sm italic">حدد تكلفة اشتراك الطالب للوصول لكامل محتوى بنك الأسئلة.</p>
            </div>
          </div>
          <div className="flex items-center gap-4 bg-white/5 p-3 rounded-[28px] border border-white/10 w-full lg:w-auto">
            <div className="relative flex-1 lg:w-48">
              <Coins className="absolute right-5 top-1/2 -translate-y-1/2 w-5 h-5 text-amber-400" />
              <input 
                type="number" 
                value={subscriptionPrice}
                onChange={(e) => setSubscriptionPrice(parseInt(e.target.value) || 0)}
                className="w-full bg-white/10 border-none outline-none pr-14 pl-6 py-4 rounded-2xl font-black text-xl text-white placeholder-white/30"
                placeholder="0"
              />
            </div>
            <div className="px-6 py-4 bg-indigo-600 rounded-2xl font-black text-xs uppercase tracking-widest shadow-lg shadow-indigo-500/20">
              نقطة / شهرياً
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-[40px] border border-slate-200 shadow-sm p-8 md:p-10">
        <div className="flex flex-col lg:flex-row gap-8 justify-between items-center mb-10 overflow-hidden">
          <div className="flex gap-3 overflow-x-auto pb-4 w-full lg:w-auto scrollbar-hide">
            {['الكل', 'الرياضيات', 'الفيزياء', 'الكيمياء', 'اللغة العربية', 'الأحياء'].map((s) => (
              <button 
                key={s}
                onClick={() => setActiveSubject(s)}
                className={`whitespace-nowrap px-8 py-3.5 rounded-2xl font-black text-sm transition-all border-2 ${
                  activeSubject === s 
                  ? 'bg-indigo-600 border-indigo-600 text-white shadow-xl shadow-indigo-100' 
                  : 'bg-white border-transparent text-slate-400 hover:bg-slate-50'
                }`}
              >
                {s}
              </button>
            ))}
          </div>

          <div className="flex gap-4 w-full lg:w-auto">
            <div className="relative flex-1 lg:w-80">
              <Search className="absolute right-5 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
              <input 
                type="text" 
                placeholder="ابحث باسم البنك..." 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-slate-50 border border-slate-100 rounded-3xl py-4 pr-14 pl-6 outline-none focus:border-indigo-300 focus:bg-white transition-all text-sm font-bold shadow-inner"
              />
            </div>
          </div>
        </div>

        <div className="space-y-10">
          <div className="flex gap-8 items-center px-4 overflow-x-auto scrollbar-hide">
             {['الكل', 'الصف الأول الثانوي', 'الصف الثاني الثانوي', 'الصف الثالث الثانوي'].map(g => (
               <button 
                key={g}
                onClick={() => setActiveGrade(g)}
                className={`text-xs font-black uppercase tracking-widest pb-3 border-b-2 transition-all whitespace-nowrap ${
                  activeGrade === g ? 'border-indigo-600 text-indigo-600' : 'border-transparent text-slate-400 hover:text-slate-600'
                }`}
               >
                 {g}
               </button>
             ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <AnimatePresence>
              {filteredBanks.map((bank) => (
                <motion.div 
                  key={bank.id}
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  whileHover={{ y: -8 }}
                  className="bg-slate-50/50 p-8 rounded-[48px] border border-slate-100 hover:bg-white hover:border-indigo-100 hover:shadow-2xl hover:shadow-indigo-500/10 transition-all group relative"
                >
                  <div className="flex justify-between items-start mb-8">
                    <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center text-indigo-600 shadow-sm border border-slate-100 group-hover:bg-indigo-600 group-hover:text-white transition-all group-hover:rotate-12">
                      <Bookmark className="w-7 h-7" />
                    </div>
                    <div className="flex gap-1">
                      <button 
                        onClick={() => handleEditBank(bank)}
                        className="p-3 text-slate-300 hover:text-indigo-600 hover:bg-indigo-50 rounded-xl transition-all"
                      >
                        <Edit2 className="w-4 h-4" />
                      </button>
                      <button 
                        onClick={() => deleteBank(bank.id)}
                        className="p-3 text-slate-300 hover:text-rose-500 hover:bg-rose-50 rounded-xl transition-all"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                  
                  <div className="mb-8">
                    <h4 className="text-xl font-black text-slate-800 mb-2 truncate group-hover:text-indigo-600 transition-colors">{bank.title || 'بدون عنوان'}</h4>
                    <div className="flex items-center gap-3">
                      <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest bg-slate-100 px-2.5 py-1 rounded-lg">{bank.subject}</span>
                      <span className="text-[10px] font-black text-indigo-400 uppercase tracking-widest bg-indigo-50 px-2.5 py-1 rounded-lg">{bank.difficulty}</span>
                    </div>
                  </div>
                  
                  <div className="space-y-4 mb-8">
                    <div className="flex justify-between items-center text-[10px] font-black uppercase tracking-widest text-slate-400">
                      <span>إجمالي الأسئلة</span>
                      <span className="text-slate-900">{bank.qCount} سؤال</span>
                    </div>
                    <div className="h-2.5 bg-white rounded-full overflow-hidden border border-slate-50">
                      <div className="h-full bg-indigo-500 w-full opacity-20"></div>
                    </div>
                  </div>
                  
                  <button 
                    onClick={() => handleManageQuestions(bank)}
                    className="w-full py-4 bg-white text-indigo-600 rounded-[24px] font-black text-xs hover:bg-indigo-600 hover:text-white border-2 border-indigo-50 transition-all shadow-sm flex items-center justify-center gap-2 group/btn"
                  >
                    إدارة الأسئلة
                    <ChevronLeft className="w-4 h-4 group-hover:translate-x-[-4px] transition-transform" />
                  </button>
                </motion.div>
              ))}
            </AnimatePresence>

            {filteredBanks.length === 0 && (
              <div className="col-span-full py-24 text-center">
                <div className="w-24 h-24 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-6">
                  <BookOpen className="w-12 h-12 text-slate-200" />
                </div>
                <h3 className="text-2xl font-black text-slate-400">لا توجد بنوك أسئلة مضافة حالياً.</h3>
                <p className="text-slate-300 font-bold mt-2 italic">ابدأ بإضافة أول بنك أسئلة لمحتواك التعليمي.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );

  const renderEditBankView = () => (
    <div className="max-w-4xl mx-auto space-y-10 pb-20">
      <div className="flex items-center gap-6">
        <button 
          onClick={() => setView('list')}
          className="p-4 bg-white border border-slate-100 rounded-3xl text-slate-400 hover:text-indigo-600 hover:shadow-lg transition-all"
        >
          <ArrowRight className="w-6 h-6 rotate-180" />
        </button>
        <div>
          <h2 className="text-3xl font-black text-slate-900 mb-1 italic">إعدادات البنك الأساسية ⚙️</h2>
          <p className="text-slate-500 font-bold text-sm">حدد البيانات التعريفية لهذا البنك لبدء إضافة الأسئلة.</p>
        </div>
      </div>

      <div className="bg-white rounded-[48px] border border-slate-200 shadow-2xl shadow-indigo-500/5 p-10 md:p-14 space-y-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          <div className="space-y-4">
            <label className="text-xs font-black text-slate-400 uppercase tracking-widest mr-3 block">عنوان البنك</label>
            <div className="relative group">
              <Layout className="absolute right-5 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-300 group-focus-within:text-indigo-500 transition-colors" />
              <input 
                type="text" 
                placeholder="مثال: مسائل على قوانين نيوتن"
                className="w-full bg-slate-50 border border-transparent focus:border-indigo-100 focus:bg-white rounded-[24px] pr-14 pl-6 py-5 outline-none font-bold transition-all shadow-inner"
                value={currentBank?.title}
                onChange={e => setCurrentBank(prev => prev ? {...prev, title: e.target.value} : null)}
              />
            </div>
          </div>

          <div className="space-y-4">
            <label className="text-xs font-black text-slate-400 uppercase tracking-widest mr-3 block">المادة العلمية</label>
            <div className="relative group flex gap-2">
              <div className="relative flex-1 group">
                <Book className="absolute right-5 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-300 group-focus-within:text-indigo-500 transition-colors" />
                <select 
                  className="w-full bg-slate-50 border border-transparent focus:border-indigo-100 focus:bg-white rounded-[24px] pr-14 pl-6 py-5 outline-none font-black transition-all appearance-none cursor-pointer text-sm shadow-inner"
                  value={currentBank?.subject}
                  onChange={e => setCurrentBank(prev => prev ? {...prev, subject: e.target.value} : null)}
                >
                  {subjects.map(s => (
                    <option key={s}>{s}</option>
                  ))}
                </select>
              </div>
              <button 
                onClick={() => {
                  const newSub = prompt('أدخل اسم المادة الجديدة:');
                  if (newSub && !subjects.includes(newSub)) {
                    setSubjects([...subjects, newSub]);
                  }
                }}
                className="p-5 bg-indigo-50 text-indigo-600 rounded-2xl hover:bg-indigo-600 hover:text-white transition-all shadow-sm"
                title="إضافة مادة جديدة"
              >
                <Plus className="w-5 h-5" />
              </button>
            </div>
          </div>

          <div className="space-y-4">
            <label className="text-xs font-black text-slate-400 uppercase tracking-widest mr-3 block">الصف الدراسي</label>
            <div className="relative group">
              <Sparkles className="absolute right-5 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-300 group-focus-within:text-indigo-500 transition-colors" />
              <select 
                className="w-full bg-slate-50 border border-transparent focus:border-indigo-100 focus:bg-white rounded-[24px] pr-14 pl-6 py-5 outline-none font-black transition-all appearance-none cursor-pointer text-sm shadow-inner"
                value={currentBank?.grade}
                onChange={e => setCurrentBank(prev => prev ? {...prev, grade: e.target.value} : null)}
              >
                {['الصف الأول الثانوي', 'الصف الثاني الثانوي', 'الصف الثالث الثانوي'].map(g => (
                  <option key={g}>{g}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="space-y-4">
            <label className="text-xs font-black text-slate-400 uppercase tracking-widest mr-3 block">مستوى الصعوبة العام</label>
            <div className="grid grid-cols-3 gap-3">
              {(['سهل', 'متوسط', 'صعب'] as const).map(lvl => (
                <button 
                  key={lvl}
                  onClick={() => setCurrentBank(prev => prev ? {...prev, difficulty: lvl} : null)}
                  className={`py-4 rounded-2xl font-black text-[10px] uppercase tracking-widest border-2 transition-all ${
                    currentBank?.difficulty === lvl 
                    ? 'bg-indigo-600 border-indigo-600 text-white shadow-lg shadow-indigo-100' 
                    : 'bg-slate-50 border-transparent text-slate-400 hover:border-indigo-100'
                  }`}
                >
                  {lvl}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="flex gap-4 pt-8">
          <button 
            onClick={saveBankMetadata}
            className="flex-1 bg-indigo-600 text-white py-5 rounded-[28px] font-black text-sm shadow-2xl shadow-indigo-200 hover:bg-indigo-700 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-3"
          >
            <Zap className="w-5 h-5" />
            حفظ البيانات الأساسية
          </button>
          <button 
            onClick={() => setView('list')}
            className="px-10 bg-slate-50 text-slate-400 border border-slate-100 hover:bg-white hover:text-slate-600 py-5 rounded-[28px] font-black text-sm transition-all"
          >
            إلغاء
          </button>
        </div>
      </div>
    </div>
  );

  const renderManageQuestionsView = () => (
    <div className="space-y-10 pb-24">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8">
        <div className="flex items-center gap-6">
          <button 
            onClick={() => setView('list')}
            className="p-4 bg-white border border-slate-100 rounded-3xl text-slate-400 hover:text-indigo-600 hover:shadow-lg transition-all"
          >
            <ArrowRight className="w-6 h-6 rotate-180" />
          </button>
          <div>
            <h2 className="text-3xl font-black text-slate-900 mb-1 italic">{currentBank?.title} ✍️</h2>
            <div className="flex items-center gap-3">
              <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{currentBank?.subject}</span>
              <div className="w-1.5 h-1.5 bg-indigo-200 rounded-full"></div>
              <span className="text-[10px] font-black text-indigo-500 uppercase tracking-widest">{currentBank?.qCount} سؤال متاح</span>
            </div>
          </div>
        </div>
        <div className="flex gap-4 w-full md:w-auto">
          <button 
            onClick={addQuestion}
            className="flex-1 md:flex-none bg-white text-indigo-600 border-2 border-dashed border-indigo-100 px-8 py-4 rounded-[28px] font-black text-sm hover:border-indigo-400 active:scale-95 transition-all flex items-center justify-center gap-2"
          >
            <Plus className="w-5 h-5" />
            إضافة سؤال للبنك
          </button>
          <button 
            onClick={saveQuestions}
            className="flex-1 md:flex-none bg-indigo-600 text-white px-10 py-4 rounded-[28px] font-black text-sm hover:bg-indigo-700 shadow-xl shadow-indigo-100 transition-all flex items-center justify-center gap-2"
          >
            <CheckCircle2 className="w-5 h-5" />
            حفظ جميع التعديلات
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-8 space-y-8">
          <AnimatePresence>
            {currentBank?.questions.map((q, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, x: 50 }}
                className="bg-white rounded-[48px] border border-slate-200 shadow-sm overflow-hidden group/card"
              >
                 <div className="bg-slate-50/50 p-6 flex justify-between items-center border-b border-slate-100">
                    <div className="flex items-center gap-6">
                      <span className="w-11 h-11 bg-slate-900 text-white rounded-2xl flex items-center justify-center font-black text-sm shadow-xl">
                        {idx + 1}
                      </span>
                      <div className="flex gap-2">
                         {(['سهل', 'متوسط', 'صعب'] as const).map(lvl => (
                           <button 
                            key={lvl}
                            onClick={() => updateQuestion(idx, { level: lvl })}
                            className={`px-4 py-1.5 rounded-xl text-[9px] font-black uppercase tracking-widest transition-all ${
                              q.level === lvl 
                              ? 'bg-indigo-600 text-white' 
                              : 'bg-white text-slate-400 hover:text-slate-600'
                            }`}
                           >
                             {lvl}
                           </button>
                         ))}
                      </div>
                    </div>
                    <button 
                      onClick={() => removeQuestion(idx)}
                      className="p-3 text-slate-300 hover:text-rose-500 hover:bg-rose-50 rounded-xl transition-all"
                    >
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </div>

                  <div className="p-8 md:p-12 space-y-10">
                    <div className="space-y-4">
                      <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest mr-3 flex items-center gap-2">
                        <Target className="w-3 h-3" />
                        نص السؤال
                      </label>
                      <textarea 
                        rows={3} 
                        placeholder="اكتب السؤال بوضوح هنا..." 
                        className="w-full bg-slate-50/50 border border-transparent focus:border-indigo-100 focus:bg-white rounded-[32px] px-10 py-8 outline-none font-bold transition-all resize-none text-xl leading-relaxed italic"
                        value={q.q}
                        onChange={e => updateQuestion(idx, { q: e.target.value })}
                      />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                       <div className="space-y-4">
                          <label className="text-[10px] font-black text-emerald-400 uppercase tracking-widest mr-3 flex items-center gap-2">
                             <CheckCircle2 className="w-3 h-3" />
                             الإجابة الصحيحة
                          </label>
                          <input 
                            type="text" 
                            placeholder="اكتب الإجابة النهائية..." 
                            className="w-full bg-emerald-50/30 border border-transparent focus:border-emerald-200 focus:bg-white rounded-[24px] px-8 py-5 outline-none font-black text-sm transition-all shadow-inner"
                            value={q.a}
                            onChange={e => updateQuestion(idx, { a: e.target.value })}
                          />
                       </div>

                       <div className="space-y-4">
                          <label className="text-[10px] font-black text-amber-400 uppercase tracking-widest mr-3 flex items-center gap-2">
                             <Brain className="w-3 h-3" />
                             شرح الحل النموذجي
                          </label>
                          <textarea 
                            rows={3} 
                            placeholder="اشرح خطوات الحل بالتفصيل..." 
                            className="w-full bg-amber-50/30 border border-transparent focus:border-amber-200 focus:bg-white rounded-[24px] px-8 py-5 outline-none font-bold text-xs transition-all resize-none leading-relaxed shadow-inner"
                            value={q.explanation}
                            onChange={e => updateQuestion(idx, { explanation: e.target.value })}
                          />
                       </div>
                    </div>
                  </div>
              </motion.div>
            ))}
          </AnimatePresence>

          <motion.button 
            whileHover={{ scale: 1.01 }}
            whileTap={{ scale: 0.99 }}
            onClick={addQuestion}
            className="w-full py-14 rounded-[52px] border-4 border-dashed border-slate-100 text-slate-400 hover:border-indigo-200 hover:text-indigo-400 transition-all flex flex-col items-center justify-center gap-5 group bg-slate-50/30"
          >
            <div className="w-20 h-20 bg-white rounded-3xl flex items-center justify-center group-hover:bg-indigo-600 group-hover:text-white transition-all shadow-xl shadow-slate-200/50 group-hover:rotate-12">
              <Plus className="w-10 h-10" />
            </div>
            <div>
              <span className="font-black text-xl block mb-1">أضف سؤالاً جديداً لهذا البنك</span>
              <span className="text-xs font-bold text-slate-300 italic">البنوك الغنية بالأسئلة تجذب الطلاب المتفوقين دائماً.</span>
            </div>
          </motion.button>
        </div>

        <div className="lg:col-span-4 space-y-8">
           <div className="bg-slate-900 text-white rounded-[48px] p-10 shadow-2xl relative overflow-hidden">
               <Sparkles className="absolute -top-10 -left-10 w-40 h-40 text-white/5 rotate-12" />
               <h3 className="text-xl font-black mb-6 relative z-10 flex items-center gap-3">
                 <Target className="w-6 h-6 text-indigo-400" />
                 إحصائيات البنك الذكية
               </h3>
               
               <div className="space-y-8 relative z-10">
                  <div className="flex justify-between items-center p-5 bg-white/5 rounded-3xl border border-white/10">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 bg-indigo-500 rounded-xl flex items-center justify-center">
                        <BookOpen className="w-5 h-5" />
                      </div>
                      <span className="text-xs font-black text-indigo-100 uppercase tracking-widest">عدد الأسئلة</span>
                    </div>
                    <span className="text-2xl font-black tracking-tighter">{currentBank?.qCount}</span>
                  </div>

                  <div className="flex justify-between items-center p-5 bg-white/5 rounded-3xl border border-white/10">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 bg-emerald-500 rounded-xl flex items-center justify-center">
                        <Clock className="w-5 h-5" />
                      </div>
                      <span className="text-xs font-black text-emerald-100 uppercase tracking-widest">زمن الحل المتوقع</span>
                    </div>
                    <span className="text-2xl font-black tracking-tighter">{currentBank ? currentBank.qCount * 2 : 0} د</span>
                  </div>

                  <div className="p-1 bg-white/5 rounded-[32px] border border-white/10 overflow-hidden">
                    <div className="p-6">
                      <h4 className="text-[10px] font-black uppercase tracking-widest text-indigo-300 mb-4">توزيع الصعوبة</h4>
                      <div className="space-y-4">
                         {(['سهل', 'متوسط', 'صعب'] as const).map(lvl => {
                           const count = currentBank?.questions.filter(q => q.level === lvl).length || 0;
                           const percent = (count / (currentBank?.qCount || 1)) * 100;
                           return (
                             <div key={lvl} className="space-y-2">
                               <div className="flex justify-between text-[10px] font-bold">
                                 <span>{lvl}</span>
                                 <span>{count} سؤال</span>
                               </div>
                               <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
                                 <motion.div 
                                    initial={{ width: 0 }}
                                    animate={{ width: `${percent}%` }}
                                    className={`h-full ${lvl === 'سهل' ? 'bg-emerald-400' : lvl === 'متوسط' ? 'bg-amber-400' : 'bg-rose-500'}`}
                                 />
                               </div>
                             </div>
                           );
                         })}
                      </div>
                    </div>
                  </div>
               </div>
           </div>

           <div className="bg-indigo-50/50 rounded-[40px] p-8 border border-indigo-100 flex flex-col gap-6">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-indigo-600 text-white rounded-xl flex items-center justify-center flex-shrink-0 shadow-lg shadow-indigo-100">
                  <AlertCircle className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-black text-slate-800 text-sm mb-1">تنبيه هام للمدير</h4>
                  <p className="text-xs font-bold text-slate-500 leading-relaxed italic">
                    "تأكد من شمولية الأسئلة لجميع جوانب الدرس، ولا تنسى كتابة الشرح بشكل مبسط ليساعد الطالب على فهم المعلومة وليس حله فقط."
                  </p>
                </div>
              </div>
           </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="w-full font-sans" dir="rtl">
      <AnimatePresence mode="wait">
        {view === 'list' && (
          <motion.div 
            key="list"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
          >
            {renderListView()}
          </motion.div>
        )}
        {view === 'edit-bank' && (
          <motion.div 
            key="edit-bank"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
          >
            {renderEditBankView()}
          </motion.div>
        )}
        {view === 'manage-questions' && (
          <motion.div 
            key="manage-questions"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
          >
            {renderManageQuestionsView()}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default AdminBank;
