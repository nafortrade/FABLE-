import { useEffect, useRef, useState } from 'react';
import { Menu } from 'lucide-react';

const NAV_ITEMS = ['Course', 'Field Guides', 'Geology', 'Plans', 'Live Tour'];

const SPOTLIGHT_R = 260;

const BASE_IMAGE = '/base.jpg';
const REVEAL_IMAGE = '/reveal.jpg';

function RevealLayer({ image }: { image: string }) {
  const revealRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reveal = revealRef.current;
    if (!reveal) return;

    const mouse = { x: -9999, y: -9999 };
    const smooth = { x: -9999, y: -9999 };
    let raf: number;

    const onMouseMove = (e: MouseEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      // jump straight to the cursor on first contact instead of easing in from off-screen
      if (smooth.x === -9999) {
        smooth.x = e.clientX;
        smooth.y = e.clientY;
      }
    };

    const tick = () => {
      raf = requestAnimationFrame(tick);
      const dx = mouse.x - smooth.x;
      const dy = mouse.y - smooth.y;
      if (Math.abs(dx) < 0.1 && Math.abs(dy) < 0.1) return;
      smooth.x += dx * 0.1;
      smooth.y += dy * 0.1;
      const rect = reveal.getBoundingClientRect();
      const x = smooth.x - rect.left;
      const y = smooth.y - rect.top;
      const mask = `radial-gradient(circle ${SPOTLIGHT_R}px at ${x}px ${y}px, rgba(255,255,255,1) 0%, rgba(255,255,255,1) 40%, rgba(255,255,255,0.75) 60%, rgba(255,255,255,0.4) 75%, rgba(255,255,255,0.12) 88%, rgba(255,255,255,0) 100%)`;
      reveal.style.maskImage = mask;
      reveal.style.webkitMaskImage = mask;
    };

    window.addEventListener('mousemove', onMouseMove);
    raf = requestAnimationFrame(tick);
    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div
      ref={revealRef}
      className="pointer-events-none absolute inset-0 z-30 bg-cover bg-center bg-no-repeat"
      style={{
        backgroundImage: `url(${image})`,
        maskImage: 'radial-gradient(circle 0px at -9999px -9999px, transparent, transparent)',
        WebkitMaskImage: 'radial-gradient(circle 0px at -9999px -9999px, transparent, transparent)',
      }}
    />
  );
}

export default function App() {
  const [progress, setProgress] = useState(0);
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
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
    <div
      className="min-h-screen bg-black tracking-[-0.02em]"
      style={{ fontFamily: "'Inter', sans-serif" }}
    >
      <nav className="fixed left-0 right-0 top-0 z-50 flex items-center justify-between p-4 sm:p-5">
        <div className="flex items-center gap-2.5">
          <svg
            width="26"
            height="26"
            viewBox="0 0 256 256"
            fill="#ffffff"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path d="M 256 256 L 128 256 L 0 128 L 128 128 Z M 256 128 L 128 128 L 0 0 L 128 0 Z" />
          </svg>
          <span className="font-playfair text-2xl italic text-white">Lithos</span>
        </div>

        <div className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-1 rounded-full border border-white/30 bg-white/20 px-2 py-2 backdrop-blur-md md:flex">
          {NAV_ITEMS.map((item) => (
            <a
              key={item}
              href="#"
              className={
                item === 'Course'
                  ? 'rounded-full px-4 py-1.5 text-sm font-medium text-white transition-colors hover:bg-white/20 hover:text-white'
                  : 'rounded-full px-4 py-1.5 text-sm font-medium text-white/80 transition-colors hover:bg-white/20 hover:text-white'
              }
            >
              {item}
            </a>
          ))}
        </div>

        <button className="hidden rounded-full bg-white px-6 py-2.5 text-sm font-semibold text-gray-900 transition-colors hover:bg-gray-100 md:block">
          Sign Up
        </button>

        <button className="text-white md:hidden" aria-label="Open menu">
          <Menu size={26} />
        </button>
      </nav>

      <section
        className="relative flex h-screen w-full items-center justify-center overflow-hidden bg-black"
        style={{ height: '100dvh' }}
      >
        <div
          className="pointer-events-none absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: `url(${BASE_IMAGE})` }}
        />
        <RevealLayer image={REVEAL_IMAGE} />
        <div
          className="relative z-10 flex flex-col items-center px-5 text-center"
          style={{
            transform: `translateY(${-progress * 50}px) scale(${1 - progress * 0.04})`,
            opacity: 1 - progress * 0.65,
          }}
        >
          <h1 className="leading-[0.95] text-white">
            <span
              className="hero-anim font-playfair block text-5xl font-normal italic sm:text-7xl md:text-8xl"
              style={{ animationDelay: '0.25s', letterSpacing: '-0.05em' }}
            >
              Layers hold
            </span>
            <span
              className="hero-anim -mt-1 block text-5xl font-normal sm:text-7xl md:text-8xl"
              style={{ animationDelay: '0.42s', letterSpacing: '-0.08em' }}
            >
              tales of time
            </span>
          </h1>
        </div>
      </section>

      <div className="h-screen bg-black" aria-hidden="true" />
    </div>
  );
}
