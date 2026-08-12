import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Calculator, DollarSign, Calendar, Percent, Building2, CheckCircle2 } from 'lucide-react';

export const MortgageCalculator: React.FC = () => {
  const { t, formatPrice } = useApp();

  const [price, setPrice] = useState<number>(100000);
  const [downPaymentPercent, setDownPaymentPercent] = useState<number>(30);
  const [termYears, setTermYears] = useState<number>(10);
  const [interestRate, setInterestRate] = useState<number>(6.5);

  const downPaymentAmount = (price * downPaymentPercent) / 100;
  const loanPrincipal = price - downPaymentAmount;

  const monthlyInterestRate = interestRate / 100 / 12;
  const numberOfPayments = termYears * 12;

  let monthlyPaymentUSD = 0;
  if (monthlyInterestRate > 0) {
    monthlyPaymentUSD =
      (loanPrincipal *
        (monthlyInterestRate * Math.pow(1 + monthlyInterestRate, numberOfPayments))) /
      (Math.pow(1 + monthlyInterestRate, numberOfPayments) - 1);
  } else {
    monthlyPaymentUSD = loanPrincipal / numberOfPayments;
  }

  const totalPaymentsUSD = monthlyPaymentUSD * numberOfPayments;
  const totalInterestUSD = totalPaymentsUSD - loanPrincipal;

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 space-y-8 animate-fade-in">
      <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-2xl space-y-6">
        <div className="flex items-center gap-3 border-b border-slate-800 pb-4">
          <div className="p-3 bg-amber-500/20 text-amber-400 rounded-2xl border border-amber-500/30">
            <Calculator className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-white">{t('mortgageCalcTitle')}</h2>
            <p className="text-xs text-slate-400">حاسبة تمويل الرهن والأقساط الشهرية لتقدير القسط والدفعات الدورية</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Inputs Column */}
          <div className="space-y-5">
            {/* Property Price */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-300 flex justify-between">
                <span>{t('propertyPrice')} ($):</span>
                <span className="text-amber-400 font-bold">{formatPrice(price, 'USD')}</span>
              </label>
              <input
                type="number"
                value={price}
                onChange={(e) => setPrice(Number(e.target.value) || 0)}
                className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-amber-500"
              />
            </div>

            {/* Down Payment % */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-300 flex justify-between">
                <span>{t('downPayment')} ({downPaymentPercent}%):</span>
                <span className="text-amber-400 font-bold">{formatPrice(downPaymentAmount, 'USD')}</span>
              </label>
              <input
                type="range"
                min={10}
                max={70}
                step={5}
                value={downPaymentPercent}
                onChange={(e) => setDownPaymentPercent(Number(e.target.value))}
                className="w-full accent-amber-500 bg-slate-800 rounded-lg cursor-pointer h-2"
              />
            </div>

            {/* Loan Term Years */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-300 flex justify-between">
                <span>{t('loanTerm')}:</span>
                <span className="text-amber-400 font-bold">{termYears} سنوات</span>
              </label>
              <input
                type="range"
                min={1}
                max={30}
                step={1}
                value={termYears}
                onChange={(e) => setTermYears(Number(e.target.value))}
                className="w-full accent-amber-500 bg-slate-800 rounded-lg cursor-pointer h-2"
              />
            </div>

            {/* Interest Rate % */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-300 flex justify-between">
                <span>{t('interestRate')}:</span>
                <span className="text-amber-400 font-bold">{interestRate}%</span>
              </label>
              <input
                type="number"
                step="0.1"
                value={interestRate}
                onChange={(e) => setInterestRate(Number(e.target.value) || 0)}
                className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-amber-500"
              />
            </div>
          </div>

          {/* Results Summary Column */}
          <div className="bg-slate-950 border border-slate-800 rounded-3xl p-6 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block">
                {t('monthlyPayment')}
              </span>

              <div className="text-3xl font-black text-amber-400">
                {formatPrice(monthlyPaymentUSD, 'USD')} / شهرياً
              </div>

              <div className="pt-4 border-t border-slate-800 space-y-2 text-xs">
                <div className="flex justify-between text-slate-300">
                  <span>المبلغ الممول (قيمة القرض):</span>
                  <span className="font-bold text-white">{formatPrice(loanPrincipal, 'USD')}</span>
                </div>

                <div className="flex justify-between text-slate-300">
                  <span>{t('totalInterest')}</span>
                  <span className="font-bold text-rose-400">{formatPrice(totalInterestUSD, 'USD')}</span>
                </div>

                <div className="flex justify-between text-slate-300 pt-2 border-t border-slate-800 font-bold">
                  <span>إجمالي ما سيتم دفعه:</span>
                  <span className="text-amber-400">{formatPrice(totalPaymentsUSD, 'USD')}</span>
                </div>
              </div>
            </div>

            <a
              href={`https://wa.me/963988123456?text=${encodeURIComponent(
                `مرحباً قسم التمويل العقاري، استفسار عن تمويل بقيمة ${price} $ على فترة ${termYears} سنوات`
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold py-3.5 rounded-2xl text-center text-sm shadow-xl transition-all"
            >
              طلب استشارة تمويل من البرهان (دير الزور)
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
