import React, { useState, useEffect, useRef } from 'react';

export default function Navbar({ navigation, activeHref = '#home', onContactClick, onNavigate }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const headerRef = useRef(null);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    const handleClickOutside = (e) => {
      if (headerRef.current && !headerRef.current.contains(e.target)) {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [mobileMenuOpen]);

  const handleLinkClick = (link) => {
    if (onNavigate && link?.href?.startsWith('#')) {
      onNavigate(link.href);
    }
  };

  return (
    <header
      ref={headerRef}
      className="navbar-wrapper sticky top-3 sm:top-[1.2rem] w-full max-w-[1060px] mx-auto mt-3 sm:mt-[1.4rem] px-3.5 sm:px-6 z-50 shrink-0 animate-navSlideDown"
    >
      <nav
        className="navbar-capsule flex items-center justify-between py-2 pr-2.5 pl-4 sm:py-[0.55rem] sm:pr-[0.65rem] sm:pl-[1.4rem] bg-white/90 backdrop-blur-[16px] border-[1.2px] border-[#ff4b1e]/45 rounded-full shadow-[0_8px_30px_rgba(0,0,0,0.04)] transition-all duration-[350ms] ease-[cubic-bezier(0.16,1,0.3,1)] hover:border-[#ff4b1e] hover:shadow-[0_12px_35px_rgba(255,75,30,0.15)] hover:-translate-y-[1px]"
        aria-label="Main Navigation"
      >
        {/* Brand Logo (Asset 3: Orange Circle with Stylized R + Riyaj) */}
        <a
          href="#home"
          onClick={() => {
            setMobileMenuOpen(false);
            handleLinkClick({ href: '#home' });
          }}
          className="navbar-logo flex items-center gap-[0.65rem] select-none transition-transform duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] hover:scale-[1.03]"
          aria-label="Riyaj Home"
        >
          <img
            src={navigation.logoImage || "/riyaj-logo.png"}
            alt="Riyaj"
            className="logo-img h-8 sm:h-9 w-auto object-contain"
          />
        </a>

        {/* Desktop Menu Links */}
        <ul className="navbar-links hidden md:flex items-center gap-[2.2rem]">
          {navigation.links.map((link, idx) => {
            const isActive = activeHref ? activeHref === link.href : link.active;
            return (
              <li key={idx} className="navbar-item">
                <a
                  href={link.href}
                  onClick={() => handleLinkClick(link)}
                  className={`navbar-link text-[0.95rem] font-medium transition-colors duration-200 relative py-[0.2rem] hover:text-[#ff4b1e] ${isActive ? 'active text-[#ff4b1e]' : 'text-[#121214]'}`}
                >
                  {link.name}
                </a>
              </li>
            );
          })}
        </ul>

        {/* Right Contact CTA Button */}
        <div className="navbar-actions flex items-center gap-3">
          <button
            type="button"
            className="navbar-contact-btn hidden md:inline-flex items-center justify-center bg-black text-white text-[0.88rem] font-semibold py-[0.65rem] px-[1.6rem] rounded-full shadow-[0_4px_15px_rgba(0,0,0,0.15)] transition-all duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] whitespace-nowrap hover:bg-[#ff4b1e] hover:-translate-y-[2px] hover:scale-[1.02] hover:shadow-[0_8px_25px_rgba(255,75,30,0.4)] active:scale-[0.97] cursor-pointer"
            onClick={onContactClick}
          >
            {navigation.ctaText || 'Contact Me'}
          </button>

          {/* Mobile Hamburger Button */}
          <button
            type="button"
            className="navbar-hamburger flex md:hidden flex-col items-center justify-center gap-[5px] w-10 h-10 rounded-full hover:bg-black/5 active:scale-95 transition-all cursor-pointer border-none bg-transparent"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle mobile menu"
            aria-expanded={mobileMenuOpen}
          >
            <span className={`hamburger-bar block w-[20px] h-[2px] rounded-full bg-black transition-all duration-200 ${mobileMenuOpen ? 'open-top translate-y-[7px] rotate-45' : ''}`}></span>
            <span className={`hamburger-bar block w-[20px] h-[2px] rounded-full bg-black transition-all duration-200 ${mobileMenuOpen ? 'open-mid opacity-0' : ''}`}></span>
            <span className={`hamburger-bar block w-[20px] h-[2px] rounded-full bg-black transition-all duration-200 ${mobileMenuOpen ? 'open-bot -translate-y-[7px] -rotate-45' : ''}`}></span>
          </button>
        </div>
      </nav>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="mobile-nav-drawer flex md:hidden flex-col gap-3 mt-2.5 p-4 bg-white/95 backdrop-blur-xl rounded-[22px] border border-[#ff4b1e]/60 shadow-[0_20px_50px_rgba(0,0,0,0.14)] animate-slideDown">
          <ul className="mobile-drawer-links flex flex-col gap-1">
            {navigation.links.map((link, idx) => {
              const isActive = activeHref ? activeHref === link.href : link.active;
              return (
                <li key={idx}>
                  <a
                    href={link.href}
                    onClick={() => {
                      setMobileMenuOpen(false);
                      handleLinkClick(link);
                    }}
                    className={`mobile-drawer-link flex items-center justify-between px-3.5 py-2.5 rounded-xl text-[1rem] font-semibold transition-all duration-200 hover:bg-[#ff4b1e]/8 hover:text-[#ff4b1e] ${isActive ? 'active text-[#ff4b1e] bg-[#ff4b1e]/10' : 'text-[#121214]'}`}
                  >
                    <span>{link.name}</span>
                    {isActive && <span className="w-1.5 h-1.5 rounded-full bg-[#ff4b1e]" aria-hidden="true" />}
                  </a>
                </li>
              );
            })}
          </ul>
          <button
            type="button"
            className="navbar-contact-btn w-full inline-flex items-center justify-center bg-black text-white text-[0.92rem] font-semibold py-3 px-6 rounded-full shadow-[0_4px_15px_rgba(0,0,0,0.15)] transition-all duration-300 hover:bg-[#ff4b1e] active:scale-[0.98] cursor-pointer"
            onClick={() => {
              setMobileMenuOpen(false);
              onContactClick();
            }}
          >
            {navigation.ctaText || 'Contact Me'}
          </button>
        </div>
      )}
    </header>
  );
}
