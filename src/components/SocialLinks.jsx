import React from 'react';

const SOCIAL_ICONS = {
  linkedin: (
    <span className="font-sans text-[11px] font-extrabold leading-none tracking-[-0.03em]">
      in
    </span>
  ),
  behance: (
    <span className="font-sans text-[10.5px] font-extrabold leading-none tracking-[-0.04em]">
      Bē
    </span>
  ),
  pinterest: (
    <svg viewBox="0 0 24 24" className="w-[14px] h-[14px]" fill="currentColor" aria-hidden="true">
      <path d="M12 2C6.48 2 2 6.48 2 12c0 4.24 2.65 7.86 6.39 9.29-.09-.78-.17-1.98.04-2.83.18-.77 1.18-5.01 1.18-5.01s-.3-.6-.3-1.49c0-1.4.81-2.44 1.82-2.44.86 0 1.27.64 1.27 1.42 0 .86-.55 2.15-.84 3.35-.24 1 .5 1.81 1.49 1.81 1.78 0 3.15-1.88 3.15-4.59 0-2.4-1.72-4.08-4.18-4.08-2.85 0-4.52 2.14-4.52 4.35 0 .86.33 1.79.75 2.29.08.1.09.19.07.29-.08.32-.25 1-.28 1.14-.04.19-.15.23-.34.14-1.25-.58-2.03-2.41-2.03-3.88 0-3.16 2.3-6.06 6.62-6.06 3.48 0 6.18 2.48 6.18 5.79 0 3.46-2.18 6.24-5.21 6.24-1.02 0-1.97-.53-2.3-1.15l-.63 2.39c-.23.87-.84 1.97-1.25 2.64.94.29 1.94.45 2.97.45 5.52 0 10-4.48 10-10S17.52 2 12 2z" />
    </svg>
  ),
  instagram: (
    <svg viewBox="0 0 24 24" className="w-[14px] h-[14px]" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.2" cy="6.8" r="1" fill="currentColor" stroke="none" />
    </svg>
  ),
};

export default function SocialLinks({ socials = [], direction = 'col' }) {
  if (!socials || socials.length === 0) return null;

  return (
    <nav
      className={`hero-social-links flex ${direction === 'row' ? 'flex-row gap-3' : 'flex-col gap-2.5'} items-center`}
      aria-label="Social Media Links"
    >
      {socials.map((item) => (
        <a
          key={item.id}
          href={item.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={item.name}
          title={item.name}
          className="w-9 h-9 lg:w-7 lg:h-7 rounded-full border-[1.35px] border-[#121214]/85 text-[#121214] bg-white/55 backdrop-blur-[6px] inline-flex items-center justify-center transition-all duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] hover:border-[#ff4b1e] hover:bg-[#ff4b1e] hover:text-white hover:scale-110 hover:-translate-y-0.5 hover:shadow-[0_6px_16px_rgba(255,75,30,0.32)] active:scale-95"
        >
          {SOCIAL_ICONS[item.id] || item.name[0]}
        </a>
      ))}
    </nav>
  );
}
