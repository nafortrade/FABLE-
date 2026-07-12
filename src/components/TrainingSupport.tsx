import { GraduationCap, Wrench, LifeBuoy, ClipboardCheck } from 'lucide-react';
import { training } from '../data/company';
import Reveal from './ui/Reveal';
import SectionHeading from './ui/SectionHeading';

const icons = [GraduationCap, Wrench, LifeBuoy, ClipboardCheck];

export default function TrainingSupport() {
  return (
    <section id="training" aria-labelledby="training-heading" className="bg-white">
      <div className="mx-auto w-full max-w-wrap px-4 py-20 sm:px-6 md:py-28">
        <SectionHeading
          id="training-heading"
          eyebrow="Training & After-Sales"
          headline={training.headline}
          intro={training.intro}
        />

        <ul className="mt-14 grid gap-5 sm:grid-cols-2">
          {training.capabilities.map((cap, i) => {
            const Icon = icons[i % icons.length];
            return (
              <li key={cap.title}>
                <Reveal delay={(i % 2) * 90} className="h-full">
                  <div className="flex h-full items-start gap-5 rounded-xl border border-mist-200 p-7 transition-colors hover:border-med-600/40">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-mist-100 text-med-600">
                      <Icon size={22} aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="text-base font-semibold text-navy-900">{cap.title}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-navy-800/65">{cap.text}</p>
                    </div>
                  </div>
                </Reveal>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
