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
      {/* Minimal Studio Background */}
      <div className="about-bg-layer absolute inset-0 pointer-events-none z-0 overflow-hidden" aria-hidden="true">
        <div className="bg-artboard-dots absolute inset-0 opacity-75" />
        <div className="interactive-spotlight absolute inset-0" />
        <div className="absolute top-12 right-[4%] w-[300px] h-[420px] md:w-[380px] md:h-[520px] rounded-full bg-[#ff4b1e]/[0.09] blur-[110px] animate-pulseSoft" />
        <div
          className="absolute -bottom-16 left-[5%] w-[260px] h-[260px] md:w-[340px] md:h-[340px] rounded-full bg-[#ff4b1e]/[0.06] blur-[100px] animate-pulseSoft"
          style={{ animationDelay: '1.8s' }}
        />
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
              className="about-tools-grid mt-6 grid grid-cols-3 sm:grid-cols-4 gap-3.5 sm:gap-4 w-fit"
              role="list"
              aria-label="Software Skills"
            >
              {(softwareTools || []).map((tool, idx) => (
                <div
                  key={idx}
                  role="listitem"
                  title={tool.name}
                  className="about-tool-item w-[58px] h-[58px] sm:w-[66px] sm:h-[66px] rounded-2xl bg-white/85 border border-black/[0.06] p-2.5 shadow-[0_4px_14px_rgba(0,0,0,0.04)] flex items-center justify-center transition-all duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] hover:-translate-y-1 hover:scale-105 hover:border-[#ff4b1e]/35 hover:shadow-[0_10px_22px_rgba(255,75,30,0.12)]"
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

        {/* Right Column: Clean Vertical Portrait on Orange Backdrop */}
        <div className="about-portrait-col relative w-full max-w-[300px] sm:max-w-[324px] mx-auto lg:mx-0 lg:w-full">
          <div className="about-portrait-frame relative z-10 w-full aspect-[4/5] sm:aspect-[3/4] lg:aspect-[324/769] rounded-[18px] overflow-hidden bg-[#ff4b1e] shadow-[0_24px_60px_rgba(255,75,30,0.16)]">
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
