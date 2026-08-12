import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { LanguageCode } from '../types';
import {
  Building2,
  Home,
  Hammer,
  TrendingUp,
  Briefcase,
  PlusCircle,
  Calculator,
  Heart,
  Globe,
  DollarSign,
  Menu,
  X,
  PhoneCall,
  ShieldCheck,
} from 'lucide-react';

export const Header: React.FC = () => {
  const {
    language,
    setLanguage,
    currency,
    setCurrency,
    t,
    activeTab,
    setActiveTab,
    favorites,
    isRTL,
  } = useApp();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [langMenuOpen, setLangMenuOpen] = useState(false);

  const languages: { code: LanguageCode; name: string; flag: string }[] = [
    { code: 'ar', name: 'العربية', flag: '🇸🇾' },
    { code: 'en', name: 'English', flag: '🇬🇧' },
    { code: 'de', name: 'Deutsch', flag: '🇩🇪' },
    { code: 'tr', name: 'Türkçe', flag: '🇹🇷' },
    { code: 'bg', name: 'Български', flag: '🇧🇬' },
  ];

  const navItems = [
    { id: 'home', label: t('tabHome'), icon: Home },
    { id: 'renovation', label: t('tabRenovation'), icon: Hammer },
    { id: 'investment', label: t('tabInvestment'), icon: TrendingUp },
    { id: 'jobs', label: t('tabJobs'), icon: Briefcase },
    { id: 'admin', label: t('tabAdmin'), icon: ShieldCheck },
  ];

  return (
    <header className="sticky top-0 z-40 bg-slate-900/95 backdrop-blur-md text-white border-b border-amber-500/20 shadow-xl">
      {/* Top emergency / contact banner */}
      <div className="bg-gradient-to-r from-amber-600 via-amber-700 to-amber-800 text-amber-50 px-4 py-1.5 text-xs font-medium flex items-center justify-between">
        <div className="max-w-7xl mx-auto w-full flex items-center justify-between">
          <div className="flex items-center space-x-3 space-x-reverse">
            <span className="flex items-center gap-1.5 font-semibold">
              <Building2 className="w-3.5 h-3.5 text-amber-200" />
              {t('appName')}
            </span>
            <span className="hidden sm:inline text-amber-200/60">•</span>
            <span className="hidden sm:inline text-amber-100">{t('tagline')}</span>
          </div>

          <div className="flex items-center gap-4">
            <a
              href="tel:+963988123456"
              className="flex items-center gap-1 hover:text-white transition-colors"
            >
              <PhoneCall className="w-3 h-3" />
              <span>+963 988 123 456</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        {/* Brand Logo & Name */}
        <div
          className="flex items-center gap-3 cursor-pointer group"
          onClick={() => setActiveTab('home')}
        >
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-amber-400 to-amber-600 p-0.5 shadow-lg shadow-amber-500/20 group-hover:scale-105 transition-transform duration-300">
            <div className="w-full h-full bg-slate-900 rounded-[10px] flex items-center justify-center">
              <Building2 className="w-6 h-6 text-amber-400" />
            </div>
          </div>
          <div>
            <h1 className="text-xl font-bold tracking-tight text-white group-hover:text-amber-400 transition-colors">
              {t('appNameShort')}
            </h1>
            <p className="text-xs text-slate-400 font-light">Al Burhan Real Estate - Deir ez-Zor</p>
          </div>
        </div>

        {/* Desktop Navigation Tabs */}
        <nav className="hidden lg:flex items-center gap-1 bg-slate-800/80 p-1.5 rounded-2xl border border-slate-700/50">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id as any)}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200 ${
                  isActive
                    ? 'bg-amber-500 text-slate-950 font-semibold shadow-md shadow-amber-500/20'
                    : 'text-slate-300 hover:text-white hover:bg-slate-700/50'
                }`}
              >
                <Icon className={`w-4 h-4 ${isActive ? 'text-slate-950' : 'text-amber-400'}`} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Action Controls & Preferences */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Currency Toggle */}
          <button
            onClick={() => setCurrency(currency === 'USD' ? 'SYP' : 'USD')}
            className="flex items-center gap-1 bg-slate-800 hover:bg-slate-700 border border-slate-700 text-amber-400 px-3 py-2 rounded-xl text-xs font-bold transition-all"
            title="تغيير العملة"
          >
            <DollarSign className="w-3.5 h-3.5" />
            <span>{currency}</span>
          </button>

          {/* Language Picker Dropdown */}
          <div className="relative">
            <button
              onClick={() => setLangMenuOpen(!langMenuOpen)}
              className="flex items-center gap-1.5 bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-200 px-3 py-2 rounded-xl text-xs font-medium transition-all"
            >
              <Globe className="w-3.5 h-3.5 text-amber-400" />
              <span className="uppercase">{language}</span>
            </button>

            {langMenuOpen && (
              <div
                className={`absolute top-full mt-2 ${
                  isRTL ? 'left-0' : 'right-0'
                } w-44 bg-slate-900 border border-slate-700 rounded-xl shadow-2xl p-1 z-50`}
              >
                {languages.map((lang) => (
                  <button
                    key={lang.code}
                    onClick={() => {
                      setLanguage(lang.code);
                      setLangMenuOpen(false);
                    }}
                    className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-xs font-medium transition-colors ${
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

          {/* Favorites Counter Indicator */}
          <button
            onClick={() => setActiveTab('home')}
            className="relative p-2 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-300 transition-colors"
            title={t('favorites')}
          >
            <Heart className="w-5 h-5 text-rose-500 fill-rose-500/20" />
            {favorites.length > 0 && (
              <span className="absolute -top-1.5 -right-1.5 bg-rose-500 text-white text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center border-2 border-slate-900">
                {favorites.length}
              </span>
            )}
          </button>

          {/* Mobile Menu Toggle Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 rounded-xl bg-slate-800 text-slate-200 hover:bg-slate-700 border border-slate-700"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-slate-900 border-b border-slate-800 px-4 pt-2 pb-6 space-y-2">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => {
                  setActiveTab(item.id as any);
                  setMobileMenuOpen(false);
                }}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-amber-500 text-slate-950 font-bold'
                    : 'text-slate-300 hover:bg-slate-800'
                }`}
              >
                <Icon className={`w-5 h-5 ${isActive ? 'text-slate-950' : 'text-amber-400'}`} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>
      )}
    </header>
  );
};
