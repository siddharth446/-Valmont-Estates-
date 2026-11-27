import { ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';
import { HERO_IMAGE } from '../data/properties';
import { ResilientImage } from './ResilientImage';

interface HeroSectionProps {
  onOpenConsultation: () => void;
}

export function HeroSection({ onOpenConsultation }: HeroSectionProps) {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 pt-5 pb-12 md:pt-8 md:pb-16">
      <div className="relative rounded-2xl overflow-hidden min-h-[550px] md:min-h-[640px] flex items-end md:items-center bg-[#090E1A]">
        <div className="absolute inset-0">
          <ResilientImage
            src={HERO_IMAGE}
            alt="Valmont Estates cantilevered glass and cedar architectural residence at dusk"
            className="w-full h-full object-cover"
            fallbackTitle="Valmont Estates"
          />
          <div
            className="absolute inset-0 bg-gradient-to-r from-[#090E1A]/92 via-[#090E1A]/58 to-[#090E1A]/20"
            aria-hidden="true"
          />
          <div
            className="absolute inset-0 bg-gradient-to-t from-[#090E1A]/85 via-transparent to-transparent"
            aria-hidden="true"
          />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="relative z-10 w-full px-6 py-10 sm:px-12 sm:py-14 lg:px-16 flex flex-col lg:flex-row lg:items-end justify-between gap-10"
        >
          <div className="max-w-2xl">
            <div className="flex items-center gap-3 text-xs tracking-[0.24em] text-[#E6C79C] font-medium mb-5">
              <span className="uppercase">Private Architectural Brokerage</span>
              <span className="w-12 h-px bg-[#E6C79C]/50" aria-hidden="true" />
            </div>

            <h1 className="font-serif text-white text-[clamp(2.6rem,5.2vw,4.5rem)] leading-[0.98] tracking-tight mb-5">
              <span className="block font-semibold">ARCHITECTURAL</span>
              <span className="block italic font-normal text-neutral-200">
                MASTERPIECES
              </span>
            </h1>

            <p className="text-neutral-200 text-base sm:text-lg leading-relaxed max-w-xl mb-8">
              Curating the world&apos;s most exceptional residences for the discerning
              investor. Experience architectural living redefined.
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <a
                href="#properties"
                className="inline-flex items-center justify-center px-7 py-3.5 rounded-full bg-white text-[#090E1A] text-sm font-semibold hover:bg-neutral-100 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-white"
              >
                Explore Portfolio
              </a>

              <button
                type="button"
                onClick={onOpenConsultation}
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-white/10 backdrop-blur-md border border-white/25 text-white text-sm font-medium hover:bg-white/20 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-white"
              >
                <span>Book Consultation</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="flex items-center gap-8 sm:gap-10 pt-4 lg:pt-0 border-t lg:border-t-0 border-white/15">
            <div>
              <p className="font-serif text-3xl sm:text-4xl text-white font-semibold tabular-nums">
                15+
              </p>
              <p className="text-[11px] tracking-[0.18em] uppercase text-neutral-300 mt-1">
                Years of Excellence
              </p>
            </div>
            <div className="w-px h-10 bg-white/20" aria-hidden="true" />
            <div>
              <p className="font-serif text-3xl sm:text-4xl text-white font-semibold tabular-nums">
                540
              </p>
              <p className="text-[11px] tracking-[0.18em] uppercase text-neutral-300 mt-1">
                Projects Completed
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
