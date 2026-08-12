import React, { useState } from 'react';
import { Property } from '../types';
import { useApp } from '../context/AppContext';
import {
  X,
  MapPin,
  Bed,
  Bath,
  Maximize2,
  Building,
  Phone,
  MessageCircle,
  Share2,
  Heart,
  CheckCircle2,
  Calendar,
  Layers,
  Car,
  ShieldCheck,
  Waves,
  Building2,
  Copy,
  Check,
} from 'lucide-react';

interface PropertyDetailsModalProps {
  property: Property;
  onClose: () => void;
}

export const PropertyDetailsModal: React.FC<PropertyDetailsModalProps> = ({
  property,
  onClose,
}) => {
  const { t, formatPrice, favorites, toggleFavorite } = useApp();

  const DEFAULT_FALLBACK_IMAGE = 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80';
  const imageUrls = Array.isArray(property?.imageUrls) && property.imageUrls.length > 0
    ? property.imageUrls
    : Array.isArray((property as any)?.images) && (property as any).images.length > 0
    ? (property as any).images
    : [DEFAULT_FALLBACK_IMAGE];

  const [selectedImg, setSelectedImg] = useState(imageUrls[0] || DEFAULT_FALLBACK_IMAGE);
  const [copied, setCopied] = useState(false);

  const isFav = Array.isArray(favorites) && favorites.includes(property?.id);

  const handleCopyShare = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-slate-950/80 backdrop-blur-md animate-fade-in select-none">
      {/* Android Bottom Sheet Container */}
      <div className="relative w-full max-w-md bg-slate-900 border-t sm:border border-slate-800 rounded-t-[32px] sm:rounded-3xl shadow-2xl overflow-hidden max-h-[92vh] flex flex-col animate-slide-up">
        {/* Material Design Handle Bar for BottomSheet */}
        <div className="w-full pt-3 pb-1 flex justify-center bg-slate-900 cursor-pointer" onClick={onClose}>
          <div className="w-12 h-1.5 rounded-full bg-slate-700/80" />
        </div>

        {/* Modal Header */}
        <div className="flex items-center justify-between px-5 py-3 border-b border-slate-800 bg-slate-900/90 sticky top-0 z-10 backdrop-blur-md">
          <div className="flex items-center gap-2">
            <span className="px-3 py-0.5 bg-amber-500/20 text-amber-400 border border-amber-500/30 rounded-full text-xs font-bold">
              {property?.type || 'بيع'}
            </span>
            <span className="text-xs text-slate-400">{t('propertyDetails')}</span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => property?.id && toggleFavorite(property.id)}
              className="p-2 rounded-xl bg-slate-800 active:bg-slate-700 text-slate-300 transition-colors"
            >
              <Heart
                className={`w-4.5 h-4.5 ${
                  isFav ? 'text-rose-500 fill-rose-500' : 'text-slate-400'
                }`}
              />
            </button>

            <button
              onClick={handleCopyShare}
              className="p-2 rounded-xl bg-slate-800 active:bg-slate-700 text-slate-300 transition-colors"
              title={t('shareProperty')}
            >
              {copied ? <Check className="w-4.5 h-4.5 text-emerald-400" /> : <Share2 className="w-4.5 h-4.5" />}
            </button>

            <button
              onClick={onClose}
              className="p-2 rounded-xl bg-slate-800 active:bg-rose-500/20 active:text-rose-400 text-slate-400 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Modal Scrollable Content */}
        <div className="p-6 overflow-y-auto space-y-6 flex-1">
          {/* Main Large Image & Gallery Thumbnails */}
          <div className="space-y-3">
            <div className="relative aspect-[16/9] w-full rounded-2xl overflow-hidden bg-slate-950 border border-slate-800">
              <img
                src={selectedImg || imageUrls[0] || DEFAULT_FALLBACK_IMAGE}
                alt={property?.title || ''}
                className="w-full h-full object-cover"
              />
              <div className="absolute bottom-4 left-4 bg-slate-950/80 backdrop-blur-md px-4 py-2 rounded-2xl border border-amber-500/30">
                <span className="text-2xl font-black text-amber-400">
                  {formatPrice(property?.price || 0, property?.currency || 'USD')}
                </span>
              </div>
            </div>

            {/* Thumbnail Row */}
            {imageUrls.length > 1 && (
              <div className="flex items-center gap-2 overflow-x-auto pb-1">
                {imageUrls.map((url, idx) => (
                  <button
                    key={idx}
                    onClick={() => setSelectedImg(url)}
                    className={`relative w-20 h-16 rounded-xl overflow-hidden border-2 transition-all shrink-0 ${
                      selectedImg === url
                        ? 'border-amber-500 scale-105'
                        : 'border-slate-800 opacity-60 hover:opacity-100'
                    }`}
                  >
                    <img src={url} alt={`thumb-${idx}`} className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Title & Neighborhood */}
          <div>
            <div className="flex items-center gap-2 text-amber-400 text-sm font-semibold mb-1">
              <MapPin className="w-4 h-4" />
              <span>{property.neighborhood}</span>
              <span className="text-slate-600">•</span>
              <span className="text-xs text-slate-400 flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5" /> {property.createdAt}
              </span>
            </div>
            <h2 className="text-2xl font-black text-white leading-tight">{property.title}</h2>
          </div>

          {/* Quick Specifications Grid */}
          {!property.isLand ? (
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div className="bg-slate-800/80 border border-slate-700/50 p-4 rounded-2xl flex flex-col items-center justify-center text-center">
                <Bed className="w-6 h-6 text-amber-400 mb-2" />
                <span className="text-lg font-bold text-white">{property.rooms}</span>
                <span className="text-xs text-slate-400">{t('rooms')}</span>
              </div>

              <div className="bg-slate-800/80 border border-slate-700/50 p-4 rounded-2xl flex flex-col items-center justify-center text-center">
                <Bath className="w-6 h-6 text-amber-400 mb-2" />
                <span className="text-lg font-bold text-white">{property.bathrooms}</span>
                <span className="text-xs text-slate-400">{t('bathrooms')}</span>
              </div>

              <div className="bg-slate-800/80 border border-slate-700/50 p-4 rounded-2xl flex flex-col items-center justify-center text-center">
                <Maximize2 className="w-6 h-6 text-amber-400 mb-2" />
                <span className="text-lg font-bold text-white">{property.area} م²</span>
                <span className="text-xs text-slate-400">{t('area')}</span>
              </div>

              <div className="bg-slate-800/80 border border-slate-700/50 p-4 rounded-2xl flex flex-col items-center justify-center text-center">
                <Building className="w-6 h-6 text-amber-400 mb-2" />
                <span className="text-lg font-bold text-white">{property.floor}</span>
                <span className="text-xs text-slate-400">{t('floor')}</span>
              </div>
            </div>
          ) : (
            <div className="bg-slate-800/80 border border-amber-500/30 p-4 rounded-2xl flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Layers className="w-8 h-8 text-amber-400" />
                <div>
                  <h4 className="font-bold text-white">أرض استثمارية معدة للبناء</h4>
                  <p className="text-xs text-slate-400">طابو أخضر نظامي - موقع متميز</p>
                </div>
              </div>
              <span className="text-xl font-extrabold text-amber-400">{property.area} م²</span>
            </div>
          )}

          {/* Detailed Description */}
          <div className="bg-slate-800/50 border border-slate-800 p-5 rounded-2xl space-y-2">
            <h3 className="text-base font-bold text-amber-400 flex items-center gap-2">
              <Building2 className="w-4 h-4" />
              <span>{t('description')}</span>
            </h3>
            <p className="text-sm text-slate-300 leading-relaxed font-normal whitespace-pre-line">
              {property.description}
            </p>
          </div>

          {/* Features and Amenities Grid */}
          <div className="space-y-3">
            <h3 className="text-sm font-bold text-slate-300 uppercase tracking-wider">
              {t('featuresLabel')}
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs font-semibold">
              <div
                className={`p-3 rounded-xl border flex items-center gap-2 ${
                  property.hasElevator
                    ? 'bg-amber-500/10 border-amber-500/30 text-amber-300'
                    : 'bg-slate-800/40 border-slate-800 text-slate-500 line-through'
                }`}
              >
                <Building className="w-4 h-4 shrink-0" />
                <span>{t('elevator')}</span>
              </div>

              <div
                className={`p-3 rounded-xl border flex items-center gap-2 ${
                  property.hasParking
                    ? 'bg-amber-500/10 border-amber-500/30 text-amber-300'
                    : 'bg-slate-800/40 border-slate-800 text-slate-500 line-through'
                }`}
              >
                <Car className="w-4 h-4 shrink-0" />
                <span>{t('parking')}</span>
              </div>

              <div
                className={`p-3 rounded-xl border flex items-center gap-2 ${
                  property.hasSecurity
                    ? 'bg-amber-500/10 border-amber-500/30 text-amber-300'
                    : 'bg-slate-800/40 border-slate-800 text-slate-500 line-through'
                }`}
              >
                <ShieldCheck className="w-4 h-4 shrink-0" />
                <span>{t('security')}</span>
              </div>

              <div
                className={`p-3 rounded-xl border flex items-center gap-2 ${
                  property.hasPool
                    ? 'bg-amber-500/10 border-amber-500/30 text-amber-300'
                    : 'bg-slate-800/40 border-slate-800 text-slate-500 line-through'
                }`}
              >
                <Waves className="w-4 h-4 shrink-0" />
                <span>{t('pool')}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Modal Footer Call To Action Bar */}
        <div className="p-4 border-t border-slate-800 bg-slate-900 sticky bottom-0 flex flex-col sm:flex-row items-center gap-3">
          <a
            href={`https://wa.me/${property.contactWhatsApp}?text=${encodeURIComponent(
              `مرحباً مؤسسة البرهان العقارية، أرغب بحجز موعد معاينة أو استفسار عن عقار في دير الزور: ${property.title}`
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:flex-1 flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-3.5 px-6 rounded-2xl shadow-lg shadow-emerald-600/20 transition-all hover:scale-[1.02] active:scale-[0.98]"
          >
            <MessageCircle className="w-5 h-5" />
            <span>تواصل عبر الواتساب فوراً</span>
          </a>

          <a
            href={`tel:${property.contactPhone}`}
            className="w-full sm:flex-1 flex items-center justify-center gap-2 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold py-3.5 px-6 rounded-2xl shadow-lg shadow-amber-500/20 transition-all hover:scale-[1.02] active:scale-[0.98]"
          >
            <Phone className="w-5 h-5" />
            <span>اتصال بالمستشار العقاري</span>
          </a>
        </div>
      </div>
    </div>
  );
};
