import { useEffect, useRef, useState } from 'react';
import { Factory, HeartPulse } from 'lucide-react';
import { services } from '../data/company';
import Reveal from './ui/Reveal';
import SectionHeading from './ui/SectionHeading';
import { prefersReducedMotion } from '../hooks/useInView';

/**
 * The end-to-end service journey: a vertical rail from "International
 * manufacturer" to "Healthcare customer" whose progress line fills as the
 * visitor scrolls through the section.
 */
export default function ServiceJourney() {
  const railRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (prefersReducedMotion()) {
      setProgress(1);
      return;
    }
    let raf: number | null = null;
    const onScroll = () => {
      if (raf !== null) return;
      raf = requestAnimationFrame(() => {
        raf = null;
        const el = railRef.current;
        if (!el) return;
        const rect = el.getBoundingClientRect();
        const viewport = window.innerHeight;
        const passed = viewport * 0.75 - rect.top;
        setProgress(Math.min(Math.max(passed / rect.height, 0), 1));
      });
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (raf !== null) cancelAnimationFrame(raf);
    };
  }, []);

  const endpoint = (Icon: typeof Factory, label: string) => (
    <div className="flex items-center gap-3 rounded-full border border-navy-800/15 bg-white py-2.5 pe-6 ps-3 shadow-sm shadow-navy-950/5">
      <span className="flex h-9 w-9 items-center justify-center rounded-full bg-navy-900 text-white">
        <Icon size={18} aria-hidden="true" />
      </span>
      <span className="text-sm font-semibold text-navy-900">{label}</span>
    </div>
  );

  return (
    <section id="services" aria-labelledby="services-heading" className="bg-mist-50">
      <div className="mx-auto w-full max-w-wrap px-4 py-20 sm:px-6 md:py-28">
        <SectionHeading
          id="services-heading"
          eyebrow="End-to-End Services"
          headline={services.headline}
          intro={services.intro}
        />

        <div className="mt-14 flex flex-col items-start gap-6">
          <Reveal>{endpoint(Factory, services.startLabel)}</Reveal>

          <div ref={railRef} className="relative ms-7 max-w-3xl">
            {/* Static rail + scroll-driven progress fill */}
            <div aria-hidden="true" className="absolute bottom-2 start-0 top-2 w-px bg-mist-300" />
            <div
              aria-hidden="true"
              className="absolute start-0 top-2 w-px bg-gradient-to-b from-med-600 to-accent-500"
              style={{ height: `calc(${progress} * (100% - 1rem))` }}
            />
            <ol className="space-y-7 py-2 ps-8 sm:ps-10">
              {services.steps.map((step, i) => (
                <li key={step.title} className="relative">
                  <Reveal delay={(i % 4) * 60}>
                    <span
                      aria-hidden="true"
                      className={`absolute -start-8 top-0.5 flex h-6 w-6 -translate-x-1/2 items-center justify-center rounded-full text-[0.6rem] font-bold transition-colors duration-500 sm:-start-10 ${
                        progress >= (i + 0.5) / services.steps.length
                          ? 'bg-med-600 text-white'
                          : 'border border-mist-300 bg-white text-navy-800/50'
                      }`}
                    >
                      {i + 1}
                    </span>
                    <h3 className="text-base font-semibold text-navy-900">{step.title}</h3>
                    <p className="mt-1 max-w-xl text-sm leading-relaxed text-navy-800/65">
                      {step.text}
                    </p>
                  </Reveal>
                </li>
              ))}
            </ol>
          </div>

          <Reveal>{endpoint(HeartPulse, services.endLabel)}</Reveal>
        </div>
      </div>
    </section>
  );
}
