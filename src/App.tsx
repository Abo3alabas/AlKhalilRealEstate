import React, { useMemo } from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { MobileAppHeader } from './components/MobileAppHeader';
import { MobileAppBottomNav } from './components/MobileAppBottomNav';
import { FilterBar } from './components/FilterBar';
import { PropertyCard } from './components/PropertyCard';
import { PropertyDetailsModal } from './components/PropertyDetailsModal';
import { AddPropertyModal } from './components/AddPropertyModal';
import { RenovationView } from './components/RenovationView';
import { InvestmentView } from './components/InvestmentView';
import { JobsView } from './components/JobsView';
import { AdminDashboard } from './components/AdminDashboard';
import { MortgageCalculator } from './components/MortgageCalculator';
import { Building2, Sparkles, SearchX, Heart, RefreshCw, Phone, MessageCircle, AlertTriangle } from 'lucide-react';
import { isFirebasePermissionDenied } from './services/firebaseService';

const MainContent: React.FC = () => {
  const {
    t,
    properties,
    favorites,
    selectedProperty,
    setSelectedProperty,
    activeTab,
    filterState,
    isFirebaseLoading,
    refreshFirebaseData,
  } = useApp();

  // Filter properties based on FilterBar criteria
  const filteredProperties = useMemo(() => {
    return properties.filter((prop) => {
      // 1. Type filter
      if (filterState.type !== 'الكل' && prop.type !== filterState.type) {
        return false;
      }

      // 2. Search Text filter
      if (filterState.searchText.trim()) {
        const query = filterState.searchText.toLowerCase().trim();
        const inTitle = prop.title.toLowerCase().includes(query);
        const inNeigh = prop.neighborhood.toLowerCase().includes(query);
        const inDesc = prop.description.toLowerCase().includes(query);
        if (!inTitle && !inNeigh && !inDesc) return false;
      }

      // 3. Neighborhood filter
      if (
        filterState.neighborhood.trim() &&
        !prop.neighborhood
          .toLowerCase()
          .includes(filterState.neighborhood.toLowerCase().trim())
      ) {
        return false;
      }

      // 4. Min Price
      if (filterState.minPrice) {
        const minP = parseFloat(filterState.minPrice);
        if (!isNaN(minP) && prop.price < minP) return false;
      }

      // 5. Max Price
      if (filterState.maxPrice) {
        const maxP = parseFloat(filterState.maxPrice);
        if (!isNaN(maxP) && prop.price > maxP) return false;
      }

      return true;
    });
  }, [properties, filterState]);

  const favoriteProperties = useMemo(() => {
    return properties.filter((p) => favorites.includes(p.id));
  }, [properties, favorites]);

  return (
    <div className="h-screen w-screen bg-slate-950 text-slate-100 flex justify-center items-center font-sans antialiased overflow-hidden selection:bg-amber-500 selection:text-slate-950">
      {/* Android Device Shell Container */}
      <div className="w-full max-w-md h-full sm:h-[96vh] sm:rounded-[36px] bg-slate-950 border-x sm:border border-slate-800/80 shadow-[0_20px_60px_rgba(0,0,0,0.95)] relative flex flex-col overflow-hidden">
        
        {/* Native Mobile App Bar & Status Bar */}
        <MobileAppHeader />

        {/* Scrollable Mobile Main Canvas */}
        <main className="flex-1 overflow-y-auto px-3.5 pt-3 pb-28 no-scrollbar space-y-4">
          {activeTab === 'home' && (
            <div className="space-y-4 animate-fade-in">
              {/* Mobile Banner */}
              <div className="bg-gradient-to-br from-slate-900 via-slate-900 to-slate-950 border border-slate-800/80 rounded-3xl p-4 shadow-xl relative overflow-hidden">
                <div className="absolute -top-10 -left-10 w-36 h-36 bg-amber-500/10 rounded-full blur-2xl pointer-events-none" />

                <div className="relative z-10 space-y-1.5">
                  <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-amber-500/15 text-amber-400 border border-amber-500/20 text-[10px] font-bold">
                    <Sparkles className="w-3 h-3" />
                    <span>شركة البرهان العقارية - دير الزور</span>
                  </div>

                  <h1 className="text-lg font-black text-white leading-tight">
                    تطبيق عقارات البرهان (دير الزور)
                  </h1>

                  <p className="text-slate-300 text-[11px] leading-relaxed font-light">
                    تصفح وتفاعل مباشرة مع شقق، فيلات، استثمارات وإكساء البرهان بدير الزور.
                  </p>
                </div>
              </div>

              {/* Firebase Rules Permission Alert if Permission Denied */}
              {isFirebasePermissionDenied && (
                <div className="bg-amber-500/10 border border-amber-500/30 rounded-2xl p-3.5 text-xs text-amber-200 space-y-2">
                  <div className="flex items-center gap-1.5 font-bold text-amber-400">
                    <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0" />
                    <span>قواعد الأمان تحظر القراءة (Permission Denied)</span>
                  </div>
                  <p className="text-[11px] leading-relaxed text-slate-300">
                    تم الاتصال بالفايربيز بنجاح، لكن قواعد الأمان (Rules) في حسابك تحظر قراءة البيانات حالياً.
                  </p>
                  <div className="bg-slate-900/90 p-2.5 rounded-xl text-[10px] space-y-1 border border-slate-800">
                    <p className="font-bold text-white">خطوات التفعيل في Firebase Console:</p>
                    <p>1. افتح مشروع الفايربيز <strong>al-khalil-real-estate-69db1</strong></p>
                    <p>2. اذهب إلى <strong>Realtime Database</strong> ثم تبويب <strong>Rules (القواعد)</strong></p>
                    <p>3. غير القواعد لتكون:</p>
                    <pre className="bg-slate-950 p-1.5 rounded text-emerald-400 font-mono text-[9px] dir-ltr text-left">
{`{
  "rules": {
    ".read": true,
    ".write": true
  }
}`}
                    </pre>
                    <p>4. اضغط <strong>Publish (نشر)</strong> ثم اضغط زر "تحديث" أعلاه.</p>
                  </div>
                </div>
              )}

              {/* Search & Mobile Filter Component */}
              <FilterBar />

              {/* Saved Favorites Quick List */}
              {favoriteProperties.length > 0 && (
                <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-3 space-y-3">
                  <div className="flex items-center justify-between text-xs font-bold text-rose-400">
                    <span className="flex items-center gap-1">
                      <Heart className="w-3.5 h-3.5 fill-rose-500 text-rose-500" /> المفضلة ({favoriteProperties.length})
                    </span>
                  </div>

                  <div className="space-y-3">
                    {favoriteProperties.map((prop) => (
                      <PropertyCard
                        key={`fav-${prop.id}`}
                        property={prop}
                        onSelect={(p) => setSelectedProperty(p)}
                      />
                    ))}
                  </div>
                </div>
              )}

              {/* Section Header */}
              <div className="flex items-center justify-between pt-1">
                <div>
                  <h2 className="text-sm font-extrabold text-white flex items-center gap-1.5">
                    <Building2 className="w-4 h-4 text-amber-400" />
                    <span>العقارات المتاحة</span>
                  </h2>
                  <p className="text-[10px] text-slate-400">
                    مباشرة من الفايربيز ({filteredProperties.length})
                  </p>
                </div>

                <button
                  onClick={() => refreshFirebaseData()}
                  disabled={isFirebaseLoading}
                  className="flex items-center gap-1 bg-slate-900 border border-slate-800 text-amber-400 px-2 py-1 rounded-xl text-[10px] font-bold"
                >
                  <RefreshCw className={`w-3 h-3 ${isFirebaseLoading ? 'animate-spin' : ''}`} />
                  <span>تحديث</span>
                </button>
              </div>

              {/* Mobile Property Feed */}
              {filteredProperties.length > 0 ? (
                <div className="space-y-4">
                  {filteredProperties.map((property) => (
                    <PropertyCard
                      key={property.id}
                      property={property}
                      onSelect={(p) => setSelectedProperty(p)}
                    />
                  ))}
                </div>
              ) : (
                <div className="bg-slate-900/50 border border-slate-800 rounded-3xl p-8 text-center space-y-3">
                  <SearchX className="w-10 h-10 text-amber-500/40 mx-auto" />
                  <h3 className="text-sm font-bold text-white">{t('noPropertiesFound')}</h3>
                  <p className="text-xs text-slate-400">
                    لم يتم العثور على عقارات. جرب إعادة تعيين البحث.
                  </p>
                </div>
              )}

              {/* App Footer Info */}
              <div className="px-4 py-4 border-t border-slate-900 text-center text-xs text-slate-500 space-y-2 pt-6">
                <p className="font-bold text-slate-400">مؤسسة البرهان العقارية - دير الزور</p>
                <div className="flex items-center justify-center gap-3 text-[11px] text-amber-400 font-medium">
                  <a href="tel:+963988123456" className="flex items-center gap-1">
                    <Phone className="w-3 h-3" />
                    <span dir="ltr">+963 988 123 456</span>
                  </a>
                  <span>•</span>
                  <a href="https://wa.me/963988123456" target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 text-emerald-400">
                    <MessageCircle className="w-3 h-3" />
                    <span>واتساب البرهان</span>
                  </a>
                </div>
                <p className="text-[10px] text-slate-600">Al Burhan Real Estate Deir ez-Zor v2.0</p>
              </div>
            </div>
          )}

          {activeTab === 'renovation' && <RenovationView />}
          {activeTab === 'investment' && <InvestmentView />}
          {activeTab === 'jobs' && <JobsView />}
          {activeTab === 'admin' && <AdminDashboard />}
        </main>

        {/* Floating Bottom Navigation */}
        <MobileAppBottomNav />

        

        {/* Property Details Bottom Sheet */}
        {selectedProperty && (
          <PropertyDetailsModal
            property={selectedProperty}
            onClose={() => setSelectedProperty(null)}
          />
        )}
      </div>
    </div>
  );
};

export default function App() {
  return (
    <AppProvider>
      <MainContent />
    </AppProvider>
  );
}
