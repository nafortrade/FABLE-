import { FlaskConical, Cpu, TestTubes } from 'lucide-react';
import { partners } from '../data/company';
import Reveal from './ui/Reveal';
import SectionHeading from './ui/SectionHeading';

const icons = [FlaskConical, Cpu, TestTubes];

export default function StrategicPartners() {
  return (
    <section id="partners" aria-labelledby="partners-heading" className="bg-mist-50">
      <div className="mx-auto w-full max-w-wrap px-4 py-20 sm:px-6 md:py-28">
        <SectionHeading
          id="partners-heading"
          eyebrow="Strategic Partners"
          headline={partners.headline}
          intro={partners.intro}
        />

        <ul className="mt-14 grid gap-5 md:grid-cols-3">
          {partners.categories.map((cat, i) => {
            const Icon = icons[i % icons.length];
            return (
              <li key={cat.title}>
                <Reveal delay={i * 90} className="h-full">
                  <div className="h-full rounded-xl border border-mist-200 bg-white p-7">
                    <Icon size={22} aria-hidden="true" className="text-med-600" />
                    <h3 className="mt-4 text-base font-semibold text-navy-900">{cat.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-navy-800/65">{cat.text}</p>
                  </div>
                </Reveal>
              </li>
            );
          })}
        </ul>

        {/* Partner logo wall — renders only once official logo files are added
            to src/data/company.ts (partners.logos). No logos are fabricated. */}
        {partners.logos.length > 0 && (
          <Reveal delay={200}>
            <ul
              aria-label="Partner logos"
              className="mt-12 grid grid-cols-2 items-center gap-x-10 gap-y-8 sm:grid-cols-3 lg:grid-cols-5"
            >
              {partners.logos.map((logo) => (
                <li key={logo.src} className="flex justify-center">
                  <img
                    src={logo.src}
                    alt={logo.alt}
                    loading="lazy"
                    className="max-h-12 w-auto opacity-70 grayscale transition-all duration-300 hover:opacity-100 hover:grayscale-0"
                  />
                </li>
              ))}
            </ul>
          </Reveal>
        )}
      </div>
    </section>
  );
}
