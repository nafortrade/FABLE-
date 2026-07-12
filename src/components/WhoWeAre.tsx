import { Globe2, Handshake, ShieldCheck, Wrench } from 'lucide-react';
import { whoWeAre } from '../data/company';
import Reveal from './ui/Reveal';
import SectionHeading from './ui/SectionHeading';

const icons = [Globe2, Handshake, ShieldCheck, Wrench];

export default function WhoWeAre() {
  return (
    <section id="who-we-are" aria-labelledby="who-we-are-heading" className="bg-white">
      <div className="mx-auto grid w-full max-w-wrap gap-12 px-4 py-20 sm:px-6 md:py-28 lg:grid-cols-2 lg:gap-16">
        <div>
          <SectionHeading
            id="who-we-are-heading"
            eyebrow="Who We Are"
            headline={whoWeAre.headline}
          />
          <Reveal delay={100}>
            <div className="mt-6 space-y-5 text-base leading-relaxed text-navy-800/75 sm:text-lg">
              {whoWeAre.paragraphs.map((p) => (
                <p key={p.slice(0, 24)}>{p}</p>
              ))}
            </div>
          </Reveal>
        </div>

        <div aria-label="NAPMICO at a glance" className="grid content-center gap-4 sm:grid-cols-2">
          {whoWeAre.highlights.map((h, i) => {
            const Icon = icons[i % icons.length];
            return (
              <Reveal key={h.title} delay={i * 90}>
                <div className="group h-full rounded-xl border border-mist-200 bg-mist-50 p-6 transition-colors hover:border-med-600/40">
                  <Icon
                    size={22}
                    aria-hidden="true"
                    className="text-med-600 transition-transform duration-300 group-hover:scale-110"
                  />
                  <h3 className="mt-4 text-sm font-semibold text-navy-900">{h.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-navy-800/65">{h.text}</p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
