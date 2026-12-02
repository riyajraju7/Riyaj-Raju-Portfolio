import React from 'react';

export default function DualButton({ cta, onHireClick }) {
  const portfolioUrl = cta?.portfolioLink || 'https://www.pinterest.com/riyaj_raju7/_created/';

  return (
    <div
      className="dual-button-capsule inline-flex items-center gap-1.5 sm:gap-2 bg-white border-[1.5px] border-black rounded-full p-[4px_5px] sm:p-[5px_6px] shadow-[0_10px_30px_rgba(0,0,0,0.14)] whitespace-nowrap select-none transition-all duration-[350ms] ease-[cubic-bezier(0.34,1.56,0.64,1)] hover:-translate-y-[2px] hover:scale-[1.02] hover:shadow-[0_16px_45px_rgba(255,75,30,0.28)] hover:border-[#ff4b1e]"
      role="group"
      aria-label="Portfolio and Hire Actions"
    >
      {/* Left Pill: Portfolio Link to Pinterest in a New Tab */}
      <a
        href={portfolioUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="dual-btn-portfolio group/btn inline-flex items-center gap-2 sm:gap-[10px] bg-black text-white h-[38px] sm:h-[46px] pl-[16px] pr-[12px] sm:pl-[22px] sm:pr-[18px] rounded-full cursor-pointer whitespace-nowrap no-underline transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:bg-[#1a1a1a] hover:shadow-[0_4px_15px_rgba(0,0,0,0.2)] active:scale-[0.97]"
        aria-label="View Portfolio on Pinterest (opens in new tab)"
      >
        <span className="btn-text-bageba font-bageba text-[1.12rem] sm:text-[1.35rem] leading-none tracking-[0.02em] whitespace-nowrap inline-block transition-colors duration-200">
          {cta?.portfolioText || 'Portfolio'}
        </span>
        <span
          className="btn-arrow-circle inline-flex items-center justify-center w-[20px] h-[20px] sm:w-[22px] sm:h-[22px] rounded-full bg-[#ff4b1e] text-white transition-all duration-[350ms] ease-[cubic-bezier(0.34,1.56,0.64,1)] shrink-0 group-hover/btn:translate-x-[3px] group-hover/btn:rotate-45 group-hover/btn:bg-[#ff5e36]"
          aria-hidden="true"
        >
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round">
            <line x1="5" y1="12" x2="19" y2="12"></line>
            <polyline points="12 5 19 12 12 19"></polyline>
          </svg>
        </span>
      </a>

      {/* Right Pill: Hire Me in White Capsule with Black Border & Orange Bageba Text */}
      <button
        type="button"
        className="dual-btn-hire group/hire inline-flex items-center justify-center h-[38px] sm:h-[46px] px-4 sm:px-6 bg-white border-[1.5px] border-black rounded-full cursor-pointer whitespace-nowrap transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:bg-[#ff4b1e] hover:border-[#ff4b1e] hover:-translate-y-[1px] hover:shadow-[0_6px_20px_rgba(255,75,30,0.4)] active:scale-[0.97]"
        onClick={onHireClick}
        aria-label="Hire Me"
      >
        <span className="btn-text-bageba font-bageba text-[1.12rem] sm:text-[1.35rem] leading-none tracking-[0.02em] whitespace-nowrap inline-block transition-colors duration-200 text-[#ff4b1e] group-hover/hire:!text-white">
          {cta?.hireMeText || 'Hire Me'}
        </span>
      </button>
    </div>
  );
}
