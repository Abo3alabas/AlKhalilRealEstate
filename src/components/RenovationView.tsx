import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import {
  Hammer,
  Paintbrush,
  Sparkles,
  Calculator,
  CheckCircle2,
  PhoneCall,
  MessageCircle,
  Building2,
  Ruler,
  ShieldCheck,
  Send,
} from 'lucide-react';

export const RenovationView: React.FC = () => {
  const { t, formatPrice } = useApp();

  // Renovation calculator states
  const [areaSize, setAreaSize] = useState<number>(120);
  const [finishLevel, setFinishLevel] = useState<'deluxe' | 'standard' | 'basic'>('deluxe');

  // Form quotation states
  const [clientName, setClientName] = useState('');
  const [clientPhone, setClientPhone] = useState('');
  const [propertyType, setPropertyType] = useState('شقة سكنية');
  const [notes, setNotes] = useState('');
  const [submitted, setSubmitted] = useState(false);

  // Price per square meter in USD
  const ratesPerM2 = {
    deluxe: 180, // $180 / m²
    standard: 120, // $120 / m²
    basic: 75, // $75 / m²
  };

  const estimatedTotalUSD = areaSize * ratesPerM2[finishLevel];

  const handleQuoteSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setClientName('');
      setClientPhone('');
      setNotes('');
    }, 3000);
  };

  const showcaseProjects = [
    {
      title: 'إكساء شقة سوبر ديلوكس في حي القصور بدير الزور',
      beforeImg: 'https://images.unsplash.com/photo-1581858726788-75bc0f6a952d?auto=format&fit=crop&w=800&q=80',
      afterImg: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80',
      specs: '180 م² • رخام فاخر • إضاءة مخفية ذكية • أنظمة تكييف متطورة',
    },
    {
      title: 'ترميم وتحديث فيلا على كورنيش دير الزور',
      beforeImg: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=800&q=80',
      afterImg: 'https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=800&q=80',
      specs: '400 م² • مسبح • واجهات زجاجية حديثة • إكساء كامل',
    },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 space-y-12 animate-fade-in">
      {/* Hero Banner Section */}
      <div className="relative rounded-3xl overflow-hidden bg-slate-900 border border-slate-800 p-8 sm:p-12 shadow-2xl">
        <div className="absolute inset-0 bg-gradient-to-r from-amber-600/20 via-slate-900/90 to-slate-950 pointer-events-none" />
        
        <div className="relative z-10 max-w-2xl space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-amber-500/20 text-amber-400 border border-amber-500/30 text-xs font-bold">
            <Hammer className="w-4 h-4" />
            <span>{t('renovationTitle')}</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-black text-white leading-tight">
            نحول عقارك من العظم إلى تحفة معمارية فاخرة
          </h1>

          <p className="text-slate-300 text-sm sm:text-base leading-relaxed font-light">
            قسم الإكساء والديكور بمؤسسة البرهان بدير الزور يوفر حلولاً هندسية متكاملة تشمل التصميم الثلاثي الأبعاد (3D)، أعمال السباكة والكهرباء، العزل، أرضيات السيراميك والرخام، وتجهيزات المطبخ والإضاءة مع ضمان شامل لمدة 5 سنوات.
          </p>

          <div className="pt-2 flex flex-wrap items-center gap-4 text-xs font-semibold text-amber-400">
            <span className="flex items-center gap-1.5 bg-slate-800/80 px-3 py-2 rounded-xl border border-slate-700">
              <ShieldCheck className="w-4 h-4" /> ضمان 5 سنوات
            </span>
            <span className="flex items-center gap-1.5 bg-slate-800/80 px-3 py-2 rounded-xl border border-slate-700">
              <Sparkles className="w-4 h-4" /> تسليم مفتاح بجدول زمني محدد
            </span>
          </div>
        </div>
      </div>

      {/* Interactive Renovation Cost Estimator */}
      <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-2xl space-y-6">
        <div className="flex items-center gap-3 border-b border-slate-800 pb-4">
          <div className="p-3 bg-amber-500/20 text-amber-400 rounded-2xl border border-amber-500/30">
            <Calculator className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-white">{t('renovationCalculator')}</h2>
            <p className="text-xs text-slate-400">احسب التكلفة التقديرية لإكساء عقارك حسب المساحة ونوع التشطيب</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Controls */}
          <div className="space-y-5">
            {/* Area Size Slider & Input */}
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs font-bold text-slate-300">
                <span className="flex items-center gap-1">
                  <Ruler className="w-4 h-4 text-amber-400" /> مساحة العقار (م²):
                </span>
                <span className="text-base text-amber-400 font-extrabold">{areaSize} م²</span>
              </div>
              <input
                type="range"
                min={40}
                max={600}
                step={5}
                value={areaSize}
                onChange={(e) => setAreaSize(Number(e.target.value))}
                className="w-full accent-amber-500 bg-slate-800 rounded-lg cursor-pointer h-2"
              />
            </div>

            {/* Finishing Level Selection */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-300 block">
                {t('selectFinishLevel')}
              </label>

              <div className="grid grid-cols-1 gap-2">
                <button
                  type="button"
                  onClick={() => setFinishLevel('deluxe')}
                  className={`p-3.5 rounded-2xl border text-right transition-all flex items-center justify-between ${
                    finishLevel === 'deluxe'
                      ? 'bg-amber-500/20 border-amber-500 text-amber-300 font-bold'
                      : 'bg-slate-800 border-slate-700/80 text-slate-300 hover:bg-slate-700'
                  }`}
                >
                  <div>
                    <span className="text-sm block">{t('finishDeluxe')}</span>
                    <span className="text-[11px] text-slate-400 font-normal">رخام، إنارة مخفية ذكية، مطبخ إيطالي</span>
                  </div>
                  <span className="text-xs font-extrabold text-amber-400">$180 / م²</span>
                </button>

                <button
                  type="button"
                  onClick={() => setFinishLevel('standard')}
                  className={`p-3.5 rounded-2xl border text-right transition-all flex items-center justify-between ${
                    finishLevel === 'standard'
                      ? 'bg-amber-500/20 border-amber-500 text-amber-300 font-bold'
                      : 'bg-slate-800 border-slate-700/80 text-slate-300 hover:bg-slate-700'
                  }`}
                >
                  <div>
                    <span className="text-sm block">{t('finishStandard')}</span>
                    <span className="text-[11px] text-slate-400 font-normal">سيراميك ممتازة، جبسين أملس، أطقم صحية</span>
                  </div>
                  <span className="text-xs font-extrabold text-amber-400">$120 / م²</span>
                </button>

                <button
                  type="button"
                  onClick={() => setFinishLevel('basic')}
                  className={`p-3.5 rounded-2xl border text-right transition-all flex items-center justify-between ${
                    finishLevel === 'basic'
                      ? 'bg-amber-500/20 border-amber-500 text-amber-300 font-bold'
                      : 'bg-slate-800 border-slate-700/80 text-slate-300 hover:bg-slate-700'
                  }`}
                >
                  <div>
                    <span className="text-sm block">{t('finishBasic')}</span>
                    <span className="text-[11px] text-slate-400 font-normal">إكساء اقتصادي أساسي للـتأجير</span>
                  </div>
                  <span className="text-xs font-extrabold text-amber-400">$75 / م²</span>
                </button>
              </div>
            </div>
          </div>

          {/* Result Card Display */}
          <div className="bg-slate-950 border border-slate-800 rounded-3xl p-6 flex flex-col justify-between space-y-6">
            <div className="space-y-3">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block">
                ملخص التقدير المالي
              </span>
              <div className="text-3xl sm:text-4xl font-black text-amber-400">
                {formatPrice(estimatedTotalUSD, 'USD')}
              </div>
              <p className="text-xs text-slate-400 leading-relaxed">
                يشمل التقدير كافة أعمال البناء، التأسيس الكهربائي والصحي، الدهانات، والمواد الأساسية حسب المساحة والنوع المختار.
              </p>
            </div>

            <a
              href={`https://wa.me/963988123456?text=${encodeURIComponent(
                `مرحباً قسم الإكساء بمؤسسة البرهان (دير الزور)، يرغب بالاستفسار عن حاسبة التقدير: مساحة ${areaSize} م² ونوع التشطيب ${finishLevel}`
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-3.5 rounded-2xl text-center text-sm shadow-lg flex items-center justify-center gap-2 transition-all"
            >
              <MessageCircle className="w-5 h-5" />
              <span>طلب معاينة ميدانية وجدول كميات دقيق</span>
            </a>
          </div>
        </div>
      </div>

      {/* Before & After Gallery Showcase */}
      <div className="space-y-6">
        <div>
          <h2 className="text-2xl font-bold text-white">نماذج من أعمالنا السابقة</h2>
          <p className="text-xs text-slate-400">معاينة التغيير الشامل قبل وبعد تسليم المشروع من قبل ورشات البرهان بدير الزور</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {showcaseProjects.map((proj, idx) => (
            <div
              key={idx}
              className="bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden p-5 space-y-4 shadow-xl"
            >
              <h3 className="font-bold text-amber-400 text-base">{proj.title}</h3>
              <p className="text-xs text-slate-400">{proj.specs}</p>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <span className="text-[10px] font-bold text-rose-400 uppercase tracking-wider block">قبل الإكساء</span>
                  <img
                    src={proj.beforeImg}
                    alt="قبل"
                    className="w-full h-36 object-cover rounded-2xl border border-slate-800 grayscale"
                  />
                </div>

                <div className="space-y-1">
                  <span className="text-[10px] font-bold text-emerald-400 uppercase tracking-wider block">بعد الإكساء (النتيجة)</span>
                  <img
                    src={proj.afterImg}
                    alt="بعد"
                    className="w-full h-36 object-cover rounded-2xl border border-amber-500/40"
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Quote Request Consultation Form */}
      <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-2xl space-y-6">
        <div className="flex items-center gap-3 border-b border-slate-800 pb-4">
          <div className="p-3 bg-amber-500/20 text-amber-400 rounded-2xl border border-amber-500/30">
            <Paintbrush className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-white">{t('requestRenovationQuote')}</h2>
            <p className="text-xs text-slate-400">تواصل معنا وسيقوم مهندس الإكساء بزيارة العقار وإجراء دراسة مجانية</p>
          </div>
        </div>

        {submitted ? (
          <div className="p-6 bg-emerald-500/20 border border-emerald-500/40 rounded-2xl text-center space-y-2">
            <CheckCircle2 className="w-8 h-8 text-emerald-400 mx-auto" />
            <h3 className="text-lg font-bold text-white">تم استلام طلب المعاينة بنجاح!</h3>
            <p className="text-xs text-slate-300">سيتواصل معك مهندس الإكساء خلال 24 ساعة لترتيب موعد الزيارة الميدانية.</p>
          </div>
        ) : (
          <form onSubmit={handleQuoteSubmit} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-300">الاسم الكامل *</label>
              <input
                type="text"
                value={clientName}
                onChange={(e) => setClientName(e.target.value)}
                placeholder="اسمك الثلاثي..."
                required
                className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-xs text-white focus:outline-none focus:border-amber-500"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-300">رقم الهاتف / الواتساب *</label>
              <input
                type="text"
                value={clientPhone}
                onChange={(e) => setClientPhone(e.target.value)}
                placeholder="+9639..."
                required
                className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-xs text-white focus:outline-none focus:border-amber-500"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-300">نوع العقار وموقعه</label>
              <input
                type="text"
                value={propertyType}
                onChange={(e) => setPropertyType(e.target.value)}
                placeholder="شقة في حي القصور، فيلا في الحويقة..."
                className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-xs text-white focus:outline-none focus:border-amber-500"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-300">تفاصيل إضافية</label>
              <input
                type="text"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="يرجى كتابة الملاحظات إن وجدت..."
                className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-xs text-white focus:outline-none focus:border-amber-500"
              />
            </div>

            <div className="sm:col-span-2 pt-2">
              <button
                type="submit"
                className="w-full bg-amber-500 hover:bg-amber-400 text-slate-950 font-extrabold py-3.5 rounded-2xl text-sm shadow-xl flex items-center justify-center gap-2 transition-all"
              >
                <Send className="w-4 h-4" />
                <span>إرسال طلب الاستشارة المجانية</span>
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
