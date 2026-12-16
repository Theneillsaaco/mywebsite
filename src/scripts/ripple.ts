// Material ripple for any element with [data-ripple]. Delegated, runs once.
const reduce = matchMedia('(prefers-reduced-motion: reduce)');

document.addEventListener('pointerdown', e => {
    if (reduce.matches || !(e.target instanceof Element))
        return;

    const el = e.target.closest<HTMLElement>('[data-ripple]');

    if (!el)
        return;

    const r = el.getBoundingClientRect();
    const x = e.clientX - r.left;
    const y = e.clientY - r.top;
    const d = 2 * Math.hypot(Math.max(x, r.width - x), Math.max(y, r.height - y));
  
    const span = document.createElement('span');
    span.className = 'ripple';
    span.style.cssText = `width:${d}px;height:${d}px;left:${x - d / 2}px;top:${y - d / 2}px`;
    el.append(span);
    span.addEventListener('animationend', () => span.remove(), { once: true });
})
