export type CurrencyCode = 'USD' | 'EUR' | 'GBP';

export type PropertyCategory =
  | 'Coastal Villa'
  | 'Penthouse'
  | 'Alpine Estate'
  | 'Sanctuary';

export type GlobalMarketRegion =
  | 'North America'
  | 'Europe'
  | 'Asia-Pacific';

export interface SpatialZone {
  zone: string;
  sqft: number;
  detail: string;
}

export interface Property {
  id: string;
  title: string;
  location: string;
  region: string;
  marketRegion: GlobalMarketRegion;
  priceUsd: number;
  category: PropertyCategory;
  statusTag?: string;
  bedrooms: number;
  bathrooms: number;
  sqft: number;
  lotSize: string;
  yearBuilt: number;
  architect: string;
  energyRating: string;
  projectedYieldPct: number;
  imageUrl: string;
  galleryImages: string[];
  summary: string;
  description: string;
  highlights: string[];
  spatialBreakdown: SpatialZone[];
}

export interface SavedPropertyRecord {
  propertyId: string;
  userId: string;
  propertyTitle: string;
  location: string;
  priceUsd: number;
  notes?: string;
  createdAt?: unknown;
}

export type ServiceType =
  | 'Private Viewing'
  | 'Buy Property'
  | 'Sell Property'
  | 'Valuation'
  | 'Architectural Advisory';

export interface ConsultationRecord {
  id: string;
  userId: string;
  fullName: string;
  email: string;
  phone?: string;
  serviceType: ServiceType;
  propertyId?: string;
  propertyTitle?: string;
  preferredDate: string;
  notes?: string;
  status: 'requested' | 'confirmed' | 'cancelled';
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface MarketArticle {
  id: string;
  category: string;
  date: string;
  readTime: string;
  title: string;
  excerpt: string;
  imageUrl: string;
  author: string;
  authorRole: string;
  content: string[];
}

export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  role: string;
  location: string;
  propertyAcquired: string;
}

export interface AdvisoryService {
  number: string;
  title: ServiceType;
  headline: string;
  description: string;
  deliverable: string;
}
