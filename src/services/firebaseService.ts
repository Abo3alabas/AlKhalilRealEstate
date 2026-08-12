import { Property, Investment, Job } from '../types';

const FIREBASE_DB_URL = 'https://al-khalil-real-estate-69db1-default-rtdb.asia-southeast1.firebasedatabase.app';

export let isFirebasePermissionDenied = false;

export const ensureArray = <T = string>(val: any): T[] => {
  if (!val) return [];
  if (Array.isArray(val)) return val.filter(Boolean);
  if (typeof val === 'object') return Object.values(val).filter(Boolean) as T[];
  if (typeof val === 'string' || typeof val === 'number') return [val as any];
  return [];
};

const DEFAULT_FALLBACK_IMAGE = 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80';

const sanitizeProperty = (item: any): Property | null => {
  if (!item || typeof item !== 'object') return null;

  const title = String(item?.title || item?.Title || item?.name || item?.Name || '').trim();
  // Filter out invalid/empty items without a title
  if (!title) return null;

  const rawImages = ensureArray<string>(
    item?.imageUrls ||
      item?.ImageUrls ||
      item?.images ||
      item?.Images ||
      item?.image ||
      item?.Image ||
      item?.img ||
      item?.Img
  );
  const imageUrls = rawImages.length > 0 ? rawImages : [DEFAULT_FALLBACK_IMAGE];

  const type = String(item?.type || item?.Type || 'بيع');
  const neighborhood = String(
    item?.neighborhood || item?.Neighborhood || item?.location || item?.Location || 'دير الزور'
  ).trim();

  let whatsapp = String(item?.contactWhatsApp || item?.ContactWhatsApp || '963988123456');
  if (whatsapp.includes('wa.me/')) {
    const match = whatsapp.match(/wa\.me\/(\+?\d+)/);
    if (match) whatsapp = match[1];
  }

  return {
    id: String(item?.id || item?.Id || `prop_${Date.now()}_${Math.random().toString(36).substr(2, 4)}`),
    title: title,
    type: (type as any) || 'بيع',
    price: Number(item?.price ?? item?.Price) || 0,
    currency: (item?.currency || item?.Currency) === 'SYP' ? 'SYP' : 'USD',
    neighborhood: neighborhood || 'دير الزور',
    description: String(item?.description || item?.Description || '').trim(),
    rooms: Number(item?.rooms ?? item?.Rooms) || 0,
    bathrooms: Number(item?.bathrooms ?? item?.Bathrooms) || 0,
    area: Number(item?.area ?? item?.Area) || 0,
    floor: String(item?.floor ?? item?.Floor ?? '1'),
    hasElevator: Boolean(item?.hasElevator ?? item?.HasElevator),
    hasParking: Boolean(item?.hasParking ?? item?.HasParking),
    hasSecurity: Boolean(item?.hasSecurity ?? item?.HasSecurity),
    hasPool: Boolean(item?.hasPool ?? item?.HasPool),
    contactPhone: String(item?.contactPhone || item?.ContactPhone || '+963988123456'),
    contactWhatsApp: whatsapp,
    imageUrls: imageUrls,
    createdAt: String(item?.createdAt || item?.CreatedAt || new Date().toISOString().split('T')[0]),
    isAvailable: (item?.isAvailable ?? item?.IsAvailable) !== false,
    isApproved: (item?.isApproved ?? item?.IsApproved) !== false,
    isFeatured: Boolean(item?.isFeatured ?? item?.IsFeatured),
    isLand: Boolean((item?.isLand ?? item?.IsLand) || type === 'أراضي'),
  };
};

const sanitizeInvestment = (item: any): Investment | null => {
  if (!item || typeof item !== 'object') return null;
  const title = String(item?.title || item?.Title || '').trim();
  if (!title) return null;

  return {
    id: String(item?.id || item?.Id || `inv_${Date.now()}_${Math.random().toString(36).substr(2, 4)}`),
    title: title,
    description: String(item?.description || item?.Description || '').trim(),
    minAmount: Number(item?.minAmount ?? item?.MinAmount ?? item?.min_amount) || 0,
    expectedReturn: String(item?.expectedReturn || item?.ExpectedReturn || item?.expected_return || ''),
    contactInfo: String(item?.contactInfo || item?.ContactInfo || item?.contact_info || ''),
  };
};

const sanitizeJob = (item: any): Job | null => {
  if (!item || typeof item !== 'object') return null;
  const title = String(item?.title || item?.Title || '').trim();
  if (!title) return null;

  return {
    id: String(item?.id || item?.Id || `job_${Date.now()}_${Math.random().toString(36).substr(2, 4)}`),
    title: title,
    company: String(item?.company || item?.Company || ''),
    description: String(item?.description || item?.Description || '').trim(),
    requirements: String(item?.requirements || item?.Requirements || '').trim(),
    postedDate: String(item?.postedDate || item?.PostedDate || item?.createdAt || item?.CreatedAt || ''),
    contactInfo: String(item?.contactInfo || item?.ContactInfo || ''),
  };
};

const parseFirebaseList = <T>(data: any, mapper?: (item: any) => T | null): T[] => {
  if (!data) return [];
  if (data.error) {
    if (typeof data.error === 'string' && data.error.toLowerCase().includes('permission')) {
      isFirebasePermissionDenied = true;
    }
    return [];
  }

  let list: any[] = [];
  if (Array.isArray(data)) {
    list = data.filter((item) => item && typeof item === 'object' && !item.error);
  } else if (typeof data === 'object') {
    list = Object.keys(data)
      .filter((key) => key !== 'error' && data[key] && typeof data[key] === 'object')
      .map((key) => ({
        id: key,
        ...data[key],
      }));
  }

  if (mapper) {
    return list.map(mapper).filter((x): x is T => x !== null);
  }
  return list as T[];
};

