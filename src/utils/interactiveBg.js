/**
 * Updates CSS custom properties on a section element for smooth,
 * zero-rerender interactive cursor parallax and spotlight tracking.
 * Skips updates on touch pointers to keep mobile scrolling at 60fps.
 */
export function handleSectionPointerMove(e) {
  if (e.pointerType === 'touch') return;
  if (typeof window !== 'undefined' && window.matchMedia && !window.matchMedia('(hover: hover)').matches) {
    return;
  }

  const el = e.currentTarget;
  const rect = el.getBoundingClientRect();
  if (!rect.width || !rect.height) return;

  const x = e.clientX - rect.left;
  const y = e.clientY - rect.top;
  const nx = (x / rect.width - 0.5) * 2;
  const ny = (y / rect.height - 0.5) * 2;

  el.style.setProperty('--mx', `${x.toFixed(1)}px`);
  el.style.setProperty('--my', `${y.toFixed(1)}px`);
  el.style.setProperty('--px', nx.toFixed(3));
  el.style.setProperty('--py', ny.toFixed(3));
}

export function handleSectionPointerLeave(e) {
  const el = e.currentTarget;
  el.style.setProperty('--px', '0');
  el.style.setProperty('--py', '0');
}
