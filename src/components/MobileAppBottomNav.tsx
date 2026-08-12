import React from 'react';
import { useApp } from '../context/AppContext';
import {
  Home,
  Hammer,
  TrendingUp,
  Briefcase,
  ShieldCheck,
} from 'lucide-react';

export const MobileAppBottomNav: React.FC = () => {
  const { activeTab, setActiveTab, t, favorites } = useApp();

  const navTabs = [
    { id: 'home', label: t('tabHome'), icon: Home },
    { id: 'renovation', label: t('tabRenovation'), icon: Hammer },
    { id: 'investment', label: t('tabInvestment'), icon: TrendingUp },
    { id: 'jobs', label: t('tabJobs'), icon: Briefcase },
    { id: 'admin', label: t('tabAdmin'), icon: ShieldCheck },
  ];

  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 max-w-md mx-auto px-3 pb-3 pointer-events-none select-none">
      <div className="pointer-events-auto bg-slate-900/95 backdrop-blur-2xl border border-amber-500/30 shadow-[0_-10px_35px_rgba(0,0,0,0.9)] rounded-3xl p-1.5 flex items-center justify-around gap-1 w-full">
        {navTabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;

          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`relative flex flex-col items-center justify-center py-2 px-2 rounded-2xl transition-all duration-200 flex-1 active:scale-95 ${
                isActive
                  ? 'text-amber-400 font-extrabold'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              {isActive && (
                <div className="absolute inset-0 bg-amber-500/15 rounded-2xl border border-amber-500/30 pointer-events-none" />
              )}

              <div className="relative">
                <Icon
                  className={`w-5 h-5 transition-transform duration-200 ${
                    isActive ? 'scale-110 text-amber-400' : 'text-slate-400'
                  }`}
                />

                {tab.id === 'home' && favorites.length > 0 && (
                  <span className="absolute -top-1.5 -right-2 bg-rose-500 text-white text-[9px] font-black w-3.5 h-3.5 rounded-full flex items-center justify-center border border-slate-900">
                    {favorites.length}
                  </span>
                )}
              </div>

              <span className="text-[10px] font-bold mt-1 tracking-tight truncate">
                {tab.label}
              </span>

              {isActive && (
                <span className="w-1.5 h-1.5 rounded-full bg-amber-400 mt-0.5 shadow-sm shadow-amber-400" />
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
};
