import React, { useState } from 'react';

export default function Navbar({ navigation, onContactClick, onNavigate }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLinkClick = (link) => {
    if (onNavigate && link?.href?.startsWith('#')) {
      onNavigate(link.href);
    }
  };

  return (
    <header className="navbar-wrapper sticky top-[1.2rem] w-full max-w-[1060px] mx-auto mt-[1.4rem] px-6 z-50 shrink-0 animate-navSlideDown">
      <nav className="navbar-capsule flex items-center justify-between py-[0.55rem] pr-[0.65rem] pl-[1.4rem] max-md:py-2 max-md:px-4 bg-white/90 backdrop-blur-[16px] border-[1.2px] border-[#ff4b1e]/45 rounded-full shadow-[0_8px_30px_rgba(0,0,0,0.04)] transition-all duration-[350ms] ease-[cubic-bezier(0.16,1,0.3,1)] hover:border-[#ff4b1e] hover:shadow-[0_12px_35px_rgba(255,75,30,0.15)] hover:-translate-y-[1px]" aria-label="Main Navigation">

        {/* Brand Logo (Asset 3: Orange Circle with Stylized R + Riyaj) */}
        <a
          href="#home"
          onClick={() => handleLinkClick({ href: '#home' })}
          className="navbar-logo flex items-center gap-[0.65rem] select-none transition-transform duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] hover:scale-[1.03]"
          aria-label="Riyaj Home"
        >
          <img
            src={navigation.logoImage || "/riyaj-logo.png"}
            alt="Riyaj"
            className="logo-img h-9 w-auto object-contain"
          />
        </a>

        {/* Desktop Menu Links */}
        <ul className="navbar-links hidden md:flex items-center gap-[2.2rem]">
          {navigation.links.map((link, idx) => (
            <li key={idx} className="navbar-item">
              <a
                href={link.href}
                onClick={() => handleLinkClick(link)}
                className={`navbar-link text-[0.95rem] font-medium transition-colors duration-200 relative py-[0.2rem] hover:text-[#ff4b1e] ${link.active ? 'active text-[#ff4b1e]' : 'text-[#121214]'}`}
              >
                {link.name}
              </a>
            </li>
          ))}
        </ul>

        {/* Right Contact CTA Button */}
        <div className="navbar-actions flex items-center gap-4">
          <button
            type="button"
            className="navbar-contact-btn hidden md:inline-flex items-center justify-center bg-black text-white text-[0.88rem] font-semibold py-[0.65rem] px-[1.6rem] rounded-full shadow-[0_4px_15px_rgba(0,0,0,0.15)] transition-all duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] whitespace-nowrap hover:bg-[#ff4b1e] hover:-translate-y-[2px] hover:scale-[1.02] hover:shadow-[0_8px_25px_rgba(255,75,30,0.4)] cursor-pointer"
            onClick={onContactClick}
          >
            {navigation.ctaText || 'Contact Me'}
          </button>

          {/* Mobile Hamburger Button */}
          <button
            type="button"
            className="navbar-hamburger flex md:hidden flex-col justify-center gap-[5px] w-8 h-8 cursor-pointer border-none bg-transparent"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle mobile menu"
            aria-expanded={mobileMenuOpen}
          >
            <span className={`hamburger-bar block w-[22px] h-[2px] bg-black transition-all duration-200 ${mobileMenuOpen ? 'open-top translate-y-[7px] rotate-45' : ''}`}></span>
            <span className={`hamburger-bar block w-[22px] h-[2px] bg-black transition-all duration-200 ${mobileMenuOpen ? 'open-mid opacity-0' : ''}`}></span>
            <span className={`hamburger-bar block w-[22px] h-[2px] bg-black transition-all duration-200 ${mobileMenuOpen ? 'open-bot -translate-y-[7px] -rotate-45' : ''}`}></span>
          </button>
        </div>

      </nav>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="mobile-nav-drawer flex md:hidden flex-col gap-[1.2rem] mt-[0.8rem] p-6 bg-white rounded-[20px] border border-[#ff4b1e] shadow-[0_15px_40px_rgba(0,0,0,0.1)] animate-slideDown">
          <ul className="mobile-drawer-links flex flex-col gap-4">
            {navigation.links.map((link, idx) => (
              <li key={idx}>
                <a
                  href={link.href}
                  onClick={() => {
                    setMobileMenuOpen(false);
                    handleLinkClick(link);
                  }}
                  className={`mobile-drawer-link text-[1.1rem] font-semibold transition-colors duration-200 hover:text-[#ff4b1e] ${link.active ? 'active text-[#ff4b1e]' : 'text-[#121214]'}`}
                >
                  {link.name}
                </a>
              </li>
            ))}
          </ul>
          <button
            type="button"
            className="navbar-contact-btn w-full inline-flex items-center justify-center bg-black text-white text-[0.88rem] font-semibold py-[0.65rem] px-[1.6rem] rounded-full shadow-[0_4px_15px_rgba(0,0,0,0.15)] transition-all duration-500 hover:bg-[#ff4b1e] cursor-pointer"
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
