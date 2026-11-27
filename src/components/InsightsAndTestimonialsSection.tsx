import { useState } from 'react';
import { ArrowLeft, ArrowRight, Quote, Star } from 'lucide-react';
import {
  INTERIOR_LIVING_IMAGE,
  MARKET_ARTICLES,
  TESTIMONIALS,
} from '../data/properties';
import type { MarketArticle } from '../types/realEstate';
import { ResilientImage } from './ResilientImage';

interface InsightsAndTestimonialsSectionProps {
  onSelectArticle: (article: MarketArticle) => void;
}

export function InsightsAndTestimonialsSection({
  onSelectArticle,
}: InsightsAndTestimonialsSectionProps) {
  const [testimonialIndex, setTestimonialIndex] = useState(0);

  const currentTestimonial = TESTIMONIALS[testimonialIndex];

  const handlePrev = () => {
    setTestimonialIndex((prev) =>
      prev === 0 ? TESTIMONIALS.length - 1 : prev - 1,
    );
  };

  const handleNext = () => {
    setTestimonialIndex((prev) =>
      prev === TESTIMONIALS.length - 1 ? 0 : prev + 1,
    );
  };

  return (
    <>
      {/* Market Intelligence Section */}
      <section
        id="insights"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-16 md:py-24"
      >
        <div className="text-center max-w-2xl mx-auto mb-12 md:mb-14">
          <p className="text-[11px] tracking-[0.24em] uppercase text-[#9A7B4F] font-semibold mb-3">
            Market Intelligence
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-[#0F141E] font-semibold tracking-tight mb-3">
            Insights &amp; Market Updates
          </h2>
          <p className="text-neutral-600 text-sm sm:text-base">
            Stay informed with the latest trends in luxury real estate,
            investment strategies, and architectural innovation.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
          {MARKET_ARTICLES.map((article) => (
            <article
              key={article.id}
              onClick={() => onSelectArticle(article)}
              className="group cursor-pointer flex flex-col"
            >
              <div className="rounded-2xl overflow-hidden aspect-[4/3] bg-neutral-100 mb-5">
                <ResilientImage
                  src={article.imageUrl}
                  alt={article.title}
                  fallbackTitle={article.title}
                  className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                />
              </div>

              <div className="flex items-center gap-2 text-xs text-neutral-500 mb-2">
                <span className="font-semibold tracking-wider text-[#9A7B4F]">
                  {article.category}
                </span>
                <span aria-hidden="true">·</span>
                <span>{article.date}</span>
                <span aria-hidden="true">·</span>
                <span>{article.readTime}</span>
              </div>

              <h3 className="font-serif text-2xl font-semibold text-[#0F141E] group-hover:text-[#9A7B4F] transition-colors leading-snug mb-2">
                {article.title}
              </h3>

              <p className="text-sm text-neutral-600 leading-relaxed mb-4 line-clamp-2">
                {article.excerpt}
              </p>

              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#090E1A] mt-auto">
                <span>Read Article</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </span>
            </article>
          ))}
        </div>
      </section>

      {/* Client Testimonials Carousel */}
      <section
        id="testimonials"
        className="border-t border-neutral-200/80 bg-[#F8F7F4] py-16 md:py-24"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-7">
              <Quote className="w-8 h-8 text-[#9A7B4F]/40 mb-6" />

              <blockquote className="font-serif text-2xl sm:text-3xl lg:text-[2.1rem] text-[#0F141E] leading-[1.35] mb-8">
                &ldquo;{currentTestimonial.quote}&rdquo;
              </blockquote>

              <div className="flex flex-wrap items-center justify-between gap-6">
                <div>
                  <p className="text-base font-semibold text-[#0F141E]">
                    {currentTestimonial.author}
                  </p>
                  <p className="text-xs text-neutral-500 mt-0.5">
                    {currentTestimonial.role} ·{' '}
                    {currentTestimonial.propertyAcquired}
                  </p>
                </div>

                <div className="flex items-center gap-2.5">
                  <button
                    type="button"
                    onClick={handlePrev}
                    aria-label="Previous testimonial"
                    className="w-10 h-10 rounded-full border border-neutral-300 bg-white flex items-center justify-center text-[#090E1A] hover:border-[#090E1A] transition-colors cursor-pointer"
                  >
                    <ArrowLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    aria-label="Next testimonial"
                    className="w-10 h-10 rounded-full border border-neutral-300 bg-white flex items-center justify-center text-[#090E1A] hover:border-[#090E1A] transition-colors cursor-pointer"
                  >
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>

            {/* Adjacent Architectural Proof Media */}
            <div className="lg:col-span-5 relative rounded-2xl overflow-hidden aspect-[4/3] bg-neutral-200">
              <ResilientImage
                src={INTERIOR_LIVING_IMAGE}
                alt="Curated architectural living room interior"
                className="w-full h-full object-cover"
              />
              <div className="absolute bottom-4 inset-x-4 bg-white/95 backdrop-blur-md rounded-xl p-4 flex items-center justify-between border border-neutral-200/70">
                <div>
                  <p className="text-[11px] tracking-[0.16em] uppercase text-neutral-500 font-medium">
                    Verified Client Satisfaction
                  </p>
                  <div className="flex items-center gap-1 mt-1 text-[#9A7B4F]">
                    {[0, 1, 2, 3, 4].map((star) => (
                      <Star
                        key={star}
                        className="w-3.5 h-3.5 fill-current"
                        aria-hidden="true"
                      />
                    ))}
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-serif text-2xl font-semibold text-[#0F141E] tabular-nums">
                    4.9/5
                  </p>
                  <p className="text-[11px] text-neutral-500">Average Rating</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
