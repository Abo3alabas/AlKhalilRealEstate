import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { Property, Investment, Job, LanguageCode, Currency, FilterState, PropertyType } from '../types';
import { translations } from '../data/translations';
import {
  fetchFirebaseProperties,
  fetchFirebaseInvestments,
  fetchFirebaseJobs,
  pushFirebaseProperty,
  updateFirebaseProperty,
  deleteFirebaseProperty,
  pushFirebaseInvestment,
  deleteFirebaseInvestment,
  pushFirebaseJob,
  deleteFirebaseJob,
} from '../services/firebaseService';

interface AppContextType {
  language: LanguageCode;
  setLanguage: (lang: LanguageCode) => void;
  currency: Currency;
  setCurrency: (curr: Currency) => void;
  t: (key: string, ...args: any[]) => string;
  properties: Property[];
  investments: Investment[];
  jobs: Job[];
  favorites: string[];
  isFirebaseLoading: boolean;
  refreshFirebaseData: () => Promise<void>;
  toggleFavorite: (id: string) => void;
  addProperty: (property: Omit<Property, 'id' | 'createdAt' | 'isAvailable' | 'isApproved'>) => Promise<void>;
  updateProperty: (id: string, updatedFields: Partial<Property>) => Promise<void>;
  deleteProperty: (id: string) => Promise<void>;
  addInvestment: (inv: Omit<Investment, 'id'>) => Promise<void>;
  deleteInvestment: (id: string) => Promise<void>;
  addJob: (job: Omit<Job, 'id'>) => Promise<void>;
  deleteJob: (id: string) => Promise<void>;
  selectedProperty: Property | null;
  setSelectedProperty: (prop: Property | null) => void;
  activeTab: 'home' | 'renovation' | 'investment' | 'jobs' | 'add-property' | 'mortgage-calc' | 'admin';
  setActiveTab: (tab: 'home' | 'renovation' | 'investment' | 'jobs' | 'add-property' | 'mortgage-calc' | 'admin') => void;
  filterState: FilterState;
  setFilterState: React.Dispatch<React.SetStateAction<FilterState>>;
  resetFilters: () => void;
  formatPrice: (price: number, originalCurrency: Currency) => string;
  isRTL: boolean;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

const USD_TO_SYP_RATE = 14500;

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguageState] = useState<LanguageCode>(() => {
    const saved = localStorage.getItem('alkhalil_lang');
    return (saved as LanguageCode) || 'ar';
  });

  const [currency, setCurrencyState] = useState<Currency>(() => {
    const saved = localStorage.getItem('alkhalil_currency');
    return (saved as Currency) || 'USD';
  });

  const [properties, setProperties] = useState<Property[]>([]);
  const [investments, setInvestments] = useState<Investment[]>([]);
  const [jobs, setJobs] = useState<Job[]>([]);
  const [isFirebaseLoading, setIsFirebaseLoading] = useState<boolean>(true);

  const [favorites, setFavorites] = useState<string[]>(() => {
    const saved = localStorage.getItem('alkhalil_favorites');
    return saved ? JSON.parse(saved) : [];
  });

  const [selectedProperty, setSelectedProperty] = useState<Property | null>(null);
  const [activeTab, setActiveTab] = useState<'home' | 'renovation' | 'investment' | 'jobs' | 'add-property' | 'mortgage-calc' | 'admin'>('home');

  const initialFilters: FilterState = {
    searchText: '',
    type: 'الكل',
    minPrice: '',
    maxPrice: '',
    neighborhood: '',
    minRooms: '',
    minArea: '',
  };

  const [filterState, setFilterState] = useState<FilterState>(initialFilters);

  const refreshFirebaseData = useCallback(async () => {
    setIsFirebaseLoading(true);
    try {
      const [fbProps, fbInvs, fbJobs] = await Promise.all([
        fetchFirebaseProperties(),
        fetchFirebaseInvestments(),
        fetchFirebaseJobs(),
      ]);
      setProperties(fbProps);
      setInvestments(fbInvs);
      setJobs(fbJobs);
    } catch (err) {
      console.warn('Error syncing with Firebase:', err);
      setProperties([]);
      setInvestments([]);
      setJobs([]);
    } finally {
      setIsFirebaseLoading(false);
    }
  }, []);

  useEffect(() => {
    // Clear legacy mock data from localStorage if present
    localStorage.removeItem('alkhalil_properties');
    refreshFirebaseData();
  }, [refreshFirebaseData]);

  const setLanguage = (lang: LanguageCode) => {
    setLanguageState(lang);
    localStorage.setItem('alkhalil_lang', lang);
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = lang;
  };

  const setCurrency = (curr: Currency) => {
    setCurrencyState(curr);
    localStorage.setItem('alkhalil_currency', curr);
  };

  useEffect(() => {
    document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = language;
  }, [language]);

  useEffect(() => {
    localStorage.setItem('alkhalil_favorites', JSON.stringify(favorites));
  }, [favorites]);

  const toggleFavorite = (id: string) => {
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const addProperty = async (newPropData: Omit<Property, 'id' | 'createdAt' | 'isAvailable' | 'isApproved'>) => {
    const newProp = await pushFirebaseProperty(newPropData);
    setProperties((prev) => [newProp, ...prev]);
  };

  const updateProperty = async (id: string, updatedFields: Partial<Property>) => {
    await updateFirebaseProperty(id, updatedFields);
    setProperties((prev) =>
      prev.map((prop) => (prop.id === id ? { ...prop, ...updatedFields } : prop))
    );
  };

  const deleteProperty = async (id: string) => {
    await deleteFirebaseProperty(id);
    setProperties((prev) => prev.filter((prop) => prop.id !== id));
  };

  const addInvestment = async (invData: Omit<Investment, 'id'>) => {
    const newInv = await pushFirebaseInvestment(invData);
    setInvestments((prev) => [newInv, ...prev]);
  };

  const deleteInvestment = async (id: string) => {
    await deleteFirebaseInvestment(id);
    setInvestments((prev) => prev.filter((inv) => inv.id !== id));
  };

  const addJob = async (jobData: Omit<Job, 'id'>) => {
    const newJob = await pushFirebaseJob(jobData);
    setJobs((prev) => [newJob, ...prev]);
  };

  const deleteJob = async (id: string) => {
    await deleteFirebaseJob(id);
    setJobs((prev) => prev.filter((job) => job.id !== id));
  };

  const resetFilters = () => {
    setFilterState(initialFilters);
  };

  const t = (key: string, ...args: any[]): string => {
    const dict = translations[language] || translations.ar;
    let template = dict[key] || translations.ar[key] || key;
    args.forEach((arg, index) => {
      template = template.replace(`{${index}}`, String(arg));
    });
    return template;
  };

  const formatPrice = (price: number, originalCurrency: Currency): string => {
    let finalAmount = price;

    if (currency === 'SYP' && originalCurrency === 'USD') {
      finalAmount = price * USD_TO_SYP_RATE;
    } else if (currency === 'USD' && originalCurrency === 'SYP') {
      finalAmount = price / USD_TO_SYP_RATE;
    }

    const formattedNumber = Math.round(finalAmount).toLocaleString();
    const symbol = currency === 'SYP' ? (language === 'ar' ? 'ل.س' : 'SYP') : '$';
    
    return `${formattedNumber} ${symbol}`;
  };

  const isRTL = language === 'ar';

  return (
    <AppContext.Provider
      value={{
        language,
        setLanguage,
        currency,
        setCurrency,
        t,
        properties,
        investments,
        jobs,
        favorites,
        isFirebaseLoading,
        refreshFirebaseData,
        toggleFavorite,
        addProperty,
        updateProperty,
        deleteProperty,
        addInvestment,
        deleteInvestment,
        addJob,
        deleteJob,
        selectedProperty,
        setSelectedProperty,
        activeTab,
        setActiveTab,
        filterState,
        setFilterState,
        resetFilters,
        formatPrice,
        isRTL,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
