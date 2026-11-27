import { ArrowRight } from 'lucide-react';
import { ADVISORY_SERVICES } from '../data/properties';
import type { ServiceType } from '../types/realEstate';

interface ServicesAndMetricsSectionProps {
  onSelectService: (service: ServiceType) => void;
}

export function ServicesAndMetricsSection({
  onSelectService,
}: ServicesAndMetricsSectionProps) {
  const stats = [
    { value: '300+', label: 'PROPERTIES SOLD' },
    { value: '$2B+', label: 'TOTAL VOLUME' },
    { value: '98%', label: 'CLIENT SATISFACTION' },
    { value: '12', label: 'GLOBAL OFFICES' },
  ];

  return (
    <>
      {/* Private Advisory Services Section */}
      <section
        id="services"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-14 md:py-20 border-t border-neutral-200/80"
      >
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <p className="text-xs tracking-[0.22em] uppercase text-[#9A7B4F] font-semibold mb-3">
              Private Advisory
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl text-[#0F141E] font-semibold tracking-tight">
              Bespoke Real Estate Services
            </h2>
          </div>
          <p className="text-sm text-neutral-600 max-w-md leading-relaxed">
            Every mandate is led by a dedicated senior partner with institutional
            valuation discipline and global off-market access.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {ADVISORY_SERVICES.map((service) => (
            <div
              key={service.title}
              className="group bg-[#F8F7F4] border border-neutral-200/80 rounded-2xl p-6 flex flex-col justify-between hover:border-[#9A7B4F]/60 transition-colors"
            >
              <div>
                <span className="font-serif text-2xl text-[#9A7B4F] font-semibold block mb-4 tabular-nums">
                  {service.number}
                </span>
                <h3 className="font-serif text-2xl text-[#0F141E] font-semibold mb-2">
                  {service.title}
                </h3>
                <p className="text-xs font-medium text-neutral-500 mb-3">
                  {service.headline}
                </p>
                <p className="text-sm text-neutral-600 leading-relaxed mb-6">
                  {service.description}
                </p>
              </div>

              <div className="pt-4 border-t border-neutral-200/80 flex items-center justify-between gap-2">
                <span className="text-xs text-neutral-500 truncate">
                  {service.deliverable}
                </span>
                <button
                  type="button"
                  onClick={() => onSelectService(service.title)}
                  aria-label={`Inquire about ${service.title}`}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#090E1A] hover:text-[#9A7B4F] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Inquire</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Dark Navy KPI Proof Band */}
      <section className="bg-[#090E1A] text-white py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-white/10">
            {stats.map((stat, idx) => (
              <div
                key={stat.label}
                className={`py-6 lg:py-4 text-center ${
                  idx % 2 === 1 ? 'border-l border-white/10 lg:border-l-0' : ''
                }`}
              >
                <p className="font-serif text-4xl sm:text-5xl font-semibold text-white tabular-nums tracking-tight">
                  {stat.value}
                </p>
                <p className="text-[11px] tracking-[0.22em] uppercase text-neutral-400 mt-2.5">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
