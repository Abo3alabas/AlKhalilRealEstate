import React from 'react';
import { useApp } from '../context/AppContext';
import { Building2, Phone, MessageCircle, MapPin, Mail, Globe, Heart } from 'lucide-react';

export const Footer: React.FC = () => {
  const { t, setActiveTab } = useApp();

  return (
    <footer className="bg-slate-950 text-slate-300 border-t border-slate-800/80 mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand Info */}
          <div className="md:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-amber-500 p-0.5 flex items-center justify-center">
                <Building2 className="w-6 h-6 text-slate-950" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-white">{t('appName')}</h3>
                <p className="text-xs text-slate-400">Al Burhan Real Estate Agency</p>
              </div>
            </div>

            <p className="text-xs text-slate-400 leading-relaxed max-w-md font-light">
              مؤسسة البرهان العقارية المعتمدة - خيارك الأول لشراء، بيع، إيجار ورهن العقارات والاستثمار العقاري والإكساء المتكامل في دير الزور.
            </p>

            <div className="flex items-center gap-3 pt-2">
              <a
                href="https://wa.me/963988123456"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-xl bg-slate-900 border border-slate-800 text-emerald-400 hover:bg-emerald-600 hover:text-white transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
              </a>
              <a
                href="tel:+963988123456"
                className="p-2.5 rounded-xl bg-slate-900 border border-slate-800 text-amber-400 hover:bg-amber-500 hover:text-slate-950 transition-colors"
              >
                <Phone className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider">أقسام المؤسسة</h4>
            <ul className="space-y-2 text-xs text-slate-400">
              <li>
                <button onClick={() => setActiveTab('home')} className="hover:text-amber-400 transition-colors">
                  {t('availableProperties')}
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('renovation')} className="hover:text-amber-400 transition-colors">
                  {t('tabRenovation')}
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('investment')} className="hover:text-amber-400 transition-colors">
                  {t('tabInvestment')}
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('jobs')} className="hover:text-amber-400 transition-colors">
                  {t('tabJobs')}
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('mortgage-calc')} className="hover:text-amber-400 transition-colors">
                  {t('tabMortgageCalc')}
                </button>
              </li>
            </ul>
          </div>

          {/* Contact Details */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider">معلومات التواصل</h4>
            <div className="space-y-2.5 text-xs text-slate-400">
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                <span>دير الزور - شارع سينما فؤاد - المجمع العقاري الرئيسي</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-amber-400 shrink-0" />
                <span dir="ltr">+963 988 123 456</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-amber-400 shrink-0" />
                <span>info@alburhan-realestate.com</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 mt-8 border-t border-slate-900 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-4">
          <p>© {new Date().getFullYear()} مؤسسة البرهان العقارية. جميع الحقوق محفوظة.</p>
          <div className="flex items-center gap-1">
            <span>تم التطوير بواسطة</span>
            <span className="text-amber-400 font-bold">Shadi Alissa</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
