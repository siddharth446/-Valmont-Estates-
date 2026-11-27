import { useMemo, useState } from 'react';
import {
  ArrowRight,
  Bookmark,
  Check,
  GitCompareArrows,
  LayoutGrid,
  List,
  RotateCcw,
  Search,
  SlidersHorizontal,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { formatCurrency, PROPERTIES } from '../data/properties';
import type {
  CurrencyCode,
  GlobalMarketRegion,
  Property,
  PropertyCategory,
} from '../types/realEstate';
import { ResilientImage } from './ResilientImage';

interface PropertyListingsSectionProps {
  onSelectProperty: (property: Property) => void;
  onRequestAuth: (reason?: string) => void;
  compareIds: string[];
  onToggleCompare: (propertyId: string) => void;
}

type CategoryFilter = 'All' | PropertyCategory;
type RegionFilter = 'All Markets' | GlobalMarketRegion;
type PriceRangeFilter = 'all' | 'under-8m' | '8m-15m' | 'over-15m';
type SortOption = 'featured' | 'price-desc' | 'price-asc' | 'sqft-desc';

const CATEGORIES: CategoryFilter[] = [
  'All',
  'Coastal Villa',
  'Penthouse',
  'Alpine Estate',
  'Sanctuary',
];

const MARKET_REGIONS: RegionFilter[] = [
  'All Markets',
  'North America',
  'Europe',
  'Asia-Pacific',
];

export function PropertyListingsSection({
  onSelectProperty,
  onRequestAuth,
  compareIds,
  onToggleCompare,
}: PropertyListingsSectionProps) {
  const { user, currency, setCurrency, savedProperties, toggleSavedProperty } =
    useAuth();

  const [searchQuery, setSearchQuery] = useState('');
  const [category, setCategory] = useState<CategoryFilter>('All');
  const [marketRegion, setMarketRegion] = useState<RegionFilter>('All Markets');
  const [priceRange, setPriceRange] = useState<PriceRangeFilter>('all');
  const [minBeds, setMinBeds] = useState<number>(0);
  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [savedOnly, setSavedOnly] = useState(false);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [showAll, setShowAll] = useState(false);
  const [savingId, setSavingId] = useState<string | null>(null);

  const savedIds = useMemo(
    () => new Set(savedProperties.map((item) => item.propertyId)),
    [savedProperties],
  );

  const hasActiveFilters =
    searchQuery.trim() !== '' ||
    category !== 'All' ||
    marketRegion !== 'All Markets' ||
    priceRange !== 'all' ||
    minBeds > 0 ||
    savedOnly ||
    sortBy !== 'featured';

  const filteredProperties = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    const list = PROPERTIES.filter((prop) => {
      if (q) {
        const haystack =
          `${prop.title} ${prop.location} ${prop.region} ${prop.architect} ${prop.category}`.toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      if (category !== 'All' && prop.category !== category) return false;
      if (marketRegion !== 'All Markets' && prop.marketRegion !== marketRegion) {
        return false;
      }
      if (priceRange === 'under-8m' && prop.priceUsd >= 8000000) return false;
      if (
        priceRange === '8m-15m' &&
        (prop.priceUsd < 8000000 || prop.priceUsd > 15000000)
      ) {
        return false;
      }
      if (priceRange === 'over-15m' && prop.priceUsd <= 15000000) return false;
      if (minBeds > 0 && prop.bedrooms < minBeds) return false;
      if (savedOnly && !savedIds.has(prop.id)) return false;
      return true;
    });

    const sorted = [...list];
    if (sortBy === 'price-desc') {
      sorted.sort((a, b) => b.priceUsd - a.priceUsd);
    } else if (sortBy === 'price-asc') {
      sorted.sort((a, b) => a.priceUsd - b.priceUsd);
    } else if (sortBy === 'sqft-desc') {
      sorted.sort((a, b) => b.sqft - a.sqft);
    }
    return sorted;
  }, [
    searchQuery,
    category,
    marketRegion,
    priceRange,
    minBeds,
    sortBy,
    savedOnly,
    savedIds,
  ]);

  const portfolioStats = useMemo(() => {
    if (filteredProperties.length === 0) {
      return { avgPricePerSqft: 0, avgYield: 0, totalVolume: 0 };
    }
    const totalVolume = filteredProperties.reduce((acc, p) => acc + p.priceUsd, 0);
    const totalSqft = filteredProperties.reduce((acc, p) => acc + p.sqft, 0);
    const avgYield =
      filteredProperties.reduce((acc, p) => acc + p.projectedYieldPct, 0) /
      filteredProperties.length;
    return {
      avgPricePerSqft: Math.round(totalVolume / totalSqft),
      avgYield,
      totalVolume,
    };
  }, [filteredProperties]);

  const visibleProperties =
    showAll || hasActiveFilters
      ? filteredProperties
      : filteredProperties.slice(0, 6);

  const handleResetFilters = () => {
    setSearchQuery('');
    setCategory('All');
    setMarketRegion('All Markets');
    setPriceRange('all');
    setMinBeds(0);
    setSortBy('featured');
    setSavedOnly(false);
  };

  const handleToggleSave = async (
    e: React.MouseEvent,
    property: Property,
  ) => {
    e.stopPropagation();
    if (!user) {
      onRequestAuth(`Sign in to save ${property.title} to your private shortlist.`);
      return;
    }
    setSavingId(property.id);
    try {
      await toggleSavedProperty(property);
    } finally {
      setSavingId(null);
    }
  };

  return (
    <section
      id="properties"
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-14 md:py-20"
    >
      {/* Header Row */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
        <div>
          <p className="text-xs tracking-[0.22em] uppercase text-[#9A7B4F] font-semibold mb-2">
            Curated Residences
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-[#0F141E] font-semibold tracking-tight mb-2">
            Featured Collections
          </h2>
          <p className="text-neutral-600 text-sm sm:text-base max-w-lg">
            Explore our hand-picked selection of architectural properties across
            North America, Europe, and Asia-Pacific.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {/* Global Region Filter */}
          <div
            role="group"
            aria-label="Global market region"
            className="inline-flex items-center p-1 bg-[#F3F1EC] rounded-lg overflow-x-auto max-w-full"
          >
            {MARKET_REGIONS.map((region) => (
              <button
                key={region}
                type="button"
                onClick={() => setMarketRegion(region)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  marketRegion === region
                    ? 'bg-white text-[#090E1A] shadow-xs font-semibold'
                    : 'text-neutral-600 hover:text-[#090E1A]'
                }`}
              >
                {region}
              </button>
            ))}
          </div>

          {/* Currency Switcher */}
          <div
            role="group"
            aria-label="Currency selector"
            className="inline-flex items-center p-1 bg-[#F3F1EC] rounded-lg"
          >
            {(['USD', 'EUR', 'GBP'] as CurrencyCode[]).map((code) => (
              <button
                key={code}
                type="button"
                onClick={() => void setCurrency(code)}
                className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  currency === code
                    ? 'bg-white text-[#090E1A] shadow-xs'
                    : 'text-neutral-600 hover:text-[#090E1A]'
                }`}
              >
                {code}
              </button>
            ))}
          </div>

          {/* Grid / List View Toggle */}
          <div
            role="group"
            aria-label="Layout view"
            className="inline-flex items-center p-1 bg-[#F3F1EC] rounded-lg"
          >
            <button
              type="button"
              aria-label="Grid view"
              onClick={() => setViewMode('grid')}
              className={`p-2 rounded-md transition-colors cursor-pointer ${
                viewMode === 'grid'
                  ? 'bg-white text-[#090E1A] shadow-xs'
                  : 'text-neutral-500 hover:text-[#090E1A]'
              }`}
            >
              <LayoutGrid className="w-4 h-4" />
            </button>
            <button
              type="button"
              aria-label="List view"
              onClick={() => setViewMode('list')}
              className={`p-2 rounded-md transition-colors cursor-pointer ${
                viewMode === 'list'
                  ? 'bg-white text-[#090E1A] shadow-xs'
                  : 'text-neutral-500 hover:text-[#090E1A]'
              }`}
            >
              <List className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Advanced Search & Filter Bar */}
      <div className="bg-[#F8F7F4] border border-neutral-200/80 rounded-2xl p-4 sm:p-5 mb-10 space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
          {/* Keyword Search */}
          <div className="md:col-span-5 relative">
            <Search className="w-4 h-4 text-neutral-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search city, residence, or architect..."
              aria-label="Search residences"
              className="w-full h-11 pl-10 pr-4 bg-white border border-neutral-200 rounded-xl text-sm text-[#0F141E] placeholder:text-neutral-400 focus:outline-none focus:border-[#9A7B4F]"
            />
          </div>

          {/* Price Bracket */}
          <div className="md:col-span-3">
            <select
              value={priceRange}
              onChange={(e) => setPriceRange(e.target.value as PriceRangeFilter)}
              aria-label="Filter by price range"
              className="w-full h-11 px-3.5 bg-white border border-neutral-200 rounded-xl text-sm text-[#0F141E] focus:outline-none focus:border-[#9A7B4F] cursor-pointer"
            >
              <option value="all">Any Valuation</option>
              <option value="under-8m">Under $8M</option>
              <option value="8m-15m">$8M – $15M</option>
              <option value="over-15m">$15M+</option>
            </select>
          </div>

          {/* Min Bedrooms */}
          <div className="md:col-span-2">
            <select
              value={minBeds}
              onChange={(e) => setMinBeds(Number(e.target.value))}
              aria-label="Filter by minimum bedrooms"
              className="w-full h-11 px-3.5 bg-white border border-neutral-200 rounded-xl text-sm text-[#0F141E] focus:outline-none focus:border-[#9A7B4F] cursor-pointer"
            >
              <option value={0}>Any Beds</option>
              <option value={4}>4+ Beds</option>
              <option value={5}>5+ Beds</option>
              <option value={6}>6+ Beds</option>
              <option value={7}>7+ Beds</option>
            </select>
          </div>

          {/* Sort Order */}
          <div className="md:col-span-2">
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              aria-label="Sort properties"
              className="w-full h-11 px-3.5 bg-white border border-neutral-200 rounded-xl text-sm text-[#0F141E] focus:outline-none focus:border-[#9A7B4F] cursor-pointer"
            >
              <option value="featured">Featured Order</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="sqft-desc">Largest Area</option>
            </select>
          </div>
        </div>

        {/* Category Filter Tabs & Shortlist Toggle */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
          <div className="flex flex-wrap items-center gap-1.5">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`px-3.5 py-2 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  category === cat
                    ? 'bg-[#090E1A] text-white'
                    : 'bg-white text-neutral-600 border border-neutral-200 hover:border-neutral-300 hover:text-[#090E1A]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => {
                if (!user) {
                  onRequestAuth('Sign in to view your saved property shortlist.');
                  return;
                }
                setSavedOnly((prev) => !prev);
              }}
              className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                savedOnly
                  ? 'bg-[#9A7B4F] text-white'
                  : 'bg-white border border-neutral-200 text-neutral-700 hover:border-[#9A7B4F]'
              }`}
            >
              <Bookmark className="w-3.5 h-3.5" />
              <span>
                Saved Shortlist{user ? ` (${savedProperties.length})` : ''}
              </span>
            </button>

            {hasActiveFilters && (
              <button
                type="button"
                onClick={handleResetFilters}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-neutral-600 hover:text-[#090E1A] cursor-pointer whitespace-nowrap shrink-0"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reset</span>
              </button>
            )}
          </div>
        </div>

        {/* Live Filtered Portfolio Valuation Strip */}
        <div className="flex flex-wrap items-center justify-between gap-4 text-xs text-neutral-500 pt-3 border-t border-neutral-200/70">
          <span className="inline-flex items-center gap-1.5">
            <SlidersHorizontal className="w-3.5 h-3.5 text-[#9A7B4F]" />
            <span className="tabular-nums">
              Showing {visibleProperties.length} of {filteredProperties.length}{' '}
              curated residences
            </span>
          </span>

          {filteredProperties.length > 0 && (
            <div className="flex flex-wrap items-center gap-4 tabular-nums">
              <span>
                Avg.{' '}
                <strong className="text-[#0F141E] font-semibold">
                  {formatCurrency(portfolioStats.avgPricePerSqft, currency)}
                </strong>
                /sq ft
              </span>
              <span aria-hidden="true">·</span>
              <span>
                Avg. Yield{' '}
                <strong className="text-[#0F141E] font-semibold">
                  {portfolioStats.avgYield.toFixed(1)}%
                </strong>
              </span>
              <span aria-hidden="true">·</span>
              <span>
                Compare up to 3 ({compareIds.length}/3 selected)
              </span>
            </div>
          )}
        </div>
      </div>

      {/* Empty State */}
      {visibleProperties.length === 0 ? (
        <div className="rounded-2xl border border-neutral-200 bg-[#F8F7F4] p-12 text-center">
          <p className="font-serif text-2xl text-[#0F141E] mb-2">
            No residences match these exact criteria
          </p>
          <p className="text-sm text-neutral-600 mb-6">
            Adjust your valuation bracket or clear filters to explore the full
            international portfolio.
          </p>
          <button
            type="button"
            onClick={handleResetFilters}
            className="px-5 py-2.5 rounded-full bg-[#090E1A] text-white text-xs font-medium hover:bg-[#161F33] transition-colors cursor-pointer"
          >
            Clear All Filters
          </button>
        </div>
      ) : viewMode === 'grid' ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7">
          {visibleProperties.map((property, index) => {
            const isSaved = savedIds.has(property.id);
            const isCompared = compareIds.includes(property.id);
            const isMarquee =
              !hasActiveFilters && index === 0 && visibleProperties.length >= 3;

            return (
              <article
                key={property.id}
                onClick={() => onSelectProperty(property)}
                className={`group cursor-pointer rounded-2xl overflow-hidden bg-white border border-neutral-200/80 hover:border-[#9A7B4F]/60 transition-all duration-200 flex flex-col ${
                  isMarquee ? 'md:col-span-2 lg:col-span-2' : ''
                }`}
              >
                <div
                  className={`relative overflow-hidden bg-neutral-900 ${
                    isMarquee ? 'aspect-[16/9]' : 'aspect-[4/3]'
                  }`}
                >
                  <ResilientImage
                    src={property.imageUrl}
                    alt={`${property.title} in ${property.location}`}
                    fallbackTitle={property.title}
                    className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                  />
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent"
                    aria-hidden="true"
                  />

                  {/* Top-Right Action Controls: Compare & Save */}
                  <div className="absolute top-4 right-4 flex items-center gap-2">
                    <button
                      type="button"
                      aria-label={
                        isCompared
                          ? `Remove ${property.title} from comparison`
                          : `Add ${property.title} to comparison`
                      }
                      onClick={(e) => {
                        e.stopPropagation();
                        onToggleCompare(property.id);
                      }}
                      className={`h-10 px-3 rounded-full flex items-center gap-1.5 text-xs font-medium backdrop-blur-md transition-colors cursor-pointer ${
                        isCompared
                          ? 'bg-white text-[#090E1A]'
                          : 'bg-black/40 text-white hover:bg-black/65'
                      }`}
                    >
                      {isCompared ? (
                        <Check className="w-3.5 h-3.5 text-[#9A7B4F]" />
                      ) : (
                        <GitCompareArrows className="w-3.5 h-3.5" />
                      )}
                      <span>{isCompared ? 'Comparing' : 'Compare'}</span>
                    </button>

                    <button
                      type="button"
                      aria-label={
                        isSaved
                          ? `Remove ${property.title} from shortlist`
                          : `Save ${property.title} to shortlist`
                      }
                      disabled={savingId === property.id}
                      onClick={(e) => void handleToggleSave(e, property)}
                      className={`w-10 h-10 rounded-full flex items-center justify-center backdrop-blur-md transition-colors cursor-pointer ${
                        isSaved
                          ? 'bg-[#9A7B4F] text-white'
                          : 'bg-black/40 text-white hover:bg-black/65'
                      }`}
                    >
                      <Bookmark
                        className={`w-4 h-4 ${isSaved ? 'fill-current' : ''}`}
                      />
                    </button>
                  </div>

                  {/* Overlay Editorial Caption */}
                  <div className="absolute inset-x-0 bottom-0 p-6 text-white">
                    <div className="flex items-center gap-2 text-xs text-neutral-200 mb-1.5">
                      <span>{property.category}</span>
                      {property.statusTag && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="text-[#E6C79C] font-medium">
                            {property.statusTag}
                          </span>
                        </>
                      )}
                    </div>
                    <h3 className="font-serif text-2xl sm:text-3xl font-semibold tracking-tight text-white">
                      {property.title}
                    </h3>
                    <p className="text-sm text-neutral-200 mt-1 tabular-nums">
                      {property.location} ·{' '}
                      <span className="font-semibold text-white">
                        {formatCurrency(property.priceUsd, currency)}
                      </span>
                    </p>
                  </div>
                </div>

                {/* Spec Strip */}
                <div className="p-5 flex items-center justify-between gap-4 bg-white mt-auto">
                  <div className="flex items-center gap-3 text-xs text-neutral-600 tabular-nums">
                    <span>{property.bedrooms} Beds</span>
                    <span aria-hidden="true">·</span>
                    <span>{property.bathrooms} Baths</span>
                    <span aria-hidden="true">·</span>
                    <span>{property.sqft.toLocaleString('en-US')} sq ft</span>
                  </div>

                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#090E1A] group-hover:text-[#9A7B4F] transition-colors whitespace-nowrap shrink-0">
                    <span>Details</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                  </span>
                </div>
              </article>
            );
          })}
        </div>
      ) : (
        <div className="space-y-4">
          {visibleProperties.map((property) => {
            const isSaved = savedIds.has(property.id);
            const isCompared = compareIds.includes(property.id);
            return (
              <article
                key={property.id}
                onClick={() => onSelectProperty(property)}
                className="group cursor-pointer rounded-2xl overflow-hidden bg-white border border-neutral-200 hover:border-[#9A7B4F]/60 transition-colors grid grid-cols-1 md:grid-cols-12 items-stretch"
              >
                <div className="md:col-span-4 aspect-[4/3] md:aspect-auto md:min-h-[210px] overflow-hidden bg-neutral-900">
                  <ResilientImage
                    src={property.imageUrl}
                    alt={`${property.title} in ${property.location}`}
                    fallbackTitle={property.title}
                    className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                  />
                </div>
                <div className="md:col-span-8 p-6 flex flex-col justify-between">
                  <div>
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <p className="text-xs text-neutral-500 mb-1">
                          {property.category} · {property.region}
                          {property.statusTag ? ` · ${property.statusTag}` : ''}
                        </p>
                        <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#0F141E]">
                          {property.title}
                        </h3>
                      </div>

                      <div className="flex items-center gap-2.5 shrink-0">
                        <span className="font-serif text-2xl font-semibold text-[#0F141E] tabular-nums mr-1">
                          {formatCurrency(property.priceUsd, currency)}
                        </span>
                        <button
                          type="button"
                          aria-label={
                            isCompared
                              ? 'Remove from comparison'
                              : 'Add to comparison'
                          }
                          onClick={(e) => {
                            e.stopPropagation();
                            onToggleCompare(property.id);
                          }}
                          className={`h-9 px-3 rounded-full text-xs font-medium border transition-colors cursor-pointer ${
                            isCompared
                              ? 'bg-[#090E1A] border-[#090E1A] text-white'
                              : 'border-neutral-200 text-neutral-600 hover:border-[#090E1A]'
                          }`}
                        >
                          {isCompared ? 'Comparing' : 'Compare'}
                        </button>
                        <button
                          type="button"
                          aria-label={
                            isSaved ? 'Remove from shortlist' : 'Save property'
                          }
                          onClick={(e) => void handleToggleSave(e, property)}
                          className={`w-9 h-9 rounded-full flex items-center justify-center border transition-colors cursor-pointer ${
                            isSaved
                              ? 'bg-[#9A7B4F] border-[#9A7B4F] text-white'
                              : 'border-neutral-200 text-neutral-600 hover:border-[#090E1A]'
                          }`}
                        >
                          <Bookmark
                            className={`w-4 h-4 ${isSaved ? 'fill-current' : ''}`}
                          />
                        </button>
                      </div>
                    </div>

                    <p className="text-sm text-neutral-600 mt-3 leading-relaxed">
                      {property.summary}
                    </p>
                  </div>

                  <div className="pt-4 mt-5 border-t border-neutral-200/80 flex flex-wrap items-center justify-between gap-4 text-xs text-neutral-600 tabular-nums">
                    <div className="flex items-center gap-3">
                      <span>{property.bedrooms} Bedrooms</span>
                      <span aria-hidden="true">·</span>
                      <span>{property.bathrooms} Bathrooms</span>
                      <span aria-hidden="true">·</span>
                      <span>{property.sqft.toLocaleString('en-US')} sq ft</span>
                      <span aria-hidden="true">·</span>
                      <span>Architect: {property.architect}</span>
                    </div>
                    <span className="inline-flex items-center gap-1.5 font-semibold text-[#090E1A] group-hover:text-[#9A7B4F]">
                      <span>View Residence</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* View All Listings Footer Action */}
      {!hasActiveFilters && filteredProperties.length > 6 && (
        <div className="mt-10 flex justify-center">
          <button
            type="button"
            onClick={() => setShowAll((prev) => !prev)}
            className="inline-flex items-center gap-2 text-sm font-medium text-[#090E1A] hover:text-[#9A7B4F] transition-colors cursor-pointer py-2 px-4"
          >
            <span>
              {showAll
                ? 'Show Featured Selection'
                : `View All Listings (${filteredProperties.length})`}
            </span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      )}
    </section>
  );
}
