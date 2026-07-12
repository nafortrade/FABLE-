import { evolution } from '../data/company';
import Reveal from './ui/Reveal';
import SectionHeading from './ui/SectionHeading';

export default function EvolutionTimeline() {
  return (
    <section id="evolution" aria-labelledby="evolution-heading" className="bg-mist-50">
      <div className="mx-auto w-full max-w-wrap px-4 py-20 sm:px-6 md:py-28">
        <SectionHeading
          id="evolution-heading"
          eyebrow="Our Evolution"
          headline={evolution.headline}
          intro={evolution.intro}
        />

        <ol className="relative mt-14 space-y-10 border-s border-mist-300 ps-8 sm:ps-10">
          {evolution.milestones.map((m, i) => (
            <li key={m.title} className="relative">
              <Reveal delay={i * 80}>
                <span
                  aria-hidden="true"
                  className="absolute -start-8 top-1.5 flex h-4 w-4 -translate-x-1/2 items-center justify-center sm:-start-10"
                >
                  <span className="absolute h-4 w-4 rounded-full bg-accent-500/20" />
                  <span className="h-2 w-2 rounded-full bg-med-600" />
                </span>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent-500">
                  {m.era}
                </p>
                <h3 className="mt-1.5 text-lg font-semibold text-navy-900">{m.title}</h3>
                <p className="mt-2 max-w-xl text-sm leading-relaxed text-navy-800/70 sm:text-base">
                  {m.text}
                </p>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
