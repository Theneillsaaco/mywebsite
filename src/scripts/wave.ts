// Animated wavy lines (Material 3 Expressive). Any <svg data-wave> holding one
// <path> is drawn as a sine wave with rounded caps, which a CSS mask can't do:
//   data-wave="scroll"  fills from the left as the page scrolls (progress)
//   data-wave="loop"    spans the full width (underline)
// Everything scales from the svg's height, so size it with CSS only.
const reduceMotion = matchMedia('(prefers-reduced-motion: reduceMotion)');
const SPEED = 0.006; // radians per ms

let raf = 0;

function progress(): number {
    const max = document.documentElement.scrollHeight - innerHeight;
    return max > 0 ? Math.min(1, Math.max(0, scrollY / max)) : 0;
}

function draw(svg: SVGSVGElement, time: number) {
    const path = svg.querySelector('path');
    const w = svg.clientWidth;
    const h = svg.clientHeight;

    if (!path || !w || !h)
        return;

    const sw = h * 0.25;
    const amp = h * 0.28;
    const length = h * 2;
    const phase = reduceMotion.matches ? 0 : time * SPEED;
    const from = sw / 2;
    const to = svg.dataset.wave === 'scroll'
        ? from + (w - sw) * progress()
        : w - sw / 2;

    // Nothing to show yet at the very top of the page.
    svg.style.opacity = to - from < 0.5 ? '0' : '1';
    path.setAttribute('stroke-width', sw.toFixed(2));

    let d = '';
    for (let x = from; x < to + 2; x += 2) {
        const px = Math.min(x, to);
        const y = h / 2 + amp * Math.sin((px / length) * Math.PI * 2 - phase);
        d += `${d ? 'L' : 'M'}${px.toFixed(1)} ${y.toFixed(2)}`;
        if (px === to)
            break;
    }

    path.setAttribute('d', d);
}

function frame(time: number) {
    const waves = document.querySelectorAll<SVGSVGElement>('svg[data-wave]');

    raf = 0;

    if (!waves.length)
        return;

    waves.forEach(svg => draw(svg, time));

    if (!document.hidden && !reduceMotion.matches)
        raf = requestAnimationFrame(frame);
}

function start() {
    if (!raf)
        raf = requestAnimationFrame(frame);
}

document.addEventListener('astro:page-load', start);
document.addEventListener('visibilitychange', start);
addEventListener('scroll', start, { passive: true });
addEventListener('resize', start, { passive: true });
reduceMotion.addEventListener('change', start);
start();
export {};
