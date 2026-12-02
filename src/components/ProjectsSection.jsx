import React from 'react';
import { handleSectionPointerMove, handleSectionPointerLeave } from '../utils/interactiveBg';

function FeaturedThumbnailArt({ categoryId }) {
  switch (categoryId) {
    case 'logo-design':
      return (
        <div className="w-full h-full bg-[#fafafa] relative flex items-center justify-center overflow-hidden p-4">
          {/* Subtle construction grid */}
          <svg viewBox="0 0 180 150" fill="none" className="w-full h-full transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105">
            <line x1="30" y1="15" x2="30" y2="135" stroke="#121214" strokeOpacity="0.08" strokeDasharray="3 3" />
            <line x1="90" y1="10" x2="90" y2="140" stroke="#121214" strokeOpacity="0.08" strokeDasharray="3 3" />
            <line x1="150" y1="15" x2="150" y2="135" stroke="#121214" strokeOpacity="0.08" strokeDasharray="3 3" />
            <line x1="20" y1="75" x2="160" y2="75" stroke="#121214" strokeOpacity="0.08" strokeDasharray="3 3" />
            <circle cx="90" cy="75" r="46" stroke="#121214" strokeOpacity="0.14" strokeWidth="1.2" strokeDasharray="4 4" />
            <circle cx="90" cy="75" r="30" stroke="#ff4b1e" strokeOpacity="0.35" strokeWidth="1.2" />
            {/* Stylized geometric monogram mark */}
            <path
              d="M64 102V48H94C107 48 115 55 115 66C115 75 109 81 99 83L117 102H98L82 84H79V102H64Z"
              fill="#121214"
              className="transition-colors duration-300 group-hover:fill-[#0c0c0e]"
            />
            <circle cx="118" cy="48" r="7" fill="#ff4b1e" className="transition-transform duration-500 origin-center group-hover:scale-110" />
            <rect x="42" y="34" width="5" height="5" fill="#121214" fillOpacity="0.35" />
            <rect x="133" y="111" width="5" height="5" fill="#ff4b1e" fillOpacity="0.7" />
          </svg>
        </div>
      );

    case 'creatives':
      return (
        <div className="w-full h-full bg-[#121214] relative flex items-center justify-center overflow-hidden p-3.5">
          <svg viewBox="0 0 180 150" fill="none" className="w-full h-full transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105">
            {/* Editorial poster layout */}
            <rect x="16" y="14" width="148" height="122" rx="10" fill="#1c1c20" stroke="#ffffff" strokeOpacity="0.1" />
            <circle cx="122" cy="54" r="28" fill="#ff4b1e" />
            <circle cx="122" cy="54" r="14" fill="#121214" />
            <rect x="28" y="28" width="52" height="10" rx="5" fill="#ffffff" />
            <rect x="28" y="46" width="38" height="6" rx="3" fill="#ffffff" fillOpacity="0.45" />
            <rect x="28" y="58" width="44" height="6" rx="3" fill="#ffffff" fillOpacity="0.28" />
            {/* Bottom campaign pill */}
            <rect x="28" y="96" width="124" height="26" rx="7" fill="#ffffff" fillOpacity="0.08" />
            <rect x="38" y="106" width="58" height="6" rx="3" fill="#ff4b1e" />
            <circle cx="136" cy="109" r="6" fill="#ffffff" />
          </svg>
        </div>
      );

    case 'illustration':
      return (
        <div className="w-full h-full bg-[#fff5f2] relative flex items-center justify-center overflow-hidden p-3.5">
          <svg viewBox="0 0 180 150" fill="none" className="w-full h-full transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105">
            {/* Layered stylized illustration */}
            <circle cx="124" cy="44" r="24" fill="#ff4b1e" />
            <path d="M16 112C42 74 72 68 98 92C122 114 142 82 166 96V136H16V112Z" fill="#121214" />
            <path d="M16 122C46 98 76 112 108 98C134 86 150 104 166 114V136H16V122Z" fill="#ff4b1e" fillOpacity="0.88" />
            {/* Pen tool bezier handle detail */}
            <path d="M36 46C56 26 84 30 98 54" stroke="#121214" strokeWidth="1.6" strokeDasharray="4 4" />
            <circle cx="36" cy="46" r="4" fill="#121214" />
            <circle cx="98" cy="54" r="4" fill="#ff4b1e" />
            <rect x="65" y="25" width="6" height="6" fill="#ffffff" stroke="#121214" strokeWidth="1.5" />
          </svg>
        </div>
      );

    case 'others':
    default:
      return (
        <div className="w-full h-full bg-[#f4f4f6] relative flex items-center justify-center overflow-hidden p-3.5">
          <svg viewBox="0 0 180 150" fill="none" className="w-full h-full transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105">
            {/* Motion & UI timeline exploration */}
            <rect x="24" y="22" width="84" height="58" rx="9" fill="#ffffff" stroke="#121214" strokeWidth="1.4" />
            <rect x="72" y="42" width="84" height="58" rx="9" fill="#121214" />
            <circle cx="114" cy="71" r="14" fill="#ff4b1e" />
            <polygon points="110,65 121,71 110,77" fill="#ffffff" />
            {/* Keyframe track */}
            <line x1="24" y1="122" x2="156" y2="122" stroke="#121214" strokeOpacity="0.25" strokeWidth="1.6" />
            <line x1="24" y1="122" x2="108" y2="122" stroke="#ff4b1e" strokeWidth="2.2" />
            <rect x="46" y="117" width="10" height="10" transform="rotate(45 51 122)" fill="#121214" />
            <rect x="103" y="117" width="10" height="10" transform="rotate(45 108 122)" fill="#ff4b1e" />
          </svg>
        </div>
      );
  }
}

