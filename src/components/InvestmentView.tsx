import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import {
  TrendingUp,
  DollarSign,
  PieChart,
  ShieldCheck,
  Building2,
  Calendar,
  MessageCircle,
  PhoneCall,
  CheckCircle2,
  ArrowUpRight,
} from 'lucide-react';

export const InvestmentView: React.FC = () => {
  const { t, investments, formatPrice } = useApp();
  const [selectedInvModal, setSelectedInvModal] = useState<any | null>(null);

  // Yield simulator state
  const [investCapital, setInvestCapital] = useState<number>(20000);
  const [investDurationYears, setInvestDurationYears] = useState<number>(2);

  // Expected 22% average yield rate
  const annualReturnRate = 0.22;
  const totalReturnUSD = investCapital * Math.pow(1 + annualReturnRate, investDurationYears);
  const totalProfitUSD = totalReturnUSD - investCapital;

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 space-y-12 animate-fade-in">
      {/* Header Banner */}
      <div className="relative rounded-3xl overflow-hidden bg-slate-900 border border-slate-800 p-8 sm:p-12 shadow-2xl">
        <div className="absolute inset-0 bg-gradient-to-r from-amber-600/20 via-slate-900/90 to-slate-950 pointer-events-none" />

        <div className="relative z-10 max-w-2xl space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-amber-500/20 text-amber-400 border border-amber-500/30 text-xs font-bold">
            <TrendingUp className="w-4 h-4" />
            <span>{t('investmentTitle')}</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-black text-white leading-tight">
            استثمر في المشاريع العقارية الأكثر ربحية وأماناً
          </h1>

          <p className="text-slate-300 text-sm sm:text-base leading-relaxed font-light">
            {t('investmentSubtitle')} - نقدم فرص مساهمة وتطوير عقاري مدروسة بعناية، بعقود موثقة وضمانات عينية لحفظ ورعاية رأس مال المستثمرين.
          </p>
        </div>
      </div>

      {/* ROI Yield Simulator */}
      <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-2xl space-y-6">
        <div className="flex items-center gap-3 border-b border-slate-800 pb-4">
          <div className="p-3 bg-amber-500/20 text-amber-400 rounded-2xl border border-amber-500/30">
            <PieChart className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-white">حاسبة محاكاة العائد الاستثماري التقديري</h2>
            <p className="text-xs text-slate-400">احسب الأرباح المتوقعة عند المساهمة في مشاريع التطوير العقاري الخاصة بمؤسسة البرهان بدير الزور</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="space-y-6">
            <div className="space-y-2">
              <div className="flex justify-between text-xs font-bold text-slate-300">
                <span>المبلغ المراد استثماره ($):</span>
                <span className="text-amber-400 font-extrabold text-base">
                  {formatPrice(investCapital, 'USD')}
                </span>
              </div>
              <input
                type="range"
                min={5000}
                max={200000}
                step={2500}
                value={investCapital}
                onChange={(e) => setInvestCapital(Number(e.target.value))}
                className="w-full accent-amber-500 bg-slate-800 rounded-lg cursor-pointer h-2"
              />
            </div>

            <div className="space-y-2">
              <div className="flex justify-between text-xs font-bold text-slate-300">
                <span>مدة الاستثمار (بالسنوات):</span>
                <span className="text-amber-400 font-extrabold text-base">{investDurationYears} سنوات</span>
              </div>
              <input
                type="range"
                min={1}
                max={5}
                step={1}
                value={investDurationYears}
                onChange={(e) => setInvestDurationYears(Number(e.target.value))}
                className="w-full accent-amber-500 bg-slate-800 rounded-lg cursor-pointer h-2"
              />
            </div>
          </div>

          <div className="bg-slate-950 border border-slate-800 rounded-3xl p-6 flex flex-col justify-between space-y-4">
            <div className="space-y-2">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block">
                الربح الصافي المتوقع (بنسبة ~22% سنوياً)
              </span>
              <div className="text-3xl font-black text-emerald-400">
                + {formatPrice(totalProfitUSD, 'USD')}
              </div>
              <div className="pt-2 border-t border-slate-800 flex justify-between text-xs text-slate-300 font-medium">
                <span>إجمالي القيمة النهائية المسترجعة:</span>
                <span className="text-amber-400 font-bold">{formatPrice(totalReturnUSD, 'USD')}</span>
              </div>
            </div>

            <a
              href={`https://wa.me/963988123456?text=${encodeURIComponent(
                `مرحباً قسم الاستثمار العقاري، أرغب بالاستفسار عن فرصة استثمار بمبلغ ${investCapital} دولار لمدة ${investDurationYears} سنوات`
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-3.5 rounded-2xl text-center text-sm shadow-lg flex items-center justify-center gap-2 transition-all"
            >
              <MessageCircle className="w-5 h-5" />
              <span>تواصل مع مستشار الاستثمار لتأكيد الفرصة</span>
            </a>
          </div>
        </div>
      </div>

      {/* Available Investment Opportunities List */}
      <div className="space-y-6">
        <div>
          <h2 className="text-2xl font-bold text-white">الفرص الاستثمارية الحالية المتاحة للمساهمة</h2>
          <p className="text-xs text-slate-400">مشاريع استثمارية حقيقية جاهزة للاكتتاب بعقود قانونية موثقة</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {investments.map((inv) => (
            <div
              key={inv.id}
              className="bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden shadow-xl hover:border-amber-500/40 transition-all flex flex-col justify-between p-6 space-y-5"
            >
              <div className="space-y-3">
                {inv.imageUrl && (
                  <div className="aspect-video w-full rounded-2xl overflow-hidden bg-slate-950 mb-3">
                    <img src={inv.imageUrl} alt={inv.title} className="w-full h-full object-cover" />
                  </div>
                )}

                <div className="flex items-center justify-between">
                  <span className="px-3 py-1 rounded-full bg-amber-500/20 text-amber-400 border border-amber-500/30 text-[11px] font-bold">
                    {inv.category}
                  </span>
                  {inv.duration && (
                    <span className="text-xs text-slate-400 flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5" /> {inv.duration}
                    </span>
                  )}
                </div>

                <h3 className="text-lg font-bold text-white leading-snug">{inv.title}</h3>
                <p className="text-xs text-slate-400 line-clamp-3 leading-relaxed font-light">
                  {inv.description}
                </p>
              </div>

              <div className="space-y-3 pt-3 border-t border-slate-800">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-slate-400">{t('minInvestment')}</span>
                  <span className="font-extrabold text-amber-400">{formatPrice(inv.minAmount, 'USD')}</span>
                </div>

                <div className="flex items-center justify-between text-xs">
                  <span className="text-slate-400">{t('expectedReturn')}</span>
                  <span className="font-extrabold text-emerald-400">{inv.expectedReturn}</span>
                </div>

                <a
                  href={`https://wa.me/963988123456?text=${encodeURIComponent(
                    `مرحباً مؤسسة البرهان، أرغب بالاستفسار والحصول على الملف الاستثماري لمشروع في دير الزور: ${inv.title}`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full bg-slate-800 hover:bg-amber-500 hover:text-slate-950 text-amber-400 font-bold py-3 rounded-xl text-xs flex items-center justify-center gap-2 transition-all border border-amber-500/30"
                >
                  <ArrowUpRight className="w-4 h-4" />
                  <span>طلب ملف الكراس الاستثماري</span>
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
