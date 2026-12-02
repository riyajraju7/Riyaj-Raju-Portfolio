import React, { useState, useEffect } from 'react';
import { handleSectionPointerMove, handleSectionPointerLeave } from '../utils/interactiveBg';

export default function ProjectDetailPage({
  category,
  allCategories = [],
  onBack,
  onSelectCategory,
  onContactClick,
}) {
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const projects = category?.projects || [];
  const activeItem = lightboxIndex !== null ? projects[lightboxIndex] : null;

  useEffect(() => {
    setLightboxIndex(null);
  }, [category?.slug]);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setLightboxIndex(null);
      } else if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) => (prev + 1) % projects.length);
      } else if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) => (prev - 1 + projects.length) % projects.length);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [lightboxIndex, projects.length]);

  if (!category) return null;

  const placeholderSlots = ['01', '02', '03', '04', '05', '06'];

  return (
    <section
      className="project-detail-page w-full min-h-[75vh] bg-[#f2f2f2] pt-10 md:pt-14 pb-24 md:pb-32 px-4 md:px-6 relative overflow-hidden"
      aria-label={`${category.title} Projects`}
      onMouseMove={handleSectionPointerMove}
      onMouseLeave={handleSectionPointerLeave}
    >
      {/* Interactive Studio Background */}
      <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden" aria-hidden="true">
        <div className="bg-artboard-dots absolute inset-0 opacity-85" />
        <div className="interactive-spotlight absolute inset-0" />
        <div className="absolute -top-20 right-[8%] w-[340px] h-[340px] rounded-full bg-[#ff4b1e]/[0.13] blur-[95px] animate-pulseSoft" />
        <div
          className="absolute bottom-10 left-[4%] w-[280px] h-[280px] rounded-full bg-[#ff4b1e]/[0.1] blur-[90px] animate-pulseSoft"
          style={{ animationDelay: '1.8s' }}
        />

        <div className="parallax-lg hidden sm:block absolute top-16 right-[18%]">
          <svg viewBox="0 0 32 32" fill="none" className="w-6 h-6 text-[#ff4b1e]/75 animate-floatSlow">
            <path d="M16 2L18.8 13.2L30 16L18.8 18.8L16 30L13.2 18.8L2 16L13.2 13.2L16 2Z" fill="currentColor" />
          </svg>
        </div>
        <div className="parallax-md hidden md:block absolute top-[35%] left-[3%]">
          <div className="w-7 h-7 rounded-full border-2 border-black/30 animate-floatReverse" />
        </div>
      </div>

      <div className="max-w-[1080px] w-full mx-auto relative z-10">
        {/* Top Back Navigation & Breadcrumb */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-10 animate-heroFadeInUp">
          <button
            type="button"
            onClick={onBack}
            className="group inline-flex items-center gap-2.5 h-[42px] pl-3.5 pr-5 rounded-full bg-white border border-black/15 text-[#121214] font-sans text-sm font-bold shadow-[0_6px_18px_rgba(0,0,0,0.05)] transition-all duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] hover:border-[#ff4b1e] hover:text-[#ff4b1e] hover:-translate-x-0.5 cursor-pointer"
          >
            <span className="w-6 h-6 rounded-full bg-[#f2f2f2] group-hover:bg-[#ff4b1e] group-hover:text-white inline-flex items-center justify-center transition-colors duration-300">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <line x1="19" y1="12" x2="5" y2="12"></line>
                <polyline points="12 19 5 12 12 5"></polyline>
              </svg>
            </span>
            <span>Back to Projects</span>
          </button>

          <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.08em] text-[#80808a]">
            <button type="button" onClick={onBack} className="hover:text-[#ff4b1e] transition-colors cursor-pointer">
              Projects
            </button>
            <span>/</span>
            <span className="text-[#121214]">{category.title}</span>
          </div>
        </div>

        {/* Category Hero Header */}
        <header className="mb-12 md:mb-14 animate-projectFadeUp">
          <div className="inline-flex items-center gap-3 mb-3">
            <span className="font-sans text-sm md:text-base font-bold uppercase tracking-[0.08em] text-[#121214]">
              Category {category.number}
            </span>
            <span className="inline-block w-12 h-[2.5px] bg-[#ff4b1e] rounded-full" aria-hidden="true" />
            {projects.length > 0 && (
              <span className="px-3 py-0.5 rounded-full bg-black text-white text-[0.72rem] font-bold tracking-[0.04em]">
                {projects.length} Works
              </span>
            )}
          </div>

          <h1 className="font-bageba text-[clamp(2.6rem,7vw,4.5rem)] leading-[1.08] tracking-[0.06em] flex flex-wrap gap-x-4 items-baseline">
            <span className="text-[#ff4b1e]">{category.titleHighlight}</span>
            <span className="text-black">{category.titleRest}</span>
          </h1>

          <p className="mt-4 font-sans text-base md:text-[1.1rem] text-[#4a4a52] leading-[1.6] max-w-[640px]">
            {category.description}
          </p>

          {/* Category Tags */}
          <div className="mt-6 flex flex-wrap gap-2.5">
            {(category.tags || []).map((tag, idx) => (
              <span
                key={idx}
                className="px-4 py-1.5 rounded-full bg-white border border-black/10 text-xs md:text-sm font-semibold text-[#121214] shadow-[0_2px_10px_rgba(0,0,0,0.03)]"
              >
                {tag}
              </span>
            ))}
          </div>
        </header>

        {/* Adaptive Aspect-Ratio Masonry Grid (Preserves exact 1:1 & 3:4/4:5 photo proportions) */}
        {projects.length > 0 ? (
          <div className="columns-1 sm:columns-2 lg:columns-3 gap-6">
            {projects.map((item, idx) => (
              <article
                key={item.id || idx}
                role="button"
                tabIndex={0}
                onClick={() => setLightboxIndex(idx)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setLightboxIndex(idx);
                  }
                }}
                aria-label={`View ${item.title} full size`}
                style={{ animationDelay: `${Math.min(idx * 60, 420)}ms` }}
                className="group break-inside-avoid mb-5 sm:mb-6 inline-block w-full bg-white rounded-[16px] sm:rounded-[18px] p-3 sm:p-3.5 border border-black/[0.06] shadow-[0_10px_28px_rgba(0,0,0,0.06)] cursor-pointer outline-none transition-all duration-400 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1.5 hover:border-[#ff4b1e]/45 hover:shadow-[0_20px_44px_rgba(255,75,30,0.16),0_10px_22px_rgba(0,0,0,0.08)] active:scale-[0.985] focus-visible:ring-2 focus-visible:ring-[#ff4b1e] animate-projectFadeUp"
              >
                {/* Natural Image Frame: Zero cropping, adapts to original photo aspect ratio */}
                <div className="relative w-full rounded-[12px] overflow-hidden bg-[#f4f4f6] border border-black/[0.08] transition-colors duration-300 group-hover:border-[#ff4b1e]/50">
                  {item.image && (
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-auto block select-none transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.02]"
                      loading="lazy"
                    />
                  )}
                  <span
                    className="absolute top-3 right-3 w-8 h-8 rounded-full bg-black/75 text-white backdrop-blur-sm inline-flex items-center justify-center opacity-0 scale-90 transition-all duration-300 group-hover:opacity-100 group-hover:scale-100"
                    aria-hidden="true"
                  >
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="15 3 21 3 21 9"></polyline>
                      <polyline points="9 21 3 21 3 15"></polyline>
                      <line x1="21" y1="3" x2="14" y2="10"></line>
                      <line x1="3" y1="21" x2="10" y2="14"></line>
                    </svg>
                  </span>
                </div>

                {/* Card Footer */}
                <div className="mt-3.5 px-0.5 flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <h3 className="font-sans text-[1rem] font-extrabold text-[#121214] truncate transition-colors duration-300 group-hover:text-[#ff4b1e]">
                      {item.title}
                    </h3>
                    {item.subtitle && (
                      <p className="mt-0.5 font-sans text-xs font-medium text-[#80808a] truncate">
                        {item.subtitle}
                      </p>
                    )}
                  </div>

                  <span
                    className="shrink-0 w-7 h-7 rounded-full bg-[#ececef] text-[#121214] inline-flex items-center justify-center transition-all duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover:bg-[#ff4b1e] group-hover:text-white group-hover:scale-110"
                    aria-hidden="true"
                  >
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                      <line x1="7" y1="17" x2="17" y2="7"></line>
                      <polyline points="7 7 17 7 17 17"></polyline>
                    </svg>
                  </span>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="space-y-8">
            <div className="bg-white/90 backdrop-blur-sm rounded-[22px] border border-black/[0.08] p-6 md:p-8 shadow-[0_12px_36px_rgba(0,0,0,0.05)] flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div>
                <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#ff4b1e]/10 text-[#ff4b1e] text-xs font-bold uppercase tracking-[0.06em]">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#ff4b1e]" />
                  Showcase Ready
                </span>
                <h2 className="mt-3 font-sans text-xl md:text-2xl font-extrabold text-[#121214]">
                  {category.title} Projects Coming Soon
                </h2>
                <p className="mt-1.5 font-sans text-sm md:text-base text-[#4a4a52] max-w-[540px]">
                  This dedicated gallery page is ready for your {category.title.toLowerCase()} case studies, visuals, and project breakdowns.
                </p>
              </div>

              <button
                type="button"
                onClick={onContactClick}
                className="shrink-0 inline-flex items-center gap-2.5 h-[46px] px-6 rounded-full bg-[#121214] text-white font-sans text-sm font-bold transition-all duration-300 hover:bg-[#ff4b1e] hover:-translate-y-0.5 hover:shadow-[0_10px_24px_rgba(255,75,30,0.35)] cursor-pointer"
              >
                <span>Request Samples</span>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <line x1="7" y1="17" x2="17" y2="7"></line>
                  <polyline points="7 7 17 7 17 17"></polyline>
                </svg>
              </button>
            </div>

            {/* Clean Placeholder Gallery Frames */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {placeholderSlots.map((slot) => (
                <div
                  key={slot}
                  className="bg-white/75 rounded-[16px] p-4 border border-dashed border-black/15 flex flex-col justify-between transition-all duration-300 hover:border-[#ff4b1e]/45 hover:bg-white"
                >
                  <div className="w-full aspect-[4/3] rounded-[10px] bg-[#f4f4f6] border border-black/[0.06] flex flex-col items-center justify-center gap-2 text-[#80808a]">
                    <span className="font-bageba text-2xl tracking-[0.06em] text-[#121214]/25">{slot}</span>
                    <span className="font-sans text-xs font-semibold uppercase tracking-[0.08em]">
                      {category.title} Slot
                    </span>
                  </div>
                  <div className="mt-4 flex items-center justify-between">
                    <span className="h-3 w-28 rounded-full bg-black/[0.08]" />
                    <span className="w-7 h-7 rounded-full bg-[#ececef]" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Quick Category Switcher */}
        {allCategories.length > 1 && (
          <div className="mt-14 pt-8 border-t border-black/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <span className="font-sans text-xs font-bold uppercase tracking-[0.08em] text-[#80808a]">
              Other Project Categories
            </span>
            <div className="flex flex-wrap gap-2.5">
              {allCategories
                .filter((c) => c.slug !== category.slug)
                .map((other) => (
                  <button
                    key={other.id}
                    type="button"
                    onClick={() => onSelectCategory(other.slug)}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-black/10 text-sm font-bold text-[#121214] transition-all duration-300 hover:border-[#ff4b1e] hover:text-[#ff4b1e] hover:-translate-y-0.5 cursor-pointer"
                  >
                    <span>{other.title}</span>
                    <span aria-hidden="true">→</span>
                  </button>
                ))}
            </div>
          </div>
        )}
      </div>

      {/* Lightbox Modal for Full-Resolution Inspection */}
      {activeItem && (
        <div
          className="fixed inset-0 z-[120] bg-black/85 backdrop-blur-md flex items-center justify-center p-4 md:p-8 animate-modalBackdropFade"
          onClick={() => setLightboxIndex(null)}
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
        >
          <div
            className="relative max-w-[820px] w-full flex flex-col items-center animate-modalScaleUp"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLightboxIndex(null)}
              aria-label="Close preview"
              className="absolute -top-12 right-0 w-10 h-10 rounded-full bg-white/15 hover:bg-[#ff4b1e] text-white text-xl leading-none inline-flex items-center justify-center transition-colors cursor-pointer"
            >
              &times;
            </button>

            <div className="relative w-full flex items-center justify-center">
              {projects.length > 1 && (
                <button
                  type="button"
                  onClick={() => setLightboxIndex((lightboxIndex - 1 + projects.length) % projects.length)}
                  aria-label="Previous project"
                  className="hidden sm:inline-flex absolute -left-14 w-10 h-10 rounded-full bg-white/15 hover:bg-[#ff4b1e] text-white items-center justify-center transition-colors cursor-pointer"
                >
                  ←
                </button>
              )}

              <img
                src={activeItem.image}
                alt={activeItem.title}
                className="max-h-[78vh] w-auto max-w-full rounded-[16px] shadow-[0_24px_60px_rgba(0,0,0,0.5)] object-contain"
              />

              {projects.length > 1 && (
                <button
                  type="button"
                  onClick={() => setLightboxIndex((lightboxIndex + 1) % projects.length)}
                  aria-label="Next project"
                  className="hidden sm:inline-flex absolute -right-14 w-10 h-10 rounded-full bg-white/15 hover:bg-[#ff4b1e] text-white items-center justify-center transition-colors cursor-pointer"
                >
                  →
                </button>
              )}
            </div>

            <div className="mt-4 text-center">
              <h3 className="font-sans text-base sm:text-lg font-bold text-white">{activeItem.title}</h3>
              {activeItem.subtitle && (
                <p className="mt-0.5 font-sans text-xs text-zinc-400">{activeItem.subtitle}</p>
              )}

              {projects.length > 1 && (
                <div className="mt-4 flex items-center justify-center gap-3">
                  <button
                    type="button"
                    onClick={() => setLightboxIndex((lightboxIndex - 1 + projects.length) % projects.length)}
                    aria-label="Previous project"
                    className="sm:hidden w-9 h-9 rounded-full bg-white/15 hover:bg-[#ff4b1e] active:scale-95 text-white inline-flex items-center justify-center transition-colors cursor-pointer"
                  >
                    ←
                  </button>
                  <span className="font-sans text-xs font-semibold text-zinc-400 tracking-wider">
                    {lightboxIndex + 1} / {projects.length}
                  </span>
                  <button
                    type="button"
                    onClick={() => setLightboxIndex((lightboxIndex + 1) % projects.length)}
                    aria-label="Next project"
                    className="sm:hidden w-9 h-9 rounded-full bg-white/15 hover:bg-[#ff4b1e] active:scale-95 text-white inline-flex items-center justify-center transition-colors cursor-pointer"
                  >
                    →
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