function ProjectHangingCard({ category, onSelect, compact = false }) {
  const handleActivate = () => {
    if (onSelect) onSelect(category.slug);
  };

  return (
    <div
      className={`project-hanging-item flex flex-col items-center w-full ${compact ? '' : ''}`}
      style={{ animationDelay: category.pendulumDelay || '0s' }}
    >
      {/* Hanging Hardware: Wire Pin + Vertical String + Semicircular Clasp + Black Clip */}
      <div className="flex flex-col items-center pointer-events-none select-none relative z-20" aria-hidden="true">
        {/* Pin dot on the curved wire */}
        <span className={`rounded-full bg-[#121214] block shadow-[0_1px_2px_rgba(0,0,0,0.2)] ${compact ? 'w-[5px] h-[5px]' : 'w-[7px] h-[7px] -mt-[3.5px]'}`} />
        {/* Vertical hanging cord */}
        <span className={`w-[1.25px] bg-[#121214]/85 block ${compact ? 'h-[14px] sm:h-[22px]' : 'h-[26px] md:h-[34px] lg:h-[40px]'}`} />
        {/* Semicircular ring + small eyelet dot + solid black clip overlapping card top edge */}
        <div className="relative flex flex-col items-center -mb-[5px] sm:-mb-[6px]">
          <div className="w-[16px] sm:w-[18px] h-[9px] sm:h-[10px] rounded-t-full border-[1.5px] sm:border-[1.6px] border-b-0 border-[#121214] bg-transparent relative flex items-end justify-center">
            <span className="w-[3.5px] h-[3.5px] sm:w-[4px] sm:h-[4px] rounded-full bg-[#121214] mb-[1px]" />
          </div>
          <div className="w-[20px] sm:w-[24px] h-[7px] sm:h-[8px] rounded-[2px] bg-[#0c0c0e] shadow-[0_2px_6px_rgba(0,0,0,0.2)]" />
        </div>
      </div>

      {/* Main White Card */}
      <article
        role="button"
        tabIndex={0}
        onClick={handleActivate}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            handleActivate();
          }
        }}
        aria-label={`Open ${category.title} projects`}
        className={`project-card group relative w-full bg-white rounded-[12px] sm:rounded-[14px] border border-black/[0.05] shadow-[0_10px_28px_rgba(0,0,0,0.06)] cursor-pointer select-none outline-none transition-all duration-400 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-2 hover:border-[#ff4b1e]/45 hover:shadow-[0_22px_48px_rgba(255,75,30,0.16),0_10px_24px_rgba(0,0,0,0.08)] active:scale-[0.98] focus-visible:ring-2 focus-visible:ring-[#ff4b1e] ${compact ? 'p-2.5 sm:p-4' : 'p-3.5 sm:p-4 lg:p-[18px]'}`}
      >
        {/* Featured Thumbnail Box */}
        <div className="project-thumb-frame w-full aspect-[1.12/1] rounded-[8px] sm:rounded-[10px] border border-[#121214]/85 overflow-hidden bg-[#fafafa] transition-colors duration-300 group-hover:border-[#ff4b1e]">
          {category.featuredThumbnail ? (
            <img
              src={category.featuredThumbnail}
              alt={`${category.title} featured preview`}
              className="w-full h-full object-cover block transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
              loading="lazy"
            />
          ) : (
            <FeaturedThumbnailArt categoryId={category.id} />
          )}
        </div>

        {/* Category Title */}
        <h3 className={`font-sans font-extrabold tracking-[-0.015em] text-[#121214] transition-colors duration-300 group-hover:text-[#ff4b1e] ${compact ? 'mt-2.5 sm:mt-4 text-[0.92rem] sm:text-[1.12rem]' : 'mt-4 sm:mt-5 text-[1.02rem] sm:text-[1.12rem] lg:text-[1.18rem]'}`}>
          {category.title}
        </h3>

        {/* Crisp Horizontal Divider */}
        <div className="mt-1.5 sm:mt-2 w-full h-[1px] bg-[#121214]/75 transition-colors duration-300 group-hover:bg-[#ff4b1e]/55" aria-hidden="true" />

        {/* Bottom Action Row */}
        <div className={`flex items-center justify-between ${compact ? 'mt-2.5 sm:mt-3.5' : 'mt-3.5 sm:mt-4'}`}>
          <span className="font-sans text-[0.68rem] sm:text-[0.72rem] font-semibold uppercase tracking-[0.08em] text-[#80808a] opacity-0 -translate-x-1 transition-all duration-300 group-hover:opacity-100 group-hover:translate-x-0">
            Explore
          </span>

          <span
            className="w-6 h-6 sm:w-8 sm:h-8 rounded-full bg-[#ececef] text-[#121214] inline-flex items-center justify-center transition-all duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover:bg-[#ff4b1e] group-hover:text-white group-hover:translate-x-0.5 group-hover:scale-110 group-hover:shadow-[0_6px_16px_rgba(255,75,30,0.35)]"
            aria-hidden="true"
          >
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
              <line x1="5" y1="12" x2="19" y2="12"></line>
              <polyline points="12 5 19 12 12 19"></polyline>
            </svg>
          </span>
        </div>
      </article>
    </div>
  );
}

