import { useState, useEffect } from 'react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  Cell
} from 'recharts';
import { 
  LayoutDashboard, 
  BookOpen, 
  History, 
  Store, 
  Settings, 
  Star, 
  Calculator, 
  FlaskConical, 
  Zap, 
  Dna,
  Trophy,
  Flame,
  Brain,
  Clock,
  LogOut,
  ChevronRight,
  User,
  Lock,
  Coins,
  Mail,
  GraduationCap,
  Sparkles,
  ArrowRight,
  Bell,
  CreditCard,
  HelpCircle,
  ShieldCheck,
  Send,
  Loader2,
  ArrowLeft,
  MessageSquare,
  X,
  Smartphone,
  CheckCircle2,
  AlertCircle,
  Wallet,
  Key,
  TrendingUp,
  Menu
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { GoogleGenAI } from '@google/genai';
import { Sidebar } from './components/Sidebar';
import AdminPanel from './components/admin/AdminPanel';
import AdminLogin from './components/admin/AdminLogin';
import Leaderboard from './components/Leaderboard';

type View = 'landing' | 'login' | 'register' | 'select-grade' | 'dashboard' | 'exam' | 'study' | 'admin' | 'splash' | 'admin-login';

export default function App() {
  const [view, setView] = useState<View>('landing');
  const [activeTab, setActiveTab] = useState('الرئيسية');
  const [activeDifficulty, setActiveDifficulty] = useState('الكل');
  const [activeSubject, setActiveSubject] = useState('الكل');
  const [selectedGrade, setSelectedGrade] = useState<string | null>(null);
  const [activeSettingsTab, setActiveSettingsTab] = useState('profile');
  const [helpSubPage, setHelpSubPage] = useState<string | null>(null);
  const [points, setPoints] = useState(1250);
  const [showReward, setShowReward] = useState(false);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [examHintVisible, setExamHintVisible] = useState(false);
  
  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const [purchasedExams, setPurchasedExams] = useState<any[]>([]);
  const [examToPurchase, setExamToPurchase] = useState<any | null>(null);
  const [isPurchaseConfirmOpen, setIsPurchaseConfirmOpen] = useState(false);
  const [pointPackageToBuy, setPointPackageToBuy] = useState<any | null>(null);
  const [showPaymentView, setShowPaymentView] = useState(false);
  const [purchaseStatus, setPurchaseStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, number>>({});
  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState<string | null>(null);
  const [paymentStep, setPaymentStep] = useState<'methods' | 'details' | 'processing' | 'success'>('methods');
  const [paymentData, setPaymentData] = useState({ phone: '', name: '', cardNumber: '' });
  const [showHintEffect, setShowHintEffect] = useState(false);
  const [selectedBank, setSelectedBank] = useState<any | null>(null);
  const [revealedAnswers, setRevealedAnswers] = useState<Record<number, boolean>>({});
  const [isQuestionBankSubscribed, setIsQuestionBankSubscribed] = useState(false);
  const [timeLeft, setTimeLeft] = useState(2712);
  const [isCalculatorOpen, setIsCalculatorOpen] = useState(false);
  const [isTimePaused, setIsTimePaused] = useState(false);
  const [activeTool, setActiveTool] = useState<string | null>(null);

  const [billingHistory, setBillingHistory] = useState([
    { type: 'شراء نقاط', amount: '+ 1,200', date: '15 أبريل 2026', method: 'فودافون كاش' },
    { type: 'شراء اختبار', amount: '- 50', date: '14 أبريل 2026', method: 'رصيد النقاط' },
    { type: 'شراء نقاط', amount: '+ 500', date: '10 أبريل 2026', method: 'بطاقة ائتمان' },
  ]);

  const [searchQuery, setSearchQuery] = useState('');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const storeExams = [
    { id: 'ex1', title: 'مراجعة التفاضل النهائية', subject: 'الرياضيات', price: 100, icon: Calculator, color: 'text-blue-500', bg: 'bg-blue-50' },
    { id: 'ex2', title: 'أساسيات الفيزياء الكهربية', subject: 'الفيزياء', price: 150, icon: Zap, color: 'text-amber-500', bg: 'bg-amber-50' },
    { id: 'ex3', title: 'الكيمياء العضوية - الجزء الثاني', subject: 'الكيمياء', price: 120, icon: FlaskConical, color: 'text-emerald-500', bg: 'bg-emerald-50' },
  ];

  const questionBanks = [
    { 
      id: 'qb1', 
      title: 'أسئلة الفيزياء - الفصل الأول', 
      subject: 'الفيزياء', 
      qCount: 3, 
      solved: 1, 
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
      qCount: 2, 
      solved: 0, 
      difficulty: 'صعب',
      questions: [
        { q: 'ما هي الصيغة العامة للألكانات؟', a: 'CnH2n+2', explanation: 'الألكانات هي هيدروكربونات مشبعة ترتبط ذرات الكربون فيها بروابط أحادية.', level: 'سهل' },
        { q: 'ما هو أبسط الألكينات؟', a: 'الإيثين (C2H4)', explanation: 'يحتوي على رابطة تساهمية ثنائية بين ذرتي الكربون.', level: 'متوسط' }
      ]
    },
    { 
      id: 'qb3', 
      title: 'تفاضل وتكامل - النهايات', 
      subject: 'الرياضيات', 
      qCount: 2, 
      solved: 1, 
      difficulty: 'سهل',
      questions: [
        { q: 'ما هي نهاية sin(x)/x عندما تقترب x من 0؟', a: '1', explanation: 'هذه نهاية شهيرة يمكن إثباتها باستخدام قاعدة لوبيتال.', level: 'سهل' },
        { q: 'أوجد مشتقة x^2 بالنسبة لـ x.', a: '2x', explanation: 'نستخدم قاعدة القوة: نزل الأس واطرح منه واحد.', level: 'سهل' }
      ]
    },
    { 
      id: 'qb4', 
      title: 'أسئلة النحو - المصادر', 
      subject: 'اللغة العربية', 
      qCount: 2, 
      solved: 1, 
      difficulty: 'متوسط',
      questions: [
        { q: 'ما هو مصدر الفعل "استخرج"؟', a: 'استخراج', explanation: 'مصدر الفعل السداسي المبدوء بهمزة وصل يكون بكسر ثالثه وزيادة ألف قبل آخره.', level: 'متوسط' },
        { q: 'ما هو المصدر الميمي من الفعل "وقف"؟', a: 'موقف', explanation: 'المصدر الميمي من المثال الواوي يأتي على وزن مَفْعِل.', level: 'صعب' }
      ]
    }
  ];

  const handleBuyExam = (exam: any) => {
    setPurchaseStatus('loading');
    
    // Simulate API delay
    setTimeout(() => {
      if (points >= exam.price) {
        setPoints(prev => prev - exam.price);
        if (exam.id === 'qb_subscription') {
          setIsQuestionBankSubscribed(true);
        } else {
          setPurchasedExams(prev => [...prev, exam]);
        }
        setPurchaseStatus('success');
        setTimeout(() => {
          setIsPurchaseConfirmOpen(false);
          setPurchaseStatus('idle');
          setExamToPurchase(null);
        }, 2000);
      } else {
        setPurchaseStatus('error');
        setTimeout(() => setPurchaseStatus('idle'), 3000);
      }
    }, 1500);
  };

  const handleBuyPoints = (pkg: any) => {
    setPointPackageToBuy(pkg);
    setShowPaymentView(true);
  };

  const renderStudyView = () => {
    if (!selectedBank) return null;

    return (
      <div className="min-h-screen bg-gray-50 p-8 font-sans" dir="rtl">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="flex items-center justify-between mb-12">
            <button 
              onClick={() => {
                setView('dashboard');
                setActiveTab('بنك الأسئلة');
                setSelectedBank(null);
                setRevealedAnswers({});
              }}
              className="flex items-center gap-2 bg-white px-6 py-3 rounded-2xl font-black text-sm text-gray-500 hover:text-primary transition-all shadow-sm border border-gray-100"
            >
              <ArrowRight className="w-5 h-5 rotate-180" />
              العودة للبنك
            </button>
            
            <div className="text-center">
              <h1 className="text-3xl font-black text-gray-900 mb-2">{selectedBank.title}</h1>
              <p className="text-sm font-bold text-primary/60">{selectedBank.subject} • وضع الدحيح ✍️</p>
            </div>

            <div className="w-10 h-10"></div>
          </div>

          {/* Questions List */}
          <div className="space-y-8">
            {selectedBank.questions.map((item: any, i: number) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="bg-white rounded-[40px] p-8 md:p-12 border border-gray-100 shadow-xl shadow-primary/5 group relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 w-2 h-full bg-primary/10"></div>
                
                <div className="flex items-start gap-6 mb-10">
                  <div className="w-12 h-12 bg-gray-900 text-white rounded-2xl flex items-center justify-center font-black text-lg shadow-lg">
                    {i + 1}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-3">
                      <span className={`px-3 py-1 rounded-lg text-[10px] font-black uppercase tracking-widest ${
                        item.level === 'سهل' ? 'bg-emerald-50 text-emerald-600' : 
                        item.level === 'متوسط' ? 'bg-amber-50 text-amber-600' : 
                        'bg-rose-50 text-rose-600'
                      }`}>
                        {item.level}
                      </span>
                      <div className="h-0.5 w-10 bg-gray-100"></div>
                    </div>
                    <h3 className="text-xl md:text-2xl font-black text-gray-800 leading-relaxed italic">
                      "{item.q}"
                    </h3>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <p className="text-xs font-black text-gray-400 uppercase tracking-widest mb-4">هل استسلمت؟</p>
                    <button 
                      onClick={() => setRevealedAnswers(prev => ({ ...prev, [i]: !prev[i] }))}
                      className={`w-full py-5 rounded-3xl font-black text-sm transition-all flex items-center justify-center gap-3 ${
                        revealedAnswers[i] 
                          ? 'bg-primary text-white shadow-xl shadow-primary/30' 
                          : 'bg-gray-50 text-gray-500 hover:bg-gray-100 border-2 border-dashed border-gray-200'
                      }`}
                    >
                      {revealedAnswers[i] ? <CheckCircle2 className="w-5 h-5" /> : <Brain className="w-5 h-5" />}
                      {revealedAnswers[i] ? 'تم العثور على الإجابة' : 'اكشف الإجابة النموذجية'}
                    </button>
                  </div>

                  <AnimatePresence>
                    {revealedAnswers[i] && (
                      <motion.div 
                        initial={{ opacity: 0, x: -20, scale: 0.95 }}
                        animate={{ opacity: 1, x: 0, scale: 1 }}
                        exit={{ opacity: 0, x: -20, scale: 0.95 }}
                        className="bg-emerald-50/50 border-2 border-emerald-100 p-8 rounded-[40px] relative overflow-hidden"
                      >
                        <div className="relative z-10">
                          <div className="flex items-center gap-2 mb-4">
                            <Sparkles className="w-5 h-5 text-emerald-500" />
                            <span className="text-sm font-black text-emerald-600">الإجابة الصحيحة:</span>
                          </div>
                          <p className="text-2xl font-black text-gray-900 mb-6">{item.a}</p>
                          
                          <div className="pt-6 border-t border-emerald-100">
                            <p className="text-[10px] font-black text-emerald-400 uppercase tracking-widest mb-2">الشرح والتحليل</p>
                            <p className="text-sm font-bold text-gray-600 leading-relaxed">
                              {item.explanation}
                            </p>
                          </div>
                        </div>
                        <div className="absolute top-0 left-0 w-32 h-32 bg-emerald-500/5 rounded-full blur-3xl"></div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* Actions */}
                <div className="mt-10 flex gap-3 pt-8 border-t border-gray-50">
                  <button className="flex items-center gap-2 px-6 py-2 rounded-xl bg-gray-50 text-gray-400 font-bold text-xs hover:text-primary transition-all">
                    <Star className="w-4 h-4" />
                    حفظ للمراجعة
                  </button>
                  <button className="flex items-center gap-2 px-6 py-2 rounded-xl bg-gray-50 text-gray-400 font-bold text-xs hover:text-rose-500 transition-all">
                    <MessageSquare className="w-4 h-4" />
                    بلاغ عن خطأ
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    );
  };

  const PurchaseConfirmModal = () => (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-gray-900/60 backdrop-blur-sm animate-in fade-in duration-200">
      <motion.div 
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        className="bg-white rounded-[40px] w-full max-w-md p-10 relative shadow-2xl overflow-hidden"
      >
        <button 
          onClick={() => {
            setIsPurchaseConfirmOpen(false);
            setPurchaseStatus('idle');
          }}
          className="absolute top-6 left-6 p-2 hover:bg-gray-100 rounded-xl transition-all"
        >
          <X className="w-6 h-6 text-gray-400" />
        </button>

        <div className="text-center">
          <div className="w-20 h-20 bg-primary/10 rounded-3xl flex items-center justify-center mx-auto mb-8">
            <GraduationCap className="w-10 h-10 text-primary" />
          </div>
          <h3 className="text-2xl font-black text-gray-900 mb-2">تأكيد عملية الشراء</h3>
          <p className="text-gray-400 font-bold mb-8">أنت على وشك شراء "{examToPurchase?.title}" مقابل {examToPurchase?.price} نقطة.</p>
          
          <div className="bg-gray-50 rounded-3xl p-6 mb-8 flex justify-between items-center">
            <div>
              <p className="text-xs font-black text-gray-400 mb-1">رصيدك الحالي</p>
              <p className="text-lg font-black text-gray-800">{points} نقطة</p>
            </div>
            <div className="text-right">
              <p className="text-xs font-black text-gray-400 mb-1">بعد الشراء</p>
              <p className={`text-lg font-black ${points >= (examToPurchase?.price || 0) ? 'text-emerald-500' : 'text-rose-500'}`}>
                {points - (examToPurchase?.price || 0)} نقطة
              </p>
            </div>
          </div>

          <AnimatePresence mode="wait">
            {purchaseStatus === 'loading' ? (
              <div className="flex justify-center p-4">
                <Loader2 className="w-8 h-8 animate-spin text-primary" />
              </div>
            ) : purchaseStatus === 'success' ? (
              <motion.div 
                initial={{ opacity: 0, scale: 0.8 }} 
                animate={{ opacity: 1, scale: 1 }} 
                className="bg-emerald-50 text-emerald-600 p-4 rounded-2xl flex items-center justify-center gap-2 font-black"
              >
                <CheckCircle2 className="w-5 h-5" />
                تم الشراء بنجاح!
              </motion.div>
            ) : purchaseStatus === 'error' ? (
              <motion.div 
                initial={{ opacity: 0, scale: 0.8 }} 
                animate={{ opacity: 1, scale: 1 }} 
                className="bg-rose-50 text-rose-600 p-4 rounded-2xl flex items-center justify-center gap-2 font-black"
              >
                <AlertCircle className="w-5 h-5" />
                رصيد غير كافٍ!
              </motion.div>
            ) : (
              <button 
                onClick={() => handleBuyExam(examToPurchase)}
                className="w-full bg-primary text-white py-5 rounded-[24px] font-black shadow-xl shadow-primary/30 hover:scale-[1.02] active:scale-[0.98] transition-all"
              >
                تأكيد الشراء الآن
              </button>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </div>
  );

  const PaymentMethodsView = () => {
    const handleProcessPayment = () => {
      setPaymentStep('processing');
      setTimeout(() => {
        if (pointPackageToBuy) {
          setPoints(prev => prev + pointPackageToBuy.points);
          setPaymentStep('success');
          // Update last shippment in billing log
          setBillingHistory(prev => [
            { type: 'شراء نقاط', amount: `+ ${pointPackageToBuy.points.toLocaleString()}`, date: new Date().toLocaleDateString('ar-EG'), method: selectedPaymentMethod === 'fawry' ? 'فوري' : 'محفظة إلكترونية' },
            ...prev
          ]);
        }
      }, 2000);
    };

    const resetPayment = () => {
      setShowPaymentView(false);
      setPaymentStep('methods');
      setSelectedPaymentMethod(null);
      setPaymentData({ phone: '', name: '', cardNumber: '' });
    };

    return (
      <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-gray-900/60 backdrop-blur-sm animate-in fade-in duration-200">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          className="bg-white rounded-[40px] w-full max-w-lg p-10 relative shadow-2xl overflow-hidden"
        >
          {paymentStep !== 'processing' && paymentStep !== 'success' && (
            <button 
              onClick={resetPayment}
              className="absolute top-6 left-6 p-2 hover:bg-gray-100 rounded-xl transition-all"
            >
              <X className="w-6 h-6 text-gray-400" />
            </button>
          )}

          {paymentStep === 'methods' && (
            <>
              <div className="mb-10">
                <h3 className="text-2xl font-black text-gray-800 mb-2">طريقة الدفع</h3>
                <p className="text-gray-400 font-bold">اشحن {pointPackageToBuy?.points} نقطة مقابل {pointPackageToBuy?.price} ج.م</p>
              </div>

              <div className="grid grid-cols-1 gap-4 mb-4">
                {[
                  { id: 'fawry', name: 'خدمة فوري', icon: Smartphone, desc: 'ادفع من خلال أقرب ماكينة فوري بكود دفع مميز.' },
                  { id: 'wallet', name: 'محفظة إلكترونية', icon: Wallet, desc: 'فودافون كاش، اتصالات كاش، أو أي محفظة بنكية.' }
                ].map((method) => (
                  <button 
                    key={method.id} 
                    onClick={() => {
                      setSelectedPaymentMethod(method.id);
                      setPaymentStep('details');
                    }}
                    className="flex items-center gap-6 p-6 border-2 border-gray-50 rounded-3xl hover:border-primary/30 hover:bg-primary/5 transition-all text-right group"
                  >
                    <div className="w-16 h-16 bg-gray-50 rounded-2xl flex items-center justify-center group-hover:bg-primary/10 transition-colors">
                      <method.icon className="w-8 h-8 text-gray-400 group-hover:text-primary" />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-black text-gray-800 mb-1">{method.name}</h4>
                      <p className="text-xs text-gray-400 font-bold leading-relaxed">{method.desc}</p>
                    </div>
                    <ChevronRight className="w-5 h-5 text-gray-200 group-hover:text-primary transition-transform group-hover:translate-x-[-4px]" />
                  </button>
                ))}
              </div>
            </>
          )}

          {paymentStep === 'details' && (
            <div className="animate-in slide-in-from-left-4 duration-300">
              <div className="mb-8">
                <button 
                  onClick={() => setPaymentStep('methods')}
                  className="text-primary text-xs font-black mb-4 flex items-center gap-1 hover:underline"
                >
                  <ArrowRight className="w-4 h-4 rotate-180" />
                  تغيير طريقة الدفع
                </button>
                <h3 className="text-2xl font-black text-gray-800 mb-2">بيانات الدفع</h3>
                <p className="text-sm text-gray-400 font-medium">الرجاء إدخال البيانات المطلوبة لإتمام العملية</p>
              </div>

              <div className="space-y-6 mb-10">
                {selectedPaymentMethod === 'wallet' ? (
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest mr-2">رقم المحفظة (فودافون كاش، إلخ..)</label>
                      <input 
                        type="tel" 
                        placeholder="01xxxxxxxxx" 
                        value={paymentData.phone}
                        onChange={(e) => setPaymentData({...paymentData, phone: e.target.value})}
                        className="w-full bg-gray-50 border border-transparent focus:border-primary/20 focus:bg-white rounded-2xl px-6 py-4 outline-none font-bold transition-all" 
                      />
                    </div>
                  </div>
                ) : (
                  <div className="space-y-4">
                     <div className="p-6 bg-amber-50 rounded-3xl border border-amber-100 mb-6">
                        <div className="flex items-center gap-3 mb-2">
                          <AlertCircle className="w-5 h-5 text-amber-600" />
                          <h4 className="font-black text-amber-900 text-sm">تنبيه هام</h4>
                        </div>
                        <p className="text-xs text-amber-700 font-bold leading-relaxed">
                          سيتم إنشاء كود دفع صالح لمدة 24 ساعة. توجه لأي منفذ فوري واطلب "دفع كود فوري مدفوعات".
                        </p>
                     </div>
                     <div className="space-y-2">
                      <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest mr-2">رقم الموبايل المسجل</label>
                      <input 
                        type="tel" 
                        placeholder="01xxxxxxxxx" 
                        value={paymentData.phone}
                        onChange={(e) => setPaymentData({...paymentData, phone: e.target.value})}
                        className="w-full bg-gray-50 border border-transparent focus:border-primary/20 focus:bg-white rounded-2xl px-6 py-4 outline-none font-bold transition-all" 
                      />
                    </div>
                  </div>
                )}
              </div>

              <button 
                onClick={handleProcessPayment}
                disabled={!paymentData.phone}
                className="w-full bg-primary text-white py-5 rounded-[28px] font-black shadow-xl shadow-primary/30 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-3 disabled:opacity-50 disabled:grayscale disabled:pointer-events-none"
              >
                تأكيد الدفع ({pointPackageToBuy?.price} ج.م)
              </button>
            </div>
          )}

          {paymentStep === 'processing' && (
            <div className="py-20 text-center animate-in fade-in duration-500">
               <div className="w-20 h-20 border-4 border-gray-100 border-t-primary rounded-full animate-spin mx-auto mb-8"></div>
               <h3 className="text-xl font-black text-gray-900 mb-2">جاري معالجة طلبك...</h3>
               <p className="text-sm font-bold text-gray-400">يرجى عدم إغلاق الصفحة أو الضغط على زر الرجوع</p>
            </div>
          )}

          {paymentStep === 'success' && (
            <div className="py-12 text-center animate-in zoom-in-95 duration-500">
               <div className="w-20 h-20 bg-emerald-500 text-white rounded-[32px] flex items-center justify-center mx-auto mb-8 shadow-2xl shadow-emerald-200">
                 <CheckCircle2 className="w-10 h-10" />
               </div>
               <h3 className="text-3xl font-black text-gray-900 mb-4">تم الشحن بنجاح! 🎉</h3>
               <p className="text-gray-400 font-bold mb-10 leading-relaxed px-4">لقد تمت إضافة {pointPackageToBuy?.points.toLocaleString()} نقطة إلى رصيدك بنجاح. يمكنك الآن البدء بشراء الاختبارات.</p>
               <button 
                 onClick={resetPayment}
                 className="w-full bg-gray-900 text-white py-5 rounded-[28px] font-black shadow-xl hover:bg-emerald-600 transition-all"
               >
                 العودة للمتجر
               </button>
            </div>
          )}

          {paymentStep === 'methods' && (
            <p className="text-center text-[10px] text-gray-300 font-bold uppercase tracking-widest mt-6">
              جميع المعاملات المالية مؤمنة بنظام تشفير 256-بت العالمية.
            </p>
          )}
        </motion.div>
      </div>
    );
  };

  const sampleExam = {
    title: 'اختبار الفيزياء الشامل',
    questions: [
      {
        id: 1,
        text: 'ما هو تعريف السرعة المتجهة؟',
        options: ['المسافة المقطوعة في وحدة الزمن', 'الإزاحة المقطوعة في وحدة الزمن', 'معدل تغير السرعة بالنسبة للزمن', 'المسافة الكلية مقسومة على الزمن الكلي'],
        hint: 'السرعة المتجهة تعتمد على الإزاحة وليس المسافة.'
      },
      {
        id: 2,
        text: 'وحدة قياس القوة في النظام الدولي للوحدات هي:',
        options: ['جول', 'واط', 'نيوتن', 'باسكال'],
        hint: 'سميت الوحدة تيمناً بالعالم إسحاق نيوتن.'
      },
      {
        id: 3,
        text: 'قانون نيوتن الثاني يربط بين:',
        options: ['القوة والكتلة والعجلة', 'القوة والمسافة والزمن', 'السرعة والزمن والكتلة', 'الطاقة والكتلة والسرعة'],
        hint: 'F = m.a'
      }
    ]
  };

  useEffect(() => {
    if (view === 'splash') {
      const timer = setTimeout(() => {
        setView('dashboard');
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [view]);

  useEffect(() => {
    // Check for daily reward only if user is in dashboard or selecting grade (logged in)
    if (view === 'dashboard' || view === 'select-grade') {
      const lastLogin = localStorage.getItem('last_login_reward');
      const today = new Date().toDateString();

      if (lastLogin !== today) {
        // First login of the day
        setTimeout(() => {
          setPoints(prev => prev + 10);
          setShowReward(true);
          localStorage.setItem('last_login_reward', today);
          
          // Hide notification after 5 seconds
          setTimeout(() => setShowReward(false), 5000);
        }, 1500);
      }
    }
  }, [view]);

  useEffect(() => {
    let timer: any;
    if (view === 'exam' && !isTimePaused && timeLeft > 0) {
      timer = setInterval(() => {
        setTimeLeft(prev => prev - 1);
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [view, isTimePaused, timeLeft]);

  useEffect(() => {
    setIsSidebarOpen(false);
  }, [activeTab]);

  const navItems = [
    { name: 'الرئيسية', icon: LayoutDashboard },
    { name: 'لوحة الصدارة', icon: Trophy },
    { name: 'اختباراتي', icon: GraduationCap },
    { name: 'بنك الأسئلة', icon: BookOpen },
    { name: 'نتائجي', icon: History },
    { name: 'المتجر', icon: Store },
    { name: 'الإعدادات', icon: Settings },
  ];

  const subjects = [
    { id: 'sub1', name: 'الرياضيات البحتة', title: 'دورة الرياضيات البحتة الشاملة', icon: Calculator, count: 12, price: 50, color: 'text-blue-500', bg: 'bg-blue-50' },
    { id: 'sub2', name: 'الكيمياء العضوية', title: 'دورة الكيمياء العضوية المتقدمة', icon: FlaskConical, count: 8, price: 40, color: 'text-emerald-500', bg: 'bg-emerald-50' },
    { id: 'sub3', name: 'الفيزياء الحديثة', title: 'دورة الفيزياء الحديثة والنووية', icon: Zap, count: 15, price: 60, color: 'text-amber-500', bg: 'bg-amber-50' },
    { id: 'sub4', name: 'الأحياء', title: 'دورة الأحياء: الخلية والوراثة', icon: Dna, count: 10, price: 45, color: 'text-rose-500', bg: 'bg-rose-50' },
  ];

  const badges = [
    { icon: Trophy, color: 'text-yellow-500', bg: 'bg-yellow-100', border: 'border-yellow-200' },
    { icon: Flame, color: 'text-orange-500', bg: 'bg-orange-100', border: 'border-orange-200' },
    { icon: Brain, color: 'text-purple-500', bg: 'bg-purple-100', border: 'border-purple-200' },
  ];

  const grades = [
    'الصف الأول الثانوي',
    'الصف الثاني الثانوي',
    'الصف الثالث الثانوي',
  ];

  const renderLanding = () => (
    <div className="min-h-screen bg-bg-main relative overflow-hidden font-sans select-none" dir="rtl">
      {/* Background Decor */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
        <div className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] bg-primary/10 rounded-full blur-[120px]"></div>
        <div className="absolute bottom-[-10%] left-[-10%] w-[400px] h-[400px] bg-primary-light/10 rounded-full blur-[100px]"></div>
      </div>

      <nav className="relative z-10 flex justify-between items-center px-8 md:px-20 py-8">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center shadow-lg shadow-primary/30">
            <LayoutDashboard className="text-white w-6 h-6" />
          </div>
          <span className="text-2xl font-black text-primary tracking-tight">تَميُّز</span>
        </div>
        <div className="flex gap-4">
          <button onClick={() => setView('login')} className="text-primary font-bold hover:bg-primary/5 px-6 py-2 rounded-xl transition-all">دخول</button>
          <button onClick={() => setView('register')} className="bg-primary text-white font-bold px-8 py-3 rounded-xl shadow-lg shadow-primary/40 hover:scale-105 transition-all">ابدأ الآن</button>
        </div>
      </nav>

      <main className="relative z-10 container mx-auto px-8 md:px-20 pt-20 flex flex-col items-center text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-flex items-center gap-2 bg-primary/5 border border-primary/10 px-4 py-2 rounded-full text-primary font-bold text-sm mb-8"
        >
          <Sparkles className="w-4 h-4" />
          مستقبلك يبدأ باختبار ذكي
        </motion.div>
        
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-6xl md:text-8xl font-black text-gray-900 leading-tight mb-8"
        >
          طريقك نحو <span className="text-primary">القمة</span> <br /> يبدأ مـن هنا
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-xl text-gray-500 max-w-2xl mb-12 font-medium"
        >
          أول منصة تعليمية ذكية تعتمد على نظام النقاط والتحفيز لمساعدة طلاب الثانوية العامة على التفوق في جميع المواد.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="flex flex-col md:flex-row gap-6"
        >
          <button onClick={() => setView('register')} className="bg-primary text-white text-xl font-black px-12 py-5 rounded-[24px] shadow-2xl shadow-primary/40 hover:scale-105 transition-all flex items-center gap-3">
            سجل مجاناً الآن
            <ArrowRight className="w-6 h-6" />
          </button>
          
          <button 
            onClick={() => setView('admin-login')}
            className="bg-slate-900 text-white text-xl font-black px-12 py-5 rounded-[24px] shadow-2xl hover:bg-slate-800 transition-all flex items-center gap-3 border-2 border-slate-700 whitespace-nowrap"
          >
            <ShieldCheck className="w-6 h-6 text-indigo-400" />
            لوحة الإدارة
          </button>
          <div className="flex items-center gap-4 bg-white border border-gray-100 p-2 rounded-[24px] shadow-sm">
            <div className="flex -space-x-3 space-x-reverse ml-4">
              {[1, 2, 3].map(i => (
                <div key={i} className="w-10 h-10 rounded-full border-2 border-white bg-gray-200 flex items-center justify-center overflow-hidden">
                  <img src={`https://picsum.photos/seed/student${i}/100/100`} alt="student" referrerPolicy="no-referrer" className="w-full h-full object-cover" />
                </div>
              ))}
            </div>
            <div className="pl-4">
              <p className="text-xs font-bold text-gray-400">انضم لأكثر من</p>
              <p className="text-sm font-black text-primary">10,000 طالب متفوق</p>
            </div>
          </div>
        </motion.div>
      </main>
    </div>
  );

  const renderAuth = (type: 'login' | 'register') => (
    <div className="min-h-screen bg-bg-main flex items-center justify-center p-8 font-sans transition-all duration-500 ease-in-out" dir="rtl">
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-white w-full max-w-lg rounded-[40px] p-12 shadow-2xl shadow-primary/5 flex flex-col relative overflow-hidden"
      >
        <div className="absolute top-0 right-0 w-2 h-full bg-primary/20"></div>
        <button onClick={() => setView('landing')} className="absolute top-8 left-8 p-2 text-gray-400 hover:text-primary transition-colors">
          <ArrowRight className="w-6 h-6 rotate-180" />
        </button>

        <div className="flex flex-col items-center text-center mb-10">
          <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mb-6">
            {type === 'login' ? <Lock className="text-primary w-8 h-8" /> : <User className="text-primary w-8 h-8" />}
          </div>
          <h2 className="text-3xl font-black text-gray-900 mb-2">
            {type === 'login' ? 'عودة ميمونة!' : 'أنشئ حسابك الجديد'}
          </h2>
          <p className="text-gray-500 font-medium">خطوة واحدة تفصلك عن التميز الدراسي</p>
        </div>

        <form className="space-y-6" onSubmit={(e) => {
          e.preventDefault();
          setView(type === 'login' ? 'splash' : 'select-grade');
        }}>
          {type === 'register' && (
            <div className="space-y-1">
              <label className="text-xs font-black text-gray-400 mr-2 uppercase tracking-widest">الاسم بالكامل</label>
              <div className="relative">
                <User className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input required type="text" placeholder="مثال: أحمد محمد علي" className="w-full bg-gray-50 border border-transparent focus:border-primary/50 focus:bg-white outline-none rounded-2xl py-4 pr-12 pl-4 transition-all font-medium" />
              </div>
            </div>
          )}
          <div className="space-y-1">
            <label className="text-xs font-black text-gray-400 mr-2 uppercase tracking-widest">البريد الإلكتروني</label>
            <div className="relative">
              <Mail className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input required type="email" placeholder="example@mail.com" className="w-full bg-gray-50 border border-transparent focus:border-primary/50 focus:bg-white outline-none rounded-2xl py-4 pr-12 pl-4 transition-all font-medium" />
            </div>
          </div>
          <div className="space-y-1">
            <label className="text-xs font-black text-gray-400 mr-2 uppercase tracking-widest">كلمة المرور</label>
            <div className="relative">
              <Lock className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input required type="password" placeholder="••••••••" className="w-full bg-gray-50 border border-transparent focus:border-primary/50 focus:bg-white outline-none rounded-2xl py-4 pr-12 pl-4 transition-all font-medium" />
            </div>
          </div>

          <button type="submit" className="w-full bg-primary text-white font-black py-5 rounded-2xl shadow-xl shadow-primary/30 hover:shadow-2xl transition-all transform hover:-translate-y-1 active:scale-95">
            {type === 'login' ? 'دخول' : 'إنشاء حساب'}
          </button>
        </form>

        <div className="mt-8 text-center">
          <p className="text-gray-500 font-medium">
            {type === 'login' ? 'ليس لديك حساب؟ ' : 'لديك حساب بالفعل؟ '}
            <button onClick={() => setView(type === 'login' ? 'register' : 'login')} className="text-primary font-black hover:underline">
              {type === 'login' ? 'سجل الآن' : 'سجل دخول'}
            </button>
          </p>
        </div>
      </motion.div>
    </div>
  );

  const renderGradeSelection = () => (
    <div className="min-h-screen bg-bg-main flex items-center justify-center p-8 font-sans" dir="rtl">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-2xl text-center"
      >
        <div className="inline-flex items-center justify-center w-20 h-20 bg-primary/10 rounded-[32px] mb-8">
          <GraduationCap className="text-primary w-10 h-10" />
        </div>
        <h2 className="text-4xl font-black text-gray-900 mb-4">اختر مرحلتك الدراسية</h2>
        <p className="text-lg text-gray-500 mb-12 font-medium">سنقوم بتخصيص الاختبارات والمحتوى ليناسب صفك الدراسي</p>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {grades.map((grade) => (
            <button
              key={grade}
              onClick={() => setSelectedGrade(grade)}
              className={`p-8 rounded-[40px] border-2 transition-all flex flex-col items-center gap-6 group ${
                selectedGrade === grade 
                  ? 'bg-primary border-primary shadow-2xl shadow-primary/40' 
                  : 'bg-white border-transparent hover:border-primary/20 hover:shadow-xl'
              }`}
            >
              <div className={`p-4 rounded-2xl transition-colors ${
                selectedGrade === grade ? 'bg-white/20' : 'bg-primary/5 group-hover:bg-primary/10'
              }`}>
                <GraduationCap className={`w-8 h-8 ${selectedGrade === grade ? 'text-white' : 'text-primary'}`} />
              </div>
              <span className={`text-xl font-black ${selectedGrade === grade ? 'text-white' : 'text-gray-800'}`}>
                {grade}
              </span>
            </button>
          ))}
        </div>

        <button 
          disabled={!selectedGrade}
          onClick={() => setView('splash')}
          className={`mt-12 group inline-flex items-center gap-4 bg-primary text-white text-xl font-black px-12 py-5 rounded-[24px] shadow-2xl transition-all ${
            !selectedGrade ? 'opacity-30 cursor-not-allowed scale-95' : 'shadow-primary/40 hover:scale-105 active:scale-95'
          }`}
        >
          دخول للمنصة
          <ArrowRight className="w-6 h-6 group-hover:translate-x-[-10px] transition-transform" />
        </button>
      </motion.div>
    </div>
  );

  const renderExam = () => {
    const currentQuestion = sampleExam.questions[currentQuestionIndex];
    const progress = ((currentQuestionIndex + 1) / sampleExam.questions.length) * 100;
    const selectedOption = selectedAnswers[currentQuestionIndex];

    const handleHint = () => {
      if (points >= 5 && !examHintVisible) {
        setPoints(prev => prev - 5);
        setExamHintVisible(true);
        setShowHintEffect(true);
        setTimeout(() => setShowHintEffect(false), 2000);
      }
    };

    const handleSelectOption = (index: number) => {
      setSelectedAnswers(prev => ({
        ...prev,
        [currentQuestionIndex]: index
      }));
    };

    const isUrgent = timeLeft < 60 && timeLeft > 0;

    return (
      <div className="min-h-screen bg-white md:bg-gray-50 p-4 md:p-8 font-sans overflow-x-hidden" dir="rtl">
        <div className="max-w-4xl mx-auto space-y-6 md:space-y-8">
          {/* Top Bar with Points */}
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 bg-white md:rounded-[32px] p-6 md:p-8 shadow-sm border border-gray-100 animate-in fade-in sticky top-0 md:relative z-20">
            <div className="flex items-center gap-4 w-full md:w-auto">
              <div className="w-12 h-12 bg-primary/10 rounded-2xl flex items-center justify-center font-black text-primary">
                {currentQuestionIndex + 1}
              </div>
              <div>
                <h2 className="text-xl font-black text-gray-900 leading-none mb-1">{sampleExam.title}</h2>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-emerald-500 rounded-full"></div>
                  <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">سؤال {currentQuestionIndex + 1} من {sampleExam.questions.length}</span>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-4 w-full md:w-auto">
              <div className="flex-1 md:w-64 h-2.5 bg-gray-100 rounded-full overflow-hidden relative">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: `${progress}%` }}
                  className="h-full bg-primary relative z-10"
                />
              </div>
              
              <div className="flex items-center gap-3">
                <motion.button 
                  onClick={() => setIsTimePaused(!isTimePaused)}
                  animate={isUrgent && !isTimePaused ? { scale: [1, 1.05, 1] } : {}}
                  transition={{ duration: 0.5, repeat: Infinity }}
                  className={`flex items-center gap-3 px-5 py-2.5 rounded-2xl font-black text-[10px] md:text-xs shadow-lg shadow-gray-200 transition-all duration-500 overflow-hidden relative ${
                    isTimePaused 
                      ? 'bg-emerald-600 text-white' 
                      : isUrgent 
                        ? 'bg-rose-600 text-white animate-pulse' 
                        : 'bg-gray-900 text-white hover:bg-gray-800'
                  }`}
                >
                  {isTimePaused && (
                    <motion.div 
                      layoutId="pause-bg"
                      className="absolute inset-0 bg-emerald-500 opacity-50"
                      animate={{ opacity: [0.3, 0.6, 0.3] }}
                      transition={{ duration: 2, repeat: Infinity }}
                    />
                  )}
                  {isUrgent && !isTimePaused && (
                    <motion.div 
                      className="absolute inset-0 bg-rose-400 opacity-20"
                      animate={{ scale: [1, 1.5], opacity: [0.5, 0] }}
                      transition={{ duration: 1, repeat: Infinity }}
                    />
                  )}
                  <Clock className={`w-4 h-4 relative z-10 ${isTimePaused || isUrgent ? 'animate-pulse' : ''}`} />
                  <span className="relative z-10 font-mono">{formatTime(timeLeft)}</span>
                </motion.button>

                <div className="flex items-center gap-2 bg-gray-900 text-white px-5 py-2.5 rounded-2xl font-black text-[10px] md:text-xs shadow-lg shadow-gray-200">
                  <Star className="w-4 h-4 text-amber-500 fill-current" />
                  <span>{points} نقطة</span>
                </div>
              </div>
              
              <AnimatePresence>
                  {showHintEffect && (
                    <motion.div
                      initial={{ opacity: 0, y: 0 }}
                      animate={{ opacity: 1, y: -40 }}
                      exit={{ opacity: 0 }}
                      className="absolute left-0 right-0 mx-auto w-max text-rose-500 font-black text-sm pointer-events-none"
                    >
                      -5 نقاط
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <button 
                onClick={() => setView('dashboard')}
                className="p-2.5 text-gray-300 hover:text-gray-900 border border-transparent hover:border-gray-200 rounded-xl transition-all"
              >
                <X className="w-6 h-6" />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Main Question Area */}
            <div className="lg:col-span-8 space-y-6">
              <motion.div 
                key={currentQuestionIndex}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="bg-white rounded-[40px] p-8 md:p-12 border border-gray-50 shadow-xl shadow-primary/5 min-h-[450px] flex flex-col"
              >
                <div className="flex-1">
                  <p className="text-[10px] font-black text-primary uppercase tracking-widest mb-4 bg-primary/5 w-max px-3 py-1 rounded-lg">السؤال الحالي</p>
                  <h3 className="text-2xl md:text-3xl font-black text-gray-800 leading-[1.4] mb-12">
                    {currentQuestion.text}
                  </h3>

                  <div className="grid grid-cols-1 gap-4">
                    {currentQuestion.options.map((opt, i) => {
                      const isSelected = selectedOption === i;
                      return (
                        <button 
                          key={i}
                          onClick={() => handleSelectOption(i)}
                          className={`group flex items-center gap-6 p-6 rounded-[28px] border-2 transition-all text-right w-full relative overflow-hidden ${
                            isSelected 
                            ? 'border-primary bg-primary/5 shadow-lg shadow-primary/5' 
                            : 'border-gray-50 hover:border-gray-200 bg-white'
                          }`}
                        >
                          {isSelected && (
                            <motion.div 
                              layoutId="selected-bg"
                              className="absolute inset-0 bg-primary/5"
                            />
                          )}
                          <div className={`w-12 h-12 rounded-2xl flex items-center justify-center text-sm font-black transition-all relative z-10 ${
                            isSelected ? 'bg-primary text-white scale-110' : 'bg-gray-50 text-gray-400 group-hover:bg-gray-100'
                          }`}>
                            {String.fromCharCode(65 + i)}
                          </div>
                          <span className={`text-lg font-bold transition-colors relative z-10 ${
                            isSelected ? 'text-gray-900' : 'text-gray-600 group-hover:text-gray-900'
                          }`}>
                            {opt}
                          </span>
                          {isSelected && (
                            <CheckCircle2 className="w-6 h-6 text-primary mr-auto relative z-10" />
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Question Info Footer */}
                <div className="mt-12 flex flex-wrap items-center gap-6 pt-8 border-t border-gray-50 text-gray-400 font-bold text-xs">
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4" />
                    <span>متوسط وقت الحل: 45 ثانية</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <History className="w-4 h-4" />
                    <span>نسبة الإجابة الصحيحة: 72%</span>
                  </div>
                </div>
              </motion.div>

              {/* Navigation Controls */}
              <div className="flex justify-between items-center bg-white p-6 rounded-[32px] border border-gray-50 shadow-sm">
                <button 
                  onClick={() => {
                    if (currentQuestionIndex > 0) {
                      setCurrentQuestionIndex(prev => prev - 1);
                      setExamHintVisible(false);
                    }
                  }}
                  disabled={currentQuestionIndex === 0}
                  className="flex items-center gap-3 px-8 py-4 rounded-2xl font-black text-sm text-gray-400 hover:text-gray-900 hover:bg-gray-50 disabled:opacity-30 transition-all font-sans"
                >
                  <ArrowRight className="w-5 h-5 rotate-180" />
                  السابق
                </button>
                
                <button 
                  onClick={() => {
                    if (currentQuestionIndex < sampleExam.questions.length - 1) {
                      setCurrentQuestionIndex(prev => prev + 1);
                      setExamHintVisible(false);
                    } else {
                      setView('dashboard');
                      setActiveTab('نتائجي');
                    }
                  }}
                  className={`flex items-center gap-3 px-12 py-4 rounded-2xl font-black shadow-lg shadow-primary/30 transition-all text-sm ${
                    selectedOption !== undefined 
                    ? 'bg-primary text-white hover:scale-105 active:scale-95' 
                    : 'bg-gray-200 text-gray-400 cursor-not-allowed'
                  }`}
                >
                  {currentQuestionIndex === sampleExam.questions.length - 1 ? 'إنهاء وحفظ النتيجة' : 'السؤال التالي'}
                  <ArrowRight className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Sidebar Tools */}
            <div className="lg:col-span-4 space-y-6">
              <div className="bg-white rounded-[32px] p-8 border border-primary/5 shadow-sm relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full -mr-16 -mt-16 blur-2xl opacity-60"></div>
                
                <div className="flex items-center justify-between mb-8 relative z-10">
                  <h4 className="text-sm font-black text-gray-800 flex items-center gap-2">
                    <Key className="w-4 h-4 text-primary" />
                    أدوات المساعدة
                  </h4>
                  <div className="px-3 py-1 bg-amber-50 rounded-full border border-amber-100 flex items-center gap-2">
                    <div className="w-1.5 h-1.5 bg-amber-500 rounded-full animate-pulse"></div>
                    <span className="text-[10px] font-black text-amber-600 tracking-tight">{points} نقطة</span>
                  </div>
                </div>
                
                <div className="space-y-4">
                  <AnimatePresence mode="wait">
                    {examHintVisible ? (
                      <motion.div 
                        key="hint"
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        className="bg-amber-50 border border-amber-100 p-6 rounded-3xl"
                      >
                        <p className="text-sm font-bold text-amber-900 leading-relaxed italic">
                          "{currentQuestion.hint}"
                        </p>
                      </motion.div>
                    ) : (
                      <button 
                        onClick={handleHint}
                        disabled={points < 5}
                        className={`w-full flex items-center justify-between p-5 rounded-2xl transition-all duration-300 border-2 group shadow-sm
                          ${points < 5 
                            ? 'bg-gray-50 border-gray-100 opacity-60 cursor-not-allowed' 
                            : 'bg-gray-50 border-transparent hover:border-amber-500/30 hover:bg-white hover:shadow-xl hover:shadow-amber-100/50 active:scale-95'}`}
                      >
                        <div className="flex items-center gap-4">
                          <div className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all shadow-sm
                            ${points < 5 ? 'bg-gray-200 text-gray-400' : 'bg-white text-amber-500 group-hover:bg-amber-500 group-hover:text-white'}`}>
                            <Brain className="w-5 h-5" />
                          </div>
                          <div className="text-right">
                            <span className="text-xs md:text-sm font-black text-gray-600 block group-hover:text-amber-600 transition-colors">كشف تلميح</span>
                            <span className="text-[9px] font-bold text-gray-400 block mt-0.5">احصل على مساعدة ذكية</span>
                          </div>
                        </div>
                        <div className={`px-2.5 py-1 rounded-lg text-[9px] font-black transition-colors
                          ${points < 5 ? 'bg-gray-100 text-gray-400' : 'bg-amber-100 text-amber-600 group-hover:bg-amber-600 group-hover:text-white'}`}>
                          -5 نقاط
                        </div>
                      </button>
                    )}
                  </AnimatePresence>

                  <button 
                    onClick={() => setIsCalculatorOpen(true)}
                    className="w-full flex items-center justify-between p-5 bg-gray-50 border-2 border-transparent hover:border-indigo-500/30 hover:bg-white hover:shadow-xl hover:shadow-indigo-100/50 rounded-2xl transition-all group shadow-sm active:scale-95"
                  >
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center text-indigo-500 group-hover:bg-indigo-600 group-hover:text-white transition-all shadow-sm">
                        <Calculator className="w-5 h-5" />
                      </div>
                      <div className="text-right">
                        <span className="text-xs md:text-sm font-black text-gray-600 block group-hover:text-indigo-600 transition-colors">آلة حاسبةعلمية</span>
                        <span className="text-[9px] font-bold text-gray-400 block mt-0.5">للحسابات المعقدة والرسوم</span>
                      </div>
                    </div>
                    <ChevronRight className="w-4 h-4 text-gray-300 group-hover:translate-x-[-4px] transition-transform" />
                  </button>

                  <button 
                    onClick={() => {
                      if (points >= 10 && !isTimePaused) {
                        setPoints(pts => pts - 10);
                        setIsTimePaused(true);
                        setTimeout(() => setIsTimePaused(false), 2 * 60 * 1000);
                      }
                    }}
                    disabled={points < 10 || isTimePaused}
                    className={`w-full flex items-center justify-between p-5 rounded-2xl transition-all duration-300 border-2 group shadow-sm
                      ${isTimePaused 
                        ? 'bg-emerald-50 border-emerald-500' 
                        : points < 10 
                          ? 'bg-gray-50 border-gray-100 opacity-60' 
                          : 'bg-gray-50 border-transparent hover:border-emerald-500/30 hover:bg-white active:scale-95'}`}
                  >
                    <div className="flex items-center gap-4">
                      <div className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all shadow-sm
                        ${isTimePaused ? 'bg-emerald-600 text-white animate-pulse' : 'bg-white text-emerald-500 group-hover:bg-emerald-600 group-hover:text-white'}`}>
                        <Clock className="w-5 h-5" />
                      </div>
                      <div className="text-right">
                        <span className="text-xs md:text-sm font-black block transition-colors">{isTimePaused ? 'تم إيقاف الوقت' : 'إيقاف مؤقت'}</span>
                        <span className="text-[9px] font-bold text-gray-400 block mt-0.5">أوقف المؤقت لـ 2 دقيقة</span>
                      </div>
                    </div>
                  </button>
                </div>
              </div>

              <div className="bg-gray-900 rounded-[32px] p-8 text-white relative overflow-hidden">
                <ShieldCheck className="absolute -top-4 -left-4 w-24 h-24 text-white/5" />
                <h4 className="text-sm font-black mb-4 relative z-10">تعليمات هامة</h4>
                <ul className="space-y-3 relative z-10">
                  {['لا يمكنك تغيير الإجابة.', 'سيتم حساب ترتيبك.', 'سيتم حفظ تقدمك.'].map((text, i) => (
                    <li key={i} className="flex items-start gap-3 text-[10px] font-bold text-gray-400">
                      <div className="w-1 h-1 bg-primary rounded-full mt-1.5 flex-shrink-0"></div>
                      {text}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      );
    };

  const renderDashboard = () => {
    const renderHomeTab = () => {
      const quickExams = [
        { title: 'أساسيات الحركة', subject: 'الفيزياء', qCount: 10 },
        { title: 'نحو: كان وأخواتها', subject: 'اللغة العربية', qCount: 8 },
        { title: 'الروابط الكيميائية', subject: 'الكيمياء', qCount: 12 },
        { title: 'الخلية الحية', subject: 'الأحياء', qCount: 10 },
        { title: 'المتتابعات الرياضية', subject: 'الرياضيات', qCount: 5 },
      ];

      return (
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 md:gap-8 flex-1">
          {/* Dashboard Left Column */}
          <div className="xl:col-span-2 space-y-8">
            {/* Quick Exams Section */}
            <section className="animate-in fade-in slide-in-from-top-4">
              <div className="flex items-center justify-between mb-5">
                <h2 className="text-xl font-bold text-primary flex items-center gap-2">
                  <div className="w-2 h-6 bg-primary rounded-full"></div>
                  الاختبارات السريعة
                </h2>
                <div className="flex gap-2">
                  <div className="w-2 h-2 rounded-full bg-primary/20"></div>
                  <div className="w-2 h-2 rounded-full bg-primary"></div>
                  <div className="w-2 h-2 rounded-full bg-primary/20"></div>
                </div>
              </div>
              <div className="flex gap-4 overflow-x-auto pb-6 scrollbar-hide snap-x -mx-4 px-4 md:mx-0 md:px-0">
                {quickExams.map((exam, i) => (
                  <motion.div
                    key={i}
                    whileHover={{ y: -5 }}
                    className="min-w-[260px] md:min-w-[280px] bg-white rounded-[32px] p-6 border border-primary/5 shadow-sm snap-start"
                  >
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-10 h-10 bg-primary/5 rounded-xl flex items-center justify-center">
                        <Zap className="w-5 h-5 text-primary" />
                      </div>
                      <span className="text-[10px] font-black text-primary bg-primary/5 px-2 py-0.5 rounded-lg uppercase tracking-widest">ممارسة سريعة</span>
                    </div>
                    <h3 className="text-lg font-black text-gray-800 mb-1">{exam.title}</h3>
                    <p className="text-sm font-bold text-gray-400 mb-4">{exam.subject} • {exam.qCount} أسئلة</p>
                    <button 
                      onClick={() => {
                        setView('exam');
                        setCurrentQuestionIndex(0);
                        setExamHintVisible(false);
                      }}
                      className="w-full bg-primary text-white py-3 rounded-2xl font-black text-sm shadow-lg shadow-primary/20 hover:scale-[1.02] active:scale-[0.98] transition-all"
                    >
                      ابدأ الآن
                    </button>
                  </motion.div>
                ))}
              </div>
            </section>

            <section className="bg-white rounded-[40px] p-8 border border-gray-50 shadow-sm relative overflow-hidden">
               <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full -mr-16 -mt-16 blur-2xl"></div>
               <h3 className="text-xl font-black text-gray-800 mb-8 flex items-center gap-3 relative z-10">
                 <TrendingUp className="text-primary w-6 h-6" />
                 مسار التميز والتقدم 🚀
               </h3>
               
               <div className="relative pt-4 pb-2">
                 <div className="absolute top-1/2 left-0 w-full h-1 bg-gray-100 -translate-y-1/2 rounded-full"></div>
                 <div className="absolute top-1/2 left-0 w-[65%] h-1 bg-primary -translate-y-1/2 rounded-full shadow-lg shadow-primary/30"></div>
                 
                 <div className="relative flex justify-between items-center px-1">
                   {[
                     { label: 'البداية', status: 'completed' },
                     { label: 'المجتهد', status: 'completed' },
                     { label: 'الدحيح', status: 'active' },
                     { label: 'العبقري', status: 'pending' },
                     { label: 'الأسطورة', status: 'pending' },
                   ].map((step, i) => (
                     <div key={i} className="flex flex-col items-center gap-3 relative z-10">
                       <div className={`w-8 h-8 rounded-full border-4 flex items-center justify-center transition-all ${
                         step.status === 'completed' ? 'bg-primary border-white text-white shadow-xl shadow-primary/20 scale-110' :
                         step.status === 'active' ? 'bg-white border-primary text-primary shadow-xl shadow-primary/10 scale-125' :
                         'bg-white border-gray-100 text-gray-300 scale-90'
                       }`}>
                         {step.status === 'completed' && <CheckCircle2 className="w-4 h-4" />}
                         {step.status === 'active' && <div className="w-2 h-2 bg-primary rounded-full animate-ping"></div>}
                         {step.status === 'pending' && <div className="w-1.5 h-1.5 bg-gray-200 rounded-full"></div>}
                       </div>
                       <span className={`text-[9px] font-black uppercase tracking-tight ${
                         step.status === 'pending' ? 'text-gray-300' : 'text-gray-800'
                       }`}>{step.label}</span>
                     </div>
                   ))}
                 </div>
               </div>

               <div className="mt-10 p-5 bg-primary/5 rounded-3xl flex items-center justify-between border border-primary/10">
                 <div className="flex items-center gap-4">
                   <div className="w-10 h-10 bg-white rounded-2xl flex items-center justify-center shadow-sm">
                     <Trophy className="text-amber-500 w-5 h-5" />
                   </div>
                   <div>
                     <h4 className="font-black text-gray-800 text-xs">هدفك التالي: درجة العبقرية</h4>
                     <p className="text-[10px] text-gray-400 font-bold italic">أكمل 5 اختبارات إضافية!</p>
                   </div>
                 </div>
                 <div className="text-primary font-black text-lg">65%</div>
               </div>
            </section>

            <section>
            <h2 className="text-xl font-bold text-primary mb-5 flex items-center gap-2">
              <div className="w-2 h-6 bg-primary rounded-full"></div>
              المواد الدراسية
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {subjects.map((subject, index) => {
                const isPurchased = purchasedExams.some(pe => pe.id === subject.id);
                return (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    key={subject.id}
                    className="group bg-white rounded-3xl p-6 border border-primary/5 hover:border-primary/20 hover:shadow-xl hover:shadow-primary/5 transition-all cursor-pointer relative overflow-hidden"
                  >
                    <div className="absolute -top-4 -left-4 w-12 h-12 bg-primary-light/10 rounded-full blur-xl group-hover:scale-150 transition-transform"></div>
                    
                    <div className="flex items-start justify-between mb-4">
                      <div className={`p-3 rounded-2xl bg-gray-50 group-hover:bg-primary/5 transition-colors`}>
                        <subject.icon className={`w-8 h-8 ${subject.color}`} />
                      </div>
                      <span className="text-[10px] font-bold uppercase tracking-wider text-gray-400 bg-gray-50 px-2 py-1 rounded-lg">ثانوية عامة</span>
                    </div>
                    
                    <h3 className="text-lg font-bold text-gray-800 mb-1 group-hover:text-primary transition-colors">{subject.name}</h3>
                    <p className="text-sm text-gray-400 font-medium mb-4">{subject.count} اختبار متاح</p>
                    
                    {isPurchased ? (
                      <div className="w-full bg-emerald-50 text-emerald-600 py-3 rounded-2xl font-black text-sm flex items-center justify-center gap-2">
                        <CheckCircle2 className="w-5 h-5" />
                        تم التفعيل
                      </div>
                    ) : (
                      <button 
                        onClick={(e) => {
                          e.stopPropagation();
                          setExamToPurchase({ id: subject.id, title: subject.title || subject.name, price: subject.price, icon: subject.icon, color: subject.color, bg: subject.bg, subject: subject.name });
                          setIsPurchaseConfirmOpen(true);
                        }}
                        className="w-full bg-primary/5 text-primary py-3 rounded-2xl font-bold text-sm hover:bg-primary hover:text-white transition-all transform hover:-translate-y-1"
                      >
                        شراء بـ {subject.price} نقطة
                      </button>
                    )}
                  </motion.div>
                );
              })}
            </div>
          </section>

          <motion.section
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4 }}
            className="bg-white rounded-[32px] p-8 shadow-sm border border-primary/5 relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-1 h-full bg-primary"></div>
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8">
              <div>
                <h3 className="text-xl font-extrabold text-gray-900 mb-2">الاختبار النشط: اللغة العربية</h3>
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-pink-500 rounded-full animate-pulse"></span>
                  <span className="text-pink-500 font-bold text-sm">قيد التقدم الآن</span>
                </div>
              </div>
              <div className="text-left">
                <p className="text-sm font-bold text-gray-400">التقدم المحرز</p>
                <p className="text-2xl font-black text-primary">65%</p>
              </div>
            </div>
            
            <div className="h-4 bg-gray-100 rounded-full overflow-hidden mb-4">
              <motion.div 
                initial={{ width: 0 }}
                animate={{ width: '65%' }}
                transition={{ duration: 1, ease: 'easeOut' }}
                className="h-full badge-gradient"
              />
            </div>
            
            <div className="flex justify-between text-sm font-bold text-gray-500">
              <span>تم حل 13 من 20 سؤال</span>
              <span className="text-primary hover:underline cursor-pointer">مشاهدة الأسئلة المتبقية</span>
            </div>
          </motion.section>
        </div>

        {/* Right Panel */}
        <div className="space-y-8">
          <section>
            <h2 className="text-xl font-bold text-primary mb-5 flex items-center gap-2">
              <div className="w-2 h-6 bg-primary rounded-full"></div>
              الإحصائيات
            </h2>
            <div className="bg-white rounded-3xl p-8 border border-primary/5 shadow-sm text-center transform transition-transform hover:scale-[1.02]">
              <div className="text-5xl font-black text-primary mb-2">88%</div>
              <div className="text-sm font-bold text-gray-400 uppercase tracking-widest">متوسط الدرجات العام</div>
              <div className="mt-6 flex justify-center gap-1">
                {[1, 2, 3, 4, 5].map((i) => (
                  <div key={i} className={`h-1.5 w-6 rounded-full ${i <= 4 ? 'bg-primary' : 'bg-gray-100'}`}></div>
                ))}
              </div>
            </div>
          </section>

          <section>
            <h2 className="text-xl font-bold text-primary mb-5 flex items-center gap-2">
              <div className="w-2 h-6 bg-primary rounded-full"></div>
              الأوسمة المكتسبة
            </h2>
            <div className="bg-white rounded-3xl p-8 border border-primary/5 shadow-sm">
              <div className="flex justify-center gap-4 mb-6">
                {badges.map((badge, idx) => (
                  <motion.div 
                    key={idx}
                    whileHover={{ y: -5, scale: 1.1 }}
                    className={`w-14 h-14 ${badge.bg} ${badge.border} border-2 rounded-2xl flex items-center justify-center shadow-lg shadow-gray-200/50`}
                  >
                    <badge.icon className={`w-7 h-7 ${badge.color}`} />
                  </motion.div>
                ))}
              </div>
              <p className="text-center text-sm font-medium text-gray-600 leading-relaxed">
                لقد حصلت على <span className="text-primary font-bold">12 وساماً</span> هذا الشهر! استمر في التميز.
              </p>
            </div>
          </section>

          <section>
            <h2 className="text-xl font-bold text-primary mb-5 flex items-center gap-2">
              <div className="w-2 h-6 bg-primary rounded-full"></div>
              الوقت المتبقي
            </h2>
            <div className={`bg-white rounded-[32px] p-8 border border-primary/5 shadow-sm text-center transition-all ${isTimePaused ? 'ring-4 ring-emerald-500/20' : ''}`}>
              <div className={`font-mono text-4xl font-black py-4 rounded-2xl mb-4 tracking-tighter shadow-inner transition-colors duration-500
                ${isTimePaused ? 'bg-emerald-50 text-emerald-600' : 'bg-primary/5 text-primary'}`}>
                {(() => {
                  const hours = Math.floor(timeLeft / 3600);
                  const mins = Math.floor((timeLeft % 3600) / 60);
                  const secs = timeLeft % 60;
                  return `${hours.toString().padStart(2, '0')}:${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
                })()}
              </div>
              <p className={`text-[10px] font-black uppercase tracking-[0.2em] mb-8 italic
                ${isTimePaused ? 'text-emerald-500' : 'text-gray-300'}`}>
                {isTimePaused ? 'المؤقت متوقف مؤقتاً' : 'انتهِ قبل فوات الأوان!'}
              </p>
              <button 
                onClick={() => {
                  setView('exam');
                  setCurrentQuestionIndex(0);
                  setExamHintVisible(false);
                }}
                className="w-full bg-primary text-white py-4 rounded-2xl font-black shadow-xl shadow-primary/30 hover:scale-[1.03] active:scale-[0.98] transition-all"
              >
                العودة لإكمال الاختبار
              </button>
            </div>
          </section>
        </div>
      </div>
    );
  };

    const renderQuestionBank = () => {
      const filteredBanks = questionBanks.filter(bank => {
        const matchDifficulty = activeDifficulty === 'الكل' || bank.difficulty === activeDifficulty;
        const matchSubject = activeSubject === 'الكل' || bank.subject === activeSubject;
        const matchSearch = bank.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          bank.subject.toLowerCase().includes(searchQuery.toLowerCase());
        return matchDifficulty && matchSubject && matchSearch;
      });

      return (
        <div className="flex-1 relative min-h-[600px]">
          <AnimatePresence>
            {!isQuestionBankSubscribed && (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="absolute inset-0 z-[60] flex items-center justify-center p-8 bg-gray-100/10 backdrop-blur-xl rounded-[40px] overflow-hidden"
              >
                <div className="absolute inset-0 bg-gray-900/[0.02] pointer-events-none"></div>
                
                {/* Visual Chains Overlay Effect */}
                <div className="absolute inset-0 pointer-events-none opacity-[0.03] overflow-hidden flex flex-wrap gap-20 p-20 content-start justify-center rotate-12 scale-150">
                   {Array.from({ length: 12 }).map((_, i) => (
                     <Lock key={i} className="w-32 h-32 text-gray-900" />
                   ))}
                </div>

                <motion.div 
                  initial={{ opacity: 0, scale: 0.9, y: 20 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  className="max-w-[calc(100vw-3rem)] md:max-w-md w-full text-center bg-white p-8 md:p-12 rounded-[40px] md:rounded-[52px] shadow-[0_40px_80px_-20px_rgba(0,0,0,0.15)] border border-gray-50 relative z-10"
                >
                  <div className="w-16 h-16 md:w-24 md:h-24 bg-rose-50 rounded-[24px] md:rounded-[32px] flex items-center justify-center mx-auto mb-6 md:mb-8 shadow-inner relative group">
                    <Lock className="w-8 h-8 md:w-10 md:h-10 text-rose-500 animate-in slide-in-from-bottom-2 duration-700" />
                    <div className="absolute -top-2 -right-2 w-6 h-6 md:w-8 md:h-8 bg-rose-500 text-white rounded-full flex items-center justify-center text-[10px] md:text-xs font-black ring-4 ring-white animate-bounce-slow">!</div>
                  </div>
                  
                  <h3 className="text-2xl md:text-3xl font-black text-gray-900 mb-4 tracking-tight">بنك الأسئلة مغلق</h3>
                  <p className="text-gray-400 text-xs md:text-sm font-bold mb-6 md:mb-10 leading-relaxed px-2 md:px-4">استمتع بالوصول اللانهائي لآلاف الأسئلة المشروحة والحلول النموذجية لكل المواد الدراسية في مكان واحد.</p>
                  
                  <div className="space-y-4">
                    <button 
                      onClick={() => {
                        setExamToPurchase({ 
                          id: 'qb_subscription', 
                          title: 'اشتراك بنك الأسئلة الشامل', 
                          price: 2500, 
                          icon: BookOpen, 
                          color: 'text-rose-500', 
                          bg: 'bg-rose-50' 
                        });
                        setIsPurchaseConfirmOpen(true);
                      }}
                      className="w-full bg-gray-900 text-white py-5 rounded-[28px] font-black shadow-2xl shadow-gray-300 hover:bg-primary transition-all flex items-center justify-center gap-3 group relative overflow-hidden"
                    >
                      <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                      <Zap className="w-5 h-5 text-amber-400 group-hover:animate-pulse" />
                      اشترك الآن (2500 نقطة)
                    </button>
                    
                    <button className="text-[10px] font-black text-gray-400 hover:text-gray-900 transition-all uppercase tracking-[0.2em]">عرض شروط الاشتراك والمميزات</button>
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>

          <div className={`space-y-8 h-full transition-all duration-1000 ${!isQuestionBankSubscribed ? 'filter blur-2xl grayscale opacity-30 pointer-events-none scale-95 select-none' : 'scale-100 opacity-100 blur-0'}`}>
            <div className="space-y-6">
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                <div className="flex-1 w-full max-w-xl relative">
                  <input 
                    type="text" 
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="ابحث عن سؤال، موضوع، أو فصل دراسي..." 
                    className="w-full bg-white border border-gray-100 rounded-[20px] py-4 pr-14 pl-6 outline-none focus:border-primary/30 transition-all font-medium shadow-sm"
                  />
                  <BookOpen className="absolute right-5 top-1/2 -translate-y-1/2 text-gray-400 w-6 h-6" />
                </div>
                <div className="flex gap-3 overflow-x-auto pb-2 w-full md:w-auto scrollbar-hide">
                  {['الكل', 'السهل', 'المتوسط', 'الصعب'].map((difficulty) => (
                    <button 
                      key={difficulty} 
                      onClick={() => setActiveDifficulty(difficulty)}
                      className={`whitespace-nowrap px-6 py-3 rounded-xl font-bold text-sm transition-all ${
                        activeDifficulty === difficulty ? 'bg-primary text-white shadow-lg shadow-primary/20' : 'bg-white text-gray-500 border border-gray-100 hover:border-primary/20 hover:text-primary'
                      }`}
                    >
                      {difficulty}
                    </button>
                  ))}
                </div>
              </div>

              {/* Subject Filters */}
              <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
                {['الكل', 'الرياضيات', 'الفيزياء', 'الكيمياء', 'الأحياء', 'اللغة العربية'].map((subj) => (
                  <button
                    key={subj}
                    onClick={() => setActiveSubject(subj)}
                    className={`whitespace-nowrap px-5 py-2.5 rounded-2xl font-black text-xs transition-all border-2 ${
                      activeSubject === subj 
                        ? 'bg-primary/5 border-primary text-primary' 
                        : 'bg-white border-transparent text-gray-400 hover:bg-gray-50'
                    }`}
                  >
                    {subj}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredBanks.map((item, idx) => (
                <motion.div
                  key={idx}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="bg-white rounded-[28px] p-6 border border-gray-50 shadow-sm hover:shadow-xl hover:shadow-primary/5 transition-all group"
                >
                  <div className="flex justify-between items-start mb-4">
                    <div className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest ${
                      item.difficulty === 'سهل' ? 'bg-emerald-50 text-emerald-600' : 
                      item.difficulty === 'متوسط' ? 'bg-amber-50 text-amber-600' : 
                      'bg-rose-50 text-rose-600'
                    }`}>
                      {item.difficulty}
                    </div>
                    <button className="text-gray-300 group-hover:text-primary transition-colors">
                      <Star className="w-5 h-5" />
                    </button>
                  </div>

                  <h3 className="text-lg font-black text-gray-800 mb-2 truncate group-hover:text-primary transition-colors">{item.title}</h3>
                  <p className="text-sm font-bold text-primary/60 mb-6">{item.subject}</p>

                  <div className="space-y-4 mb-6">
                    <div className="flex justify-between text-xs font-bold text-gray-400 uppercase tracking-wider">
                      <span>نسبة الإنجاز</span>
                      <span>{Math.round((item.solved / item.qCount) * 100)}%</span>
                    </div>
                    <div className="h-2 bg-gray-50 rounded-full overflow-hidden">
                      <motion.div 
                        layout
                        initial={{ width: 0 }}
                        animate={{ width: `${(item.solved / item.qCount) * 100}%` }}
                        className="h-full bg-primary/20 rounded-full"
                      />
                    </div>
                  </div>

                  <div className="flex items-center justify-between gap-4">
                    <div className="text-xs text-gray-400 font-bold">
                      {item.solved} سؤال تم حله
                    </div>
                    <button 
                      onClick={() => {
                        setSelectedBank(item);
                        setView('study');
                        setRevealedAnswers({});
                      }}
                      className="bg-primary/5 hover:bg-primary text-primary hover:text-white px-5 py-2.5 rounded-xl text-xs font-black transition-all transform group-hover:scale-105"
                    >
                      عرض بنك الأسئلة
                    </button>
                  </div>
                </motion.div>
              ))}
              {filteredBanks.length === 0 && (
                <div className="col-span-full py-20 text-center">
                  <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-4">
                    <BookOpen className="w-10 h-10 text-gray-200" />
                  </div>
                  <h3 className="text-xl font-black text-gray-400">لا توجد بنوك أسئلة تطابق الفلاتر المختارة</h3>
                  <button 
                    onClick={() => { setActiveDifficulty('الكل'); setActiveSubject('الكل'); }}
                    className="mt-4 text-primary font-bold hover:underline"
                  >
                    إعادة ضبط جميع الفلاتر
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      );
    };

    const renderMyExams = () => (
      <div className="space-y-8 flex-1 animate-in fade-in slide-in-from-bottom-4">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-black text-gray-800 flex items-center gap-3">
            <GraduationCap className="text-primary w-8 h-8" />
            اختباراتي المفعلة
          </h2>
          <div className="bg-primary/10 text-primary px-4 py-2 rounded-xl font-black text-xs">
            {purchasedExams.length} اختبار متاح
          </div>
        </div>

        {purchasedExams.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center py-20 bg-white rounded-[40px] border-4 border-dashed border-gray-100">
            <div className="w-24 h-24 bg-gray-50 rounded-full flex items-center justify-center mb-6">
              <BookOpen className="w-10 h-10 text-gray-300" />
            </div>
            <h3 className="text-xl font-black text-gray-400 mb-2">لا توجد اختبارات مشتراة بعد</h3>
            <p className="text-sm font-bold text-gray-300 mb-8">توجه للمتجر لاستكشاف أفضل الاختبارات والمراجعات</p>
            <button 
              onClick={() => setActiveTab('المتجر')}
              className="bg-primary text-white px-10 py-4 rounded-2xl font-black shadow-lg shadow-primary/30 hover:scale-105 transition-all"
            >
              اذهب للمتجر الآن
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {purchasedExams.map((exam, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-white p-8 rounded-[40px] border border-gray-50 shadow-sm hover:shadow-xl transition-all group"
              >
                <div className={`w-14 h-14 ${exam.bg} ${exam.color} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                  <exam.icon className="w-7 h-7" />
                </div>
                <h3 className="text-lg font-black text-gray-800 mb-1 leading-tight">{exam.title}</h3>
                <p className="text-sm font-bold text-gray-400 mb-6">{exam.subject} • اختبار شامل</p>
                <button 
                  onClick={() => {
                    setView('exam');
                    setCurrentQuestionIndex(0);
                    setExamHintVisible(false);
                  }}
                  className="w-full bg-gray-900 text-white py-4 rounded-2xl font-black text-sm hover:bg-primary transition-colors flex items-center justify-center gap-2 group-hover:shadow-lg group-hover:shadow-primary/20"
                >
                  <ArrowRight className="w-5 h-5" />
                  ابدأ الاختبار
                </button>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    );

    const renderResults = () => {
      const performanceData = [
        { subject: 'الرياضيات', score: 88, color: '#10b981' },
        { subject: 'الفيزياء', score: 92, color: '#3b82f6' },
        { subject: 'الكيمياء', score: 76, color: '#f43f5e' },
        { subject: 'الأحياء', score: 84, color: '#f59e0b' },
        { subject: 'اللغة العربية', score: 95, color: '#f59e0b' },
      ];

      return (
        <div className="space-y-6 md:space-y-8 flex-1 pb-10">
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 md:gap-6">
            {[
              { label: 'الاختبارات المكتملة', value: '24', icon: BookOpen, color: 'text-blue-500', bg: 'bg-blue-50' },
              { label: 'متوسط النسبة', value: '92%', icon: Star, color: 'text-amber-500', bg: 'bg-amber-50' },
              { label: 'ساعات الدراسة', value: '145', icon: Clock, color: 'text-purple-500', bg: 'bg-purple-50' },
              { label: 'الترتيب العالمي', value: '#12', icon: Trophy, color: 'text-emerald-500', bg: 'bg-emerald-50' },
            ].map((stat, idx) => (
              <div key={idx} className="bg-white p-5 md:p-6 rounded-[24px] md:rounded-[32px] border border-gray-50 shadow-sm flex items-center gap-4 md:gap-5">
                <div className={`w-12 h-12 md:w-14 md:h-14 ${stat.bg} rounded-xl md:rounded-2xl flex items-center justify-center shrink-0`}>
                  <stat.icon className={`w-6 h-6 md:w-7 md:h-7 ${stat.color}`} />
                </div>
                <div>
                  <p className="text-xl md:text-2xl font-black text-gray-800">{stat.value}</p>
                  <p className="text-[10px] md:text-xs font-bold text-gray-400 uppercase tracking-tight md:tracking-wider">{stat.label}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Performance Chart Section */}
          <section className="bg-white rounded-[40px] p-8 border border-gray-50 shadow-sm">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
              <h3 className="text-xl font-black text-gray-800 flex items-center gap-3">
                <Trophy className="text-primary w-6 h-6" />
                تحليل أداء المواد
              </h3>
              <div className="flex items-center gap-2 bg-gray-50 px-4 py-2 rounded-xl">
                <span className="w-2 h-2 bg-primary rounded-full animate-pulse"></span>
                <span className="text-xs font-bold text-gray-500">تم التحديث اليوم</span>
              </div>
            </div>
            
            <div className="h-[250px] md:h-[400px] w-full mt-4">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={performanceData} margin={{ top: 20, right: 30, left: 20, bottom: 20 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
                  <XAxis 
                    dataKey="subject" 
                    axisLine={false} 
                    tickLine={false} 
                    tick={{ fill: '#94a3b8', fontSize: 13, fontWeight: 700 }}
                    dy={10}
                  />
                  <YAxis 
                    axisLine={false} 
                    tickLine={false} 
                    tick={{ fill: '#94a3b8', fontSize: 12 }}
                    domain={[0, 100]}
                  />
                  <Tooltip 
                    cursor={{ fill: '#f8fafc' }}
                    content={({ active, payload }) => {
                      if (active && payload && payload.length) {
                        return (
                          <div className="bg-white p-4 rounded-2xl shadow-xl border border-gray-50">
                            <p className="text-xs font-black text-gray-400 mb-1 uppercase tracking-widest">{payload[0].payload.subject}</p>
                            <p className="text-xl font-black text-primary">{payload[0].value}%</p>
                          </div>
                        );
                      }
                      return null;
                    }}
                  />
                  <Bar dataKey="score" radius={[8, 8, 8, 8]} barSize={40}>
                    {performanceData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </section>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-white rounded-[40px] p-8 border border-gray-50 shadow-sm">
            <h3 className="text-lg font-black text-gray-800 mb-8 flex items-center gap-3">
              <History className="text-primary w-6 h-6" />
              آخر الاختبارات
            </h3>
            <div className="space-y-6">
              {[
                { name: 'اختبار الفيزياء الشامل', date: 'منذ يومين', score: 95, total: 100 },
                { name: 'النحو والصرف - الوحدة الأولى', date: 'منذ 4 أيام', score: 18, total: 20 },
                { name: 'تفاضل وتكامل - نهايات الدالة', date: 'منذ أسبوع', score: 48, total: 50 },
                { name: 'الأحياء - الخلية والأنسجة', date: 'منذ أسبوعين', score: 82, total: 100 },
              ].map((exam, idx) => (
                <div key={idx} className="flex items-center justify-between p-4 hover:bg-gray-50 rounded-2xl transition-colors cursor-pointer group">
                  <div className="flex flex-col">
                    <span className="font-bold text-gray-800 group-hover:text-primary transition-colors">{exam.name}</span>
                    <span className="text-xs text-gray-400 font-medium">{exam.date}</span>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="text-left">
                      <span className="text-lg font-black text-primary">{exam.score}</span>
                      <span className="text-xs text-gray-300 font-bold mx-1">/</span>
                      <span className="text-sm font-bold text-gray-400">{exam.total}</span>
                    </div>
                    <ChevronRight className="w-5 h-5 text-gray-200 group-hover:text-primary transition-transform group-hover:translate-x-[-4px]" />
                  </div>
                </div>
              ))}
            </div>
            <button className="w-full mt-8 py-4 text-primary font-black text-sm border-2 border-primary/5 hover:border-primary/20 rounded-2xl transition-all">
              عرض جميع النتائج
            </button>
          </div>

          <div className="bg-white rounded-[40px] p-8 border border-gray-50 shadow-sm">
            <h3 className="text-lg font-black text-gray-800 mb-8 flex items-center gap-3">
              <Brain className="text-primary w-6 h-6" />
              أداء المواد
            </h3>
            <div className="space-y-8">
              {[
                { subject: 'الفيزياء', percent: 92, color: 'bg-blue-500' },
                { subject: 'الرياضيات', percent: 88, color: 'bg-emerald-500' },
                { subject: 'اللغة العربية', percent: 95, color: 'bg-amber-500' },
                { subject: 'الكيمياء', percent: 76, color: 'bg-rose-500' },
              ].map((subj, idx) => (
                <div key={idx} className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="font-bold text-gray-700">{subj.subject}</span>
                    <span className="text-sm font-black text-gray-400">{subj.percent}%</span>
                  </div>
                  <div className="h-3 bg-gray-50 rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: `${subj.percent}%` }}
                      transition={{ duration: 1, delay: idx * 0.1 }}
                      className={`h-full ${subj.color}`}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  };

  const renderStore = () => (
      <div className="space-y-8 flex-1">
        {/* Featured Banner */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-indigo-600 rounded-[32px] md:rounded-[40px] p-6 md:p-10 text-white relative overflow-hidden shadow-2xl shadow-indigo-200"
        >
          <div className="relative z-10 max-w-lg">
            <h2 className="text-2xl md:text-4xl font-black mb-4 leading-tight">عرض خاص: باقة التوفير الكبرى! 🚀</h2>
            <p className="text-indigo-100 text-sm md:text-lg mb-6 md:mb-8 font-medium">احصل على 5000 نقطة وافتح جميع اختبارات مادة الفيزياء مجاناً لفترة محدودة.</p>
            <button className="bg-white text-indigo-600 px-6 md:px-8 py-3 md:py-4 rounded-2xl font-black hover:scale-105 transition-transform flex items-center gap-2 shadow-lg text-sm md:text-base">
              <Sparkles className="w-5 h-5" />
              اشترك الآن بـ 199 ج.م
            </button>
          </div>
          <div className="absolute -bottom-10 -left-10 w-40 md:w-64 h-40 md:h-64 bg-white/10 rounded-full blur-3xl"></div>
          <div className="absolute -top-10 -right-10 w-56 md:w-80 h-56 md:h-80 bg-indigo-500/20 rounded-full blur-3xl"></div>
          <motion.div 
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 3, repeat: Infinity }}
            className="absolute left-10 top-1/2 -translate-y-1/2 hidden lg:block"
          >
            <Zap className="w-32 h-32 text-indigo-300 opacity-30 rotate-12" />
          </motion.div>
        </motion.div>

        <div className="grid grid-cols-1 xl:grid-cols-3 gap-8 md:gap-10">
          {/* Points Packages */}
          <div className="xl:col-span-2 space-y-8">
            <h3 className="text-xl font-black text-gray-800 flex items-center gap-3">
              <Star className="text-amber-500 w-6 h-6" />
              باقات النقاط
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {[
                { points: 500, price: 25, label: 'الباقة الأساسية', color: 'text-blue-600', bg: 'bg-blue-50', icon: Zap },
                { points: 1200, price: 50, label: 'باقة المتفوقين', color: 'text-emerald-600', bg: 'bg-emerald-50', icon: Trophy, best: true },
                { points: 3000, price: 110, label: 'الباقة الذهبية', color: 'text-amber-600', bg: 'bg-amber-50', icon: Star },
                { points: 7000, price: 240, label: 'عضوية النخبة', color: 'text-indigo-600', bg: 'bg-indigo-50', icon: GraduationCap },
              ].map((pkg, idx) => (
                <div key={idx} className={`relative bg-white p-8 rounded-[32px] border-2 ${pkg.best ? 'border-primary' : 'border-gray-50'} shadow-sm hover:shadow-xl hover:translate-y-[-4px] transition-all group`}>
                  {pkg.best && (
                    <div className="absolute -top-4 right-8 bg-primary text-white text-[10px] font-black uppercase tracking-widest px-4 py-1.5 rounded-full shadow-lg">
                      الأكثر مبيعاً
                    </div>
                  )}
                  <div className={`w-14 h-14 ${pkg.bg} ${pkg.color} rounded-2xl flex items-center justify-center mb-6`}>
                    <pkg.icon className="w-7 h-7" />
                  </div>
                  <h4 className="text-lg font-black text-gray-800 mb-1">{pkg.label}</h4>
                  <div className="flex items-baseline gap-1 mb-6">
                    <span className="text-3xl font-black text-gray-900">{pkg.points}</span>
                    <span className="text-xs font-bold text-gray-400">نقطة</span>
                  </div>
                  <button 
                    onClick={() => handleBuyPoints(pkg)}
                    className={`w-full py-4 rounded-2xl font-black transition-all ${
                      pkg.best ? 'bg-primary text-white shadow-lg shadow-primary/30' : 'bg-gray-50 text-gray-600 hover:bg-gray-100'
                    }`}
                  >
                    شحن بـ {pkg.price} ج.م
                  </button>
                </div>
              ))}
            </div>

            {/* Exams Store Section */}
            <div className="pt-10">
              <h3 className="text-xl font-black text-gray-800 flex items-center gap-3 mb-8">
                <GraduationCap className="text-primary w-6 h-6" />
                شراء اختبارات المراجعة
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {storeExams.map((exam, i) => {
                  const isPurchased = purchasedExams.some(pe => pe.id === exam.id);
                  return (
                    <div key={i} className="bg-white p-6 rounded-[32px] border border-gray-50 shadow-sm flex items-center gap-4 group">
                      <div className={`w-16 h-16 ${exam.bg} ${exam.color} rounded-2xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform`}>
                        <exam.icon className="w-8 h-8" />
                      </div>
                      <div className="flex-1">
                        <h4 className="font-black text-gray-800 text-sm mb-0.5">{exam.title}</h4>
                        <p className="text-xs text-gray-400 font-bold mb-3">{exam.subject}</p>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-1">
                            <Star className="w-3 h-3 text-amber-500 fill-current" />
                            <span className="text-sm font-black text-gray-900">{exam.price}</span>
                            <span className="text-[10px] font-bold text-gray-400 tracking-tighter">نقطة</span>
                          </div>
                          {isPurchased ? (
                            <div className="text-emerald-500 flex items-center gap-1">
                              <CheckCircle2 className="w-4 h-4" />
                              <span className="text-xs font-bold font-sans">تم الشراء</span>
                            </div>
                          ) : (
                            <button 
                              onClick={() => {
                                setExamToPurchase(exam);
                                setIsPurchaseConfirmOpen(true);
                              }}
                              className="bg-primary/5 text-primary px-4 py-2 rounded-xl text-xs font-black hover:bg-primary hover:text-white transition-all"
                            >
                              شراء الآن
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Sidebar Store Info */}
          <div className="space-y-8">
            <h3 className="text-xl font-black text-gray-800">تفاصيل الرصيد</h3>
            <div className="bg-white rounded-[32px] p-8 border border-gray-50 shadow-sm">
              <div className="text-center pb-8 border-b border-gray-100 mb-8">
                <p className="text-xs font-black text-gray-400 uppercase tracking-widest mb-2">رصيدك الحالي</p>
                <div className="text-5xl font-black text-primary mb-2">{points.toLocaleString()}</div>
                <p className="text-sm font-bold text-gray-800">نقطة متوفرة</p>
              </div>
              <div className="space-y-4">
                <div className="flex justify-between items-center text-sm">
                  <span className="text-gray-400 font-bold">إجمالي الشحن</span>
                  <span className="text-gray-800 font-extrabold">2,500 نقطة</span>
                </div>
                <div className="flex justify-between items-center text-sm">
                  <span className="text-gray-400 font-bold">نقاط مستهلكة</span>
                  <span className="text-gray-800 font-extrabold text-rose-500">- 1,250 نقطة</span>
                </div>
              </div>
            </div>

            <div className="bg-primary/5 rounded-[32px] p-8 border border-primary/10">
              <h4 className="font-black text-primary mb-6 flex items-center gap-2 text-lg">
                <Sparkles className="w-6 h-6" />
                لديك كود خصم؟
              </h4>
              <div className="space-y-4">
                <input 
                  type="text" 
                  placeholder="أدخل كود الخصم هنا (مثال: EXAM20)" 
                  className="w-full bg-white border-2 border-primary/5 rounded-[22px] px-6 py-5 text-base focus:border-primary focus:bg-white outline-none font-bold shadow-sm transition-all text-center"
                />
                <button className="w-full bg-primary text-white py-4 rounded-[22px] font-black text-sm hover:scale-[1.02] active:scale-[0.98] shadow-lg shadow-primary/20 transition-all">
                  تفعيل الكود الآن
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    );

    const renderSettings = () => {
      const renderProfileTab = () => (
        <div className="space-y-8">
          {/* Profile Section */}
          <section className="bg-white rounded-[40px] p-8 border border-gray-50 shadow-sm animate-in fade-in slide-in-from-bottom-4">
            <div className="flex items-center gap-6 mb-10">
              <div className="relative group">
                <div className="w-24 h-24 bg-primary/10 rounded-[32px] flex items-center justify-center border-4 border-white shadow-xl overflow-hidden">
                  <User className="w-12 h-12 text-primary" />
                </div>
                <button className="absolute -bottom-2 -right-2 bg-white p-2 rounded-xl shadow-lg border border-gray-100 text-primary hover:scale-110 transition-transform">
                  <Settings className="w-4 h-4" />
                </button>
              </div>
              <div>
                <h3 className="text-xl font-black text-gray-900 mb-1">أحمد محمد</h3>
                <p className="text-sm font-bold text-gray-400">طالب في الصف الثالث الثانوي</p>
              </div>
            </div>

            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-black text-gray-400 uppercase tracking-widest mr-2">الاسم بالكامل</label>
                  <input type="text" defaultValue="أحمد محمد" className="w-full bg-gray-50 border border-transparent focus:border-primary/20 focus:bg-white rounded-2xl px-6 py-4 outline-none font-bold transition-all" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-black text-gray-400 uppercase tracking-widest mr-2">البريد الإلكتروني</label>
                  <input type="email" defaultValue="ahmed@example.com" className="w-full bg-gray-50 border border-transparent focus:border-primary/20 focus:bg-white rounded-2xl px-6 py-4 outline-none font-bold transition-all" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-black text-gray-400 uppercase tracking-widest mr-2">الصف الدراسي</label>
                <select defaultValue="الصف الثالث الثانوي" className="w-full bg-gray-50 border border-transparent focus:border-primary/20 focus:bg-white rounded-2xl px-6 py-4 outline-none font-bold transition-all appearance-none cursor-pointer">
                  <option>الصف الأول الثانوي</option>
                  <option>الصف الثاني الثانوي</option>
                  <option>الصف الثالث الثانوي</option>
                </select>
              </div>
            </div>

            <div className="mt-10 flex justify-end">
              <button className="bg-primary text-white px-10 py-4 rounded-2xl font-black shadow-lg shadow-primary/30 hover:scale-[1.02] active:scale-[0.98] transition-all">
                حفظ التغييرات
              </button>
            </div>
          </section>

          {/* Password Section */}
          <section className="bg-white rounded-[40px] p-8 border border-gray-50 shadow-sm">
            <h3 className="text-lg font-black text-gray-800 mb-8 flex items-center gap-3">
              <Lock className="text-primary w-6 h-6" />
              تغيير كلمة المرور
            </h3>
            <div className="space-y-6">
              <div className="space-y-2">
                <label className="text-xs font-black text-gray-400 uppercase tracking-widest mr-2">كلمة المرور الحالية</label>
                <input type="password" placeholder="••••••••" className="w-full bg-gray-50 border border-transparent focus:border-primary/20 focus:bg-white rounded-2xl px-6 py-4 outline-none font-bold transition-all" />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-black text-gray-400 uppercase tracking-widest mr-2">كلمة المرور الجديدة</label>
                  <input type="password" placeholder="••••••••" className="w-full bg-gray-50 border border-transparent focus:border-primary/20 focus:bg-white rounded-2xl px-6 py-4 outline-none font-bold transition-all" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-black text-gray-400 uppercase tracking-widest mr-2">تأكيد كلمة المرور</label>
                  <input type="password" placeholder="••••••••" className="w-full bg-gray-50 border border-transparent focus:border-primary/20 focus:bg-white rounded-2xl px-6 py-4 outline-none font-bold transition-all" />
                </div>
              </div>
            </div>
            <div className="mt-8 flex justify-end">
              <button className="text-primary font-black py-2 px-4 hover:bg-primary/5 rounded-xl transition-all">
                تحديث الأمان
              </button>
            </div>
          </section>
        </div>
      );

      const renderNotificationsTab = () => (
        <section className="bg-white rounded-[40px] p-8 border border-gray-50 shadow-sm space-y-8 animate-in fade-in slide-in-from-bottom-4">
          <h3 className="text-lg font-black text-gray-800 mb-2 flex items-center gap-3">
            <Bell className="text-primary w-6 h-6" />
            تفضيلات التنبيهات
          </h3>
          <div className="space-y-6">
            {[
              { title: 'تنبيهات الاختبارات', desc: 'الحصول على إشعار عند توفر اختبار جديد في مادتك.' },
              { title: 'العروض والمتجر', desc: 'إخطار بآخر العروض والخصومات المتاحة في المتجر.' },
              { title: 'تذكير بالدراسة', desc: 'تذكير يومي في الوقت المحدد لبدء جلسة المذاكرة.' },
              { title: 'النتائج والتقارير', desc: 'إرسال تقرير الأداء الأسبوعي فور صدوره.' },
            ].map((n, i) => (
              <div key={i} className="flex items-center justify-between p-4 bg-gray-50 rounded-2xl">
                <div>
                  <h4 className="font-black text-gray-800 text-sm mb-1">{n.title}</h4>
                  <p className="text-xs text-gray-400 font-bold">{n.desc}</p>
                </div>
                <div className="relative inline-flex items-center cursor-pointer">
                  <input type="checkbox" defaultChecked={i < 2} className="sr-only peer" />
                  <div className="w-12 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                </div>
              </div>
            ))}
          </div>
        </section>
      );

      const renderBillingTab = () => (
        <section className="bg-white rounded-[40px] p-8 border border-gray-50 shadow-sm space-y-8 animate-in fade-in slide-in-from-bottom-4">
          <h3 className="text-lg font-black text-gray-800 mb-2 flex items-center gap-3">
            <CreditCard className="text-primary w-6 h-6" />
            الاشتراكات والفوترة
          </h3>
          <div className="bg-primary/5 rounded-3xl p-6 border border-primary/10 flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <p className="text-xs font-black text-primary uppercase tracking-widest mb-1">الرصيد الحالي</p>
              <h4 className="text-3xl font-black text-gray-900">{points.toLocaleString()} نقطة</h4>
            </div>
            <button className="bg-primary text-white px-8 py-3 rounded-2xl font-black shadow-lg shadow-primary/30 hover:scale-105 transition-all">
              اشحن الآن
            </button>
          </div>

          <div className="space-y-4">
            <h4 className="font-bold text-gray-800 text-sm">سجل العمليات</h4>
            {billingHistory.map((op, i) => (
              <div key={i} className="flex justify-between items-center p-4 border-b border-gray-50 last:border-0">
                <div>
                  <p className="font-bold text-gray-800 text-sm">{op.type}</p>
                  <p className="text-xs text-gray-400">{op.date} • {op.method}</p>
                </div>
                <span className={`font-black ${op.amount.includes('+') ? 'text-emerald-500' : 'text-rose-500'}`}>
                  {op.amount}
                </span>
              </div>
            ))}
          </div>
        </section>
      );

      const renderHelpTab = () => {
        if (helpSubPage === 'chat') {
          return <SupportChat onClose={() => setHelpSubPage(null)} />;
        }

        const subPagesData = {
          faqs: {
            title: 'الأسئلة الشائعة',
            icon: BookOpen,
            content: (
              <div className="space-y-4">
                {[
                  { q: 'كيف يمكنني شحن النقاط؟', a: 'يمكنك شحن النقاط من خلال صفحة المتجر واختيار الباقة المناسبة، ثم الدفع عبر فودافون كاش أو البطاقة الائتمانية.' },
                  { q: 'هل الاختبارات لها وقت محدد؟', a: 'نعم، كل اختبار له وقت محدد يظهر في تفاصيل الاختبار وقسم "الوقت المتبقي" في لوحة التحكم.' },
                  { q: 'كيف أحصل على الأوسمة؟', a: 'تحصل على الأوسمة عند تحقيق درجات عالية، الالتزام بالدراسة اليومية، أو إنهاء عدد معين من الاختبارات.' },
                  { q: 'هل يمكنني مراجعة إجاباتي بعد الاختبار؟', a: 'بالطبع، بعد الانتهاء من الاختبار ستنتقل لصفحة النتائج حيث يمكنك مراجعة الأسئلة ومعرفة الإجابات الصحيحة.' }
                ].map((item, i) => (
                  <div key={i} className="p-6 bg-gray-50 rounded-3xl border border-gray-100">
                    <h4 className="font-black text-gray-900 mb-2">{item.q}</h4>
                    <p className="text-sm text-gray-600 leading-relaxed font-medium">{item.a}</p>
                  </div>
                ))}
              </div>
            )
          },
          contact: {
            title: 'تواصل معنا',
            icon: Mail,
            content: (
              <div className="space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="p-6 bg-primary/5 rounded-3xl border border-primary/10">
                    <Mail className="text-primary w-6 h-6 mb-4" />
                    <h4 className="font-black text-gray-900 mb-1">البريد الإلكتروني</h4>
                    <p className="text-sm text-gray-500 font-bold">support@tamyoz.edu</p>
                  </div>
                  <div className="p-6 bg-emerald-50 rounded-3xl border border-emerald-100">
                    <Zap className="text-emerald-500 w-6 h-6 mb-4" />
                    <h4 className="font-black text-gray-900 mb-1">واتساب الدعم</h4>
                    <p className="text-sm text-gray-500 font-bold">+20 123 456 7890</p>
                  </div>
                </div>
                <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
                  <div className="space-y-2">
                    <label className="text-xs font-black text-gray-400 uppercase tracking-widest mr-2">موضوع الرسالة</label>
                    <input type="text" placeholder="مثلاً: مشكلة في شحن النقاط" className="w-full bg-gray-50 border border-transparent focus:border-primary/20 focus:bg-white rounded-2xl px-6 py-4 outline-none font-bold transition-all" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-black text-gray-400 uppercase tracking-widest mr-2">نص الرسالة</label>
                    <textarea rows={4} placeholder="اكتب تفاصيل استفسارك هنا..." className="w-full bg-gray-50 border border-transparent focus:border-primary/20 focus:bg-white rounded-2xl px-6 py-4 outline-none font-bold transition-all resize-none" />
                  </div>
                  <button className="w-full bg-primary text-white py-4 rounded-2xl font-black shadow-lg shadow-primary/30 hover:scale-[1.01] active:scale-[0.99] transition-all">
                    إرسال الرسالة
                  </button>
                </form>
              </div>
            )
          },
          privacy: {
            title: 'سياسة الخصوصية',
            icon: ShieldCheck,
            content: (
              <div className="prose prose-sm max-w-none text-gray-600 font-medium leading-relaxed space-y-4">
                <p>نحن في منصة تَميُّز نلتزم بحماية خصوصية بياناتك الشخصية. نجمع المعلومات اللازمة فقط لتوفير أفضل تجربة تعليمية لك.</p>
                <h4 className="text-gray-900 font-black">ما هي البيانات التي نجمعها؟</h4>
                <ul className="list-disc pr-6 space-y-2">
                  <li>البيانات الأساسية: الاسم، البريد الإلكتروني، والصف الدراسي.</li>
                  <li>بيانات الأداء: نتائج الاختبارات، وقت المذاكرة، والأوسمة المكتسبة.</li>
                  <li>بيانات الدفع: يتم التعامل معها عبر بوابات دفع مؤمنة ولا تخزن لدينا بشكل مباشر.</li>
                </ul>
                <p>نحن لا نشارك بياناتك مع أي جهة ثالثة لأغراض تسويقية. يتم استخدام البيانات فقط لتحسين المحتوى التعليمي وتقديم إحصائيات دقيقة لك.</p>
              </div>
            )
          },
          terms: {
            title: 'الشروط والأحكام',
            icon: History,
            content: (
              <div className="prose prose-sm max-w-none text-gray-600 font-medium leading-relaxed space-y-4">
                <p>باستخدامك لمنصة تَميُّز، فإنك توافق على الشروط والأحكام التالية:</p>
                <h4 className="text-gray-900 font-black">قواعد الاستخدام</h4>
                <ul className="list-disc pr-6 space-y-2">
                  <li>يمنع منعاً باتاً مشاركة حسابك الشخصي مع أي شخص آخر.</li>
                  <li>يتم استخدام النقاط لشراء الاختبارات ولا يمكن استرجاع قيمتها نقداً.</li>
                  <li>يحتفظ الموقع بحق تعديل أسعار الاختبارات أو باقات النقاط في أي وقت.</li>
                  <li>يجب الالتزام بالأمانة العلمية أثناء حل الاختبارات لضمان دقة تقارير الأداء.</li>
                </ul>
                <p>في حالة اكتشاف مخالفات للشروط، يحق للإدارة تجميد الحساب بشكل مؤقت أو دائم.</p>
              </div>
            )
          }
        };

        if (helpSubPage && subPagesData[helpSubPage as keyof typeof subPagesData]) {
          const page = subPagesData[helpSubPage as keyof typeof subPagesData];
          return (
            <section className="bg-white rounded-[40px] p-8 border border-gray-50 shadow-sm space-y-8 animate-in fade-in slide-in-from-left-4">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-black text-gray-800 flex items-center gap-3">
                  <page.icon className="text-primary w-6 h-6" />
                  {page.title}
                </h3>
                <button onClick={() => setHelpSubPage(null)} className="p-2 hover:bg-gray-100 rounded-xl transition-all text-gray-400">
                  <ArrowLeft className="w-6 h-6" />
                </button>
              </div>
              {page.content}
            </section>
          );
        }

        return (
          <section className="bg-white rounded-[40px] p-8 border border-gray-50 shadow-sm space-y-8 animate-in fade-in slide-in-from-bottom-4">
            <h3 className="text-lg font-black text-gray-800 mb-2 flex items-center gap-3">
              <HelpCircle className="text-primary w-6 h-6" />
              المساعدة والدعم
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {[
                { id: 'faqs', title: 'الأسئلة الشائعة', desc: 'إجابات على أكثر الأسئلة تكراراً.', icon: BookOpen },
                { id: 'contact', title: 'تواصل معنا', desc: 'متاحون للرد على استفساراتكم.', icon: Mail },
                { id: 'privacy', title: 'سياسة الخصوصية', desc: 'كيف نحمي بياناتك الخاصة.', icon: ShieldCheck },
                { id: 'terms', title: 'الشروط والأحكام', desc: 'قواعد استخدام منصة تميز.', icon: History },
              ].map((h, i) => (
                <button 
                  key={i} 
                  onClick={() => setHelpSubPage(h.id)}
                  className="flex items-center gap-4 p-5 border border-gray-50 rounded-3xl hover:border-primary/20 hover:bg-gray-50 transition-all text-right"
                >
                  <div className="w-12 h-12 bg-primary/5 rounded-2xl flex items-center justify-center">
                    <h.icon className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-black text-gray-800 text-sm mb-1">{h.title}</h4>
                    <p className="text-xs text-gray-400 font-bold">{h.desc}</p>
                  </div>
                </button>
              ))}
            </div>
            <div className="bg-primary p-8 rounded-[32px] text-white text-center">
              <h4 className="text-xl font-black mb-2">تحتاج مساعدة فورية؟</h4>
              <p className="text-white/80 text-sm mb-6 font-medium">فريق الدعم الفني متواجد لمساعدتك في أي وقت خلال الـ 24 ساعة.</p>
              <button 
                onClick={() => setHelpSubPage('chat')}
                className="bg-white text-primary px-10 py-4 rounded-2xl font-black hover:scale-105 transition-all"
              >
                ابدأ محادثة مباشرة
              </button>
            </div>
          </section>
        );
      };

      return (
        <div className="space-y-8 flex-1 max-w-4xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Sidebar Settings Navigation */}
            <div className="md:col-span-1 space-y-2">
              {[
                { id: 'profile', label: 'الملف الشخصي', icon: User },
                { id: 'notifications', label: 'التنبيهات', icon: Bell },
                { id: 'billing', label: 'الاشتراكات والفوترة', icon: CreditCard },
                { id: 'help', label: 'المساعدة والدعم', icon: HelpCircle },
              ].map((s) => (
                <button
                  key={s.id}
                  onClick={() => setActiveSettingsTab(s.id)}
                  className={`w-full flex items-center gap-4 px-6 py-4 rounded-2xl font-bold text-sm transition-all ${
                    activeSettingsTab === s.id ? 'bg-primary text-white shadow-lg shadow-primary/30' : 'bg-white text-gray-500 hover:bg-gray-50'
                  }`}
                >
                  <s.icon className="w-5 h-5" />
                  {s.label}
                </button>
              ))}
            </div>

            {/* Settings Content */}
            <div className="md:col-span-2">
              {activeSettingsTab === 'profile' && renderProfileTab()}
              {activeSettingsTab === 'notifications' && renderNotificationsTab()}
              {activeSettingsTab === 'billing' && renderBillingTab()}
              {activeSettingsTab === 'help' && renderHelpTab()}
            </div>
          </div>
        </div>
      );
    };

    return (
    <div className="flex h-screen w-full bg-bg-main overflow-hidden font-sans relative" dir="rtl">
      {/* Sidebar */}
      <Sidebar 
        navItems={navItems}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        selectedGrade={selectedGrade}
        points={points}
        onPointsClick={() => {
          setActiveTab('الإعدادات');
          setActiveSettingsTab('billing');
          setIsSidebarOpen(false);
        }}
        onLogout={() => {
          setView('landing');
          setSelectedGrade(null);
        }}
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
      />

      {/* Main Content */}
      <main className="flex-1 flex flex-col p-4 md:p-8 overflow-y-auto">
        <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-8 md:mb-10">
          <div className="flex items-center justify-between w-full md:w-auto">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
            >
              <h1 className="text-2xl md:text-3xl font-extrabold text-gray-900 mb-1">
                {activeTab === 'الرئيسية' ? 'مرحباً، أحمد محمد 👋' : activeTab}
              </h1>
              <p className="text-gray-500 text-xs md:text-sm font-medium">
                {activeTab === 'الرئيسية' ? 'جاهز لتحدي جديد اليوم؟ حان وقت التفوق.' : `استعرض محتوى ${activeTab} وابدأ التعلم الآن.`}
              </p>
            </motion.div>

            <button 
              onClick={() => setIsSidebarOpen(true)}
              className="lg:hidden p-3 bg-white rounded-2xl shadow-sm border border-gray-100 text-gray-400 hover:text-primary transition-all"
            >
              <Menu className="w-6 h-6" />
            </button>
          </div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="badge-gradient text-white px-4 md:px-6 py-2.5 md:py-3 rounded-full font-bold shadow-lg shadow-primary/30 flex items-center gap-2 relative self-end md:self-auto"
          >
            <Star className="w-5 h-5 fill-current" />
            <span>{points.toLocaleString()} نقطة</span>
            
            <AnimatePresence>
              {showReward && (
                <motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.8 }}
                  animate={{ opacity: 1, y: -50, scale: 1 }}
                  exit={{ opacity: 0, y: -70 }}
                  className="absolute left-0 right-0 mx-auto w-max bg-emerald-500 text-white px-4 py-2 rounded-2xl shadow-xl flex items-center gap-2 text-xs font-black z-50 overflow-visible"
                >
                  <Sparkles className="w-4 h-4" />
                  +10 مكافأة اليوم! 🎁
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </header>

        {activeTab === 'الرئيسية' ? renderHomeTab() : 
         activeTab === 'لوحة الصدارة' ? <Leaderboard /> :
         activeTab === 'اختباراتي' ? renderMyExams() :
         activeTab === 'بنك الأسئلة' ? renderQuestionBank() :
         activeTab === 'نتائجي' ? renderResults() :
         activeTab === 'المتجر' ? renderStore() :
         activeTab === 'الإعدادات' ? renderSettings() :
         <div className="flex-1 flex items-center justify-center border-4 border-dashed border-gray-100 rounded-[40px]">
           <p className="text-gray-300 font-black text-2xl">هذه الصفحة قيد التطوير حالياً</p>
         </div>
        }
      </main>

      {/* Global Modals */}
      <AnimatePresence>
        {isPurchaseConfirmOpen && <PurchaseConfirmModal />}
        {showPaymentView && <PaymentMethodsView />}
        {isCalculatorOpen && <ScientificCalculator isOpen={isCalculatorOpen} onClose={() => setIsCalculatorOpen(false)} />}
      </AnimatePresence>
    </div>
  );
};

  return (
    <AnimatePresence mode="wait">
      {view === 'landing' && <motion.div key="landing" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>{renderLanding()}</motion.div>}
      {(view === 'login' || view === 'register') && <motion.div key="auth" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>{renderAuth(view)}</motion.div>}
      {view === 'select-grade' && <motion.div key="grade" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>{renderGradeSelection()}</motion.div>}
      {view === 'dashboard' && <motion.div key="dashboard" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>{renderDashboard()}</motion.div>}
      {view === 'exam' && <motion.div key="exam" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>{renderExam()}</motion.div>}
      {view === 'study' && <motion.div key="study" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>{renderStudyView()}</motion.div>}
      {view === 'admin' && <motion.div key="admin" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}><AdminPanel onLogout={() => setView('landing')} /></motion.div>}
      {view === 'admin-login' && <motion.div key="admin-login" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}><AdminLogin onLogin={() => setView('admin')} onBack={() => setView('landing')} /></motion.div>}
      {view === 'splash' && <motion.div key="splash" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>{renderSplash()}</motion.div>}
    </AnimatePresence>
  );
}

function renderSplash() {
  return (
    <div className="fixed inset-0 bg-primary flex flex-col items-center justify-center z-[200] overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div 
          animate={{ 
            scale: [1, 1.2, 1],
            opacity: [0.1, 0.2, 0.1],
            x: [0, 50, 0],
            y: [0, -50, 0]
          }}
          transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
          className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-white rounded-full blur-[120px]" 
        />
        <motion.div 
          animate={{ 
            scale: [1.2, 1, 1.2],
            opacity: [0.1, 0.15, 0.1],
            x: [0, -40, 0],
            y: [0, 60, 0]
          }}
          transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
          className="absolute bottom-[-10%] right-[-10%] w-[60%] h-[60%] bg-emerald-400 rounded-full blur-[100px]" 
        />
      </div>

      <div className="relative flex flex-col items-center">
        {/* Dynamic Logo Animation */}
        <motion.div
          initial={{ scale: 0, rotate: -45, opacity: 0 }}
          animate={{ 
            scale: [0, 1.2, 1],
            rotate: [0, 15, 0],
            opacity: 1
          }}
          transition={{ 
            duration: 1.2,
            ease: "backOut",
            times: [0, 0.7, 1]
          }}
          className="w-32 h-32 bg-white rounded-[40px] shadow-2xl shadow-primary/40 flex items-center justify-center relative mb-10 overflow-hidden group"
        >
          <motion.div 
            animate={{ rotate: 360 }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            className="absolute inset-0 bg-gradient-to-tr from-primary/5 via-transparent to-emerald-400/10"
          />
          <LayoutDashboard className="w-16 h-16 text-primary relative z-10" />
        </motion.div>

        {/* App Name with Staggered Entrance */}
        <div className="flex flex-col items-center gap-2 overflow-hidden py-2" dir="rtl">
          <motion.h1 
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
            className="text-6xl font-black text-white tracking-widest"
            style={{ textShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
          >
            تَميُّز
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1.2 }}
            className="text-white/60 font-black text-xs uppercase tracking-[0.4em] mt-4"
          >
            خطوتك الأولى نحو القمة
          </motion.p>
        </div>

        {/* Progress Indicator */}
        <div className="mt-16 w-48 h-1.5 bg-white/20 rounded-full overflow-hidden relative">
          <motion.div 
            initial={{ width: 0 }}
            animate={{ width: "100%" }}
            transition={{ duration: 2.2, delay: 0.4, ease: "easeInOut" }}
            className="h-full bg-white shadow-[0_0_15px_rgba(255,255,255,0.8)]"
          />
        </div>
      </div>
    </div>
  );
}

function ScientificCalculator({ isOpen, onClose }: { isOpen: boolean, onClose: () => void }) {
  const [display, setDisplay] = useState('0');
  const [expression, setExpression] = useState('');

  const buttons = [
    { label: 'C', action: () => { setDisplay('0'); setExpression(''); }, variant: 'text-rose-500' },
    { label: '(', action: () => setExpression(p => p + '(') },
    { label: ')', action: () => setExpression(p => p + ')') },
    { label: 'DEL', action: () => setExpression(p => p.slice(0, -1)), variant: 'text-rose-500' },
    { label: 'sin', action: () => setExpression(p => p + 'sin(') },
    { label: 'cos', action: () => setExpression(p => p + 'cos(') },
    { label: 'tan', action: () => setExpression(p => p + 'tan(') },
    { label: '/', action: () => setExpression(p => p + '/'), variant: 'text-primary font-bold' },
    { label: '7', action: () => setExpression(p => p + '7') },
    { label: '8', action: () => setExpression(p => p + '8') },
    { label: '9', action: () => setExpression(p => p + '9') },
    { label: '×', action: () => setExpression(p => p + '*'), variant: 'text-primary font-bold' },
    { label: '4', action: () => setExpression(p => p + '4') },
    { label: '5', action: () => setExpression(p => p + '5') },
    { label: '6', action: () => setExpression(p => p + '6') },
    { label: '-', action: () => setExpression(p => p + '-'), variant: 'text-primary font-bold' },
    { label: '1', action: () => setExpression(p => p + '1') },
    { label: '2', action: () => setExpression(p => p + '2') },
    { label: '3', action: () => setExpression(p => p + '3') },
    { label: '+', action: () => setExpression(p => p + '+'), variant: 'text-primary font-bold' },
    { label: '0', action: () => setExpression(p => p + '0') },
    { label: '.', action: () => setExpression(p => p + '.') },
    { label: 'EXP', action: () => setExpression(p => p + '**') },
    { label: '=', action: () => {
      try {
        let e = expression.replace(/sin\(/g, 'Math.sin(').replace(/cos\(/g, 'Math.cos(').replace(/tan\(/g, 'Math.tan(');
        const res = eval(e);
        setDisplay(res === undefined ? '0' : (Number.isInteger(res) ? res.toString() : res.toFixed(4)));
        setExpression(res === undefined ? '' : res.toString());
      } catch { setDisplay('Error'); }
    }, variant: 'bg-primary text-white col-span-2 rounded-2xl shadow-lg shadow-primary/20' }
  ];

  return (
    <>
      <motion.div 
        initial={{ opacity: 0 }} 
        animate={{ opacity: 1 }} 
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 bg-gray-900/60 backdrop-blur-md z-[100]"
      />
      <motion.div 
        initial={{ opacity: 0, scale: 0.9, y: 50, x: '-50%' }}
        animate={{ opacity: 1, scale: 1, y: 0, x: '-50%' }}
        exit={{ opacity: 0, scale: 0.9, y: 50, x: '-50%' }}
        className="fixed top-1/2 left-1/2 -translate-y-1/2 w-[90%] max-w-sm bg-white rounded-[40px] shadow-2xl z-[101] overflow-hidden p-8"
        dir="ltr"
      >
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-primary/10 rounded-xl flex items-center justify-center">
              <Calculator className="w-5 h-5 text-primary" />
            </div>
            <span className="font-black text-[10px] uppercase tracking-widest text-gray-400">Scientific Calculator</span>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-xl transition-colors"><X className="w-5 h-5 text-gray-400" /></button>
        </div>

        <div className="bg-gray-50 rounded-3xl p-6 mb-6 text-right shadow-inner border border-gray-100">
          <div className="text-[10px] font-bold text-gray-400 mb-1 h-4 overflow-hidden tracking-tighter">{expression || '0'}</div>
          <div className="text-3xl font-black text-gray-900 truncate font-mono">{display}</div>
        </div>

        <div className="grid grid-cols-4 gap-3">
          {buttons.map((btn, i) => (
            <button
              key={i}
              onClick={btn.action}
              className={`p-4 font-black rounded-xl text-xs transition-all active:scale-95 shadow-sm 
                ${btn.variant?.includes('bg-primary') ? btn.variant : 'bg-white hover:bg-gray-100 border border-gray-50 text-gray-700 ' + (btn.variant || '')}`}
            >
              {btn.label}
            </button>
          ))}
        </div>
      </motion.div>
    </>
  );
}

function SupportChat({ onClose }: { onClose: () => void }) {
  const [messages, setMessages] = useState<{ role: 'user' | 'bot'; text: string }[]>([
    { role: 'bot', text: 'مرحباً بك! أنا مساعد منصة تَميُّز الذكي. كيف يمكنني مساعدتك اليوم بخصوص نظام النقاط أو الاختبارات؟' }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  const handleSend = async () => {
    if (!input.trim() || isTyping) return;

    const userMessage = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMessage }]);
    setIsTyping(true);

    try {
      const apiKey = process.env.GEMINI_API_KEY;
      if (!apiKey) {
        setMessages(prev => [...prev, { role: 'bot', text: 'عذراً، يبدو أن مفتاح البرمجة (API Key) غير مهيأ حالياً. يرجى التواصل مع الإدارة.' }]);
        setIsTyping(false);
        return;
      }

      const ai = new GoogleGenAI({ apiKey });
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: userMessage,
        config: {
          systemInstruction: `أنت مساعد ذكي لمنصة "تَميُّز" التعليمية. المنصة مخصصة لطلاب الثانوية العامة في مصر.
          معلومات هامة عن المنصة للإجابة على الأسئلة:
          - المنصة تعتمد على "نقاط" يشتريها الطلاب لشراء الاختبارات.
          - هناك 4 باقات نقاط: أساسية (500 نقطة بـ 25 جنيه)، متفوقين (1200 نقطة بـ 50 جنيه)، ذهبية (3000 بـ 110)، ونخبة (7000 بـ 240).
          - المواد المتاحة: اللغة العربية، الفيزياء، الكيمياء، الرياضيات، الأحياء.
          - يمكن شحن النقاط عبر فودافون كاش أو البطاقة الائتمانية.
          - يوجد بنك أسئلة يحتوي على آلاف الأسئلة المصنفة حسب الصعوبة.
          - الطلاب يحصلون على أوسمة (badges) تشجيعية عند التميز.
          أجب بلغة عربية ودودة ومشجعة وبسيطة. إذا لم تكن تعرف الإجابة على سؤال تقني معقد، اطلب منهم التواصل عبر واتساب الدعم المذكور في الإعدادات.`,
          temperature: 0.7,
        }
      });

      setMessages(prev => [...prev, { role: 'bot', text: response.text || 'عذراً، لم أستطع فهم ذلك. هل يمكنك إعادة صياغة سؤالك؟' }]);
    } catch (error) {
      console.error('Chat error:', error);
      setMessages(prev => [...prev, { role: 'bot', text: 'عذراً، أواجه مشكلة في الاتصال حالياً. يمكنك تجربة التواصل معنا عبر البريد الإلكتروني.' }]);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <div className="flex flex-col h-[600px] bg-white rounded-[40px] border border-gray-100 shadow-2xl overflow-hidden animate-in zoom-in-95 duration-200">
      <div className="bg-primary p-6 text-white flex justify-between items-center">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center">
            <MessageSquare className="w-6 h-6" />
          </div>
          <div>
            <h3 className="font-black text-lg leading-none mb-1">المساعد الذكي</h3>
            <span className="text-[10px] bg-white/20 px-2 py-0.5 rounded-full font-bold">نشط الآن</span>
          </div>
        </div>
        <button onClick={onClose} className="p-2 hover:bg-white/10 rounded-xl transition-all">
          <X className="w-6 h-6" />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-6 space-y-4">
        {messages.map((m, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, x: m.role === 'user' ? 20 : -20 }}
            animate={{ opacity: 1, x: 0 }}
            className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div className={`max-w-[80%] px-5 py-3 rounded-[24px] text-sm font-medium leading-relaxed ${
              m.role === 'user' ? 'bg-primary text-white rounded-tr-none shadow-lg shadow-primary/20' : 'bg-gray-100 text-gray-800 rounded-tl-none'
            }`}>
              {m.text}
            </div>
          </motion.div>
        ))}
        {isTyping && (
          <div className="flex justify-start">
            <div className="bg-gray-100 px-5 py-3 rounded-[24px] rounded-tl-none flex items-center gap-2">
              <Loader2 className="w-4 h-4 animate-spin text-primary" />
              <span className="text-xs font-bold text-gray-400 italic">يتم الرد...</span>
            </div>
          </div>
        )}
      </div>

      <div className="p-4 bg-gray-50 border-t border-gray-100">
        <div className="flex gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSend()}
            placeholder="اكتب سؤالك هنا..."
            className="flex-1 bg-white border border-gray-200 rounded-2xl px-6 py-4 text-sm font-bold outline-none focus:border-primary/30 transition-all shadow-sm"
          />
          <button
            onClick={handleSend}
            disabled={!input.trim() || isTyping}
            className="bg-primary text-white p-4 rounded-2xl shadow-lg shadow-primary/30 hover:scale-105 active:scale-95 transition-all disabled:opacity-50"
          >
            <Send className="w-6 h-6" />
          </button>
        </div>
      </div>
    </div>
  );
}
