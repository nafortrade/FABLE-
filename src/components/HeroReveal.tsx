import { useEffect, useRef, useState } from 'react';
import { hero } from '../data/company';
import Button from './ui/Button';
import { prefersReducedMotion } from '../hooks/useInView';

const SPOTLIGHT_R = 260;

const BASE_IMAGE = '/base.jpg';
const REVEAL_IMAGE = '/reveal.jpg';

const maskAt = (x: number, y: number) =>
  `radial-gradient(circle ${SPOTLIGHT_R}px at ${x}px ${y}px, rgba(255,255,255,1) 0%, rgba(255,255,255,1) 40%, rgba(255,255,255,0.75) 60%, rgba(255,255,255,0.4) 75%, rgba(255,255,255,0.12) 88%, rgba(255,255,255,0) 100%)`;

/**
 * The reveal image, masked by a soft spotlight that trails the pointer.
 * Styles are written straight to the DOM node inside a rAF loop — no React
 * re-renders per frame. Touch moves the spotlight too; before any
 * interaction it rests at a subtle central default so touch users can see
 * the image is interactive. Under prefers-reduced-motion the spotlight is
 * static at the centre.
 */
function RevealLayer({ image, imageAlt }: { image: string; imageAlt: string }) {
  const revealRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reveal = revealRef.current;
    if (!reveal) return;

    const rect = reveal.getBoundingClientRect();
    const center = { x: rect.width / 2, y: rect.height * 0.42 };
    const initial = maskAt(center.x, center.y);
    reveal.style.maskImage = initial;
    reveal.style.webkitMaskImage = initial;

    if (prefersReducedMotion()) return;

    const mouse = { x: center.x, y: center.y };
    const smooth = { x: center.x, y: center.y };
    let raf: number;

    const track = (clientX: number, clientY: number) => {
      const r = reveal.getBoundingClientRect();
      mouse.x = clientX - r.left;
      mouse.y = clientY - r.top;
    };
    const onMouseMove = (e: MouseEvent) => track(e.clientX, e.clientY);
    const onTouchMove = (e: TouchEvent) => {
      const t = e.touches[0];
      if (t) track(t.clientX, t.clientY);
    };

    const tick = () => {
      raf = requestAnimationFrame(tick);
      const dx = mouse.x - smooth.x;
      const dy = mouse.y - smooth.y;
      if (Math.abs(dx) < 0.1 && Math.abs(dy) < 0.1) return;
      smooth.x += dx * 0.1;
      smooth.y += dy * 0.1;
      const mask = maskAt(smooth.x, smooth.y);
      reveal.style.maskImage = mask;
      reveal.style.webkitMaskImage = mask;
    };

    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('touchmove', onTouchMove, { passive: true });
    raf = requestAnimationFrame(tick);
    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('touchmove', onTouchMove);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div
      ref={revealRef}
      role="img"
      aria-label={imageAlt}
      className="pointer-events-none absolute inset-0 z-10 bg-cover bg-center bg-no-repeat"
      style={{ backgroundImage: `url(${image})` }}
    />
  );
}

export default function HeroReveal() {
  const contentRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);
  const rafRef = useRef<number | null>(null);

  // Subtle lift-and-fade of the hero copy over the first 300px of scroll.
  useEffect(() => {
    if (prefersReducedMotion()) return;
    const onScroll = () => {
      if (rafRef.current !== null) return;
      rafRef.current = requestAnimationFrame(() => {
        rafRef.current = null;
        setProgress(Math.min(window.scrollY / 300, 1));
      });
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  return (
    <section
      id="top"
      aria-label="Introduction"
      className="relative flex h-screen w-full items-end overflow-hidden bg-navy-950"
      style={{ height: '100dvh' }}
    >
      {/* Base and reveal images: identical sizing, position and fit so the
          layers stay perfectly registered. */}
      <div
        role="img"
        aria-label={hero.baseImageAlt}
        className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${BASE_IMAGE})` }}
      />
      <RevealLayer image={REVEAL_IMAGE} imageAlt={hero.revealImageAlt} />

      {/* Restrained legibility gradients — keep faces clear, anchor the copy. */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-[68%] bg-gradient-to-t from-navy-950/90 via-navy-950/45 to-transparent" />
      <div className="pointer-events-none absolute inset-x-0 top-0 z-20 h-28 bg-gradient-to-b from-navy-950/50 to-transparent" />

      <div
        ref={contentRef}
        className="relative z-30 mx-auto w-full max-w-wrap px-4 pb-14 sm:px-6 sm:pb-16 md:pb-20"
        style={
          progress > 0
            ? {
                transform: `translateY(${-progress * 50}px) scale(${1 - progress * 0.04})`,
                opacity: 1 - progress * 0.65,
              }
            : undefined
        }
      >
        <p
          className="hero-anim text-[0.65rem] font-semibold uppercase tracking-[0.24em] text-accent-400 sm:text-xs"
          style={{ animationDelay: '0.15s' }}
        >
          {hero.eyebrow}
        </p>
        <h1 className="mt-4 leading-[1.02] text-white">
          <span
            className="hero-anim font-playfair block font-normal italic"
            style={{
              animationDelay: '0.3s',
              letterSpacing: '-0.04em',
              fontSize: 'clamp(2.5rem, 6.5vw, 5rem)',
            }}
          >
            {hero.headlineSerif}
          </span>
          <span
            className="hero-anim block font-medium"
            style={{
              animationDelay: '0.45s',
              letterSpacing: '-0.05em',
              fontSize: 'clamp(2.5rem, 6.5vw, 5rem)',
            }}
          >
            {hero.headlineSans}
          </span>
        </h1>
        <p
          className="hero-anim mt-5 max-w-xl text-base leading-relaxed text-mist-200 sm:text-lg"
          style={{ animationDelay: '0.6s' }}
        >
          {hero.paragraph}
        </p>
        <div className="hero-anim mt-8 flex flex-wrap gap-3" style={{ animationDelay: '0.72s' }}>
          <Button href={hero.primaryCta.href} variant="primary">
            {hero.primaryCta.label}
          </Button>
          <Button href={hero.secondaryCta.href} variant="outline-light">
            {hero.secondaryCta.label}
          </Button>
        </div>
        <p
          className="hero-anim mt-8 text-xs font-medium uppercase tracking-[0.18em] text-white/50"
          style={{ animationDelay: '0.85s' }}
        >
          {hero.trustLine}
        </p>
      </div>
    </section>
  );
}