export default function ProjectsSection({ data, onSelectCategory }) {
  if (!data) return null;

  const { headerImage, wireImage, categories = [] } = data;

  return (
    <section
      className="projects-section w-full bg-[#f2f2f2] pt-12 sm:pt-[4rem] md:pt-[5.5rem] pb-16 sm:pb-24 md:pb-36 px-4 sm:px-6 relative overflow-hidden scroll-mt-20"
      id="projects"
      aria-label="Projects"
      onMouseMove={handleSectionPointerMove}
      onMouseLeave={handleSectionPointerLeave}
    >
      {/* Interactive Animated Background Elements (Matching Hero, Services & About) */}
      <div className="projects-bg-layer absolute inset-0 pointer-events-none z-0 overflow-hidden" aria-hidden="true">
        {/* Studio Artboard Dot Matrix */}
        <div className="bg-artboard-dots absolute inset-0 opacity-85" />

        {/* Interactive Cursor Spotlight */}
        <div className="interactive-spotlight absolute inset-0" />

        {/* Soft Breathing Ambient Orange Glows */}
        <div className="absolute -top-16 left-[8%] w-[300px] h-[300px] md:w-[400px] md:h-[400px] rounded-full bg-[#ff4b1e]/[0.12] blur-[95px] animate-pulseSoft" />
        <div
          className="absolute -bottom-20 right-[6%] w-[280px] h-[280px] md:w-[380px] md:h-[380px] rounded-full bg-[#ff4b1e]/[0.11] blur-[95px] animate-pulseSoft"
          style={{ animationDelay: '2.1s' }}
        />

        {/* Top-Left Floating 4-Point Sparkle */}
        <div className="parallax-lg hidden sm:block absolute top-14 left-[12%]">
          <svg viewBox="0 0 32 32" fill="none" className="w-6 h-6 text-[#ff4b1e]/75 animate-floatSlow">
            <path d="M16 2L18.8 13.2L30 16L18.8 18.8L16 30L13.2 18.8L2 16L13.2 13.2L16 2Z" fill="currentColor" />
          </svg>
        </div>

        {/* Top-Right Rotating Dashed Orbital Accent */}
        <div className="parallax-md hidden md:block absolute top-10 right-[8%] w-[112px] h-[112px] opacity-90">
          <svg viewBox="0 0 100 100" fill="none" className="w-full h-full animate-spinSlow">
            <circle cx="50" cy="50" r="40" stroke="#121214" strokeOpacity="0.28" strokeWidth="1.5" strokeDasharray="6 7" />
            <circle cx="50" cy="50" r="24" stroke="#ff4b1e" strokeOpacity="0.55" strokeWidth="1.6" strokeDasharray="18 42" strokeLinecap="round" />
            <circle cx="50" cy="10" r="3.5" fill="#ff4b1e" fillOpacity="0.85" />
          </svg>
        </div>

        {/* Left Margin Hollow Ring & Crosshair */}
        <div className="parallax-sm hidden md:block absolute top-[48%] left-[3.5%]">
          <div className="w-7 h-7 rounded-full border-2 border-[#ff4b1e]/55 animate-floatReverse" />
        </div>
        <div className="parallax-md hidden lg:block absolute bottom-[18%] right-[4%]">
          <svg viewBox="0 0 24 24" fill="none" className="w-6 h-6 text-black/40 animate-floatSlow">
            <path d="M12 3V21M3 12H21" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </svg>
        </div>

        {/* Bottom-Left Flowing Vector Bezier Path */}
        <div className="parallax-sm hidden md:block absolute bottom-6 left-[3%] w-[260px]">
          <svg viewBox="0 0 260 120" fill="none" className="w-full h-auto opacity-90">
            <path
              d="M8 95C62 28 135 112 205 46C226 26 242 28 252 16"
              stroke="#121214"
              strokeOpacity="0.28"
              strokeWidth="1.6"
              strokeDasharray="6 8"
              className="animate-dashFlow"
            />
            <rect x="201" y="42" width="7" height="7" fill="#ff4b1e" fillOpacity="0.8" />
            <circle cx="62" cy="58" r="4" fill="#121214" fillOpacity="0.35" />
          </svg>
        </div>
      </div>

      <div className="projects-container max-w-[1080px] w-full mx-auto relative z-10 flex flex-col items-center">
        {/* Desktop & Tablet (md+): Authentic Hanging Gallery Composition */}
        <div className="hidden md:flex flex-col items-center w-full" style={{ containerType: 'inline-size' }}>
          {/* Curved Orange "Projects" Wordmark + Center Wire & Pulley (Asset 48) */}
          <div
            className="relative z-20 flex justify-center pointer-events-none select-none"
            style={{ marginBottom: 'calc(-7.295cqw - 24px)' }}
          >
            <img
              src={headerImage || '/projects-header.png'}
              alt="Projects"
              className="w-[270px] lg:w-[340px] h-auto object-contain drop-shadow-[0_6px_18px_rgba(255,75,30,0.1)]"
              style={{ transform: 'translateX(-2.13%)' }}
              loading="lazy"
            />
          </div>

          {/* Curved Suspension Wire + 4 Hanging Cards */}
          <div className="relative w-full">
            {/* Curved Cable (Asset 49) */}
            <div className="relative w-full aspect-[1172/87] pointer-events-none select-none z-10" aria-hidden="true">
              <img
                src={wireImage || '/projects-wire.png'}
                alt=""
                className="w-full h-full object-fill block"
                loading="lazy"
              />
            </div>

            {/* 4 Staggered Hanging Cards following the exact curve of the wire */}
            <div className="grid grid-cols-4 gap-5 lg:gap-7 items-start relative z-20" style={{ marginTop: '-7.423cqw' }}>
              {categories.map((cat) => (
                <div
                  key={cat.id}
                  className="w-full"
                  style={{ paddingTop: `calc(${cat.wireAnchorYRatio} * 7.423cqw)` }}
                >
                  <ProjectHangingCard category={cat} onSelect={onSelectCategory} />
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Mobile (< md): Clean Responsive Header + 2-Column Hanging Gallery Grid */}
        <div className="flex md:hidden flex-col items-center w-full">
          <div className="flex justify-center pointer-events-none select-none mb-2">
            <img
              src={headerImage || '/projects-header.png'}
              alt="Projects"
              className="w-[210px] sm:w-[255px] h-auto object-contain"
              style={{ transform: 'translateX(-2.13%)' }}
              loading="lazy"
            />
          </div>

          <div className="w-full h-[1.5px] bg-gradient-to-r from-transparent via-[#121214]/70 to-transparent -mt-3 mb-2" aria-hidden="true" />

          <div className="grid grid-cols-2 gap-3.5 sm:gap-6 w-full max-w-[560px]">
            {categories.map((cat) => (
              <ProjectHangingCard key={cat.id} category={cat} onSelect={onSelectCategory} compact />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
