import { CheckCircle2 } from 'lucide-react';
import { delivery } from '../data/company';
import CountUp from './ui/CountUp';
import Reveal from './ui/Reveal';
import SectionHeading from './ui/SectionHeading';

export default function ProvenDelivery() {
  return (
    <section id="delivery" aria-labelledby="delivery-heading" className="bg-navy-950">
      <div className="mx-auto w-full max-w-wrap px-4 py-20 sm:px-6 md:py-28">
        <SectionHeading
          id="delivery-heading"
          eyebrow="Proven Delivery"
          headline={delivery.headline}
          intro={delivery.intro}
          tone="dark"
        />

        <dl className="mt-14 grid gap-px overflow-hidden rounded-xl bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
          {delivery.stats.map((stat, i) => (
            <Reveal key={stat.label} delay={i * 80} className="h-full">
              <div className="flex h-full flex-col bg-navy-900 p-8">
                <dd className="order-1 text-4xl font-semibold tracking-tight text-white sm:text-5xl">
                  <CountUp value={stat.value} suffix={stat.suffix} />
                </dd>
                <dt className="order-2 mt-3 text-sm text-mist-300">{stat.label}</dt>
              </div>
            </Reveal>
          ))}
        </dl>

        <Reveal delay={200}>
          <ul className="mt-10 grid gap-4 md:grid-cols-3">
            {delivery.achievements.map((a) => (
              <li key={a} className="flex items-start gap-3 text-sm leading-relaxed text-mist-300">
                <CheckCircle2 size={18} aria-hidden="true" className="mt-0.5 shrink-0 text-accent-400" />
                {a}
              </li>
            ))}
          </ul>
          <p className="mt-10 text-xs text-white/40">{delivery.sourceLabel}</p>
        </Reveal>
      </div>
    </section>
  );
}
