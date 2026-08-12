import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { PropertyType } from '../types';
import { Search, RotateCcw, Filter, MapPin, DollarSign, SlidersHorizontal } from 'lucide-react';

export const FilterBar: React.FC = () => {
  const { t, filterState, setFilterState, resetFilters } = useApp();
  const [expandAdvanced, setExpandAdvanced] = useState(false);

  const categories: (PropertyType | 'الكل')[] = ['الكل', 'بيع', 'إيجار', 'رهن', 'إكساء', 'أراضي'];

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-3xl p-4 sm:p-6 shadow-2xl space-y-4">
      {/* Search Input Bar */}
      <div className="relative flex items-center">
        <Search className="absolute right-4 w-5 h-5 text-amber-400 pointer-events-none" />
        <input
          type="text"
          value={filterState.searchText}
          onChange={(e) =>
            setFilterState((prev) => ({ ...prev, searchText: e.target.value }))
          }
          placeholder={t('searchPlaceholder')}
          className="w-full bg-slate-800 border border-slate-700/80 rounded-2xl py-3.5 pr-12 pl-4 text-sm text-white placeholder-slate-400 focus:outline-none focus:border-amber-500 transition-all shadow-inner"
        />
        {filterState.searchText && (
          <button
            onClick={() =>
              setFilterState((prev) => ({ ...prev, searchText: '' }))
            }
            className="absolute left-4 text-xs bg-slate-700 text-slate-300 hover:text-white px-2 py-1 rounded-md"
          >
            إلغاء
          </button>
        )}
      </div>

      {/* Category Tabs (الكل, بيع, إيجار, رهن, إكساء, أراضي) */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
        {categories.map((cat) => {
          const isActive = filterState.type === cat;
          return (
            <button
              key={cat}
              onClick={() =>
                setFilterState((prev) => ({ ...prev, type: cat }))
              }
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold whitespace-nowrap transition-all ${
                isActive
                  ? 'bg-amber-500 text-slate-950 shadow-md shadow-amber-500/20 scale-105'
                  : 'bg-slate-800 text-slate-300 hover:bg-slate-700 hover:text-white border border-slate-700/50'
              }`}
            >
              {cat === 'الكل' ? t('allProperties') : cat}
            </button>
          );
        })}

        <button
          onClick={() => setExpandAdvanced(!expandAdvanced)}
          className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-colors border ${
            expandAdvanced
              ? 'bg-amber-500/20 border-amber-500/40 text-amber-400'
              : 'bg-slate-800 border-slate-700 text-slate-300 hover:bg-slate-700'
          }`}
        >
          <SlidersHorizontal className="w-3.5 h-3.5" />
          <span>{t('filterResults')}</span>
        </button>
      </div>

      {/* Advanced Filters Expand Panel */}
      {expandAdvanced && (
        <div className="pt-4 border-t border-slate-800 grid grid-cols-1 sm:grid-cols-3 gap-4 animate-fade-in">
          {/* Neighborhood Filter */}
          <div className="space-y-1">
            <label className="text-xs font-bold text-slate-300 flex items-center gap-1">
              <MapPin className="w-3.5 h-3.5 text-amber-400" />
              <span>{t('neighborhoodFilter')}</span>
            </label>
            <input
              type="text"
              value={filterState.neighborhood}
              onChange={(e) =>
                setFilterState((prev) => ({ ...prev, neighborhood: e.target.value }))
              }
              placeholder="مثال: القصور، الحويقة، الثورة..."
              className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-amber-500"
            />
          </div>

          {/* Min Price */}
          <div className="space-y-1">
            <label className="text-xs font-bold text-slate-300 flex items-center gap-1">
              <DollarSign className="w-3.5 h-3.5 text-amber-400" />
              <span>{t('priceFrom')}</span>
            </label>
            <input
              type="number"
              value={filterState.minPrice}
              onChange={(e) =>
                setFilterState((prev) => ({ ...prev, minPrice: e.target.value }))
              }
              placeholder="0"
              className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-amber-500"
            />
          </div>

          {/* Max Price */}
          <div className="space-y-1">
            <label className="text-xs font-bold text-slate-300 flex items-center gap-1">
              <DollarSign className="w-3.5 h-3.5 text-amber-400" />
              <span>{t('priceTo')}</span>
            </label>
            <input
              type="number"
              value={filterState.maxPrice}
              onChange={(e) =>
                setFilterState((prev) => ({ ...prev, maxPrice: e.target.value }))
              }
              placeholder="المبلغ الأقصى..."
              className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-amber-500"
            />
          </div>

          {/* Reset Filters CTA */}
          <div className="sm:col-span-3 flex justify-end">
            <button
              onClick={resetFilters}
              className="flex items-center gap-1.5 text-xs text-slate-400 hover:text-amber-400 py-1 transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>{t('reset')}</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
