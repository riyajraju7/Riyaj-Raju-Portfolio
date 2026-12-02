import React from 'react';

const FOOTER_SOCIAL_ICONS = {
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

export default function Footer({ data, navigation, socials = [], portfolioLink, onContactClick, onNavigate }) {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleLinkClick = (link) => {
    if (onNavigate && link?.href?.startsWith('#')) {
      onNavigate(link.href);
    }
  };

  return (
    <footer className="relative w-full bg-[#0a0a0c] text-white rounded-t-[24px] md:rounded-t-[40px] overflow-hidden border-t border-black/10" aria-label="Footer">
      {/* Subtle Ambient Orange Glow */}
      <div
        className="pointer-events-none absolute -top-24 right-[8%] w-[320px] h-[320px] md:w-[440px] md:h-[440px] bg-[#ff4b1e]/[0.14] blur-[120px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-28 left-[4%] w-[240px] h-[240px] rounded-full bg-[#ff4b1e]/[0.08] blur-[100px]"
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-[1040px] w-full mx-auto px-6 pt-14 md:pt-20 pb-8 md:pb-10">
        {/* Top CTA Row */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 md:gap-10">
          <div className="max-w-[540px]">
            {/* Live Availability Badge */}
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white/[0.05] border border-white/10 mb-5">
              <span className="relative flex h-2 w-2" aria-hidden="true">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#ff4b1e] opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#ff4b1e]"></span>
              </span>
              <span className="text-[0.75rem] font-semibold tracking-[0.06em] uppercase text-zinc-300">
                {data?.statusText || 'Available for Freelance & Collaborations'}
              </span>
            </div>

            {/* Minimal Expressive Headline */}
            <h2 className="font-bageba text-[clamp(2.35rem,5.5vw,3.9rem)] leading-[1.05] tracking-[0.04em] text-white">
              {data?.headlineStart || "Let's do"}{' '}
              <span className="text-[#ff4b1e]">{data?.headlineAccent || 'Something'}</span>{' '}
              {data?.headlineEnd || 'Striking.'}
            </h2>

            <p className="mt-3.5 font-sans text-sm md:text-[0.98rem] text-zinc-400 leading-relaxed max-w-[440px]">
              {data?.subtitle || 'Brand identity, illustration & motion design crafted with clarity and intention.'}
            </p>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3 sm:gap-3.5 shrink-0 w-full md:w-auto">
            <button
              type="button"
              onClick={onContactClick}
              className="group inline-flex items-center justify-center sm:justify-start gap-3 bg-white text-[#121214] hover:bg-[#ff4b1e] hover:text-white h-[48px] pl-6 pr-3 rounded-full font-sans text-sm font-bold transition-all duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] hover:-translate-y-0.5 hover:shadow-[0_10px_28px_rgba(255,75,30,0.35)] active:scale-[0.98] cursor-pointer"
            >
              <span>{data?.primaryCtaText || 'Get in Touch'}</span>
              <span className="w-7 h-7 rounded-full bg-[#ff4b1e] text-white group-hover:bg-white group-hover:text-[#ff4b1e] inline-flex items-center justify-center transition-all duration-300 group-hover:rotate-45">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <line x1="7" y1="17" x2="17" y2="7"></line>
                  <polyline points="7 7 17 7 17 17"></polyline>
                </svg>
              </span>
            </button>

            <a
              href={portfolioLink || 'https://www.pinterest.com/riyaj_raju7/_created/'}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center h-[48px] px-6 rounded-full border border-white/15 bg-white/[0.03] text-zinc-200 font-sans text-sm font-semibold transition-all duration-300 hover:border-[#ff4b1e] hover:text-[#ff4b1e] hover:-translate-y-0.5 active:scale-[0.98]"
            >
              {data?.secondaryCtaText || 'View Portfolio'}
            </a>
          </div>
        </div>

        {/* Hairline Divider */}
        <div className="my-10 md:my-12 h-px w-full bg-gradient-to-r from-transparent via-white/15 to-transparent" aria-hidden="true" />

        {/* Middle Bar: Brand, Minimal Nav, Socials + Back to Top */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          {/* Brand Wordmark */}
          <a href="#home" onClick={() => handleLinkClick({ href: '#home' })} className="group inline-flex items-baseline gap-2.5 select-none">
            <span className="font-bageba text-[1.75rem] leading-none tracking-[0.04em] text-white transition-colors duration-200 group-hover:text-[#ff4b1e]">
              {navigation?.logoText || 'Riyaj'}<span className="text-[#ff4b1e]">.</span>
            </span>
            <span className="text-xs font-medium text-zinc-500 tracking-wide">
              Creative Designer
            </span>
          </a>

          {/* Minimal Nav Links */}
          <ul className="flex flex-wrap items-center gap-x-6 gap-y-2">
            {(navigation?.links || []).map((link, idx) => (
              <li key={idx}>
                <a
                  href={link.href}
                  onClick={() => handleLinkClick(link)}
                  target={link.external ? '_blank' : undefined}
                  rel={link.external ? 'noopener noreferrer' : undefined}
                  className="text-sm font-medium text-zinc-400 hover:text-[#ff4b1e] transition-colors duration-200"
                >
                  {link.name}
                </a>
              </li>
            ))}
          </ul>

          {/* Socials + Back to Top */}
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2">
              {socials.map((item) => (
                <a
                  key={item.id}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={item.name}
                  title={item.name}
                  className="w-8 h-8 rounded-full border border-white/15 bg-white/[0.04] text-zinc-300 inline-flex items-center justify-center transition-all duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] hover:border-[#ff4b1e] hover:bg-[#ff4b1e] hover:text-white hover:-translate-y-0.5 hover:shadow-[0_6px_16px_rgba(255,75,30,0.32)]"
                >
                  {FOOTER_SOCIAL_ICONS[item.id] || item.name[0]}
                </a>
              ))}
            </div>

            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Back to top"
              className="ml-1 inline-flex items-center gap-1.5 h-8 px-3 rounded-full border border-white/15 bg-white/[0.04] text-xs font-semibold text-zinc-300 transition-all duration-300 hover:border-[#ff4b1e] hover:text-[#ff4b1e] hover:-translate-y-0.5 cursor-pointer"
            >
              <span>Top</span>
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <line x1="12" y1="19" x2="12" y2="5"></line>
                <polyline points="5 12 12 5 19 12"></polyline>
              </svg>
            </button>
          </div>
        </div>

        {/* Bottom Copyright Row */}
        <div className="mt-8 pt-6 border-t border-white/[0.06] flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-zinc-500">
          <p>&copy; {currentYear} {data?.copyrightName || 'Riyaj Uddin Raju'}. All rights reserved.</p>
          <p className="inline-flex items-center gap-1.5">
            <span>Crafted with passion</span>
            <span className="text-[#ff4b1e]" aria-hidden="true">★</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
