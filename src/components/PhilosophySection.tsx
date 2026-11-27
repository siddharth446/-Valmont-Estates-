import { ArrowUpRight } from 'lucide-react';
import {
  INTERIOR_DUSK_IMAGE,
  INTERIOR_LIVING_IMAGE,
  KYOTO_SANCTUARY_IMAGE,
} from '../data/properties';
import { ResilientImage } from './ResilientImage';

interface PhilosophySectionProps {
  onOpenStory: () => void;
}

export function PhilosophySection({ onOpenStory }: PhilosophySectionProps) {
  return (
    <section
      id="about"
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-14 md:py-24"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
        {/* Left Editorial Column */}
        <div className="lg:col-span-5 flex flex-col justify-center">
          <div className="flex items-center gap-3 text-xs tracking-[0.2em] text-neutral-500 font-medium mb-4">
            <span className="w-7 h-px bg-neutral-400" aria-hidden="true" />
            <span className="uppercase">Our Philosophy</span>
          </div>

          <h2 className="font-serif text-4xl sm:text-5xl text-[#0F141E] leading-[1.06] tracking-tight mb-6">
            REDEFINING{' '}
            <span className="text-[#9A7B4F] font-medium">MODERN</span> LIVING
            SPACES
          </h2>

          <p className="text-neutral-600 text-[15px] sm:text-base leading-relaxed mb-4">
            At Valmont Estates, we are more than just a real estate agency; we are
            curators of lifestyle. Our forward-thinking team blends architectural
            innovation with timeless comfort to present homes that stand as
            legacies.
          </p>

          <p className="text-neutral-600 text-[15px] sm:text-base leading-relaxed mb-8">
            We focus on sustainable luxury, ensuring every property we represent
            meets the highest standards of design, location, and future value.
          </p>

          <div>
            <button
              type="button"
              onClick={onOpenStory}
              className="inline-flex items-center gap-2.5 px-6 py-3 rounded-full border border-neutral-300 text-[#0F141E] text-sm font-medium hover:border-[#090E1A] hover:bg-[#090E1A] hover:text-white transition-colors cursor-pointer"
            >
              <span>Our Story</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Right 2x2 Architectural Bento Collage */}
        <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-4 flex flex-col">
            <div className="rounded-2xl overflow-hidden aspect-[4/3] bg-neutral-100">
              <ResilientImage
                src={INTERIOR_LIVING_IMAGE}
                alt="Minimalist travertine fireplace and warm oak living gallery"
                className="w-full h-full object-cover hover:scale-[1.02] transition-transform duration-300"
              />
            </div>

            <a
              href="#testimonials"
              className="rounded-2xl bg-[#F3F1EC] p-8 flex flex-col items-center justify-center text-center flex-1 min-h-[170px] hover:bg-[#EAE6DD] transition-colors"
            >
              <span className="font-serif text-4xl sm:text-5xl text-[#0F141E] font-semibold tabular-nums">
                4.9
              </span>
              <span className="text-xs tracking-[0.2em] uppercase text-neutral-600 mt-2 font-medium">
                Client Rating
              </span>
            </a>
          </div>

          <div className="space-y-4 flex flex-col">
            <div className="rounded-2xl overflow-hidden aspect-[4/4.3] bg-neutral-100 flex-1">
              <ResilientImage
                src={INTERIOR_DUSK_IMAGE}
                alt="Glass architectural pavilion beneath heritage oak at twilight"
                className="w-full h-full object-cover hover:scale-[1.02] transition-transform duration-300"
              />
            </div>

            <div className="rounded-2xl overflow-hidden aspect-[16/9] bg-neutral-100">
              <ResilientImage
                src={KYOTO_SANCTUARY_IMAGE}
                alt="Limestone courtyard sanctuary and reflecting water basin"
                className="w-full h-full object-cover hover:scale-[1.02] transition-transform duration-300"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
