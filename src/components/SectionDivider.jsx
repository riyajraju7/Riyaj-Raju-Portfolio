import React from 'react';

export default function SectionDivider() {
  return (
    <div
      className="section-divider w-full bg-[#f2f2f2] py-3 md:py-5 px-4 sm:px-6"
      aria-hidden="true"
    >
      <div className="max-w-[1040px] w-full mx-auto flex items-center gap-4">
        <div className="flex-1 h-px bg-gradient-to-r from-transparent via-black/10 to-black/15" />
        <span className="w-1.5 h-1.5 rounded-full bg-[#ff4b1e]/75 shrink-0" />
        <div className="flex-1 h-px bg-gradient-to-l from-transparent via-black/10 to-black/15" />
      </div>
    </div>
  );
}
