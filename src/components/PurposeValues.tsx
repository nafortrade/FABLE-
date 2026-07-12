import { purpose } from '../data/company';
import Reveal from './ui/Reveal';
import SectionHeading from './ui/SectionHeading';

export default function PurposeValues() {
  return (
    <section id="values" aria-labelledby="values-heading" className="bg-mist-50">
      <div className="mx-auto w-full max-w-wrap px-4 py-20 sm:px-6 md:py-28">
        <SectionHeading
          id="values-heading"
          eyebrow="Purpose & Values"
          headline={purpose.headline}
          align="center"
        />

        <div className="mx-auto mt-14 grid max-w-4xl gap-5 md:grid-cols-2">
          {[purpose.vision, purpose.mission].map((block, i) => (
            <Reveal key={block.label} delay={i * 100} className="h-full">
              <div className="h-full rounded-xl border border-mist-200 bg-white p-8">
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-med-600">
                  {block.label}
                </p>
                <p
                  className="font-playfair mt-4 text-lg italic leading-relaxed text-navy-900"
                  style={{ letterSpacing: '-0.01em' }}
                >
                  {block.text}
                </p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={200}>
          <ul className="mx-auto mt-10 flex max-w-3xl flex-wrap justify-center gap-3">
            {purpose.values.map((value) => (
              <li
                key={value}
                className="rounded-full border border-navy-800/15 bg-white px-5 py-2 text-sm font-medium text-navy-900"
              >
                {value}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
