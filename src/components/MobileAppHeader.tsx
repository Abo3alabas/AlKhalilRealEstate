import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { LanguageCode } from '../types';
import {
  Building2,
  Globe,
  RefreshCw,
  MessageCircle,
  Wifi,
  Battery,
  Download,
  Smartphone,
} from 'lucide-react';
import { AndroidInstallModal } from './AndroidInstallModal';

export const MobileAppHeader: React.FC = () => {
  const {
    language,
    setLanguage,
    currency,
    setCurrency,
    t,
    setActiveTab,
    isFirebaseLoading,
    refreshFirebaseData,
    isRTL,
  } = useApp();

  const [langMenuOpen, setLangMenuOpen] = useState(false);
  const [showInstallModal, setShowInstallModal] = useState(false);
  const [currentTime, setCurrentTime] = useState('');

  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      setCurrentTime(
        now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: false })
      );
    };
    updateClock();
    const timer = setInterval(updateClock, 10000);
    return () => clearInterval(timer);
  }, []);

  const languages: { code: LanguageCode; name: string; flag: string }[] = [
    { code: 'ar', name: 'العربية', flag: '🇸🇾' },
    { code: 'en', name: 'English', flag: '🇬🇧' },
    { code: 'de', name: 'Deutsch', flag: '🇩🇪' },
    { code: 'tr', name: 'Türkçe', flag: '🇹🇷' },
    { code: 'bg', name: 'Български', flag: '🇧🇬' },
  ];

  return (
    <>
      <div className="sticky top-0 z-30 bg-slate-950/95 backdrop-blur-xl border-b border-slate-800/80 shadow-md select-none shrink-0">
        {/* Material 3 Top App Bar */}
        <div className="px-4 py-2.5 flex items-center justify-between gap-2">
          {/* Brand App Logo & Title */}
          <div
            onClick={() => setActiveTab('home')}
            className="flex items-center gap-2.5 cursor-pointer active:scale-95 transition-transform"
          >
            <div className="w-9 h-9 rounded-2xl bg-gradient-to-br from-amber-400 to-amber-600 p-0.5 shadow-md shadow-amber-500/20">
              <div className="w-full h-full bg-slate-950 rounded-[13px] flex items-center justify-center">
                <Building2 className="w-4.5 h-4.5 text-amber-400" />
              </div>
            </div>

            <div>
              <h1 className="text-xs font-black text-white leading-tight tracking-tight">
                {t('appNameShort')}
              </h1>
            </div>
          </div>

          {/* Android Controls */}
          <div className="flex items-center gap-1.5">
            {/* Currency Toggle Pill */}
            <button
              onClick={() => setCurrency(currency === 'USD' ? 'SYP' : 'USD')}
              className="bg-slate-900 active:bg-slate-800 border border-slate-700/80 text-amber-400 px-2 py-1 rounded-xl text-[10px] font-black shadow-sm"
            >
              {currency}
            </button>

            {/* Language Picker */}
            <div className="relative">
              <button
                onClick={() => setLangMenuOpen(!langMenuOpen)}
                className="flex items-center gap-1 bg-slate-900 active:bg-slate-800 border border-slate-700/80 text-slate-200 px-2 py-1 rounded-xl text-[10px] font-bold shadow-sm"
              >
                <Globe className="w-3 h-3 text-amber-400" />
                <span className="uppercase">{language}</span>
              </button>

              {langMenuOpen && (
                <div
                  className={`absolute top-full mt-2 ${
                    isRTL ? 'left-0' : 'right-0'
                  } w-36 bg-slate-900 border border-slate-700 rounded-2xl shadow-2xl p-1 z-50 animate-slide-up`}
                >
                  {languages.map((lang) => (
                    <button
                      key={lang.code}
                      onClick={() => {
                        setLanguage(lang.code);
                        setLangMenuOpen(false);
                      }}
                      className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-medium ${
                        language === lang.code
                          ? 'bg-amber-500/20 text-amber-400 font-bold'
                          : 'text-slate-300 hover:bg-slate-800'
                      }`}
                    >
                      <span>{lang.name}</span>
                      <span>{lang.flag}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Direct WhatsApp Call */}
            <a
              href="https://wa.me/963988123456"
              target="_blank"
              rel="noopener noreferrer"
              className="p-1.5 rounded-xl bg-emerald-600/20 text-emerald-400 border border-emerald-500/30 active:scale-90 transition-transform"
            >
              <MessageCircle className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </div>

      {showInstallModal && (
        <AndroidInstallModal onClose={() => setShowInstallModal(false)} />
      )}
    </>
  );
};
