import React from 'react';

export default function SectionDivider() {
  return (
    <div
      className="section-divider w-full bg-[#f2f2f2] py-5 md:py-7 px-4 md:px-6 relative overflow-hidden"
      aria-hidden="true"
    >
      <div className="max-w-[1040px] w-full mx-auto flex items-center justify-center gap-4 md:gap-5 relative">
        {/* Left Gradient Track + Traveling Orange Beam */}
        <div className="relative flex-1 h-[1.5px] bg-gradient-to-r from-transparent via-black/15 to-[#ff4b1e]/45 rounded-full overflow-hidden">
          <div className="divider-beam-left absolute inset-y-0 w-28 md:w-48 rounded-full" />
        </div>

        {/* Minimal Geometric Center Ornament (No pill box, no text) */}
        <div className="flex items-center gap-2.5 shrink-0">
          <span className="w-3 md:w-4 h-[1.5px] bg-[#ff4b1e]/60 rounded-full" />
          <svg
            viewBox="0 0 28 28"
            fill="none"
            className="w-5 h-5 text-[#ff4b1e] animate-spinSlow"
          >
            <path
              d="M14 2L16.4 11.6L26 14L16.4 16.4L14 26L11.6 16.4L2 14L11.6 11.6L14 2Z"
              fill="currentColor"
            />
          </svg>
          <span className="w-3 md:w-4 h-[1.5px] bg-[#ff4b1e]/60 rounded-full" />
        </div>

        {/* Right Gradient Track + Traveling Orange Beam */}
        <div className="relative flex-1 h-[1.5px] bg-gradient-to-l from-transparent via-black/15 to-[#ff4b1e]/45 rounded-full overflow-hidden">
          <div className="divider-beam-right absolute inset-y-0 w-28 md:w-48 rounded-full" />
        </div>
      </div>
    </div>
  );
}
