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
      className="services-section w-full bg-[#f2f2f2] pt-[4.5rem] md:pt-[6.5rem] pb-16 md:pb-24 px-4 md:px-6 relative overflow-hidden scroll-mt-20"
      id="services"
      aria-label="Services I Provide"
      onMouseMove={handleSectionPointerMove}
      onMouseLeave={handleSectionPointerLeave}
    >
      {/* Interactive Animated Background Elements */}
      <div className="services-bg-layer absolute inset-0 pointer-events-none z-0 overflow-hidden" aria-hidden="true">
        {/* Studio Artboard Dot Matrix */}
        <div className="bg-artboard-dots absolute inset-0 opacity-85" />

        {/* Interactive Cursor Spotlight */}
        <div className="interactive-spotlight absolute inset-0" />

        {/* Soft Breathing Orange Ambient Orbs */}
        <div className="absolute -top-20 -right-16 w-[340px] h-[340px] md:w-[460px] md:h-[460px] rounded-full bg-[#ff4b1e]/[0.13] blur-[90px] animate-pulseSoft" />
        <div
          className="absolute -bottom-24 -left-20 w-[320px] h-[320px] md:w-[420px] md:h-[420px] rounded-full bg-[#ff4b1e]/[0.1] blur-[95px] animate-pulseSoft"
          style={{ animationDelay: '2.2s' }}
        />

        {/* Top-Right Rotating Orbital Rings with Parallax */}
        <div className="parallax-md absolute top-8 right-[5%] md:right-[9%] w-[150px] h-[150px] md:w-[220px] md:h-[220px] opacity-95">
          <svg viewBox="0 0 200 200" fill="none" className="w-full h-full animate-spinSlow">
            <circle cx="100" cy="100" r="88" stroke="#121214" strokeOpacity="0.28" strokeWidth="1.5" strokeDasharray="6 8" />
            <circle cx="100" cy="100" r="64" stroke="#ff4b1e" strokeOpacity="0.58" strokeWidth="2" strokeDasharray="44 150" strokeLinecap="round" />
          </svg>
          <svg viewBox="0 0 200 200" fill="none" className="w-full h-full absolute inset-0 animate-spinSlowReverse">
            <circle cx="100" cy="100" r="42" stroke="#121214" strokeOpacity="0.26" strokeWidth="1.4" strokeDasharray="24 85" strokeLinecap="round" />
            <circle cx="100" cy="12" r="5" fill="#ff4b1e" fillOpacity="0.85" />
          </svg>
        </div>

        {/* Floating 4-Point Sparkle near Header */}
        <div className="parallax-lg hidden sm:block absolute top-[18%] right-[24%]">
          <svg viewBox="0 0 32 32" fill="none" className="w-7 h-7 text-[#ff4b1e]/80 animate-floatSlow">
            <path d="M16 2L18.8 13.2L30 16L18.8 18.8L16 30L13.2 18.8L2 16L13.2 13.2L16 2Z" fill="currentColor" />
          </svg>
        </div>

        {/* Left Margin Floating Hollow Circle, Triangle & Crosshair */}
        <div className="parallax-sm hidden md:block absolute top-[38%] left-[3.5%]">
          <div className="w-8 h-8 rounded-full border-2 border-[#ff4b1e]/60 animate-floatReverse" />
        </div>
        <div className="parallax-lg hidden md:block absolute top-[55%] left-[5%]">
          <svg viewBox="0 0 32 32" fill="none" className="w-6 h-6 text-[#121214]/35 animate-floatSlow">
            <polygon points="16,4 28,26 4,26" stroke="currentColor" strokeWidth="2" fill="none" />
          </svg>
        </div>
        <div className="parallax-md hidden md:block absolute top-[72%] left-[4%]">
          <svg viewBox="0 0 24 24" fill="none" className="w-6 h-6 text-black/40 animate-floatSlow">
            <path d="M12 3V21M3 12H21" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </svg>
        </div>

        {/* Bottom-Right Flowing Vector Curve */}
        <div className="parallax-sm absolute -bottom-2 right-0 w-[260px] md:w-[380px]">
          <svg viewBox="0 0 360 160" fill="none" className="w-full h-auto opacity-95">
            <path
              d="M10 135C85 45 170 155 250 75C295 30 330 45 352 22"
              stroke="#ff4b1e"
              strokeOpacity="0.52"
              strokeWidth="2"
              strokeDasharray="7 9"
              className="animate-dashFlow"
            />
            <rect x="246" y="71" width="8" height="8" fill="#ff4b1e" fillOpacity="0.8" />
            <circle cx="85" cy="95" r="4.5" fill="#121214" fillOpacity="0.4" />
          </svg>
        </div>
      </div>

      <div className="services-container max-w-[1040px] w-full mx-auto relative z-10">
        
        {/* Section Header */}
        <header className="services-header mb-11">
          <div className="services-eyebrow-wrap inline-flex items-center gap-[0.85rem] mb-2">
            <span className="services-eyebrow font-sans text-[1.15rem] font-semibold text-[#121214] tracking-[-0.01em]">{eyebrow || 'My Specialization'}</span>
            <span className="services-eyebrow-line inline-block w-[50px] md:w-[75px] h-[2.5px] bg-[#ff4b1e] rounded-[2px]" aria-hidden="true"></span>
          </div>

          <h2 className="services-headline text-[clamp(2.2rem,8vw,3.2rem)] md:text-[clamp(2.8rem,5.5vw,4.4rem)] leading-[1.15] tracking-[0.06em] md:tracking-[0.08em] [word-spacing:0.25em] flex flex-wrap gap-[0.85rem] md:gap-5 items-baseline">
            <span className="headline-orange font-bageba text-[#ff4b1e] tracking-[0.08em]">{titleHighlight || 'Service'}</span>{' '}
            <span className="headline-dark font-bageba text-black tracking-[0.08em]">{titleMain || 'I Provide'}</span>
          </h2>
        </header>

        {/* Interactive Smooth Accordion List */}
        <div className="services-accordion-list flex flex-col gap-[1.15rem] w-full" role="tablist" aria-label="Services List">
          {services.map((service) => {
            const isExpanded = service.id === activeId;

            return (
              <div
                key={service.id}
                className={`service-card group w-full rounded-2xl overflow-hidden border cursor-pointer select-none outline-none transition-[background-color,border-radius,border-color,box-shadow,transform] duration-450 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                  isExpanded 
                    ? 'is-expanded bg-black text-white rounded-[20px] border-white/[0.08] shadow-[0_20px_50px_rgba(0,0,0,0.22)] cursor-default' 
                    : 'bg-[#d8d8dc] text-[#121214] border-black/[0.04] hover:bg-[#ceced5] hover:translate-x-[6px] hover:scale-[1.005] hover:shadow-[0_8px_24px_rgba(0,0,0,0.08)] hover:border-[#ff4b1e]/25 focus-visible:bg-[#ceced5]'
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
                <div className={`card-header-bar w-full min-h-[56px] md:min-h-[64px] flex items-center justify-between gap-4 transition-[padding] duration-450 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                  isExpanded 
                    ? 'py-[1.6rem] px-[1.4rem] pb-1 md:py-[2.2rem] md:px-[2.6rem] md:pb-[0.6rem]' 
                    : 'py-[0.85rem] px-5 md:py-[1.1rem] md:px-[2.2rem]'
                }`}>
                  <h3 className={`card-title font-sans tracking-[-0.01em] transition-[color,font-size] duration-400 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                    isExpanded 
                      ? 'text-[1.25rem] md:text-[1.55rem] font-extrabold text-white' 
                      : 'text-[1.1rem] md:text-[1.25rem] font-bold text-[#121214]'
                  }`}>
                    <span className="card-num mr-[0.35rem]">{service.number}</span> {service.title}
                  </h3>
                  
                  <button 
                    type="button" 
                    className={`card-action-btn flex items-center justify-center cursor-pointer border-none shrink-0 transition-all duration-400 ease-[cubic-bezier(0.34,1.56,0.64,1)] ${
                      isExpanded 
                        ? 'w-9 h-9 md:w-10 md:h-10 rounded-full bg-[#ff4b1e] text-white shadow-[0_6px_20px_rgba(255,75,30,0.4)] hover:scale-115 hover:rotate-45 hover:shadow-[0_8px_26px_rgba(255,75,30,0.65)]' 
                        : 'w-8 h-8 md:w-9 md:h-9 rounded-full bg-white text-[#121214] shadow-[0_2px_8px_rgba(0,0,0,0.08)] group-hover:bg-[#ff4b1e] group-hover:text-white group-hover:translate-x-[2px] group-hover:-translate-y-[2px] group-hover:rotate-45 group-hover:scale-110 group-hover:shadow-[0_6px_18px_rgba(255,75,30,0.4)]'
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
                <div className={`card-expand-drawer grid transition-[grid-template-rows] duration-450 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                  isExpanded ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
                }`}>
                  <div className={`card-drawer-content overflow-hidden min-h-0 px-[1.4rem] pb-[1.8rem] md:px-[2.6rem] md:pb-[2.4rem] transition-[opacity,transform,padding] duration-450 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                    isExpanded 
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
