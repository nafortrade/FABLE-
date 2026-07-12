import { brand, contact, footer } from '../data/company';

/**
 * Footer laid out with logical (start/end) properties and a simple column
 * grid so an Arabic / RTL variant can be introduced later by setting
 * dir="rtl" on <html> without structural changes.
 */
export default function Footer() {
  return (
    <footer className="bg-navy-950 text-white">
      <div className="mx-auto w-full max-w-wrap px-4 py-16 sm:px-6">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-3">
          <div>
            <p className="text-xl font-bold tracking-tight">{brand.name}</p>
            <p className="mt-2 max-w-xs text-sm leading-relaxed text-mist-300">
              {brand.fullName}
            </p>
            <p className="font-playfair mt-5 max-w-xs text-sm italic leading-relaxed text-accent-400">
              {footer.tagline}
            </p>
          </div>

          <nav aria-label="Footer">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white/50">
              Explore
            </p>
            <ul className="mt-4 grid grid-cols-2 gap-x-8 gap-y-2.5">
              {footer.links.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm text-mist-300 transition-colors hover:text-white"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white/50">
              Head office
            </p>
            {/* [PLACEHOLDER] Address comes from src/data/company.ts — replace
                with the official Tripoli address from the corporate profile. */}
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-mist-300">
              {contact.address}
            </p>
          </div>
        </div>

        <div className="mt-14 border-t border-white/10 pt-6">
          <p className="text-xs text-white/45">{footer.copyright}</p>
        </div>
      </div>
    </footer>
  );
}
