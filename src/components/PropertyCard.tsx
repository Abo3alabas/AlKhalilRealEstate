import React, { useState } from 'react';
import { Property } from '../types';
import { useApp } from '../context/AppContext';
import {
  MapPin,
  Bed,
  Bath,
  Maximize2,
  Building,
  Phone,
  MessageCircle,
  Heart,
  ChevronRight,
  ChevronLeft,
  Layers,
  Car,
  ShieldCheck,
  Waves,
  Eye,
} from 'lucide-react';

interface PropertyCardProps {
  property: Property;
  onSelect: (property: Property) => void;
}

export const PropertyCard: React.FC<PropertyCardProps> = ({ property, onSelect }) => {
  const { t, formatPrice, favorites, toggleFavorite } = useApp();
  const [currentImgIndex, setCurrentImgIndex] = useState(0);

  const DEFAULT_FALLBACK_IMAGE = 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80';
  const imageUrls = Array.isArray(property?.imageUrls) && property.imageUrls.length > 0
    ? property.imageUrls
    : Array.isArray((property as any)?.images) && (property as any).images.length > 0
    ? (property as any).images
    : [DEFAULT_FALLBACK_IMAGE];

  const isFav = Array.isArray(favorites) && favorites.includes(property?.id);

  const typeColorMap: Record<string, string> = {
    'بيع': 'bg-emerald-500 text-white shadow-emerald-500/20',
    'إيجار': 'bg-blue-500 text-white shadow-blue-500/20',
    'رهن': 'bg-purple-600 text-white shadow-purple-500/20',
    'إكساء': 'bg-amber-500 text-slate-950 font-bold shadow-amber-500/20',
    'أراضي': 'bg-teal-600 text-white shadow-teal-500/20',
  };

  const handleNextImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (imageUrls.length > 1) {
      setCurrentImgIndex((prev) => (prev + 1) % imageUrls.length);
    }
  };

  const handlePrevImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (imageUrls.length > 1) {
      setCurrentImgIndex((prev) =>
        prev === 0 ? imageUrls.length - 1 : prev - 1
      );
    }
  };

  return (
    <div
      onClick={() => onSelect(property)}
      className="group bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl hover:border-amber-500/40 transition-all duration-300 flex flex-col justify-between cursor-pointer"
    >
      {/* Property Image Banner Container */}
      <div className="relative aspect-[16/10] bg-slate-950 overflow-hidden">
        <img
          src={imageUrls[currentImgIndex] || imageUrls[0] || DEFAULT_FALLBACK_IMAGE}
          alt={property?.title || ''}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />

        {/* Overlay Dark Gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-black/30" />

        {/* Top Badges: Property Type & Favorite Toggle */}
        <div className="absolute top-3 left-3 right-3 flex items-center justify-between pointer-events-none">
          <span
            className={`px-3 py-1 rounded-full text-xs font-bold tracking-wide shadow-md pointer-events-auto ${
              typeColorMap[property.type] || 'bg-slate-700 text-white'
            }`}
          >
            {property.type}
          </span>

          <button
            onClick={(e) => {
              e.stopPropagation();
              toggleFavorite(property.id);
            }}
            className="p-2 rounded-full bg-slate-900/80 backdrop-blur-md text-slate-200 hover:text-rose-500 transition-colors pointer-events-auto border border-white/10"
            title={t('favorites')}
          >
            <Heart
              className={`w-4 h-4 ${
                isFav ? 'text-rose-500 fill-rose-500' : 'text-slate-200'
              }`}
            />
          </button>
        </div>

        {/* Price Tag Overlay */}
        <div className="absolute bottom-3 right-3 bg-amber-500/90 backdrop-blur-md text-slate-950 px-3 py-1.5 rounded-xl font-extrabold text-sm shadow-xl">
          {formatPrice(property.price, property.currency)}
        </div>

        {/* Image Carousel Controls if Multiple Images */}
        {imageUrls.length > 1 && (
          <div className="absolute inset-x-2 top-1/2 -translate-y-1/2 flex items-center justify-between opacity-0 group-hover:opacity-100 transition-opacity">
            <button
              onClick={handlePrevImage}
              className="p-1.5 rounded-full bg-slate-900/80 text-white hover:bg-amber-500 hover:text-slate-950 transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={handleNextImage}
              className="p-1.5 rounded-full bg-slate-900/80 text-white hover:bg-amber-500 hover:text-slate-950 transition-colors"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>

      {/* Property Details Content Body */}
      <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
        <div>
          {/* Neighborhood & Location */}
          <div className="flex items-center gap-1.5 text-amber-400 text-xs font-medium mb-1.5">
            <MapPin className="w-3.5 h-3.5 shrink-0" />
            <span>{property.neighborhood}</span>
          </div>

          {/* Property Title */}
          <h3 className="text-base font-bold text-white line-clamp-2 group-hover:text-amber-400 transition-colors leading-snug">
            {property.title}
          </h3>

          {/* Description snippet */}
          <p className="text-xs text-slate-400 line-clamp-2 mt-2 font-normal leading-relaxed">
            {property.description}
          </p>
        </div>

        {/* Key Specs Grid (Rooms, Baths, Area, Floor) */}
        {!property.isLand ? (
          <div className="grid grid-cols-4 gap-2 pt-3 border-t border-slate-800 text-center">
            <div className="bg-slate-800/60 p-2 rounded-xl flex flex-col items-center">
              <Bed className="w-4 h-4 text-amber-400 mb-1" />
              <span className="text-xs font-bold text-slate-200">{property.rooms}</span>
              <span className="text-[10px] text-slate-400">{t('rooms')}</span>
            </div>

            <div className="bg-slate-800/60 p-2 rounded-xl flex flex-col items-center">
              <Bath className="w-4 h-4 text-amber-400 mb-1" />
              <span className="text-xs font-bold text-slate-200">{property.bathrooms}</span>
              <span className="text-[10px] text-slate-400">{t('bathrooms')}</span>
            </div>

            <div className="bg-slate-800/60 p-2 rounded-xl flex flex-col items-center">
              <Maximize2 className="w-4 h-4 text-amber-400 mb-1" />
              <span className="text-xs font-bold text-slate-200">{property.area}</span>
              <span className="text-[10px] text-slate-400">م²</span>
            </div>

            <div className="bg-slate-800/60 p-2 rounded-xl flex flex-col items-center">
              <Building className="w-4 h-4 text-amber-400 mb-1" />
              <span className="text-xs font-bold text-slate-200">{property.floor}</span>
              <span className="text-[10px] text-slate-400">{t('floor')}</span>
            </div>
          </div>
        ) : (
          <div className="pt-3 border-t border-slate-800 flex items-center justify-between bg-slate-800/40 p-3 rounded-xl">
            <div className="flex items-center gap-2">
              <Layers className="w-5 h-5 text-amber-400" />
              <span className="text-xs font-bold text-slate-200">أرض معدة للبناء</span>
            </div>
            <span className="text-xs font-bold text-amber-400">{property.area} م²</span>
          </div>
        )}

        {/* Feature Icons Row */}
        <div className="flex items-center gap-2 pt-1 text-slate-400 text-xs">
          {property.hasElevator && (
            <span className="inline-flex items-center gap-1 bg-slate-800 px-2 py-1 rounded-md text-[11px]">
              <Building className="w-3 h-3 text-amber-400" /> {t('elevator')}
            </span>
          )}
          {property.hasParking && (
            <span className="inline-flex items-center gap-1 bg-slate-800 px-2 py-1 rounded-md text-[11px]">
              <Car className="w-3 h-3 text-amber-400" /> {t('parking')}
            </span>
          )}
          {property.hasSecurity && (
            <span className="inline-flex items-center gap-1 bg-slate-800 px-2 py-1 rounded-md text-[11px]">
              <ShieldCheck className="w-3 h-3 text-amber-400" /> {t('security')}
            </span>
          )}
          {property.hasPool && (
            <span className="inline-flex items-center gap-1 bg-slate-800 px-2 py-1 rounded-md text-[11px]">
              <Waves className="w-3 h-3 text-amber-400" /> {t('pool')}
            </span>
          )}
        </div>

        {/* Card Footer Contact Actions */}
        <div className="pt-3 border-t border-slate-800 flex items-center justify-between gap-2">
          <button
            onClick={(e) => {
              e.stopPropagation();
              onSelect(property);
            }}
            className="flex-1 flex items-center justify-center gap-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 py-2 px-3 rounded-xl text-xs font-semibold transition-colors"
          >
            <Eye className="w-3.5 h-3.5 text-amber-400" />
            <span>{t('viewProperty')}</span>
          </button>

          <a
            href={`https://wa.me/${property.contactWhatsApp}?text=${encodeURIComponent(
              `مرحباً مؤسسة البرهان العقارية، أرغب بالاستفسار عن عقار في دير الزور: ${property.title}`
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()}
            className="p-2.5 rounded-xl bg-emerald-600/20 hover:bg-emerald-600 text-emerald-400 hover:text-white transition-colors border border-emerald-500/30"
            title={t('whatsApp')}
          >
            <MessageCircle className="w-4 h-4" />
          </a>

          <a
            href={`tel:${property.contactPhone}`}
            onClick={(e) => e.stopPropagation()}
            className="p-2.5 rounded-xl bg-amber-500/20 hover:bg-amber-500 text-amber-400 hover:text-slate-950 transition-colors border border-amber-500/30"
            title={t('callPhone')}
          >
            <Phone className="w-4 h-4" />
          </a>
        </div>
      </div>
    </div>
  );
};
