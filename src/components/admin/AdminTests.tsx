import React, { useState } from 'react';
import { 
  Plus, 
  Trash2, 
  CheckCircle2, 
  Clock, 
  Layers, 
  GraduationCap, 
  Coins, 
  Eye, 
  Save, 
  AlertCircle,
  HelpCircle,
  Hash,
  ListOrdered,
  Type,
  Minus
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const AdminTests: React.FC = () => {
  const [questions, setQuestions] = useState<any[]>([
    { id: 1, type: 'mcq', text: '', options: ['', '', '', ''], correctAnswer: 0, hint: '', score: 1 }
  ]);
  
  const [testConfig, setTestConfig] = useState({
    title: '',
    grade: 'الصف الثالث الثانوي',
    subject: 'الفيزياء',
    duration: 60,
    price: 0,
    isFree: true,
    canReview: true,
    oneTimeTake: true
  });

  const addQuestion = () => {
    setQuestions([
      ...questions,
      { id: Date.now(), type: 'mcq', text: '', options: ['', '', '', ''], correctAnswer: 0, hint: '', score: 1 }
    ]);
  };

  const removeQuestion = (id: number) => {
    setQuestions(questions.filter(q => q.id !== id));
  };

  const updateQuestion = (id: number, data: any) => {
    setQuestions(questions.map(q => q.id === id ? { ...q, ...data } : q));
  };

  const addOption = (qId: number) => {
    setQuestions(questions.map(q => {
      if (q.id === qId) {
        return { ...q, options: [...q.options, ''] };
      }
      return q;
    }));
  };

  const removeOption = (qId: number, optIdx: number) => {
    setQuestions(questions.map(q => {
      if (q.id === qId) {
        const newOptions = q.options.filter((_: any, i: number) => i !== optIdx);
        return { ...q, options: newOptions, correctAnswer: q.correctAnswer >= newOptions.length ? 0 : q.correctAnswer };
      }
      return q;
    }));
  };

  const updateOption = (qId: number, optIdx: number, text: string) => {
    setQuestions(questions.map(q => {
      if (q.id === qId) {
        const newOptions = [...q.options];
        newOptions[optIdx] = text;
        return { ...q, options: newOptions };
      }
      return q;
    }));
  };

  return (
    <div className="space-y-10 max-w-6xl mx-auto pb-20">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div>
          <h2 className="text-3xl font-black text-slate-900 mb-2 italic">إنشاء اختبار جديد 📝</h2>
          <p className="text-slate-500 font-bold">قم بتعبئة بيانات الاختبار وإضافة الأسئلة بعناية دقيقة.</p>
        </div>
        <div className="flex gap-3">
          <button className="flex items-center gap-2 bg-slate-100 text-slate-600 px-6 py-4 rounded-2xl font-black text-sm hover:bg-slate-200 transition-all border border-slate-200">
            <Eye className="w-5 h-5" />
            معاينة
          </button>
          <button className="flex items-center gap-2 bg-indigo-600 text-white px-8 py-4 rounded-2xl font-black text-sm hover:bg-indigo-700 shadow-xl shadow-indigo-200 transition-all">
            <Save className="w-5 h-5" />
            نشر الاختبار الآن
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* Left: Test Info */}
        <div className="lg:col-span-4 space-y-8">
          <section className="bg-white p-8 rounded-[40px] border border-slate-200 shadow-sm space-y-8">
            <h3 className="text-lg font-black text-slate-800 flex items-center gap-3 pb-6 border-b border-slate-50">
              <Layers className="text-indigo-500 w-6 h-6" />
              إعدادات الاختبار
            </h3>

            <div className="space-y-6">
              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest mr-2">اسم الاختبار</label>
                <input 
                  type="text" 
                  placeholder="مثال: مراجعة الفيزياء الكهربية"
                  className="w-full bg-slate-50 border border-transparent focus:border-indigo-100 focus:bg-white rounded-2xl px-6 py-4 outline-none font-bold transition-all"
                  value={testConfig.title}
                  onChange={e => setTestConfig({...testConfig, title: e.target.value})}
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest mr-2">الصف الدراسي</label>
                  <select 
                    className="w-full bg-slate-50 border border-transparent focus:border-indigo-100 focus:bg-white rounded-2xl px-4 py-4 outline-none font-bold transition-all appearance-none cursor-pointer"
                    value={testConfig.grade}
                    onChange={e => setTestConfig({...testConfig, grade: e.target.value})}
                  >
                    <option>الصف الأول الثانوي</option>
                    <option>الصف الثاني الثانوي</option>
                    <option>الصف الثالث الثانوي</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest mr-2">المادة</label>
                  <select 
                    className="w-full bg-slate-50 border border-transparent focus:border-indigo-100 focus:bg-white rounded-2xl px-4 py-4 outline-none font-bold transition-all appearance-none cursor-pointer"
                    value={testConfig.subject}
                    onChange={e => setTestConfig({...testConfig, subject: e.target.value})}
                  >
                    <option>الفيزياء</option>
                    <option>الرياضيات</option>
                    <option>اللغة العربية</option>
                    <option>الكيمياء</option>
                  </select>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest mr-2">زمن الاختبار (بالدقائق)</label>
                <div className="relative">
                  <Clock className="absolute right-5 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-300" />
                  <input 
                    type="number" 
                    placeholder="60"
                    className="w-full bg-slate-50 border border-transparent focus:border-indigo-100 focus:bg-white rounded-2xl pr-14 pl-6 py-4 outline-none font-bold transition-all"
                    value={testConfig.duration}
                    onChange={e => setTestConfig({...testConfig, duration: parseInt(e.target.value)})}
                  />
                </div>
              </div>

              <div className="pt-4 space-y-4">
                <label className="flex items-center gap-4 p-4 bg-slate-50 rounded-2xl cursor-pointer hover:bg-indigo-50/50 transition-all border-2 border-transparent hover:border-indigo-100">
                  <input 
                    type="checkbox" 
                    checked={testConfig.isFree}
                    onChange={e => setTestConfig({...testConfig, isFree: e.target.checked})}
                    className="w-5 h-5 accent-indigo-600 rounded-lg" 
                  />
                  <div>
                    <h4 className="font-black text-slate-800 text-sm">اختبار مجاني</h4>
                    <p className="text-[10px] text-slate-400 font-bold">متاح لجميع الطلاب بدون نقاط</p>
                  </div>
                </label>

                {!testConfig.isFree && (
                  <motion.div 
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    className="space-y-2"
                  >
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest mr-2">سعر الاختبار (بالنقاط)</label>
                    <div className="relative">
                      <Coins className="absolute right-5 top-1/2 -translate-y-1/2 w-5 h-5 text-amber-500" />
                      <input 
                        type="number" 
                        placeholder="150"
                        className="w-full bg-amber-50/30 border border-amber-100 focus:bg-white rounded-2xl pr-14 pl-6 py-4 outline-none font-bold transition-all"
                        value={testConfig.price}
                        onChange={e => setTestConfig({...testConfig, price: parseInt(e.target.value)})}
                      />
                    </div>
                  </motion.div>
                )}

                <label className="flex items-center gap-4 p-4 bg-slate-50 rounded-2xl cursor-pointer hover:bg-slate-100 transition-all">
                  <input 
                    type="checkbox" 
                    checked={testConfig.canReview}
                    onChange={e => setTestConfig({...testConfig, canReview: e.target.checked})}
                    className="w-5 h-5 accent-indigo-600 rounded-lg" 
                  />
                  <div>
                    <h4 className="font-black text-slate-800 text-sm">إتاحة المراجعة</h4>
                    <p className="text-[10px] text-slate-400 font-bold">يستطيع الطالب رؤية إجاعباته بعد التسليم</p>
                  </div>
                </label>

                <label className="flex items-center gap-4 p-4 bg-slate-50 rounded-2xl cursor-pointer hover:bg-slate-100 transition-all">
                  <input 
                    type="checkbox" 
                    checked={testConfig.oneTimeTake}
                    onChange={e => setTestConfig({...testConfig, oneTimeTake: e.target.checked})}
                    className="w-5 h-5 accent-indigo-600 rounded-lg" 
                  />
                  <div>
                    <h4 className="font-black text-slate-800 text-sm">فرصة واحدة فقط</h4>
                    <p className="text-[10px] text-slate-400 font-bold">يغلق الاختبار ولن يفتح لنفس الطالب مجدداً</p>
                  </div>
                </label>
              </div>
            </div>
          </section>

          <div className="bg-indigo-600 text-white rounded-[40px] p-8 shadow-xl shadow-indigo-100 relative overflow-hidden">
             <div className="relative z-10">
               <h4 className="text-xl font-black mb-2 flex items-center gap-2">
                 <AlertCircle className="w-5 h-5" />
                 نصيحة للإدارة
               </h4>
               <p className="text-sm font-medium text-indigo-100 leading-relaxed">
                 تأكد من مراجعة الأسئلة بدقة قبل النشر. الاختبارات المدفوعة تتطلب دقة عالية وإجابات مشروحة لضمان رضا الطالب.
               </p>
             </div>
             <div className="absolute top-0 left-0 w-32 h-32 bg-white/10 rounded-full blur-3xl"></div>
          </div>
        </div>

        {/* Right: Questions Builder */}
        <div className="lg:col-span-8 space-y-8">
          <div className="flex justify-between items-center">
            <h3 className="text-xl font-black text-slate-900 flex items-center gap-3">
              <HelpCircle className="text-indigo-500 w-6 h-6" />
              قائمة الأسئلة ({questions.length})
            </h3>
            <button 
              onClick={addQuestion}
              className="bg-white text-indigo-600 border-2 border-dashed border-indigo-100 px-6 py-3 rounded-2xl font-black text-xs hover:border-indigo-400 transition-all flex items-center gap-2"
            >
              <Plus className="w-4 h-4" />
              إضافة سؤال جديد
            </button>
          </div>

          <div className="space-y-8">
            <AnimatePresence>
              {questions.map((q, idx) => (
                <motion.div 
                  key={q.id}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="bg-white rounded-[40px] border border-slate-200 shadow-sm overflow-hidden group"
                >
                  <div className="bg-slate-50/50 p-6 flex justify-between items-center border-b border-slate-100">
                    <span className="w-10 h-10 bg-indigo-600 text-white rounded-xl flex items-center justify-center font-black text-sm shadow-lg shadow-indigo-100">
                      {idx + 1}
                    </span>
                    <button 
                      onClick={() => removeQuestion(q.id)}
                      className="p-3 text-slate-300 hover:text-rose-500 hover:bg-rose-50 rounded-xl transition-all"
                    >
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </div>

                  <div className="p-8 md:p-10 space-y-8">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                      <div className="md:col-span-2 space-y-4">
                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest mr-2">نص السؤال</label>
                        <textarea 
                          rows={3} 
                          placeholder="اكتب السؤال هنا..." 
                          className="w-full bg-slate-50 border border-transparent focus:border-indigo-100 focus:bg-white rounded-3xl px-8 py-6 outline-none font-bold transition-all resize-none text-lg leading-relaxed italic"
                          value={q.text}
                          onChange={e => updateQuestion(q.id, { text: e.target.value })}
                        />
                      </div>
                      <div className="space-y-6">
                        <div className="space-y-2">
                          <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest mr-2">نوع السؤال</label>
                          <div className="grid grid-cols-2 gap-2">
                            <button 
                              onClick={() => updateQuestion(q.id, { type: 'mcq' })}
                              className={`flex flex-col items-center justify-center p-4 rounded-2xl border-2 transition-all ${q.type === 'mcq' ? 'border-indigo-600 bg-indigo-50 text-indigo-600' : 'border-slate-100 bg-slate-50 text-slate-400 hover:border-slate-200'}`}
                            >
                              <ListOrdered className="w-5 h-5 mb-1" />
                              <span className="text-[10px] font-black">اختياري</span>
                            </button>
                            <button 
                              onClick={() => updateQuestion(q.id, { type: 'essay' })}
                              className={`flex flex-col items-center justify-center p-4 rounded-2xl border-2 transition-all ${q.type === 'essay' ? 'border-primary bg-primary/5 text-primary' : 'border-slate-100 bg-slate-50 text-slate-400 hover:border-slate-200'}`}
                            >
                              <Type className="w-5 h-5 mb-1" />
                              <span className="text-[10px] font-black">مقالي</span>
                            </button>
                          </div>
                        </div>
                        <div className="space-y-2">
                          <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest mr-2">درجة السؤال</label>
                          <div className="relative">
                            <Hash className="absolute right-5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-300" />
                            <input 
                              type="number" 
                              className="w-full bg-slate-50 border border-transparent focus:border-indigo-100 focus:bg-white rounded-2xl pr-12 pl-6 py-4 outline-none font-bold transition-all"
                              value={q.score}
                              onChange={e => updateQuestion(q.id, { score: parseInt(e.target.value) || 0 })}
                              min="0"
                            />
                          </div>
                        </div>
                      </div>
                    </div>

                    {q.type === 'mcq' ? (
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <div className="space-y-4">
                          <div className="flex items-center justify-between">
                            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest mr-2">الخيارات المتاحة ({q.options.length})</label>
                            <button 
                              onClick={() => addOption(q.id)}
                              className="text-xs font-black text-indigo-600 hover:text-indigo-700 flex items-center gap-1"
                            >
                              <Plus className="w-3 h-3" />
                              إضافة خيار
                            </button>
                          </div>
                          <div className="space-y-3">
                            {q.options.map((option: string, optIdx: number) => (
                              <div key={optIdx} className="flex gap-4 items-center group/option">
                                <input 
                                  type="radio" 
                                  name={`correct_${q.id}`} 
                                  className="w-6 h-6 accent-emerald-500 cursor-pointer flex-shrink-0"
                                  checked={q.correctAnswer === optIdx}
                                  onChange={() => updateQuestion(q.id, { correctAnswer: optIdx })}
                                />
                                <div className="flex-1 relative">
                                  <input 
                                    type="text" 
                                    placeholder={`الخيار ${optIdx + 1}`}
                                    className={`w-full bg-slate-50 border border-transparent focus:border-indigo-100 rounded-2xl px-6 py-4 outline-none font-bold transition-all text-sm ${q.correctAnswer === optIdx ? 'bg-emerald-50/50 border-emerald-100' : ''}`}
                                    value={option}
                                    onChange={e => updateOption(q.id, optIdx, e.target.value)}
                                  />
                                  {q.options.length > 2 && (
                                    <button 
                                      onClick={() => removeOption(q.id, optIdx)}
                                      className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300 hover:text-rose-500 opacity-0 group-hover/option:opacity-100 transition-all"
                                    >
                                      <Minus className="w-4 h-4" />
                                    </button>
                                  )}
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>

                        <div className="space-y-6">
                          <div className="space-y-2">
                            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest mr-2">تلميح السؤال (وسيلة مساعدة)</label>
                            <textarea 
                              rows={6} 
                              placeholder="أضف تلميحاً لمساعدة الطالب... (سيتم خصم 5 نقاط عند استخدامه)" 
                              className="w-full bg-slate-50/50 border border-transparent focus:border-indigo-100 focus:bg-white rounded-3xl px-6 py-4 outline-none font-bold text-sm transition-all resize-none leading-relaxed"
                              value={q.hint}
                              onChange={e => updateQuestion(q.id, { hint: e.target.value })}
                            />
                          </div>
                          <div className={`p-6 rounded-3xl border flex items-center gap-4 transition-all ${q.options[q.correctAnswer] ? 'bg-emerald-50 border-emerald-100' : 'bg-amber-50 border-amber-100'}`}>
                            <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${q.options[q.correctAnswer] ? 'bg-emerald-500 text-white' : 'bg-amber-500 text-white'}`}>
                              {q.options[q.correctAnswer] ? <CheckCircle2 className="w-6 h-6" /> : <AlertCircle className="w-6 h-6" />}
                            </div>
                            <div>
                              <p className={`text-sm font-black leading-none mb-1 ${q.options[q.correctAnswer] ? 'text-emerald-900' : 'text-amber-900'}`}>
                                {q.options[q.correctAnswer] ? 'تم تحديد الإجابة' : 'إجابة غير محددة'}
                              </p>
                              <p className={`text-[10px] font-bold ${q.options[q.correctAnswer] ? 'text-emerald-600' : 'text-amber-600'}`}>
                                {q.options[q.correctAnswer] 
                                  ? `الإجابة المختارة: ${q.options[q.correctAnswer]}`
                                  : 'تأكد من اختيار الخيار الصحيح وكتابة النص'}
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>
                    ) : (
                      <div className="bg-indigo-50/30 rounded-[40px] p-8 border border-dashed border-indigo-100">
                        <div className="max-w-xl mx-auto text-center space-y-6">
                          <div className="w-20 h-20 bg-white rounded-[32px] flex items-center justify-center mx-auto shadow-xl shadow-indigo-100 text-primary">
                            <Type className="w-10 h-10" />
                          </div>
                          <div className="space-y-2">
                            <h4 className="text-xl font-black text-indigo-900 uppercase tracking-tighter">السؤال المقالي</h4>
                            <p className="text-sm font-bold text-indigo-400 leading-relaxed italic">
                              "الأسئلة المقالية تُصحح يدوياً من قبل النظام أو المعلم. تأكد من تحديد درجة مناسبة لصعوبة السؤال."
                            </p>
                          </div>
                          <div className="space-y-4">
                            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest mr-2 block text-right">تلميح السؤال (وسيلة مساعدة)</label>
                            <textarea 
                              rows={4} 
                              placeholder="أضف تلميحاً لمساعدة الطالب... (سيتم خصم 5 نقاط عند استخدامه)" 
                              className="w-full bg-white border border-indigo-50 focus:border-indigo-200 rounded-3xl px-8 py-6 outline-none font-bold transition-all resize-none text-sm leading-relaxed"
                              value={q.hint}
                              onChange={e => updateQuestion(q.id, { hint: e.target.value })}
                            />
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>

            <motion.button 
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.99 }}
              onClick={addQuestion}
              className="w-full py-10 rounded-[40px] border-4 border-dashed border-slate-100 text-slate-400 hover:border-indigo-200 hover:text-indigo-400 transition-all flex flex-col items-center justify-center gap-4 group"
            >
              <div className="w-16 h-16 bg-slate-50 rounded-[28px] flex items-center justify-center group-hover:bg-indigo-50 group-hover:scale-110 transition-all">
                <Plus className="w-8 h-8" />
              </div>
              <span className="font-black text-lg">إضافة سؤال آخر للاختبار</span>
              <span className="text-xs font-bold text-slate-300 italic px-20 text-center">كلما زاد عدد الأسئلة والتنوع، زادت الفائدة التعليمية للطالب.</span>
            </motion.button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminTests;
