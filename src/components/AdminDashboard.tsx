import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Property, Investment, Job, Currency, PropertyType } from '../types';
import {
  ShieldCheck,
  Building2,
  TrendingUp,
  Briefcase,
  Plus,
  Trash2,
  Edit,
  Eye,
  EyeOff,
  Star,
  RefreshCw,
  Search,
  CheckCircle2,
  AlertCircle,
  BarChart3,
  Lock,
  LogOut,
  MapPin,
  DollarSign,
  Phone,
  Layers,
  Sparkles,
} from 'lucide-react';

export const AdminDashboard: React.FC = () => {
  const {
    t,
    properties,
    investments,
    jobs,
    isFirebaseLoading,
    refreshFirebaseData,
    addProperty,
    updateProperty,
    deleteProperty,
    addInvestment,
    deleteInvestment,
    addJob,
    deleteJob,
    formatPrice,
  } = useApp();

  // Authentication State
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(() => {
    return sessionStorage.getItem('alburhan_admin_auth') === 'true';
  });
  const [passcode, setPasscode] = useState('');
  const [authError, setAuthError] = useState('');

  // Sub-Tab Navigation
  const [activeSubTab, setActiveSubTab] = useState<'overview' | 'properties' | 'investments' | 'jobs' | 'firebase'>('overview');

  // Search & Filter in Admin
  const [searchQuery, setSearchQuery] = useState('');
  const [filterCategory, setFilterCategory] = useState<string>('الكل');

  // Modals / Forms State
  const [editingProperty, setEditingProperty] = useState<Property | null>(null);
  const [showAddPropertyModal, setShowAddPropertyModal] = useState(false);
  const [showAddInvestmentModal, setShowAddInvestmentModal] = useState(false);
  const [showAddJobModal, setShowAddJobModal] = useState(false);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [actionSuccessMsg, setActionSuccessMsg] = useState<string>('');

  // Property Form Inputs
  const [propTitle, setPropTitle] = useState('');
  const [propType, setPropType] = useState<PropertyType>('بيع');
  const [propPrice, setPropPrice] = useState('');
  const [propCurrency, setPropCurrency] = useState<Currency>('USD');
  const [propNeighborhood, setPropNeighborhood] = useState('القصور');
  const [propDescription, setPropDescription] = useState('');
  const [propRooms, setPropRooms] = useState('3');
  const [propBathrooms, setPropBathrooms] = useState('2');
  const [propArea, setPropArea] = useState('140');
  const [propFloor, setPropFloor] = useState('2');
  const [propContactPhone, setPropContactPhone] = useState('+963988123456');
  const [propContactWhatsApp, setPropContactWhatsApp] = useState('963988123456');
  const [propImageUrls, setPropImageUrls] = useState<string[]>([
    'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80',
  ]);
  const [propImageUrlInput, setPropImageUrlInput] = useState('');

  // Investment Form Inputs
  const [invTitle, setInvTitle] = useState('');
  const [invDesc, setInvDesc] = useState('');
  const [invMinAmount, setInvMinAmount] = useState('50000');
  const [invReturn, setInvReturn] = useState('18% سنوياً');
  const [invContact, setInvContact] = useState('investment@alburhan.com');

  // Job Form Inputs
  const [jobTitle, setJobTitle] = useState('');
  const [jobCompany, setJobCompany] = useState('مؤسسة البرهان العقارية');
  const [jobDesc, setJobDesc] = useState('');
  const [jobReqs, setJobReqs] = useState('');
  const [jobContact, setJobContact] = useState('jobs@alburhan.com');

  const handleLogin = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (passcode === '1234' || passcode === 'admin' || passcode === 'alburhan') {
      setIsAuthenticated(true);
      sessionStorage.setItem('alburhan_admin_auth', 'true');
      setAuthError('');
    } else {
      setAuthError('رمز الدخول غير صحيح (استخدم 1234 أو admin)');
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    sessionStorage.removeItem('alburhan_admin_auth');
  };

  const showFeedback = (msg: string) => {
    setActionSuccessMsg(msg);
    setTimeout(() => setActionSuccessMsg(''), 3500);
  };

  // Property Actions
  const handleOpenEditProperty = (p: Property) => {
    setEditingProperty(p);
    setPropTitle(p.title);
    setPropType(p.type);
    setPropPrice(String(p.price));
    setPropCurrency(p.currency);
    setPropNeighborhood(p.neighborhood);
    setPropDescription(p.description);
    setPropRooms(String(p.rooms));
    setPropBathrooms(String(p.bathrooms));
    setPropArea(String(p.area));
    setPropFloor(p.floor);
    setPropContactPhone(p.contactPhone);
    setPropContactWhatsApp(p.contactWhatsApp);
    setPropImageUrls(p.imageUrls.length > 0 ? p.imageUrls : ['https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80']);
  };

  const handleSaveProperty = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!propTitle || !propPrice) return;

    const propData = {
      title: propTitle,
      type: propType,
      price: parseFloat(propPrice) || 0,
      currency: propCurrency,
      neighborhood: propNeighborhood || 'دير الزور',
      description: propDescription,
      rooms: parseInt(propRooms, 10) || 0,
      bathrooms: parseInt(propBathrooms, 10) || 0,
      area: parseFloat(propArea) || 0,
      floor: propFloor || '1',
      hasElevator: true,
      hasParking: true,
      hasSecurity: false,
      hasPool: false,
      contactPhone: propContactPhone,
      contactWhatsApp: propContactWhatsApp,
      imageUrls: propImageUrls,
      isLand: propType === 'أراضي',
    };

    if (editingProperty) {
      await updateProperty(editingProperty.id, propData);
      setEditingProperty(null);
      showFeedback('تم تحديث بيانات العقار بنجاح في الفايربيز');
    } else {
      await addProperty(propData);
      setShowAddPropertyModal(false);
      showFeedback('تم إضافة العقار الجديد بنجاح إلى الفايربيز');
    }
  };

  const handleDeletePropertyConfirm = async (id: string) => {
    setDeletingId(id);
    await deleteProperty(id);
    setDeletingId(null);
    showFeedback('تم حذف العقار نهائياً من قاعدة البيانات');
  };

  const handleToggleAvailability = async (p: Property) => {
    await updateProperty(p.id, { isAvailable: !p.isAvailable });
    showFeedback(p.isAvailable ? 'تم تصنيف العقار كـ (تم البيع/محجوز)' : 'تمت إعادة العقار لقائمة المتاح');
  };

  const handleToggleFeatured = async (p: Property) => {
    await updateProperty(p.id, { isFeatured: !p.isFeatured });
    showFeedback(p.isFeatured ? 'تم إلغاء تمييز العقار' : 'تم إضافة العقار للعقارات المميزة ⭐');
  };

  // Investment Actions
  const handleSaveInvestment = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!invTitle) return;
    await addInvestment({
      title: invTitle,
      description: invDesc,
      minAmount: parseFloat(invMinAmount) || 0,
      expectedReturn: invReturn,
      contactInfo: invContact,
    });
    setShowAddInvestmentModal(false);
    setInvTitle('');
    setInvDesc('');
    showFeedback('تم نشر الفرصة الاستثمارية الجديدة بنجاح');
  };

  const handleDeleteInvestmentConfirm = async (id: string) => {
    await deleteInvestment(id);
    showFeedback('تم حذف الفرصة الاستثمارية');
  };

  // Job Actions
  const handleSaveJob = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!jobTitle) return;
    await addJob({
      title: jobTitle,
      company: jobCompany,
      description: jobDesc,
      requirements: jobReqs,
      postedDate: new Date().toISOString(),
      contactInfo: jobContact,
    });
    setShowAddJobModal(false);
    setJobTitle('');
    setJobDesc('');
    setJobReqs('');
    showFeedback('تم نشر الشاغر الوظيفي بنجاح');
  };

  const handleDeleteJobConfirm = async (id: string) => {
    await deleteJob(id);
    showFeedback('تم حذف الشاغر الوظيفي');
  };

  // Filtered Properties in Admin
  const filteredProperties = properties.filter((p) => {
    const matchesSearch =
      p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.neighborhood.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = filterCategory === 'الكل' || p.type === filterCategory;
    return matchesSearch && matchesCategory;
  });

  // Calculate stats
  const totalValuationUSD = properties.reduce((acc, p) => {
    const priceInUSD = p.currency === 'SYP' ? p.price / 14500 : p.price;
    return acc + priceInUSD;
  }, 0);

  const neighborhoodCounts = properties.reduce((acc, p) => {
    const n = p.neighborhood || 'غير محدد';
    acc[n] = (acc[n] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  // Passcode Lock View
  if (!isAuthenticated) {
    return (
      <div className="min-h-[80vh] flex items-center justify-center p-4">
        <div className="w-full max-w-md bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-2xl space-y-6 text-center relative overflow-hidden">
          <div className="absolute top-0 right-0 left-0 h-1.5 bg-gradient-to-r from-amber-500 via-yellow-400 to-amber-600" />

          <div className="w-16 h-16 bg-amber-500/10 border border-amber-500/30 rounded-2xl flex items-center justify-center mx-auto text-amber-400 shadow-inner">
            <ShieldCheck className="w-8 h-8" />
          </div>

          <div>
            <h2 className="text-xl font-bold text-white">لوحة تحكم إدارة البرهان العقارية</h2>
            <p className="text-xs text-slate-400 mt-1">أدخل رمز المرور للوصول إلى إدارة العقارات والفايربيز</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div className="relative">
              <input
                type="password"
                value={passcode}
                onChange={(e) => setPasscode(e.target.value)}
                placeholder="رمز المرور (الافتراضي: 1234)"
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-sm text-center text-white placeholder-slate-500 focus:outline-none focus:border-amber-500 transition-colors"
                autoFocus
              />
              <Lock className="w-4 h-4 text-slate-500 absolute left-3 top-3.5" />
            </div>

            {authError && <p className="text-xs text-rose-400 bg-rose-500/10 p-2 rounded-lg">{authError}</p>}

            <button
              type="submit"
              className="w-full bg-gradient-to-r from-amber-500 to-yellow-500 text-slate-950 font-bold py-3 rounded-xl hover:brightness-110 active:scale-[0.98] transition-all shadow-lg text-sm"
            >
              دخول اللوحة
            </button>
          </form>

          <div className="pt-2 border-t border-slate-800/80">
            <button
              onClick={() => {
                setPasscode('1234');
                handleLogin();
              }}
              className="text-xs text-amber-400/80 hover:text-amber-300 underline"
            >
              دخول سريع كمجرب (استخدم 1234)
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-3 sm:px-6 py-6 space-y-6">
      {/* Top Banner Header */}
      <div className="bg-slate-900 border border-slate-800 rounded-3xl p-5 sm:p-6 relative overflow-hidden flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 bg-amber-500/10 border border-amber-500/30 rounded-2xl flex items-center justify-center text-amber-400 shrink-0">
            <ShieldCheck className="w-7 h-7" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl font-bold text-white">لوحة الإدارة والتحكم الكاملة</h1>
              <span className="bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-[10px] px-2 py-0.5 rounded-full flex items-center gap-1 font-mono">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                متصل بالفايربيز
              </span>
            </div>
            <p className="text-xs text-slate-400 mt-0.5">
              مؤسسة البرهان العقارية - دير الزور | إدارة المبيعات، الاستثمارات، والوظائف
            </p>
          </div>
        </div>

        {/* Header Action Buttons */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            onClick={() => refreshFirebaseData()}
            disabled={isFirebaseLoading}
            className="flex items-center gap-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs px-3 py-2 rounded-xl border border-slate-700 transition-colors"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${isFirebaseLoading ? 'animate-spin text-amber-400' : ''}`} />
            تحديث الفايربيز
          </button>
          <button
            onClick={handleLogout}
            className="flex items-center gap-1.5 bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 text-xs px-3 py-2 rounded-xl border border-rose-500/20 transition-colors"
          >
            <LogOut className="w-3.5 h-3.5" />
            خروج
          </button>
        </div>
      </div>

      {/* Success Notification Alert */}
      {actionSuccessMsg && (
        <div className="bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 px-4 py-3 rounded-2xl flex items-center justify-between text-xs animate-fadeIn">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>{actionSuccessMsg}</span>
          </div>
        </div>
      )}

      {/* Navigation Sub-Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 border-b border-slate-800/80 no-scrollbar">
        <button
          onClick={() => setActiveSubTab('overview')}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
            activeSubTab === 'overview'
              ? 'bg-amber-500 text-slate-950 shadow-md'
              : 'bg-slate-900 text-slate-300 hover:bg-slate-800 border border-slate-800'
          }`}
        >
          <BarChart3 className="w-4 h-4" />
          نظرة عامة وإحصائيات
        </button>

        <button
          onClick={() => setActiveSubTab('properties')}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
            activeSubTab === 'properties'
              ? 'bg-amber-500 text-slate-950 shadow-md'
              : 'bg-slate-900 text-slate-300 hover:bg-slate-800 border border-slate-800'
          }`}
        >
          <Building2 className="w-4 h-4" />
          إدارة العقارات ({properties.length})
        </button>

        <button
          onClick={() => setActiveSubTab('investments')}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
            activeSubTab === 'investments'
              ? 'bg-amber-500 text-slate-950 shadow-md'
              : 'bg-slate-900 text-slate-300 hover:bg-slate-800 border border-slate-800'
          }`}
        >
          <TrendingUp className="w-4 h-4" />
          الفرص الاستثمارية ({investments.length})
        </button>

        <button
          onClick={() => setActiveSubTab('jobs')}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
            activeSubTab === 'jobs'
              ? 'bg-amber-500 text-slate-950 shadow-md'
              : 'bg-slate-900 text-slate-300 hover:bg-slate-800 border border-slate-800'
          }`}
        >
          <Briefcase className="w-4 h-4" />
          فرص العمل ({jobs.length})
        </button>

        <button
          onClick={() => setActiveSubTab('firebase')}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
            activeSubTab === 'firebase'
              ? 'bg-amber-500 text-slate-950 shadow-md'
              : 'bg-slate-900 text-slate-300 hover:bg-slate-800 border border-slate-800'
          }`}
        >
          <Layers className="w-4 h-4" />
          الفايربيز وقاعدة البيانات
        </button>
      </div>

      {/* SUB TAB 1: OVERVIEW & ANALYTICS */}
      {activeSubTab === 'overview' && (
        <div className="space-y-6">
          {/* Quick Metrics Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
            <div className="bg-slate-900 border border-slate-800 p-4 rounded-2xl space-y-1">
              <span className="text-[11px] text-slate-400">إجمالي العقارات</span>
              <div className="text-2xl font-bold text-white font-mono">{properties.length}</div>
              <p className="text-[10px] text-emerald-400 flex items-center gap-1">
                <CheckCircle2 className="w-3 h-3" />
                مباشر من الفايربيز
              </p>
            </div>

            <div className="bg-slate-900 border border-slate-800 p-4 rounded-2xl space-y-1">
              <span className="text-[11px] text-slate-400">العقارات المتاحة</span>
              <div className="text-2xl font-bold text-amber-400 font-mono">
                {properties.filter((p) => p.isAvailable).length}
              </div>
              <p className="text-[10px] text-slate-400">من أصل {properties.length} عقار</p>
            </div>

            <div className="bg-slate-900 border border-slate-800 p-4 rounded-2xl space-y-1">
              <span className="text-[11px] text-slate-400">فرص الاستثمار</span>
              <div className="text-2xl font-bold text-blue-400 font-mono">{investments.length}</div>
              <p className="text-[10px] text-slate-400">مشاريع مفتوحة</p>
            </div>

            <div className="bg-slate-900 border border-slate-800 p-4 rounded-2xl space-y-1">
              <span className="text-[11px] text-slate-400">الوظائف الشاغرة</span>
              <div className="text-2xl font-bold text-purple-400 font-mono">{jobs.length}</div>
              <p className="text-[10px] text-slate-400">استقطاب كفاءات</p>
            </div>
          </div>

          {/* Valuation & Distribution */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Value Summary Card */}
            <div className="bg-slate-900 border border-slate-800 rounded-3xl p-5 space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-bold text-white flex items-center gap-2">
                  <DollarSign className="w-4 h-4 text-amber-400" />
                  إجمالي قيمة محفظة العقارات
                </h3>
                <span className="text-xs text-slate-400">تقريبية بالـ USD</span>
              </div>

              <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800/80">
                <div className="text-3xl font-extrabold text-amber-400 font-mono dir-ltr text-right">
                  ${Math.round(totalValuationUSD).toLocaleString()}
                </div>
                <p className="text-[11px] text-slate-400 mt-1">
                  تساوي تقريباً: {formatPrice(totalValuationUSD, 'USD')}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-2 text-xs">
                <div className="bg-slate-950/60 p-3 rounded-xl border border-slate-800/50">
                  <span className="text-[10px] text-slate-400 block">عقارات البيع</span>
                  <span className="font-bold text-white">
                    {properties.filter((p) => p.type === 'بيع').length} عقار
                  </span>
                </div>
                <div className="bg-slate-950/60 p-3 rounded-xl border border-slate-800/50">
                  <span className="text-[10px] text-slate-400 block">عقارات الإيجار والرهن</span>
                  <span className="font-bold text-white">
                    {properties.filter((p) => p.type === 'إيجار' || p.type === 'رهن').length} عقار
                  </span>
                </div>
              </div>
            </div>

            {/* Neighborhoods Distribution */}
            <div className="bg-slate-900 border border-slate-800 rounded-3xl p-5 space-y-4">
              <h3 className="text-sm font-bold text-white flex items-center gap-2">
                <MapPin className="w-4 h-4 text-amber-400" />
                توزيع العقارات حسب أحياء دير الزور
              </h3>

              <div className="space-y-2.5 max-h-52 overflow-y-auto pr-1">
                {Object.entries(neighborhoodCounts).map(([neigh, count]) => {
                  const percentage = Math.round((count / properties.length) * 100) || 0;
                  return (
                    <div key={neigh} className="space-y-1">
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-slate-300 font-medium">{neigh}</span>
                        <span className="text-amber-400 font-mono font-bold">
                          {count} عقار ({percentage}%)
                        </span>
                      </div>
                      <div className="w-full h-1.5 bg-slate-950 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-amber-500 rounded-full transition-all duration-500"
                          style={{ width: `${percentage}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Quick Action Buttons */}
          <div className="bg-gradient-to-r from-amber-500/10 via-slate-900 to-slate-900 border border-amber-500/20 rounded-3xl p-5 flex flex-wrap items-center justify-between gap-4">
            <div>
              <h4 className="text-sm font-bold text-white flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-amber-400" />
                إضافات سريعة للمنصة
              </h4>
              <p className="text-xs text-slate-400 mt-0.5">يمكنك إضافة عقار أو فرصة استثمارية جديدة فوراً</p>
            </div>

            <div className="flex items-center gap-2 flex-wrap">
              <button
                onClick={() => {
                  setEditingProperty(null);
                  setShowAddPropertyModal(true);
                }}
                className="bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs px-4 py-2.5 rounded-xl transition-all flex items-center gap-1.5 shadow-md"
              >
                <Plus className="w-4 h-4" />
                إضافة عقار جديد
              </button>

              <button
                onClick={() => setShowAddInvestmentModal(true)}
                className="bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs px-4 py-2.5 rounded-xl border border-slate-700 transition-all flex items-center gap-1.5"
              >
                <Plus className="w-4 h-4" />
                إضافة فرصة استثمار
              </button>

              <button
                onClick={() => setShowAddJobModal(true)}
                className="bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs px-4 py-2.5 rounded-xl border border-slate-700 transition-all flex items-center gap-1.5"
              >
                <Plus className="w-4 h-4" />
                إضافة فرصة عمل
              </button>
            </div>
          </div>
        </div>
      )}

      {/* SUB TAB 2: PROPERTIES MANAGEMENT */}
      {activeSubTab === 'properties' && (
        <div className="space-y-4">
          {/* Controls Bar */}
          <div className="bg-slate-900 border border-slate-800 p-4 rounded-2xl flex flex-col sm:flex-row gap-3 items-center justify-between">
            <div className="relative w-full sm:w-72">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="بحث بالعنوان، الحي..."
                className="w-full bg-slate-950 border border-slate-800 rounded-xl pr-9 pl-3 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-amber-500"
              />
              <Search className="w-4 h-4 text-slate-500 absolute right-3 top-2.5" />
            </div>

            <div className="flex items-center gap-2 w-full sm:w-auto overflow-x-auto">
              {['الكل', 'بيع', 'إيجار', 'رهن', 'إكساء', 'أراضي'].map((cat) => (
                <button
                  key={cat}
                  onClick={() => setFilterCategory(cat)}
                  className={`text-xs px-3 py-1.5 rounded-lg whitespace-nowrap transition-colors ${
                    filterCategory === cat
                      ? 'bg-amber-500 text-slate-950 font-bold'
                      : 'bg-slate-950 text-slate-400 hover:text-white border border-slate-800'
                  }`}
                >
                  {cat}
                </button>
              ))}

              <button
                onClick={() => {
                  setEditingProperty(null);
                  setShowAddPropertyModal(true);
                }}
                className="bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs px-3.5 py-1.5 rounded-lg transition-all flex items-center gap-1 shrink-0 mr-auto"
              >
                <Plus className="w-3.5 h-3.5" />
                عقار جديد
              </button>
            </div>
          </div>

          {/* Properties List Table / Cards */}
          <div className="bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden">
            {filteredProperties.length === 0 ? (
              <div className="p-8 text-center text-slate-400 text-xs space-y-2">
                <AlertCircle className="w-8 h-8 text-amber-500/50 mx-auto" />
                <p>لا توجد عقارات تطابق البحث أو التصنيف المحدد</p>
              </div>
            ) : (
              <div className="divide-y divide-slate-800/60">
                {filteredProperties.map((prop) => (
                  <div
                    key={prop.id}
                    className="p-4 hover:bg-slate-850/50 transition-colors flex flex-col md:flex-row md:items-center justify-between gap-4"
                  >
                    <div className="flex items-start gap-3.5 min-w-0">
                      <img
                        src={prop.imageUrls[0] || 'https://picsum.photos/id/104/400/300'}
                        alt={prop.title}
                        className="w-16 h-16 rounded-xl object-cover border border-slate-800 shrink-0 bg-slate-950"
                      />
                      <div className="space-y-1 min-w-0">
                        <div className="flex items-center gap-2 flex-wrap">
                          <h4 className="text-sm font-bold text-white truncate">{prop.title}</h4>
                          <span
                            className={`text-[10px] px-2 py-0.5 rounded-md font-semibold ${
                              prop.type === 'بيع'
                                ? 'bg-amber-500/10 text-amber-400 border border-amber-500/20'
                                : 'bg-blue-500/10 text-blue-400 border border-blue-500/20'
                            }`}
                          >
                            {prop.type}
                          </span>
                          {prop.isFeatured && (
                            <span className="text-[10px] bg-yellow-500/10 text-yellow-400 border border-yellow-500/30 px-2 py-0.5 rounded-md flex items-center gap-0.5">
                              <Star className="w-2.5 h-2.5 fill-current" />
                              مميز
                            </span>
                          )}
                          {!prop.isAvailable && (
                            <span className="text-[10px] bg-rose-500/10 text-rose-400 border border-rose-500/20 px-2 py-0.5 rounded-md">
                              غير متاح / محجوز
                            </span>
                          )}
                        </div>

                        <p className="text-xs text-slate-400 flex items-center gap-2 flex-wrap">
                          <span className="flex items-center gap-1">
                            <MapPin className="w-3 h-3 text-amber-500" />
                            {prop.neighborhood}
                          </span>
                          <span>•</span>
                          <span className="text-amber-400 font-mono font-bold">
                            {formatPrice(prop.price, prop.currency)}
                          </span>
                          <span>•</span>
                          <span>{prop.area} م²</span>
                        </p>
                      </div>
                    </div>

                    {/* Property Item Quick Actions */}
                    <div className="flex items-center gap-1.5 self-end md:self-center shrink-0">
                      <button
                        onClick={() => handleToggleFeatured(prop)}
                        title={prop.isFeatured ? 'إلغاء التمييز' : 'تمييز العقار'}
                        className={`p-2 rounded-xl text-xs border transition-colors ${
                          prop.isFeatured
                            ? 'bg-yellow-500/20 border-yellow-500/40 text-yellow-300'
                            : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-white'
                        }`}
                      >
                        <Star className="w-3.5 h-3.5" />
                      </button>

                      <button
                        onClick={() => handleToggleAvailability(prop)}
                        title={prop.isAvailable ? 'تعيين كغير متاح' : 'تعيين كمتاح'}
                        className={`p-2 rounded-xl text-xs border transition-colors ${
                          prop.isAvailable
                            ? 'bg-slate-950 border-slate-800 text-emerald-400'
                            : 'bg-rose-500/10 border-rose-500/30 text-rose-400'
                        }`}
                      >
                        {prop.isAvailable ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
                      </button>

                      <button
                        onClick={() => handleOpenEditProperty(prop)}
                        className="flex items-center gap-1 bg-slate-950 hover:bg-slate-800 text-slate-200 text-xs px-3 py-2 rounded-xl border border-slate-800 transition-colors"
                      >
                        <Edit className="w-3.5 h-3.5 text-amber-400" />
                        تعديل
                      </button>

                      <button
                        onClick={() => handleDeletePropertyConfirm(prop.id)}
                        disabled={deletingId === prop.id}
                        className="flex items-center gap-1 bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 text-xs px-3 py-2 rounded-xl border border-rose-500/20 transition-colors"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        حذف
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* SUB TAB 3: INVESTMENTS MANAGEMENT */}
      {activeSubTab === 'investments' && (
        <div className="space-y-4">
          <div className="bg-slate-900 border border-slate-800 p-4 rounded-2xl flex items-center justify-between">
            <h3 className="text-sm font-bold text-white">فرص الاستثمار المتاحة</h3>
            <button
              onClick={() => setShowAddInvestmentModal(true)}
              className="bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs px-3.5 py-2 rounded-xl transition-all flex items-center gap-1.5 shadow-md"
            >
              <Plus className="w-4 h-4" />
              إضافة فرصة استثمار
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {investments.map((inv) => (
              <div key={inv.id} className="bg-slate-900 border border-slate-800 rounded-2xl p-5 space-y-3 relative">
                <div className="flex items-start justify-between gap-2">
                  <h4 className="text-sm font-bold text-white">{inv.title}</h4>
                  <button
                    onClick={() => handleDeleteInvestmentConfirm(inv.id)}
                    className="text-rose-400 hover:text-rose-300 p-1.5 bg-rose-500/10 rounded-lg border border-rose-500/20"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>

                <p className="text-xs text-slate-300 leading-relaxed">{inv.description}</p>

                <div className="pt-2 border-t border-slate-800 flex items-center justify-between text-xs text-slate-400">
                  <span>الحد الأدنى: ${inv.minAmount.toLocaleString()}</span>
                  <span className="text-emerald-400 font-bold">{inv.expectedReturn}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* SUB TAB 4: JOBS MANAGEMENT */}
      {activeSubTab === 'jobs' && (
        <div className="space-y-4">
          <div className="bg-slate-900 border border-slate-800 p-4 rounded-2xl flex items-center justify-between">
            <h3 className="text-sm font-bold text-white">الفرص الوظيفية الشاغرة بدير الزور</h3>
            <button
              onClick={() => setShowAddJobModal(true)}
              className="bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs px-3.5 py-2 rounded-xl transition-all flex items-center gap-1.5 shadow-md"
            >
              <Plus className="w-4 h-4" />
              إضافة وظيفة جديدة
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {jobs.map((j) => (
              <div key={j.id} className="bg-slate-900 border border-slate-800 rounded-2xl p-5 space-y-3">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h4 className="text-sm font-bold text-white">{j.title}</h4>
                    <span className="text-[11px] text-amber-400">{j.company}</span>
                  </div>
                  <button
                    onClick={() => handleDeleteJobConfirm(j.id)}
                    className="text-rose-400 hover:text-rose-300 p-1.5 bg-rose-500/10 rounded-lg border border-rose-500/20"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>

                <p className="text-xs text-slate-300 leading-relaxed">{j.description}</p>

                <div className="bg-slate-950 p-2.5 rounded-xl border border-slate-800/60 text-[11px] text-slate-400">
                  <span className="font-semibold text-slate-300 block">المتطلبات:</span>
                  {j.requirements}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* SUB TAB 5: FIREBASE STATUS & CONFIG */}
      {activeSubTab === 'firebase' && (
        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 space-y-6">
          <div className="space-y-1">
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <Layers className="w-5 h-5 text-amber-400" />
              حالة اتصال قاعدة البيانات (Firebase Realtime DB)
            </h3>
            <p className="text-xs text-slate-400">
              يستخدم التطبيق الفايربيز لحفظ واسترجاع كافة البيانات المباشرة
            </p>
          </div>

          <div className="bg-slate-950 border border-slate-800 rounded-2xl p-4 space-y-3">
            <div className="flex items-center justify-between text-xs">
              <span className="text-slate-400">عنوان قاعدة البيانات (Endpoint):</span>
              <span className="font-mono text-amber-400 text-[11px] dir-ltr">
                al-khalil-real-estate-69db1-default-rtdb.asia-southeast1.firebasedatabase.app
              </span>
            </div>

            <div className="flex items-center justify-between text-xs border-t border-slate-800/80 pt-3">
              <span className="text-slate-400">حالة الربط الحالي:</span>
              <span className="text-emerald-400 font-bold flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                متصل وجاهز للاستقبال والإرسال
              </span>
            </div>
          </div>

          <div className="space-y-3">
            <h4 className="text-xs font-bold text-white">إحصائية البيانات المحملة حالياً:</h4>
            <div className="grid grid-cols-3 gap-3 text-center text-xs">
              <div className="bg-slate-950 p-3 rounded-xl border border-slate-800">
                <span className="text-slate-400 block text-[10px]">العقارات</span>
                <span className="text-amber-400 font-bold font-mono text-base">{properties.length}</span>
              </div>
              <div className="bg-slate-950 p-3 rounded-xl border border-slate-800">
                <span className="text-slate-400 block text-[10px]">الاستثمارات</span>
                <span className="text-amber-400 font-bold font-mono text-base">{investments.length}</span>
              </div>
              <div className="bg-slate-950 p-3 rounded-xl border border-slate-800">
                <span className="text-slate-400 block text-[10px]">الوظائف</span>
                <span className="text-amber-400 font-bold font-mono text-base">{jobs.length}</span>
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-slate-800 flex justify-end">
            <button
              onClick={() => refreshFirebaseData()}
              className="bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs px-5 py-2.5 rounded-xl transition-all flex items-center gap-2"
            >
              <RefreshCw className="w-4 h-4" />
              إعادة المزامنـة الآن
            </button>
          </div>
        </div>
      )}

      {/* MODAL: EDIT / ADD PROPERTY */}
      {(showAddPropertyModal || editingProperty) && (
        <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-md z-50 flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl max-w-2xl w-full p-6 space-y-5 my-8 shadow-2xl relative">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <h3 className="text-base font-bold text-white">
                {editingProperty ? 'تعديل بيانات العقار' : 'إضافة عقار جديد للمؤسسة'}
              </h3>
              <button
                onClick={() => {
                  setShowAddPropertyModal(false);
                  setEditingProperty(null);
                }}
                className="text-slate-400 hover:text-white text-xs p-1"
              >
                إغلاق ✕
              </button>
            </div>

            <form onSubmit={handleSaveProperty} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-[11px] text-slate-300">عنوان العقار *</label>
                  <input
                    type="text"
                    value={propTitle}
                    onChange={(e) => setPropTitle(e.target.value)}
                    required
                    placeholder="مثال: شقة سوبر ديلوكس بالقصور"
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[11px] text-slate-300">نوع العقار</label>
                  <select
                    value={propType}
                    onChange={(e) => setPropType(e.target.value as PropertyType)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white"
                  >
                    <option value="بيع">بيع</option>
                    <option value="إيجار">إيجار</option>
                    <option value="رهن">رهن</option>
                    <option value="إكساء">إكساء</option>
                    <option value="أراضي">أراضي</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="space-y-1">
                  <label className="text-[11px] text-slate-300">السعر *</label>
                  <input
                    type="number"
                    value={propPrice}
                    onChange={(e) => setPropPrice(e.target.value)}
                    required
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[11px] text-slate-300">العملة</label>
                  <select
                    value={propCurrency}
                    onChange={(e) => setPropCurrency(e.target.value as Currency)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white"
                  >
                    <option value="USD">دولار أمريكي ($)</option>
                    <option value="SYP">ليرة سورية (ل.س)</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="text-[11px] text-slate-300">الحي / المنطقة (دير الزور)</label>
                  <input
                    type="text"
                    value={propNeighborhood}
                    onChange={(e) => setPropNeighborhood(e.target.value)}
                    placeholder="القصور، الجبيلة..."
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white"
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div className="space-y-1">
                  <label className="text-[11px] text-slate-300">الغرف</label>
                  <input
                    type="number"
                    value={propRooms}
                    onChange={(e) => setPropRooms(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[11px] text-slate-300">الحمامات</label>
                  <input
                    type="number"
                    value={propBathrooms}
                    onChange={(e) => setPropBathrooms(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[11px] text-slate-300">المساحة (م²)</label>
                  <input
                    type="number"
                    value={propArea}
                    onChange={(e) => setPropArea(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-[11px] text-slate-300">الوصف الشامل</label>
                <textarea
                  value={propDescription}
                  onChange={(e) => setPropDescription(e.target.value)}
                  rows={3}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-xs text-white"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2 border-t border-slate-800">
                <button
                  type="button"
                  onClick={() => {
                    setShowAddPropertyModal(false);
                    setEditingProperty(null);
                  }}
                  className="bg-slate-800 text-slate-300 text-xs px-4 py-2 rounded-xl"
                >
                  إلغاء
                </button>
                <button
                  type="submit"
                  className="bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs px-5 py-2 rounded-xl"
                >
                  حفظ في الفايربيز
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL: ADD INVESTMENT */}
      {showAddInvestmentModal && (
        <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-md z-50 flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl max-w-md w-full p-6 space-y-4 shadow-2xl">
            <h3 className="text-base font-bold text-white border-b border-slate-800 pb-2">
              إضافة فرصة استثمارية جديدة
            </h3>
            <form onSubmit={handleSaveInvestment} className="space-y-3">
              <input
                type="text"
                placeholder="عنوان المشروع الاستثماري"
                value={invTitle}
                onChange={(e) => setInvTitle(e.target.value)}
                required
                className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-xs text-white"
              />
              <textarea
                placeholder="تفاصيل العائد والاستثمار..."
                value={invDesc}
                onChange={(e) => setInvDesc(e.target.value)}
                rows={3}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-xs text-white"
              />
              <div className="grid grid-cols-2 gap-2">
                <input
                  type="number"
                  placeholder="الحد الأدنى ($)"
                  value={invMinAmount}
                  onChange={(e) => setInvMinAmount(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-xs text-white"
                />
                <input
                  type="text"
                  placeholder="العائد المتوقع (مثلاً: 20% سنوياً)"
                  value={invReturn}
                  onChange={(e) => setInvReturn(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-xs text-white"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowAddInvestmentModal(false)}
                  className="bg-slate-800 text-slate-300 text-xs px-3 py-2 rounded-xl"
                >
                  إلغاء
                </button>
                <button type="submit" className="bg-amber-500 text-slate-950 font-bold text-xs px-4 py-2 rounded-xl">
                  نشر الاستثمار
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL: ADD JOB */}
      {showAddJobModal && (
        <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-md z-50 flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl max-w-md w-full p-6 space-y-4 shadow-2xl">
            <h3 className="text-base font-bold text-white border-b border-slate-800 pb-2">
              إضافة فرصة عمل شاغرة
            </h3>
            <form onSubmit={handleSaveJob} className="space-y-3">
              <input
                type="text"
                placeholder="المسمى الوظيفي (مثال: مهندس معماري)"
                value={jobTitle}
                onChange={(e) => setJobTitle(e.target.value)}
                required
                className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-xs text-white"
              />
              <textarea
                placeholder="الوصف الوظيفي والمهام..."
                value={jobDesc}
                onChange={(e) => setJobDesc(e.target.value)}
                rows={2}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-xs text-white"
              />
              <textarea
                placeholder="المتطلبات والخبرات المطلوبة..."
                value={jobReqs}
                onChange={(e) => setJobReqs(e.target.value)}
                rows={2}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-xs text-white"
              />

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowAddJobModal(false)}
                  className="bg-slate-800 text-slate-300 text-xs px-3 py-2 rounded-xl"
                >
                  إلغاء
                </button>
                <button type="submit" className="bg-amber-500 text-slate-950 font-bold text-xs px-4 py-2 rounded-xl">
                  نشر الوظيفة
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
