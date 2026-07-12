import { ArrowUpRight, Building2, Dna, Microscope, MonitorDot, Pill, Syringe } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { solutions } from '../data/company';
import Reveal from './ui/Reveal';
import SectionHeading from './ui/SectionHeading';

const iconMap: Record<string, LucideIcon> = {
  MonitorDot,
  Pill,
  Dna,
  Syringe,
  Microscope,
  Building2,
};

export default function SolutionsGrid() {
  return (
    <section id="solutions" aria-labelledby="solutions-heading" className="bg-white">
      <div className="mx-auto w-full max-w-wrap px-4 py-20 sm:px-6 md:py-28">
        <SectionHeading
          id="solutions-heading"
          eyebrow="Solutions"
          headline={solutions.headline}
          intro={solutions.intro}
        />

        <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {solutions.items.map((item, i) => {
            const Icon = iconMap[item.icon] ?? Building2;
            return (
              <li key={item.title}>
                <Reveal delay={(i % 3) * 90} className="h-full">
                  <a
                    href="#contact"
                    className="group flex h-full flex-col rounded-xl border border-mist-200 bg-white p-7 transition-all duration-300 hover:-translate-y-1 hover:border-med-600/40 hover:shadow-lg hover:shadow-navy-950/5"
                  >
                    <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-mist-100 text-med-600 transition-colors group-hover:bg-med-600 group-hover:text-white">
                      <Icon size={22} aria-hidden="true" />
                    </span>
                    <h3 className="mt-5 text-base font-semibold text-navy-900">{item.title}</h3>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-navy-800/65">
                      {item.text}
                    </p>
                    <span className="mt-5 inline-flex items-center gap-1 text-sm font-medium text-med-600 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                      Learn more
                      <ArrowUpRight size={15} aria-hidden="true" />
                    </span>
                  </a>
                </Reveal>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
