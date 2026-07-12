import { useEffect, useRef, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { brand, nav } from '../data/company';

function Logo({ dark }: { dark: boolean }) {
  return (
    <a href="#top" className="flex items-center gap-3" aria-label={`${brand.name} — back to top`}>
      {/* Text-based brand lockup — replace with the official NAPMICO logo
          asset once a clean extraction from the corporate profile is available. */}
      <span
        className={`flex h-9 w-9 items-center justify-center rounded-md text-sm font-bold text-white ${
          dark ? 'bg-med-600' : 'bg-white/15 backdrop-blur-sm ring-1 ring-white/40'
        }`}
        aria-hidden="true"
      >
        N
      </span>
      <span className="flex flex-col">
        <span
          className={`text-lg font-bold leading-none tracking-tight ${
            dark ? 'text-navy-900' : 'text-white'
          }`}
        >
          {brand.name}
        </span>
        <span
          className={`mt-1 hidden text-[0.6rem] font-medium uppercase leading-none tracking-[0.14em] sm:block ${
            dark ? 'text-navy-800/60' : 'text-white/70'
          }`}
        >
          {brand.fullName}
        </span>
      </span>
    </a>
  );
}

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);
  const openButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Mobile menu: focus trap, escape-to-close, scroll lock, focus restoration.
  useEffect(() => {
    if (!open) return;
    const panel = panelRef.current;
    if (!panel) return;

    document.body.style.overflow = 'hidden';
    const focusables = panel.querySelectorAll<HTMLElement>('a[href], button:not([disabled])');
    focusables[0]?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
        return;
      }
      if (e.key !== 'Tab' || focusables.length === 0) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      document.removeEventListener('keydown', onKeyDown);
      openButtonRef.current?.focus();
    };
  }, [open]);

  const dark = scrolled;

  return (
    <header
      className={`fixed left-0 right-0 top-0 z-50 transition-all duration-300 ${
        dark
          ? 'border-b border-navy-900/10 bg-white/85 shadow-sm shadow-navy-950/5 backdrop-blur-md'
          : 'bg-transparent'
      }`}
    >
      <div
        className={`mx-auto flex w-full max-w-wrap items-center justify-between px-4 transition-all duration-300 sm:px-6 ${
          dark ? 'py-2.5' : 'py-4 sm:py-5'
        }`}
      >
        <Logo dark={dark} />

        <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex">
          <ul
            className={`flex items-center gap-1 rounded-full border px-2 py-1.5 backdrop-blur-md transition-colors ${
              dark ? 'border-navy-900/10 bg-navy-900/5' : 'border-white/30 bg-white/15'
            }`}
          >
            {nav.links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className={`whitespace-nowrap rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors ${
                    dark
                      ? 'text-navy-800/80 hover:bg-navy-900/10 hover:text-navy-900'
                      : 'text-white/85 hover:bg-white/20 hover:text-white'
                  }`}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-3">
          <a
            href={nav.cta.href}
            className={`hidden whitespace-nowrap rounded-full px-5 py-2.5 text-sm font-semibold transition-colors lg:block ${
              dark
                ? 'bg-med-600 text-white hover:bg-med-700'
                : 'bg-white text-navy-900 hover:bg-mist-100'
            }`}
          >
            {nav.cta.label}
          </a>
          <button
            ref={openButtonRef}
            type="button"
            onClick={() => setOpen(true)}
            aria-label="Open menu"
            aria-expanded={open}
            aria-controls="mobile-menu"
            className={`rounded-md p-1.5 lg:hidden ${dark ? 'text-navy-900' : 'text-white'}`}
          >
            <Menu size={26} aria-hidden="true" />
          </button>
        </div>
      </div>

      {open && (
        <div
          id="mobile-menu"
          ref={panelRef}
          role="dialog"
          aria-modal="true"
          aria-label="Navigation menu"
          className="fixed inset-0 z-50 flex flex-col bg-navy-950/95 px-6 py-5 backdrop-blur-lg lg:hidden"
        >
          <div className="flex items-center justify-between">
            <span className="text-lg font-bold tracking-tight text-white">{brand.name}</span>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close menu"
              className="rounded-md p-1.5 text-white"
            >
              <X size={26} aria-hidden="true" />
            </button>
          </div>
          <nav aria-label="Mobile" className="mt-10 flex flex-1 flex-col">
            <ul className="space-y-2">
              {nav.links.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="block rounded-lg px-3 py-3 text-xl font-medium text-white/90 transition-colors hover:bg-white/10 hover:text-white"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
            <a
              href={nav.cta.href}
              onClick={() => setOpen(false)}
              className="mt-8 rounded-full bg-med-600 px-6 py-3.5 text-center text-base font-semibold text-white transition-colors hover:bg-med-700"
            >
              {nav.cta.label}
            </a>
          </nav>
          <p className="pb-2 text-xs text-white/50">{brand.fullName}</p>
        </div>
      )}
    </header>
  );
}
