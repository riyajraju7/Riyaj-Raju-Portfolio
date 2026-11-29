import React from 'react';

export default function MarqueeTicker({ items }) {
  const displayItems = items && items.length > 0 ? items : [
    'Creative Design',
    'Story Telling',
    'Branding',
    'Motion Design',
    'Illustration',
    'Visual Identity'
  ];

  // Repeat sequence 3 times for a seamless infinite loop
  const repeated = [...displayItems, ...displayItems, ...displayItems];

  return (
    <div className="marquee-bar-container relative w-full h-[52px] md:h-16 bg-black overflow-hidden flex items-center z-30 group" aria-hidden="true">
      <div className="marquee-track flex items-center whitespace-nowrap animate-marqueeScroll will-change-transform group-hover:[animation-play-state:paused]">
        {repeated.map((item, index) => (
          <div key={index} className="marquee-segment flex items-center gap-[2.2rem] pr-[2.2rem]">
            <span className="marquee-text-bageba font-bageba text-[1.35rem] md:text-[1.65rem] text-[#ff4b1e] leading-none tracking-[0.02em]">{item}</span>
            <span className="marquee-star text-[1.1rem] md:text-[1.35rem] text-[#ff4b1e] leading-none transition-transform duration-400 ease-[cubic-bezier(0.34,1.56,0.64,1)] inline-block group-hover:rotate-[72deg] group-hover:scale-[1.2]">★</span>
          </div>
        ))}
      </div>
    </div>
  );
}
