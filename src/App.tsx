import { useEffect, useMemo, useState } from 'react';
import { GitCompareArrows, X } from 'lucide-react';
import { ClientPortalDrawer } from './components/ClientPortalDrawer';
import { CompareModal } from './components/CompareModal';
import { ConsultationModal } from './components/ConsultationModal';
import { ErrorBoundary } from './components/ErrorBoundary';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { ArticleModal, LegalModal, StoryModal } from './components/InfoModals';
import { InsightsAndTestimonialsSection } from './components/InsightsAndTestimonialsSection';
import { Navbar } from './components/Navbar';
import { PhilosophySection } from './components/PhilosophySection';
import { PropertyDetailModal } from './components/PropertyDetailModal';
import { PropertyListingsSection } from './components/PropertyListingsSection';
import { ServicesAndMetricsSection } from './components/ServicesAndMetricsSection';
import { AuthProvider } from './context/AuthContext';
import { PROPERTIES } from './data/properties';
import type { MarketArticle, Property, ServiceType } from './types/realEstate';

function ValmontAppContent() {
  const [selectedProperty, setSelectedProperty] = useState<Property | null>(null);
  const [consultationOpen, setConsultationOpen] = useState(false);
  const [consultationProperty, setConsultationProperty] =
    useState<Property | null>(null);
  const [consultationService, setConsultationService] = useState<
    ServiceType | undefined
  >(undefined);
  const [portalOpen, setPortalOpen] = useState(false);
  const [authReason, setAuthReason] = useState<string | null>(null);
  const [selectedArticle, setSelectedArticle] = useState<MarketArticle | null>(
    null,
  );
  const [storyOpen, setStoryOpen] = useState(false);
  const [legalDoc, setLegalDoc] = useState<'privacy' | 'terms' | null>(null);
  const [compareIds, setCompareIds] = useState<string[]>([]);
  const [compareOpen, setCompareOpen] = useState(false);

  const comparedProperties = useMemo(
    () => PROPERTIES.filter((p) => compareIds.includes(p.id)),
    [compareIds],
  );

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedProperty(null);
        setConsultationOpen(false);
        setPortalOpen(false);
        setSelectedArticle(null);
        setStoryOpen(false);
        setLegalDoc(null);
        setCompareOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleToggleCompare = (propertyId: string) => {
    setCompareIds((prev) => {
      if (prev.includes(propertyId)) {
        return prev.filter((id) => id !== propertyId);
      }
      if (prev.length >= 3) {
        return [...prev.slice(1), propertyId];
      }
      return [...prev, propertyId];
    });
  };

  const openConsultation = (options?: {
    property?: Property | null;
    service?: ServiceType;
  }) => {
    setConsultationProperty(options?.property ?? null);
    setConsultationService(options?.service);
    setConsultationOpen(true);
  };

  const requestAuth = (reason?: string) => {
    setAuthReason(reason ?? null);
    setPortalOpen(true);
  };

  return (
    <div className="min-h-screen bg-white text-[#0F141E] flex flex-col">
      <Navbar
        onOpenConsultation={() => openConsultation()}
        onOpenPortal={() => requestAuth()}
      />

      <main className="flex-1">
        <div className="bg-[#F3F1EC] border-b border-neutral-200 px-4 py-2.5 text-center text-xs text-[#0F141E]">
          Interactive concept by <a href="https://nexaplusestudio.com/" target="_blank" rel="noopener noreferrer" className="font-semibold underline">NexaPlus Studio</a> · Illustrative properties, prices and market data · Guest bookings are demo only.
        </div>
        <HeroSection onOpenConsultation={() => openConsultation()} />

        <PhilosophySection onOpenStory={() => setStoryOpen(true)} />

        <PropertyListingsSection
          onSelectProperty={(prop) => setSelectedProperty(prop)}
          onRequestAuth={requestAuth}
          compareIds={compareIds}
          onToggleCompare={handleToggleCompare}
        />

        <ServicesAndMetricsSection
          onSelectService={(service) => openConsultation({ service })}
        />

        <InsightsAndTestimonialsSection
          onSelectArticle={(article) => setSelectedArticle(article)}
        />
      </main>

      <Footer
        onOpenStory={() => setStoryOpen(true)}
        onOpenConsultation={(service) => openConsultation({ service })}
        onOpenLegal={(doc) => setLegalDoc(doc)}
        onOpenPortal={() => requestAuth()}
      />

      {/* Compact Bottom Compare Bar */}
      {comparedProperties.length > 0 && (
        <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-40 max-w-xl w-[calc(100%-2rem)] bg-[#090E1A] text-white rounded-full px-4 py-2.5 shadow-2xl border border-white/15 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <GitCompareArrows className="w-4 h-4 text-[#E6C79C] shrink-0" />
            <span className="text-xs font-medium truncate tabular-nums">
              {comparedProperties.length}{' '}
              {comparedProperties.length === 1 ? 'Residence' : 'Residences'} Selected
            </span>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setCompareOpen(true)}
              className="px-4 py-1.5 rounded-full bg-white text-[#090E1A] text-xs font-semibold hover:bg-neutral-100 transition-colors cursor-pointer whitespace-nowrap"
            >
              Compare Now
            </button>
            <button
              type="button"
              onClick={() => setCompareIds([])}
              aria-label="Clear comparison selection"
              className="w-7 h-7 rounded-full flex items-center justify-center text-neutral-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}

      <PropertyDetailModal
        property={selectedProperty}
        onClose={() => setSelectedProperty(null)}
        onBookViewing={(prop) => {
          setSelectedProperty(null);
          openConsultation({ property: prop, service: 'Private Viewing' });
        }}
        onRequestAuth={requestAuth}
        isCompared={Boolean(
          selectedProperty && compareIds.includes(selectedProperty.id),
        )}
        onToggleCompare={handleToggleCompare}
      />

      <CompareModal
        isOpen={compareOpen}
        properties={comparedProperties}
        onClose={() => setCompareOpen(false)}
        onRemoveProperty={(id) =>
          setCompareIds((prev) => prev.filter((item) => item !== id))
        }
        onSelectProperty={(prop) => { setCompareOpen(false); setSelectedProperty(prop); }}
        onBookViewing={(prop) => { setCompareOpen(false); openConsultation({ property: prop, service: 'Private Viewing' }); }}
      />

      <ConsultationModal
        isOpen={consultationOpen}
        onClose={() => setConsultationOpen(false)}
        initialProperty={consultationProperty}
        initialService={consultationService}
      />

      <ClientPortalDrawer
        isOpen={portalOpen}
        onClose={() => {
          setPortalOpen(false);
          setAuthReason(null);
        }}
        authReason={authReason}
        onSelectProperty={(prop) => setSelectedProperty(prop)}
        onOpenConsultation={() => openConsultation()}
      />

      <ArticleModal
        article={selectedArticle}
        onClose={() => setSelectedArticle(null)}
        onOpenConsultation={() =>
          openConsultation({ service: 'Architectural Advisory' })
        }
      />

      <StoryModal
        isOpen={storyOpen}
        onClose={() => setStoryOpen(false)}
        onOpenConsultation={() => openConsultation()}
      />

      <LegalModal docType={legalDoc} onClose={() => setLegalDoc(null)} />
    </div>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <AuthProvider>
        <ValmontAppContent />
      </AuthProvider>
    </ErrorBoundary>
  );
}
