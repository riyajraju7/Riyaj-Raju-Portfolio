import React from 'react';
import QuoteBox from './QuoteBox';
import SkillPills from './SkillPills';
import DualButton from './DualButton';
import MarqueeTicker from './MarqueeTicker';
import SocialLinks from './SocialLinks';
import { handleSectionPointerMove, handleSectionPointerLeave } from '../utils/interactiveBg';

export default function Hero({ data, onHireClick }) {
  const { personal, cta, skillPills = [], marqueeItems } = data;
  const leftSkills = skillPills.slice(0, 2);
  const rightSkills = skillPills.slice(2);

  return (
    <section
      className="hero-section relative w-full flex flex-col justify-end overflow-hidden min-h-[calc(100vh-90px)]"
      id="home"
      onMouseMove={handleSectionPointerMove}
      onMouseLeave={handleSectionPointerLeave}
    >
      {/* Interactive Animated Background Layer */}
      <div className="hero-bg-layer absolute inset-0 pointer-events-none z-[1] overflow-hidden" aria-hidden="true">
        {/* Studio Artboard Dot Matrix */}
        <div className="bg-artboard-dots absolute inset-0 opacity-85" />

        {/* Interactive Cursor Spotlight */}
        <div className="interactive-spotlight absolute inset-0" />

        {/* Soft Breathing Ambient Orange Orbs */}
        <div className="absolute top-[10%] left-[8%] w-[260px] h-[260px] md:w-[360px] md:h-[360px] rounded-full bg-[#ff4b1e]/[0.1] blur-[95px] animate-pulseSoft" />
        <div
          className="absolute top-[12%] right-[8%] w-[260px] h-[260px] md:w-[360px] md:h-[360px] rounded-full bg-[#ff4b1e]/[0.1] blur-[95px] animate-pulseSoft"
          style={{ animationDelay: '2s' }}
        />

        {/* Center Rotating Orbital Halo Behind Portrait (Asset 34) */}
        <div className="parallax-md absolute top-[11%] sm:top-[9%] lg:top-[7%] left-1/2 -translate-x-1/2 w-[350px] sm:w-[430px] lg:w-[490px] aspect-square">
          <img
            src={personal.images?.orbitRing || './assets/images/hero-orbit.png'}
            alt=""
            className="w-full h-full object-contain select-none animate-spinSlow"
            style={{ animationDuration: '34s' }}
          />
        </div>

        {/* Subtle Floating Sparkles in Open Corners */}
        <div className="parallax-lg hidden md:block absolute top-[10%] left-[23%]">
          <svg viewBox="0 0 32 32" fill="none" className="w-5 h-5 text-[#ff4b1e]/55 animate-floatSlow">
            <path d="M16 2L18.8 13.2L30 16L18.8 18.8L16 30L13.2 18.8L2 16L13.2 13.2L16 2Z" fill="currentColor" />
          </svg>
        </div>
        <div className="parallax-sm hidden md:block absolute top-[11%] right-[22%]">
          <svg viewBox="0 0 32 32" fill="none" className="w-5 h-5 text-[#ff4b1e]/55 animate-floatReverse">
            <path d="M16 2L18.8 13.2L30 16L18.8 18.8L16 30L13.2 18.8L2 16L13.2 13.2L16 2Z" fill="currentColor" />
          </svg>
        </div>
      </div>

      {/* Desktop Left Social Icons + Animated Pen-Tool Curve (Asset 40-44) */}
      <div
        className="hidden lg:flex flex-col items-start absolute left-6 xl:left-11 top-[34%] bottom-[86px] z-[25] pointer-events-none animate-heroSlideInLeft"
      >
        <div className="pointer-events-auto">
          <SocialLinks socials={personal.socials} direction="col" />
        </div>
        <div className="relative flex-1 w-[330px] xl:w-[430px] mt-2">
          <svg
            viewBox="0 0 430 220"
            preserveAspectRatio="none"
            fill="none"
            className="w-full h-full overflow-visible"
            aria-hidden="true"
          >
            {/* Base Vector Path */}
            <path
              d="M14 4 L14 134 Q14 214 94 214 L424 214"
              stroke="#121214"
              strokeOpacity="0.82"
              strokeWidth="1.2"
              vectorEffect="non-scaling-stroke"
            />
            {/* Animated Traveling Orange Accent Pulse */}
            <path
              d="M14 4 L14 134 Q14 214 94 214 L424 214"
              stroke="#ff4b1e"
              strokeOpacity="0.85"
              strokeWidth="1.8"
              strokeDasharray="24 96"
              strokeLinecap="round"
              vectorEffect="non-scaling-stroke"
              className="animate-dashFlow"
            />
            {/* Illustrator-Style Square Anchor Nodes */}
            <rect x="11.5" y="1.5" width="5" height="5" fill="#121214" />
            <rect x="11.5" y="131.5" width="5" height="5" fill="#121214" />
            <rect x="91.5" y="211.5" width="5" height="5" fill="#121214" />
            <rect x="421.5" y="211.5" width="5" height="5" fill="#121214" />
          </svg>
        </div>
      </div>

      {/* Desktop Right Architectural L-Bracket Line (Asset 36) */}
      <div
        className="hidden lg:block absolute right-6 xl:right-11 top-[14%] bottom-[86px] w-[88px] xl:w-[100px] z-[15] pointer-events-none animate-heroSlideInRight"
        aria-hidden="true"
      >
        <svg
          viewBox="0 0 100 520"
          preserveAspectRatio="none"
          fill="none"
          className="w-full h-full overflow-visible"
        >
          <path
            d="M94 4 L94 514 L6 514"
            stroke="#121214"
            strokeOpacity="0.82"
            strokeWidth="1.2"
            vectorEffect="non-scaling-stroke"
          />
          <path
            d="M94 4 L94 514 L6 514"
            stroke="#ff4b1e"
            strokeOpacity="0.85"
            strokeWidth="1.8"
            strokeDasharray="24 96"
            strokeLinecap="round"
            vectorEffect="non-scaling-stroke"
            className="animate-dashFlow"
          />
          <rect x="91.5" y="1.5" width="5" height="5" fill="#121214" />
          <rect x="91.5" y="511.5" width="5" height="5" fill="#121214" />
          <rect x="3.5" y="511.5" width="5" height="5" fill="#121214" />
          <circle cx="80" cy="500" r="2.6" fill="#121214" />
        </svg>
      </div>

      {/* Main Content Grid Area */}
      <div className="hero-content-wrapper max-w-[1180px] w-full mx-auto px-6 lg:pl-20 lg:pr-16 grid grid-cols-1 lg:grid-cols-[1fr_minmax(340px,430px)_1fr] gap-6 lg:gap-4 pt-6 lg:pt-0 items-end relative">
        {/* Left Column: Quote + Left 2 Skill Pills */}
        <div className="hero-left-col order-2 lg:order-1 flex flex-col justify-between items-center lg:items-start lg:self-stretch pt-2 lg:pt-[clamp(86px,12vh,130px)] pb-4 lg:pb-[148px] relative z-[25] animate-heroSlideInLeft">
          <QuoteBox quote={personal.quote} />

          <div className="mt-7 lg:mt-0 w-full flex justify-center lg:justify-start">
            <SkillPills skills={leftSkills} className="lg:justify-start" />
          </div>
        </div>

        {/* Center Column: Tall Portrait inside Orbital Halo + Floating Dual Button */}
        <div className="hero-center-col order-1 lg:order-2 flex flex-col items-center text-center relative mb-0">
          {/* Portrait */}
          <div className="hero-portrait-container group relative flex flex-col items-center justify-end mt-2 lg:mt-[clamp(1.6rem,4vh,2.8rem)] -mb-[6px] leading-none w-full z-[5] animate-portraitEntrance">
            <img
              src={personal.images?.portrait || './assets/images/hero-portrait.png'}
              alt={`${personal.name} — ${personal.title}`}
              className="hero-portrait-img relative z-[5] w-[clamp(285px,76vw,355px)] sm:w-[clamp(320px,50vw,390px)] lg:w-[clamp(340px,33vw,420px)] h-auto block mb-0 align-bottom object-contain select-none pointer-events-none drop-shadow-[0_15px_35px_rgba(0,0,0,0.08)] transition-all duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover:-translate-y-1 group-hover:scale-[1.015] group-hover:drop-shadow-[0_22px_45px_rgba(0,0,0,0.14)] will-change-transform"
              loading="eager"
            />
          </div>

          {/* Floating Dual Action Button on top of orange gradient */}
          <div className="hero-dual-btn-wrapper absolute bottom-[22px] md:bottom-[28px] lg:bottom-[34px] left-1/2 -translate-x-1/2 z-[25] whitespace-nowrap animate-dualBtnEntrance flex justify-center w-[95%] md:w-auto">
            <DualButton cta={cta} onHireClick={onHireClick} />
          </div>
        </div>

        {/* Right Column: Intro Block (Hello There / I'm Riyaj / Creative Designer) + Right 3 Skill Pills */}
        <div className="hero-right-col order-3 lg:order-3 flex flex-col justify-between items-center lg:self-stretch pt-2 lg:pt-[clamp(86px,12vh,130px)] pb-6 lg:pb-[148px] relative z-[25] animate-heroSlideInRight">
          {/* Intro Text Group */}
          <div className="hero-intro-group flex flex-col items-center text-center animate-heroFadeInUp">
            <div className="hero-greeting-tag inline-flex items-center gap-[0.55rem] mb-[0.35rem]">
              <span className="greeting-dash inline-block w-[26px] h-[2px] bg-[#ff4b1e] rounded-[2px]" aria-hidden="true"></span>
              <span className="greeting-text font-sans text-[1.05rem] font-medium text-[#121214] tracking-[-0.01em]">
                {personal.greeting || 'Hello There!'}
              </span>
            </div>

            <h1 className="hero-title flex items-center justify-center mb-1 select-none" aria-label="I'm Riyaj">
              {personal.images?.titleLogo ? (
                <img
                  src={personal.images.titleLogo}
                  alt="I'm Riyaj"
                  className="hero-title-img h-11 md:h-[clamp(48px,4.8vw,64px)] w-auto object-contain"
                />
              ) : (
                <div className="hero-title-text flex items-baseline gap-[0.6rem]">
                  <span className="title-im font-sans text-[clamp(2.8rem,6vw,4.2rem)] font-black text-black tracking-[-0.04em] leading-none">
                    {personal.firstName || "I'm"}
                  </span>{' '}
                  <span className="title-name-bageba font-bageba text-[clamp(3.2rem,6.5vw,4.6rem)] text-[#ff4b1e] leading-none">
                    {personal.name || 'Riyaj'}
                  </span>
                </div>
              )}
            </h1>

            <p className="hero-subtitle font-sans text-[1.15rem] md:text-[1.22rem] font-medium text-[#121214] tracking-[0.02em] mb-0">
              {personal.title || 'Creative Designer'}
            </p>
          </div>

          {/* Right 3 Skill Pills */}
          {/* <div className="mt-7 lg:mt-0 w-full flex justify-center">
            <SkillPills skills={rightSkills} />
          </div> */}
        </div>

        {/* Mobile/Tablet Social Links Row */}
        <div className="order-4 flex lg:hidden justify-center pb-8 relative z-[25]">
          <SocialLinks socials={personal.socials} direction="row" />
        </div>
      </div>

      {/* Atmospheric Orange Glow bleeding upward behind the portrait */}
      <div className="hero-ambient-glow" aria-hidden="true"></div>

      {/* Full-width Black Bottom Marquee Ticker */}
      <MarqueeTicker items={marqueeItems} />
    </section>
  );
}
