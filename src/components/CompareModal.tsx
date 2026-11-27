import { ArrowRight, Trash2, X } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { formatCurrency } from '../data/properties';
import type { Property } from '../types/realEstate';
import { ResilientImage } from './ResilientImage';

interface CompareModalProps {
  isOpen: boolean;
  properties: Property[];
  onClose: () => void;
  onRemoveProperty: (id: string) => void;
  onSelectProperty: (property: Property) => void;
  onBookViewing: (property: Property) => void;
}

export function CompareModal({
  isOpen,
  properties,
  onClose,
  onRemoveProperty,
  onSelectProperty,
  onBookViewing,
}: CompareModalProps) {
  const { currency } = useAuth();

  if (!isOpen || properties.length === 0) return null;

  const rows: {
    label: string;
    render: (p: Property) => string;
    tabular?: boolean;
  }[] = [
    {
      label: 'Asking Valuation',
      render: (p) => formatCurrency(p.priceUsd, currency),
      tabular: true,
    },
    {
      label: 'Price / Sq Ft',
      render: (p) =>
        `${formatCurrency(Math.round(p.priceUsd / p.sqft), currency)} / sq ft`,
      tabular: true,
    },
    {
      label: 'Market Region',
      render: (p) => `${p.marketRegion} · ${p.location}`,
    },
    {
      label: 'Category',
      render: (p) => p.category,
    },
    {
      label: 'Interior Area',
      render: (p) => `${p.sqft.toLocaleString('en-US')} sq ft`,
      tabular: true,
    },
    {
      label: 'Bedrooms / Baths',
      render: (p) => `${p.bedrooms} Beds · ${p.bathrooms} Baths`,
      tabular: true,
    },
    {
      label: 'Estate Grounds',
      render: (p) => p.lotSize,
    },
    {
      label: 'Lead Architect',
      render: (p) => p.architect,
    },
    {
      label: 'Year Completed',
      render: (p) => String(p.yearBuilt),
      tabular: true,
    },
    {
      label: 'Sustainability',
      render: (p) => p.energyRating,
    },
    {
      label: 'Projected Gross Yield',
      render: (p) => `${p.projectedYieldPct.toFixed(1)}% / yr`,
      tabular: true,
    },
  ];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Compare Architectural Residences"
      className="fixed inset-0 z-50 bg-[#090E1A]/75 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-white rounded-2xl max-w-6xl w-full max-h-[92vh] overflow-y-auto shadow-2xl border border-neutral-200"
      >
        <div className="sticky top-0 z-10 bg-white/95 backdrop-blur-md px-6 py-4 border-b border-neutral-200 flex items-center justify-between gap-4">
          <div>
            <p className="text-xs tracking-[0.2em] uppercase text-[#9A7B4F] font-semibold">
              Portfolio Comparison Matrix
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#0F141E]">
              Side-by-Side Architectural Evaluation
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close comparison matrix"
            className="w-10 h-10 rounded-lg border border-neutral-200 flex items-center justify-center text-neutral-600 hover:text-[#090E1A] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6 overflow-x-auto">
          <table className="w-full min-w-[680px] border-collapse">
            <thead>
              <tr className="border-b border-neutral-200">
                <th className="w-48 text-left align-bottom pb-5 pr-4 text-xs uppercase tracking-[0.16em] text-neutral-500 font-semibold">
                  Specification
                </th>
                {properties.map((prop) => (
                  <th
                    key={prop.id}
                    className="text-left align-top pb-5 px-3 min-w-[210px]"
                  >
                    <div className="relative rounded-xl overflow-hidden aspect-[4/3] mb-3 bg-neutral-100">
                      <ResilientImage
                        src={prop.imageUrl}
                        alt={prop.title}
                        className="w-full h-full object-cover"
                      />
                      <button
                        type="button"
                        onClick={() => onRemoveProperty(prop.id)}
                        aria-label={`Remove ${prop.title} from comparison`}
                        className="absolute top-2.5 right-2.5 w-8 h-8 rounded-full bg-black/60 text-white flex items-center justify-center hover:bg-black/85 cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        onClose();
                        onSelectProperty(prop);
                      }}
                      className="font-serif text-xl font-semibold text-[#0F141E] hover:text-[#9A7B4F] text-left cursor-pointer"
                    >
                      {prop.title}
                    </button>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-200/80 text-sm">
              {rows.map((row) => (
                <tr key={row.label} className="hover:bg-[#F8F7F4]/70">
                  <td className="py-3.5 pr-4 text-xs font-medium text-neutral-500">
                    {row.label}
                  </td>
                  {properties.map((prop) => (
                    <td
                      key={prop.id}
                      className={`py-3.5 px-3 text-[#0F141E] font-medium ${
                        row.tabular ? 'tabular-nums' : ''
                      }`}
                    >
                      {row.render(prop)}
                    </td>
                  ))}
                </tr>
              ))}
              <tr>
                <td className="pt-5 pr-4" />
                {properties.map((prop) => (
                  <td key={prop.id} className="pt-5 px-3">
                    <button
                      type="button"
                      onClick={() => {
                        onClose();
                        onBookViewing(prop);
                      }}
                      className="w-full py-2.5 px-4 rounded-full bg-[#090E1A] text-white text-xs font-semibold hover:bg-[#161F33] transition-colors inline-flex items-center justify-center gap-1.5 cursor-pointer"
                    >
                      <span>Book Viewing</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
