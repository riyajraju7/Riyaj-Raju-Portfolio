import React from 'react';
import { handleSectionPointerMove, handleSectionPointerLeave } from '../utils/interactiveBg';

export default function AboutSection({ data }) {
  if (!data) return null;

  const {
    heading,
    subheading,
    paragraphs,
    skillsHeading,
    softwareTools,
    portraitImage,
    portraitAlt,
  } = data;

  return (
    <section
      className="about-section w-full bg-[#f2f2f2] pt-12 md:pt-[5rem] pb-16 md:pb-32 px-4 sm:px-6 relative overflow-hidden scroll-mt-20"
      id="about"
      aria-label="About Me"
      onMouseMove={handleSectionPointerMove}
      onMouseLeave={handleSectionPointerLeave}
    >
      {/* Interactive Animated Background Elements */}
      <div className="about-bg-layer absolute inset-0 pointer-events-none z-0 overflow-hidden" aria-hidden="true">
        {/* Studio Artboard Dot Matrix */}
        <div className="bg-artboard-dots absolute inset-0 opacity-85" />

        {/* Interactive Cursor Spotlight */}
        <div className="interactive-spotlight absolute inset-0" />

        {/* Soft Breathing Ambient Glows */}
        <div className="absolute top-12 right-[4%] w-[300px] h-[420px] md:w-[380px] md:h-[520px] rounded-full bg-[#ff4b1e]/[0.15] blur-[100px] animate-pulseSoft" />
        <div
          className="absolute -bottom-16 left-[5%] w-[280px] h-[280px] md:w-[360px] md:h-[360px] rounded-full bg-[#ff4b1e]/[0.1] blur-[90px] animate-pulseSoft"
          style={{ animationDelay: '1.8s' }}
        />

        {/* Top-Center Floating Sparkle & Hollow Ring */}
        <div className="parallax-lg hidden sm:block absolute top-12 left-[48%]">
          <svg viewBox="0 0 32 32" fill="none" className="w-7 h-7 text-[#ff4b1e]/75 animate-floatSlow">
            <path d="M16 2L18.8 13.2L30 16L18.8 18.8L16 30L13.2 18.8L2 16L13.2 13.2L16 2Z" fill="currentColor" />
          </svg>
        </div>
        <div className="parallax-sm hidden md:block absolute top-[26%] left-[53%]">
          <div className="w-6 h-6 rounded-full border-2 border-black/35 animate-floatReverse" />
        </div>

        {/* Left Margin Vector Bezier Path with Anchor Squares */}
        <div className="parallax-md hidden lg:block absolute bottom-10 left-0 w-[280px]">
          <svg viewBox="0 0 280 200" fill="none" className="w-full h-auto opacity-95">
            <path
              d="M-10 150C55 90 120 175 190 95C225 55 255 65 272 40"
              stroke="#121214"
              strokeOpacity="0.34"
              strokeWidth="1.75"
              strokeDasharray="6 8"
              className="animate-dashFlow"
            />
            <rect x="186" y="91" width="8" height="8" fill="#ff4b1e" fillOpacity="0.8" />
            <circle cx="55" cy="120" r="4.5" fill="#121214" fillOpacity="0.4" />
          </svg>
        </div>

        {/* Bottom-Center Rotating Geometric Accent */}
        <div className="parallax-lg hidden md:block absolute bottom-16 left-[45%] w-[116px] h-[116px] opacity-90">
          <svg viewBox="0 0 100 100" fill="none" className="w-full h-full animate-spinSlowReverse">
            <circle cx="50" cy="50" r="40" stroke="#ff4b1e" strokeOpacity="0.58" strokeWidth="1.6" strokeDasharray="5 7" />
            <polygon points="50,16 79,67 21,67" stroke="#121214" strokeOpacity="0.34" strokeWidth="1.6" fill="none" />
          </svg>
        </div>

        {/* Floating Crosshair near Bottom Right */}
        <div className="parallax-sm hidden md:block absolute bottom-[18%] right-[4%]">
          <svg viewBox="0 0 24 24" fill="none" className="w-6 h-6 text-[#ff4b1e]/70 animate-floatSlow">
            <path d="M12 3V21M3 12H21" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </svg>
        </div>
      </div>

      <div className="about-container max-w-[1040px] w-full mx-auto grid grid-cols-1 lg:grid-cols-[1fr_300px] xl:grid-cols-[1fr_312px] gap-12 lg:gap-14 xl:gap-16 items-start relative z-10">
        {/* Left Column: Heading, Subheading, Bio, and Software Skills */}
        <div className="about-content-col flex flex-col items-start">
          {/* Headline */}
          <h2 className="about-headline font-bageba text-[clamp(2.5rem,8vw,3.4rem)] md:text-[3.55rem] leading-[1.05] text-[#ff4b1e] tracking-[0.04em] select-none">
            {heading || 'About Me'}
          </h2>

          {/* Uppercase Name Subheading */}
          <p className="about-subheading font-sans text-[1.1rem] md:text-[1.28rem] font-extrabold uppercase tracking-[0.02em] text-black mt-2.5">
            {subheading || 'I AM RIYAJ UDDIN RAJU'}
          </p>

          {/* Bio Paragraphs */}
          <div className="about-bio mt-8 md:mt-9 flex flex-col gap-5 max-w-[600px]">
            {(paragraphs || []).map((text, idx) => (
              <p
                key={idx}
                className="about-bio-paragraph font-sans text-[1.02rem] md:text-[1.125rem] font-medium leading-[1.48] text-[#121214] tracking-[-0.005em]"
              >
                {text}
              </p>
            ))}
          </div>

          {/* Software Skill Sub-section */}
          <div className="about-skills-block mt-10 md:mt-12 w-full">
            <h3 className="about-skills-headline font-bageba text-[clamp(2.2rem,7vw,3.15rem)] md:text-[3.25rem] leading-[1.08] text-black tracking-[0.04em] select-none">
              {skillsHeading || 'Software Skill'}
            </h3>

            <div
              className="about-tools-grid mt-6 grid grid-cols-3 sm:grid-cols-4 gap-3.5 sm:gap-5 w-fit"
              role="list"
              aria-label="Software Skills"
            >
              {(softwareTools || []).map((tool, idx) => (
                <div
                  key={idx}
                  role="listitem"
                  title={tool.name}
                  className="about-tool-item w-[54px] h-[54px] sm:w-[64px] sm:h-[64px] md:w-[68px] md:h-[68px] flex items-center justify-center transition-transform duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] hover:-translate-y-1 hover:scale-105"
                >
                  <img
                    src={tool.icon}
                    alt={tool.name}
                    className="w-full h-full object-contain block select-none"
                    loading="lazy"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: Tall Vertical Portrait on Orange Backdrop */}
        <div className="about-portrait-col relative w-full max-w-[300px] sm:max-w-[324px] mx-auto lg:mx-0 lg:w-full">
          {/* Offset Animated Architectural Frame & Corner Star */}
          <div
            className="hidden sm:block absolute top-3 -right-3 w-full h-full border-[1.5px] border-dashed border-[#ff4b1e]/65 pointer-events-none animate-floatSlow"
            style={{ animationDuration: '9s' }}
            aria-hidden="true"
          />
          <span
            className="hidden sm:inline-flex items-center justify-center absolute -top-3 -right-3 w-7 h-7 rounded-full bg-black text-[#ff4b1e] text-[0.8rem] shadow-[0_6px_18px_rgba(0,0,0,0.18)] z-20 pointer-events-none animate-spinSlow"
            aria-hidden="true"
          >
            ★
          </span>

          <div className="about-portrait-frame relative z-10 w-full aspect-[4/5] sm:aspect-[3/4] lg:aspect-[324/769] rounded-[18px] lg:rounded-none overflow-hidden bg-[#ff4b1e] shadow-[0_18px_45px_rgba(255,75,30,0.18)]">
            <img
              src={portraitImage || '/about-portrait.png'}
              alt={portraitAlt || 'Riyaj Uddin Raju Portrait'}
              className="about-portrait-img w-full h-full object-cover object-top block select-none transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:scale-[1.02]"
              loading="lazy"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
