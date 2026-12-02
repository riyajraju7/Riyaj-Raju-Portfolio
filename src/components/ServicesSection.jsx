import React, { useState } from 'react';
import { handleSectionPointerMove, handleSectionPointerLeave } from '../utils/interactiveBg';

export default function ServicesSection({ data, onServiceAction }) {
  const { eyebrow, titleHighlight, titleMain, services } = data;
  const [activeId, setActiveId] = useState('01');

  const handleToggle = (id) => {
    setActiveId(id);
  };

  return (
    <section
      className="services-section w-full bg-[#f2f2f2] pt-12 sm:pt-16 md:pt-[6.5rem] pb-14 md:pb-24 px-4 sm:px-6 relative overflow-hidden scroll-mt-20"
      id="services"
      aria-label="Services I Provide"
      onMouseMove={handleSectionPointerMove}
      onMouseLeave={handleSectionPointerLeave}
    >
      {/* Minimal Studio Background */}
      <div className="services-bg-layer absolute inset-0 pointer-events-none z-0 overflow-hidden" aria-hidden="true">
        <div className="bg-artboard-dots absolute inset-0 opacity-75" />
        <div className="interactive-spotlight absolute inset-0" />
        <div className="absolute -top-24 -right-20 w-[340px] h-[340px] md:w-[460px] md:h-[460px] rounded-full bg-[#ff4b1e]/[0.08] blur-[105px] animate-pulseSoft" />
        <div
          className="absolute -bottom-24 -left-20 w-[300px] h-[300px] md:w-[400px] md:h-[400px] rounded-full bg-[#ff4b1e]/[0.06] blur-[105px] animate-pulseSoft"
          style={{ animationDelay: '2.2s' }}
        />
      </div>

      <div className="services-container max-w-[1040px] w-full mx-auto relative z-10">

        {/* Section Header */}
        <header className="services-header mb-8 sm:mb-11">
          <div className="services-eyebrow-wrap inline-flex items-center gap-3 mb-2">
            <span className="services-eyebrow font-sans text-[1rem] sm:text-[1.15rem] font-semibold text-[#121214] tracking-[-0.01em]">{eyebrow || 'My Specialization'}</span>
            <span className="services-eyebrow-line inline-block w-[44px] sm:w-[50px] md:w-[75px] h-[2.5px] bg-[#ff4b1e] rounded-[2px]" aria-hidden="true"></span>
          </div>

          <h2 className="services-headline text-[clamp(2.2rem,8vw,3.2rem)] md:text-[clamp(2.8rem,5.5vw,4.4rem)] leading-[1.15] tracking-[0.06em] md:tracking-[0.08em] [word-spacing:0.25em] flex flex-wrap gap-3 sm:gap-[0.85rem] md:gap-5 items-baseline">
            <span className="headline-orange font-bageba text-[#ff4b1e] tracking-[0.08em]">{titleHighlight || 'Service'}</span>{' '}
            <span className="headline-dark font-bageba text-black tracking-[0.08em]">{titleMain || 'I Provide'}</span>
          </h2>
        </header>

        {/* Interactive Smooth Accordion List */}
        <div className="services-accordion-list flex flex-col gap-3.5 sm:gap-[1.15rem] w-full" role="tablist" aria-label="Services List">
          {services.map((service) => {
            const isExpanded = service.id === activeId;

            return (
              <div
                key={service.id}
                className={`service-card group w-full rounded-[16px] md:rounded-2xl overflow-hidden border cursor-pointer select-none outline-none transition-[background-color,border-radius,border-color,box-shadow,transform] duration-450 ease-[cubic-bezier(0.16,1,0.3,1)] ${isExpanded
                  ? 'is-expanded bg-[#0c0c0e] text-white rounded-[18px] md:rounded-[20px] border-white/[0.08] shadow-[0_22px_54px_rgba(0,0,0,0.2)] cursor-default'
                  : 'bg-white/85 backdrop-blur-sm text-[#121214] border-black/[0.06] shadow-[0_2px_14px_rgba(0,0,0,0.03)] hover:bg-white hover:translate-x-1 hover:shadow-[0_10px_28px_rgba(0,0,0,0.07)] hover:border-[#ff4b1e]/30 active:scale-[0.99] focus-visible:bg-white'
                  }`}
                onClick={() => !isExpanded && handleToggle(service.id)}
                role="tab"
                aria-expanded={isExpanded}
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    handleToggle(service.id);
                  }
                }}
              >
                {/* Header Row: Always present, smoothly morphs between collapsed and expanded */}
                <div className={`card-header-bar w-full min-h-[56px] md:min-h-[64px] flex items-center justify-between gap-4 transition-[padding] duration-450 ease-[cubic-bezier(0.16,1,0.3,1)] ${isExpanded
                  ? 'py-[1.6rem] px-[1.4rem] pb-1 md:py-[2.2rem] md:px-[2.6rem] md:pb-[0.6rem]'
                  : 'py-[0.85rem] px-5 md:py-[1.1rem] md:px-[2.2rem]'
                  }`}>
                  <h3 className={`card-title font-sans tracking-[-0.01em] transition-[color,font-size] duration-400 ease-[cubic-bezier(0.16,1,0.3,1)] ${isExpanded
                    ? 'text-[1.25rem] md:text-[1.55rem] font-extrabold text-white'
                    : 'text-[1.1rem] md:text-[1.25rem] font-bold text-[#121214]'
                    }`}>
                    <span className="card-num mr-[0.35rem]">{service.number}</span> {service.title}
                  </h3>

                  <button
                    type="button"
                    className={`card-action-btn flex items-center justify-center cursor-pointer border-none shrink-0 transition-all duration-400 ease-[cubic-bezier(0.34,1.56,0.64,1)] ${isExpanded
                      ? 'w-9 h-9 md:w-10 md:h-10 rounded-full bg-[#ff4b1e] text-white shadow-[0_6px_20px_rgba(255,75,30,0.4)] hover:scale-115 hover:rotate-45 hover:shadow-[0_8px_26px_rgba(255,75,30,0.65)]'
                      : 'w-8 h-8 md:w-9 md:h-9 rounded-full bg-[#f2f2f4] text-[#121214] group-hover:bg-[#ff4b1e] group-hover:text-white group-hover:translate-x-[2px] group-hover:-translate-y-[2px] group-hover:rotate-45 group-hover:scale-110 group-hover:shadow-[0_6px_18px_rgba(255,75,30,0.4)]'
                      }`}
                    onClick={(e) => {
                      e.stopPropagation();
                      if (isExpanded) {
                        if (onServiceAction) onServiceAction(service);
                      } else {
                        handleToggle(service.id);
                      }
                    }}
                    aria-label={isExpanded ? `Get started with ${service.title}` : `Expand ${service.title}`}
                  >
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <line x1="7" y1="17" x2="17" y2="7"></line>
                      <polyline points="7 7 17 7 17 17"></polyline>
                    </svg>
                  </button>
                </div>

                {/* Expandable Drawer: Smoothly animates height via CSS grid without layout jumps */}
                <div className={`card-expand-drawer grid transition-[grid-template-rows] duration-450 ease-[cubic-bezier(0.16,1,0.3,1)] ${isExpanded ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
                  }`}>
                  <div className={`card-drawer-content overflow-hidden min-h-0 px-[1.4rem] pb-[1.8rem] md:px-[2.6rem] md:pb-[2.4rem] transition-[opacity,transform,padding] duration-450 ease-[cubic-bezier(0.16,1,0.3,1)] ${isExpanded
                    ? 'opacity-100 translate-y-0 pointer-events-auto delay-[50ms]'
                    : 'opacity-0 translate-y-3 pointer-events-none'
                    }`}>
                    {/* Tag Pills */}
                    <div className="card-tags-row flex flex-wrap gap-[0.65rem_0.85rem] mt-[1.2rem]">
                      {service.tags.map((tag, tagIdx) => (
                        <span key={tagIdx} className="service-tag-chip bg-[#1e1e22] border border-white/[0.12] text-[#e4e4e7] py-[0.45rem] px-[1.1rem] md:py-[0.52rem] md:px-[1.35rem] rounded-full font-sans text-[0.84rem] md:text-[0.92rem] font-medium select-none transition-all duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] hover:bg-[#ff4b1e]/20 hover:border-[#ff4b1e] hover:text-white hover:-translate-y-[2px] hover:scale-[1.03] hover:shadow-[0_4px_14px_rgba(255,75,30,0.3)]">
                          {tag}
                        </span>
                      ))}
                    </div>

                    {/* Description */}
                    <p className="card-description font-sans text-[0.94rem] md:text-[1.02rem] leading-[1.68] text-[#a1a1aa] max-w-[820px] mt-[1.2rem] md:mt-[1.6rem]">
                      {service.description}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
