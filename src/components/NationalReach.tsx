import { ArrowDown, MapPin } from 'lucide-react';
import { reach } from '../data/company';
import Reveal from './ui/Reveal';
import SectionHeading from './ui/SectionHeading';

/** Stylised, simplified outline of Libya (not a survey-accurate boundary). */
function LibyaMap() {
  return (
    <svg
      viewBox="0 0 400 340"
      role="img"
      aria-label="Stylised map of Libya highlighting Tripoli and Benghazi with nationwide coverage"
      className="h-auto w-full max-w-md"
    >
      <path
        d="M62 14
           C 84 8 104 12 118 20
           C 138 30 150 38 162 48
           C 178 62 186 74 202 80
           C 220 86 236 74 248 60
           C 258 48 266 40 280 36
           C 300 30 322 28 344 32
           L 376 38
           L 380 120
           L 372 200
           L 378 296
           L 330 322
           L 260 330
           L 190 318
           L 130 296
           L 76 268
           L 44 220
           L 36 150
           L 44 70
           Z"
        fill="#eef3f8"
        stroke="#c9d6e3"
        strokeWidth="1.5"
      />
      {/* nationwide coverage dots */}
      {[
        [150, 120],
        [230, 140],
        [300, 110],
        [110, 190],
        [200, 220],
        [290, 230],
        [160, 270],
        [330, 180],
        [250, 285],
        [90, 120],
      ].map(([x, y]) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r="3" fill="#12a5c6" opacity="0.35" />
      ))}
      {/* Tripoli */}
      <g>
        <circle cx="118" cy="26" r="14" fill="#1a6bbf" opacity="0.15" />
        <circle cx="118" cy="26" r="6" fill="#1a6bbf" />
        <text x="118" y="58" textAnchor="middle" className="fill-navy-900" fontSize="14" fontWeight="600">
          Tripoli
        </text>
      </g>
      {/* Benghazi */}
      <g>
        <circle cx="280" cy="40" r="14" fill="#12a5c6" opacity="0.15" />
        <circle cx="280" cy="40" r="6" fill="#12a5c6" />
        <text x="280" y="72" textAnchor="middle" className="fill-navy-900" fontSize="14" fontWeight="600">
          Benghazi
        </text>
      </g>
    </svg>
  );
}

export default function NationalReach() {
  return (
    <section id="reach" aria-labelledby="reach-heading" className="bg-white">
      <div className="mx-auto w-full max-w-wrap px-4 py-20 sm:px-6 md:py-28">
        <SectionHeading
          id="reach-heading"
          eyebrow="National Reach"
          headline={reach.headline}
          intro={reach.intro}
        />

        <div className="mt-14 grid items-center gap-12 lg:grid-cols-2">
          <Reveal className="flex justify-center">
            <LibyaMap />
          </Reveal>

          <div>
            <ul className="space-y-4">
              {reach.cities.map((city, i) => (
                <li key={city.name}>
                  <Reveal delay={i * 90}>
                    <div className="flex items-start gap-4 rounded-xl border border-mist-200 bg-mist-50 p-5">
                      <MapPin size={20} aria-hidden="true" className="mt-0.5 shrink-0 text-med-600" />
                      <div>
                        <h3 className="text-sm font-semibold text-navy-900">{city.name}</h3>
                        <p className="mt-1 text-sm text-navy-800/65">{city.role}</p>
                      </div>
                    </div>
                  </Reveal>
                </li>
              ))}
              <li>
                <Reveal delay={180}>
                  <div className="flex items-center gap-4 rounded-xl border border-accent-500/25 bg-accent-500/5 p-5">
                    <span aria-hidden="true" className="h-2.5 w-2.5 shrink-0 rounded-full bg-accent-500" />
                    <p className="text-sm font-medium text-navy-900">{reach.coverageNote}</p>
                  </div>
                </Reveal>
              </li>
            </ul>

            <Reveal delay={240}>
              <ol className="mt-10 space-y-1" aria-label="Supply chain from manufacturer to point of care">
                {reach.chain.map((stage, i) => (
                  <li key={stage} className="flex flex-col">
                    <div className="flex items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium text-navy-900">
                      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-navy-900 text-[0.65rem] font-bold text-white">
                        {i + 1}
                      </span>
                      {stage}
                    </div>
                    {i < reach.chain.length - 1 && (
                      <ArrowDown size={15} aria-hidden="true" className="ms-[1.45rem] text-mist-300" />
                    )}
                  </li>
                ))}
              </ol>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
