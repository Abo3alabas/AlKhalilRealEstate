import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { PropertyType, Currency } from '../types';
import {
  X,
  PlusCircle,
  Building2,
  DollarSign,
  MapPin,
  FileText,
  Phone,
  MessageCircle,
  Bed,
  Bath,
  Maximize2,
  Building,
  CheckCircle2,
  Image as ImageIcon,
} from 'lucide-react';

export const AddPropertyModal: React.FC = () => {
  const { t, addProperty, setActiveTab } = useApp();

  const [title, setTitle] = useState('');
  const [type, setType] = useState<PropertyType>('بيع');
  const [price, setPrice] = useState('');
  const [currency, setCurrency] = useState<Currency>('USD');
  const [neighborhood, setNeighborhood] = useState('');
  const [description, setDescription] = useState('');
  const [rooms, setRooms] = useState('3');
  const [bathrooms, setBathrooms] = useState('2');
  const [area, setArea] = useState('150');
  const [floor, setFloor] = useState('الثالث');
  const [hasElevator, setHasElevator] = useState(true);
  const [hasParking, setHasParking] = useState(true);
  const [hasSecurity, setHasSecurity] = useState(false);
  const [hasPool, setHasPool] = useState(false);
  const [contactPhone, setContactPhone] = useState('+963988123456');
  const [contactWhatsApp, setContactWhatsApp] = useState('963988123456');
  const [imageUrlInput, setImageUrlInput] = useState('');
  const [imageUrls, setImageUrls] = useState<string[]>([
    'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80',
  ]);

  const [successMsg, setSuccessMsg] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleAddImageUrl = () => {
    if (imageUrlInput.trim()) {
      setImageUrls((prev) => [...prev, imageUrlInput.trim()]);
      setImageUrlInput('');
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!title.trim() || !price || !neighborhood.trim() || !description.trim()) {
      setErrorMsg(t('requiredFieldsWarning'));
      return;
    }

    addProperty({
      title,
      type,
      price: parseFloat(price) || 0,
      currency,
      neighborhood,
      description,
      rooms: parseInt(rooms) || 0,
      bathrooms: parseInt(bathrooms) || 0,
      area: parseFloat(area) || 0,
      floor,
      hasElevator,
      hasParking,
      hasSecurity,
      hasPool,
      contactPhone,
      contactWhatsApp,
      imageUrls: imageUrls.length > 0 ? imageUrls : [
        'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80'
      ],
    });

    setSuccessMsg(true);
    setTimeout(() => {
      setSuccessMsg(false);
      setActiveTab('home');
    }, 1800);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 animate-fade-in">
      <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-2xl space-y-6">
        {/* Title Header */}
        <div className="flex items-center justify-between border-b border-slate-800 pb-4">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-amber-500/20 text-amber-400 rounded-2xl border border-amber-500/30">
              <PlusCircle className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-white">{t('addPropertyTitle')}</h2>
              <p className="text-xs text-slate-400">أدخل معلومات العقار بكل دقة ليصل إلى مشتري ومستأجري البرهان في دير الزور</p>
            </div>
          </div>

          <button
            onClick={() => setActiveTab('home')}
            className="p-2 rounded-xl bg-slate-800 text-slate-400 hover:text-white"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Notifications */}
        {errorMsg && (
          <div className="p-4 bg-rose-500/20 border border-rose-500/40 text-rose-300 text-sm rounded-2xl font-medium">
            {errorMsg}
          </div>
        )}

        {successMsg && (
          <div className="p-4 bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 text-sm rounded-2xl font-bold flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5 text-emerald-400" />
            <span>{t('successAddProperty')}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Main Title & Property Type */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="sm:col-span-2 space-y-1.5">
              <label className="text-xs font-bold text-slate-300 flex items-center gap-1.5">
                <Building2 className="w-3.5 h-3.5 text-amber-400" />
                <span>{t('propertyTitleLabel')} *</span>
              </label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder={t('propertyTitlePlaceholder')}
                required
                className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-amber-500"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-300">
                {t('propertyTypeLabel')} *
              </label>
              <select
                value={type}
                onChange={(e) => setType(e.target.value as PropertyType)}
                className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-amber-500"
              >
                <option value="بيع">بيع</option>
                <option value="إيجار">إيجار</option>
                <option value="رهن">رهن</option>
                <option value="إكساء">إكساء</option>
                <option value="أراضي">أراضي</option>
              </select>
            </div>
          </div>

          {/* Price & Currency & Neighborhood */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-300 flex items-center gap-1.5">
                <DollarSign className="w-3.5 h-3.5 text-amber-400" />
                <span>{t('priceLabel')} *</span>
              </label>
              <input
                type="number"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                placeholder="150000"
                required
                className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-amber-500"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-300">
                {t('currencyLabel')}
              </label>
              <select
                value={currency}
                onChange={(e) => setCurrency(e.target.value as Currency)}
                className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-amber-500"
              >
                <option value="USD">دولار أمريكي ($)</option>
                <option value="SYP">ليرة سورية (ل.س)</option>
              </select>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-300 flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-amber-400" />
                <span>{t('neighborhoodLabel')} *</span>
              </label>
              <input
                type="text"
                value={neighborhood}
                onChange={(e) => setNeighborhood(e.target.value)}
                placeholder="مثال: القصور، الحويقة، الثورة، الجبيلة"
                required
                className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-amber-500"
              />
            </div>
          </div>

          {/* Specifications (Rooms, Baths, Area, Floor) */}
          {type !== 'أراضي' && (
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-300 flex items-center gap-1">
                  <Bed className="w-3.5 h-3.5 text-amber-400" />
                  <span>{t('rooms')}</span>
                </label>
                <input
                  type="number"
                  value={rooms}
                  onChange={(e) => setRooms(e.target.value)}
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-amber-500"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-300 flex items-center gap-1">
                  <Bath className="w-3.5 h-3.5 text-amber-400" />
                  <span>{t('bathrooms')}</span>
                </label>
                <input
                  type="number"
                  value={bathrooms}
                  onChange={(e) => setBathrooms(e.target.value)}
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-amber-500"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-300 flex items-center gap-1">
                  <Maximize2 className="w-3.5 h-3.5 text-amber-400" />
                  <span>مساحة (م²)</span>
                </label>
                <input
                  type="number"
                  value={area}
                  onChange={(e) => setArea(e.target.value)}
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-amber-500"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-300 flex items-center gap-1">
                  <Building className="w-3.5 h-3.5 text-amber-400" />
                  <span>{t('floor')}</span>
                </label>
                <input
                  type="text"
                  value={floor}
                  onChange={(e) => setFloor(e.target.value)}
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-amber-500"
                />
              </div>
            </div>
          )}

          {/* Description textarea */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-300 flex items-center gap-1.5">
              <FileText className="w-3.5 h-3.5 text-amber-400" />
              <span>{t('descriptionLabel')} *</span>
            </label>
            <textarea
              rows={4}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="اكتب وصفاً مفصلاً للعقار وميزاته، الاتجاهات، والخدمات المجاورة..."
              required
              className="w-full bg-slate-800 border border-slate-700 rounded-xl p-4 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-amber-500"
            />
          </div>

          {/* Amenities Switches */}
          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-300">{t('featuresLabel')}</label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <label className="flex items-center gap-2 bg-slate-800 p-3 rounded-xl border border-slate-700 cursor-pointer">
                <input
                  type="checkbox"
                  checked={hasElevator}
                  onChange={(e) => setHasElevator(e.target.checked)}
                  className="accent-amber-500 w-4 h-4"
                />
                <span className="text-xs text-slate-200">{t('elevator')}</span>
              </label>

              <label className="flex items-center gap-2 bg-slate-800 p-3 rounded-xl border border-slate-700 cursor-pointer">
                <input
                  type="checkbox"
                  checked={hasParking}
                  onChange={(e) => setHasParking(e.target.checked)}
                  className="accent-amber-500 w-4 h-4"
                />
                <span className="text-xs text-slate-200">{t('parking')}</span>
              </label>

              <label className="flex items-center gap-2 bg-slate-800 p-3 rounded-xl border border-slate-700 cursor-pointer">
                <input
                  type="checkbox"
                  checked={hasSecurity}
                  onChange={(e) => setHasSecurity(e.target.checked)}
                  className="accent-amber-500 w-4 h-4"
                />
                <span className="text-xs text-slate-200">{t('security')}</span>
              </label>

              <label className="flex items-center gap-2 bg-slate-800 p-3 rounded-xl border border-slate-700 cursor-pointer">
                <input
                  type="checkbox"
                  checked={hasPool}
                  onChange={(e) => setHasPool(e.target.checked)}
                  className="accent-amber-500 w-4 h-4"
                />
                <span className="text-xs text-slate-200">{t('pool')}</span>
              </label>
            </div>
          </div>

          {/* Contacts Phone & WhatsApp */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-300 flex items-center gap-1.5">
                <Phone className="w-3.5 h-3.5 text-amber-400" />
                <span>{t('contactPhoneLabel')}</span>
              </label>
              <input
                type="text"
                value={contactPhone}
                onChange={(e) => setContactPhone(e.target.value)}
                className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-amber-500"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-300 flex items-center gap-1.5">
                <MessageCircle className="w-3.5 h-3.5 text-emerald-400" />
                <span>{t('contactWhatsAppLabel')}</span>
              </label>
              <input
                type="text"
                value={contactWhatsApp}
                onChange={(e) => setContactWhatsApp(e.target.value)}
                className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-amber-500"
              />
            </div>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-extrabold py-4 rounded-2xl text-base shadow-xl shadow-amber-500/20 transition-all hover:scale-[1.01]"
          >
            {t('submitProperty')}
          </button>
        </form>
      </div>
    </div>
  );
};
