export type PropertyType = 'بيع' | 'إيجار' | 'رهن' | 'إكساء' | 'أراضي';
export type Currency = 'USD' | 'SYP';
export type LanguageCode = 'ar' | 'en' | 'de' | 'tr' | 'bg';

export interface Property {
  id: string;
  title: string;
  type: PropertyType;
  price: number;
  currency: Currency;
  neighborhood: string;
  description: string;
  rooms: number;
  bathrooms: number;
  area: number; // in m²
  floor: string;
  hasElevator: boolean;
  hasParking: boolean;
  hasSecurity: boolean;
  hasPool: boolean;
  contactPhone: string;
  contactWhatsApp: string;
  imageUrls: string[];
  createdAt: string;
  isAvailable: boolean;
  isApproved: boolean;
  isFeatured?: boolean;
  isLand?: boolean;
}

export interface Investment {
  id: string;
  title: string;
  description: string;
  expectedReturn: string;
  minAmount: number;
  contactInfo: string;
  category: string;
  imageUrl?: string;
  duration?: string;
}

export interface Job {
  id: string;
  title: string;
  company: string;
  description: string;
  requirements: string;
  contactInfo: string;
  postedDate: string;
  location: string;
  type?: string;
  salary?: string;
}

export interface RenovationRequest {
  fullName: string;
  phone: string;
  propertyType: string;
  areaSize: number;
  renovationType: 'عظم إلى مفتاح' | 'ترميم جزئي' | 'ديكور فاخر' | 'إكساء تجاري';
  notes: string;
}

export interface FilterState {
  searchText: string;
  type: PropertyType | 'الكل';
  minPrice: string;
  maxPrice: string;
  neighborhood: string;
  minRooms: string;
  minArea: string;
}
