import { Globe2, X } from 'lucide-react';
import { GLOBAL_OFFICES } from '../data/properties';
import type { MarketArticle } from '../types/realEstate';
import { ResilientImage } from './ResilientImage';

interface ArticleModalProps {
  article: MarketArticle | null;
  onClose: () => void;
  onOpenConsultation: () => void;
}

export function ArticleModal({
  article,
  onClose,
  onOpenConsultation,
}: ArticleModalProps) {
  if (!article) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={article.title}
      className="fixed inset-0 z-50 bg-[#090E1A]/75 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-white rounded-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-neutral-200"
      >
        <div className="sticky top-0 bg-white/95 backdrop-blur-md px-6 py-4 border-b border-neutral-200 flex items-center justify-between gap-4">
          <div className="text-xs text-neutral-500 flex items-center gap-2">
            <span className="font-semibold text-[#9A7B4F]">
              {article.category}
            </span>
            <span aria-hidden="true">·</span>
            <span>{article.date}</span>
            <span aria-hidden="true">·</span>
            <span>{article.readTime}</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close article"
            className="w-9 h-9 rounded-lg border border-neutral-200 flex items-center justify-center text-neutral-600 hover:text-[#090E1A] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6 sm:p-10 space-y-6">
          <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#0F141E] leading-tight">
            {article.title}
          </h2>
          <p className="text-xs text-neutral-500">
            By <span className="font-semibold text-[#0F141E]">{article.author}</span> ·{' '}
            {article.authorRole}
          </p>

          <div className="rounded-xl overflow-hidden aspect-[16/9] bg-neutral-100">
            <ResilientImage
              src={article.imageUrl}
              alt={article.title}
              className="w-full h-full object-cover"
            />
          </div>

          <div className="space-y-4 text-base text-neutral-700 leading-relaxed">
            {article.content.map((para, i) => (
              <p key={i}>{para}</p>
            ))}
          </div>

          <div className="pt-6 border-t border-neutral-200 flex flex-wrap items-center justify-between gap-4">
            <p className="text-sm text-neutral-600">
              Interested in our regional research dossier?
            </p>
            <button
              type="button"
              onClick={() => {
                onClose();
                onOpenConsultation();
              }}
              className="px-5 py-2.5 rounded-full bg-[#090E1A] text-white text-xs font-semibold hover:bg-[#161F33] transition-colors cursor-pointer"
            >
              Speak With Research Advisory
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

interface StoryModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenConsultation: () => void;
}

export function StoryModal({
  isOpen,
  onClose,
  onOpenConsultation,
}: StoryModalProps) {
  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Our Story and Global Offices"
      className="fixed inset-0 z-50 bg-[#090E1A]/75 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-white rounded-2xl max-w-3xl w-full p-6 sm:p-10 shadow-2xl border border-neutral-200 max-h-[90vh] overflow-y-auto space-y-6"
      >
        <div className="flex items-start justify-between gap-4 pb-4 border-b border-neutral-200">
          <div>
            <p className="text-xs tracking-[0.2em] uppercase text-[#9A7B4F] font-semibold">
              Established 2011
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#0F141E] mt-1">
              The Valmont Architectural Standard
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close Our Story"
            className="w-10 h-10 rounded-lg border border-neutral-200 flex items-center justify-center text-neutral-600 hover:text-[#090E1A] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <p className="text-base text-neutral-700 leading-relaxed">
          Founded by architects and private-wealth real estate advisors, Valmont
          Estates evaluates every property through two lenses: enduring spatial
          craft and long-term capital resilience. Over 15 years, we have
          guided families and institutional collectors across more than $2B in
          landmark residential acquisitions.
        </p>

        <div className="bg-[#F8F7F4] rounded-xl p-6 border border-neutral-200/80 space-y-4">
          <div className="flex items-center gap-2 text-sm font-semibold text-[#0F141E]">
            <Globe2 className="w-4 h-4 text-[#9A7B4F]" />
            <span>12 Global Advisory Offices</span>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-sm text-neutral-700">
            {GLOBAL_OFFICES.map((city) => (
              <div
                key={city}
                className="py-2 px-3 bg-white rounded-lg border border-neutral-200/70 text-center font-medium"
              >
                {city}
              </div>
            ))}
          </div>
        </div>

        <div className="flex justify-end gap-3 pt-2">
          <button
            type="button"
            onClick={() => {
              onClose();
              onOpenConsultation();
            }}
            className="px-6 py-3 rounded-full bg-[#090E1A] text-white text-sm font-semibold hover:bg-[#161F33] transition-colors cursor-pointer"
          >
            Connect With a Partner
          </button>
        </div>
      </div>
    </div>
  );
}

interface LegalModalProps {
  docType: 'privacy' | 'terms' | null;
  onClose: () => void;
}

export function LegalModal({ docType, onClose }: LegalModalProps) {
  if (!docType) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={docType === 'privacy' ? 'Privacy Policy' : 'Terms of Service'}
      className="fixed inset-0 z-50 bg-[#090E1A]/75 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-white rounded-2xl max-w-2xl w-full p-6 sm:p-8 shadow-2xl border border-neutral-200 space-y-4"
      >
        <div className="flex items-center justify-between pb-4 border-b border-neutral-200">
          <h2 className="font-serif text-2xl font-semibold text-[#0F141E]">
            {docType === 'privacy' ? 'Privacy Policy' : 'Terms of Service'}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close legal notice"
            className="w-9 h-9 rounded-lg border border-neutral-200 flex items-center justify-center text-neutral-600 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {docType === 'privacy' ? (
          <div className="space-y-3 text-sm text-neutral-600 leading-relaxed">
            <p>
              Valmont Estates treats all client inquiries, shortlist records, and
              private viewing schedules with strict confidentiality. Your saved
              residences and consultation details are isolated to your
              authenticated member account.
            </p>
            <p>
              We never sell, syndicate, or disclose client contact details to
              unaffiliated third-party brokers.
            </p>
          </div>
        ) : (
          <div className="space-y-3 text-sm text-neutral-600 leading-relaxed">
            <p>
              Property valuations, square footage measurements, and projected
              yield figures displayed across the Valmont portfolio are provided
              for informational review and are verified during formal due
              diligence.
            </p>
            <p>
              Off-market offerings are subject to proof-of-funds verification
              prior to private inspection.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
