import React from 'react';

export default function QuoteBox({ quote }) {
  if (!quote) return null;

  return (
    <aside className="hero-quote-box relative max-w-[340px] lg:max-w-[265px] text-center lg:text-left group" aria-label="Statement">
      <span className="quote-mark inline-block lg:block font-serif text-[2.2rem] font-black leading-[0.8] text-[#ff4b1e] mb-[0.35rem] select-none transition-transform duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover:scale-110 group-hover:-rotate-6" aria-hidden="true">{quote.mark || '“'}</span>
      <p className="quote-text font-sans text-[0.96rem] font-semibold leading-[1.48] text-[#121214] tracking-[-0.01em]">
        <span>{quote.line1}</span>
        <br />
        <span>{quote.line2}</span>
        <br />
        <span>{quote.line3}</span>
      </p>
    </aside>
  );
}
