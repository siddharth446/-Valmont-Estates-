import { useMemo, useState } from 'react';
import {
  ArrowRight,
  Bookmark,
  Calculator,
  Check,
  GitCompareArrows,
  Layers,
  MapPin,
  X,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { formatCurrency } from '../data/properties';
import type { Property } from '../types/realEstate';
import { ResilientImage } from './ResilientImage';

interface PropertyDetailModalProps {
  property: Property | null;
  onClose: () => void;
  onBookViewing: (property: Property) => void;
  onRequestAuth: (reason?: string) => void;
  isCompared: boolean;
  onToggleCompare: (propertyId: string) => void;
}

export function PropertyDetailModal({
  property,
  onClose,
  onBookViewing,
  onRequestAuth,
  isCompared,
  onToggleCompare,
}: PropertyDetailModalProps) {
  const { user, currency, savedProperties, toggleSavedProperty } = useAuth();
  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [downPaymentPct, setDownPaymentPct] = useState(30);
  const [interestRate, setInterestRate] = useState(5.75);
  const [termYears, setTermYears] = useState(30);
  const [saving, setSaving] = useState(false);

  const isSaved = useMemo(
    () =>
      Boolean(
        property && savedProperties.some((item) => item.propertyId === property.id),
      ),
    [property, savedProperties],
  );

  const estimator = useMemo(() => {
    if (!property) return { monthlyPaymentUsd: 0, annualYieldUsd: 0 };
    const principal = property.priceUsd * (1 - downPaymentPct / 100);
    const monthlyRate = interestRate / 100 / 12;
    const numPayments = termYears * 12;
    const factor = Math.pow(1 + monthlyRate, numPayments);
    const monthlyPaymentUsd =
      monthlyRate > 0
        ? (principal * (monthlyRate * factor)) / (factor - 1)
        : principal / numPayments;
    const annualYieldUsd = property.priceUsd * (property.projectedYieldPct / 100);
    return {
      monthlyPaymentUsd: Math.round(monthlyPaymentUsd),
      annualYieldUsd: Math.round(annualYieldUsd),
    };
  }, [property, downPaymentPct, interestRate, termYears]);

  if (!property) return null;

  const currentImg =
    property.galleryImages[activeImageIdx] || property.imageUrl;
  const pricePerSqft = Math.round(property.priceUsd / property.sqft);

  const handleSave = async () => {
    if (!user) {
      onRequestAuth(`Sign in to save ${property.title} to your shortlist.`);
      return;
    }
    setSaving(true);
    try {
      await toggleSavedProperty(property);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${property.title} architectural dossier`}
      className="fixed inset-0 z-50 bg-[#090E1A]/75 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-white rounded-2xl max-w-5xl w-full max-h-[92vh] overflow-y-auto shadow-2xl border border-neutral-200"
      >
        {/* Top Action Bar */}
        <div className="sticky top-0 z-10 bg-white/95 backdrop-blur-md px-6 py-4 border-b border-neutral-200 flex items-center justify-between gap-4">
          <div className="min-w-0">
            <p className="text-xs text-neutral-500 flex items-center gap-1.5 truncate">
              <MapPin className="w-3.5 h-3.5 text-[#9A7B4F] shrink-0" />
              <span>
                {property.location} · {property.region}
              </span>
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#0F141E] truncate">
              {property.title}
            </h2>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => onToggleCompare(property.id)}
              className={`hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-medium border transition-colors cursor-pointer ${
                isCompared
                  ? 'bg-[#090E1A] border-[#090E1A] text-white'
                  : 'border-neutral-300 text-[#0F141E] hover:border-[#090E1A]'
              }`}
            >
              <GitCompareArrows className="w-3.5 h-3.5" />
              <span>{isCompared ? 'In Compare' : 'Compare'}</span>
            </button>

            <button
              type="button"
              disabled={saving}
              onClick={() => void handleSave()}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-medium border transition-colors cursor-pointer ${
                isSaved
                  ? 'bg-[#9A7B4F] border-[#9A7B4F] text-white'
                  : 'border-neutral-300 text-[#0F141E] hover:border-[#090E1A]'
              }`}
            >
              <Bookmark className={`w-3.5 h-3.5 ${isSaved ? 'fill-current' : ''}`} />
              <span>{isSaved ? 'Shortlisted' : 'Save'}</span>
            </button>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close residence dossier"
              className="w-10 h-10 rounded-lg border border-neutral-200 flex items-center justify-center text-neutral-600 hover:text-[#090E1A] hover:bg-neutral-50 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="p-6 sm:p-8 space-y-8">
          {/* Gallery */}
          <div className="space-y-3">
            <div className="rounded-xl overflow-hidden aspect-[16/9] bg-neutral-900">
              <ResilientImage
                src={currentImg}
                alt={`${property.title} view ${activeImageIdx + 1}`}
                fallbackTitle={property.title}
                className="w-full h-full object-cover"
              />
            </div>

            {property.galleryImages.length > 1 && (
              <div className="grid grid-cols-3 gap-3">
                {property.galleryImages.map((img, idx) => (
                  <button
                    key={img + idx}
                    type="button"
                    onClick={() => setActiveImageIdx(idx)}
                    className={`rounded-lg overflow-hidden aspect-[16/10] border-2 transition-opacity cursor-pointer ${
                      idx === activeImageIdx
                        ? 'border-[#9A7B4F] opacity-100'
                        : 'border-transparent opacity-70 hover:opacity-100'
                    }`}
                  >
                    <ResilientImage
                      src={img}
                      alt={`${property.title} thumbnail ${idx + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Primary Info + Investment Calculator */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-7 space-y-6">
              <div className="flex flex-wrap items-baseline justify-between gap-4 pb-5 border-b border-neutral-200">
                <div>
                  <span className="text-xs uppercase tracking-[0.18em] text-[#9A7B4F] font-semibold">
                    {property.category} · {property.marketRegion}
                  </span>
                  <div className="flex items-baseline gap-3 mt-1">
                    <p className="font-serif text-3xl sm:text-4xl font-semibold text-[#0F141E] tabular-nums">
                      {formatCurrency(property.priceUsd, currency)}
                    </p>
                    <span className="text-xs text-neutral-500 tabular-nums">
                      ({formatCurrency(pricePerSqft, currency)} / sq ft)
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-5 text-sm text-neutral-600 tabular-nums">
                  <div>
                    <p className="font-semibold text-[#0F141E]">
                      {property.bedrooms}
                    </p>
                    <p className="text-xs text-neutral-500">Bedrooms</p>
                  </div>
                  <div>
                    <p className="font-semibold text-[#0F141E]">
                      {property.bathrooms}
                    </p>
                    <p className="text-xs text-neutral-500">Bathrooms</p>
                  </div>
                  <div>
                    <p className="font-semibold text-[#0F141E]">
                      {property.sqft.toLocaleString('en-US')}
                    </p>
                    <p className="text-xs text-neutral-500">Sq Ft</p>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="font-serif text-2xl font-semibold text-[#0F141E] mb-3">
                  Architectural Overview
                </h3>
                <p className="text-sm sm:text-base text-neutral-600 leading-relaxed">
                  {property.description}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4 bg-[#F8F7F4] rounded-xl p-5 border border-neutral-200/80 text-sm">
                <div>
                  <p className="text-xs text-neutral-500">Lead Architect</p>
                  <p className="font-medium text-[#0F141E] mt-0.5">
                    {property.architect}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-neutral-500">Year Completed</p>
                  <p className="font-medium text-[#0F141E] mt-0.5 tabular-nums">
                    {property.yearBuilt}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-neutral-500">Estate Grounds</p>
                  <p className="font-medium text-[#0F141E] mt-0.5">
                    {property.lotSize}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-neutral-500">Sustainability</p>
                  <p className="font-medium text-[#0F141E] mt-0.5">
                    {property.energyRating}
                  </p>
                </div>
              </div>

              {/* Spatial Program / Wing Breakdown */}
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <Layers className="w-4 h-4 text-[#9A7B4F]" />
                  <h3 className="font-serif text-xl font-semibold text-[#0F141E]">
                    Spatial Program &amp; Wing Allocation
                  </h3>
                </div>
                <div className="divide-y divide-neutral-200 border border-neutral-200 rounded-xl overflow-hidden">
                  {property.spatialBreakdown.map((item) => (
                    <div
                      key={item.zone}
                      className="p-4 bg-white flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                    >
                      <div>
                        <p className="text-sm font-semibold text-[#0F141E]">
                          {item.zone}
                        </p>
                        <p className="text-xs text-neutral-500 mt-0.5">
                          {item.detail}
                        </p>
                      </div>
                      <span className="font-mono text-xs font-medium text-[#0F141E] tabular-nums shrink-0">
                        {item.sqft.toLocaleString('en-US')} sq ft
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="font-serif text-xl font-semibold text-[#0F141E] mb-3">
                  Signature Highlights
                </h3>
                <ul className="space-y-2.5">
                  {property.highlights.map((highlight) => (
                    <li
                      key={highlight}
                      className="flex items-start gap-2.5 text-sm text-neutral-700"
                    >
                      <Check className="w-4 h-4 text-[#9A7B4F] mt-0.5 shrink-0" />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Right Column: Interactive Mortgage & Yield Calculator + CTA */}
            <div className="lg:col-span-5 space-y-5">
              <div className="bg-[#090E1A] text-white rounded-2xl p-6 space-y-5 sticky top-24">
                <div className="flex items-center gap-2.5">
                  <Calculator className="w-4 h-4 text-[#E6C79C]" />
                  <h3 className="font-serif text-xl font-semibold">
                    Acquisition &amp; Yield Estimator
                  </h3>
                </div>

                <div className="space-y-4">
                  <div>
                    <div className="flex justify-between text-xs text-neutral-300 mb-1.5">
                      <span>Down Payment</span>
                      <span className="tabular-nums font-semibold text-white">
                        {downPaymentPct}% (
                        {formatCurrency(
                          (property.priceUsd * downPaymentPct) / 100,
                          currency,
                        )}
                        )
                      </span>
                    </div>
                    <input
                      type="range"
                      min={20}
                      max={70}
                      step={5}
                      value={downPaymentPct}
                      onChange={(e) => setDownPaymentPct(Number(e.target.value))}
                      className="w-full accent-[#9A7B4F] cursor-pointer"
                    />
                  </div>

                  <div>
                    <div className="flex justify-between text-xs text-neutral-300 mb-1.5">
                      <span>Private Banking Rate</span>
                      <span className="tabular-nums font-semibold text-white">
                        {interestRate.toFixed(2)}%
                      </span>
                    </div>
                    <input
                      type="range"
                      min={4}
                      max={8.5}
                      step={0.25}
                      value={interestRate}
                      onChange={(e) => setInterestRate(Number(e.target.value))}
                      className="w-full accent-[#9A7B4F] cursor-pointer"
                    />
                  </div>

                  <div>
                    <p className="text-xs text-neutral-300 mb-2">Loan Term</p>
                    <div className="grid grid-cols-3 gap-2">
                      {[15, 20, 30].map((yr) => (
                        <button
                          key={yr}
                          type="button"
                          onClick={() => setTermYears(yr)}
                          className={`py-2 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                            termYears === yr
                              ? 'bg-white text-[#090E1A]'
                              : 'bg-white/10 text-neutral-300 hover:bg-white/15'
                          }`}
                        >
                          {yr} Years
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-white/15 space-y-3">
                  <div className="flex items-baseline justify-between">
                    <span className="text-xs text-neutral-400">
                      Est. Monthly Debt Service
                    </span>
                    <span className="font-serif text-2xl font-semibold text-white tabular-nums">
                      {formatCurrency(estimator.monthlyPaymentUsd, currency)}
                    </span>
                  </div>
                  <div className="flex items-baseline justify-between">
                    <span className="text-xs text-neutral-400">
                      Projected Gross Yield ({property.projectedYieldPct}%)
                    </span>
                    <span className="text-sm font-semibold text-[#E6C79C] tabular-nums">
                      {formatCurrency(estimator.annualYieldUsd, currency)} / yr
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => onBookViewing(property)}
                  className="w-full py-3.5 px-5 rounded-full bg-white text-[#090E1A] text-sm font-semibold hover:bg-neutral-100 transition-colors flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>Book Private Viewing</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