export const fetchFirebaseProperties = async (): Promise<Property[]> => {
  try {
    isFirebasePermissionDenied = false;
    let res = await fetch(`${FIREBASE_DB_URL}/properties.json`);
    let data = res.ok ? await res.json() : null;

    if (!data || data.error) {
      if (data?.error?.toLowerCase().includes('permission')) isFirebasePermissionDenied = true;
      res = await fetch(`${FIREBASE_DB_URL}/Properties.json`);
      data = res.ok ? await res.json() : null;
    }

    if (!data || data.error) {
      if (data?.error?.toLowerCase().includes('permission')) isFirebasePermissionDenied = true;
      res = await fetch(`${FIREBASE_DB_URL}/.json`);
      const rootData = res.ok ? await res.json() : null;
      if (rootData && !rootData.error) {
        data = rootData.properties || rootData.Properties || rootData.RealEstate || rootData.realestate;
      } else if (rootData?.error?.toLowerCase().includes('permission')) {
        isFirebasePermissionDenied = true;
      }
    }

    return parseFirebaseList<Property>(data, sanitizeProperty);
  } catch (error) {
    console.warn('Error fetching properties from Firebase:', error);
    return [];
  }
};

export const fetchFirebaseInvestments = async (): Promise<Investment[]> => {
  try {
    let res = await fetch(`${FIREBASE_DB_URL}/investments.json`);
    let data = res.ok ? await res.json() : null;

    if (!data) {
      res = await fetch(`${FIREBASE_DB_URL}/Investments.json`);
      data = res.ok ? await res.json() : null;
    }

    if (!data) {
      res = await fetch(`${FIREBASE_DB_URL}/.json`);
      const rootData = res.ok ? await res.json() : null;
      if (rootData) {
        data = rootData.investments || rootData.Investments;
      }
    }

    return parseFirebaseList<Investment>(data, sanitizeInvestment);
  } catch (error) {
    console.warn('Error fetching investments from Firebase:', error);
    return [];
  }
};

export const fetchFirebaseJobs = async (): Promise<Job[]> => {
  try {
    let res = await fetch(`${FIREBASE_DB_URL}/jobs.json`);
    let data = res.ok ? await res.json() : null;

    if (!data) {
      res = await fetch(`${FIREBASE_DB_URL}/Jobs.json`);
      data = res.ok ? await res.json() : null;
    }

    if (!data) {
      res = await fetch(`${FIREBASE_DB_URL}/.json`);
      const rootData = res.ok ? await res.json() : null;
      if (rootData) {
        data = rootData.jobs || rootData.Jobs;
      }
    }

    return parseFirebaseList<Job>(data, sanitizeJob);
  } catch (error) {
    console.warn('Error fetching jobs from Firebase:', error);
    return [];
  }
};

export const pushFirebaseProperty = async (
  propertyData: Omit<Property, 'id' | 'createdAt' | 'isAvailable' | 'isApproved'>
): Promise<Property> => {
  const id = `prop_${Date.now()}`;
  const newProp: Property = {
    ...propertyData,
    id,
    createdAt: new Date().toISOString(),
    isAvailable: true,
    isApproved: true,
  };

  try {
    await fetch(`${FIREBASE_DB_URL}/properties/${id}.json`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(newProp),
    });
  } catch (err) {
    console.error('Failed to push property to Firebase:', err);
  }
  return newProp;
};

export const updateFirebaseProperty = async (id: string, updatedFields: Partial<Property>): Promise<void> => {
  try {
    await fetch(`${FIREBASE_DB_URL}/properties/${id}.json`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(updatedFields),
    });
  } catch (err) {
    console.error('Failed to update property in Firebase:', err);
  }
};

export const deleteFirebaseProperty = async (id: string): Promise<void> => {
  try {
    await fetch(`${FIREBASE_DB_URL}/properties/${id}.json`, {
      method: 'DELETE',
    });
  } catch (err) {
    console.error('Failed to delete property from Firebase:', err);
  }
};

export const pushFirebaseInvestment = async (invData: Omit<Investment, 'id'>): Promise<Investment> => {
  const id = `inv_${Date.now()}`;
  const newInv: Investment = { ...invData, id };
  try {
    await fetch(`${FIREBASE_DB_URL}/investments/${id}.json`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(newInv),
    });
  } catch (err) {
    console.error('Failed to push investment to Firebase:', err);
  }
  return newInv;
};

export const deleteFirebaseInvestment = async (id: string): Promise<void> => {
  try {
    await fetch(`${FIREBASE_DB_URL}/investments/${id}.json`, {
      method: 'DELETE',
    });
  } catch (err) {
    console.error('Failed to delete investment from Firebase:', err);
  }
};

export const pushFirebaseJob = async (jobData: Omit<Job, 'id'>): Promise<Job> => {
  const id = `job_${Date.now()}`;
  const newJob: Job = { ...jobData, id, postedDate: new Date().toISOString() };
  try {
    await fetch(`${FIREBASE_DB_URL}/jobs/${id}.json`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(newJob),
    });
  } catch (err) {
    console.error('Failed to push job to Firebase:', err);
  }
  return newJob;
};

export const deleteFirebaseJob = async (id: string): Promise<void> => {
  try {
    await fetch(`${FIREBASE_DB_URL}/jobs/${id}.json`, {
      method: 'DELETE',
    });
  } catch (err) {
    console.error('Failed to delete job from Firebase:', err);
  }
};

