import Reveal from './Reveal';

export default function SectionHeading({
  id,
  eyebrow,
  headline,
  intro,
  tone = 'light',
  align = 'left',
}: {
  id?: string;
  eyebrow: string;
  headline: string;
  intro?: string;
  tone?: 'light' | 'dark';
  align?: 'left' | 'center';
}) {
  const dark = tone === 'dark';
  return (
    <Reveal className={align === 'center' ? 'text-center' : ''}>
      <p
        className={`text-xs font-semibold uppercase tracking-[0.22em] ${
          dark ? 'text-accent-400' : 'text-med-600'
        }`}
      >
        {eyebrow}
      </p>
      <h2
        id={id}
        className={`mt-4 font-playfair text-3xl italic leading-tight sm:text-4xl md:text-[2.75rem] ${
          dark ? 'text-white' : 'text-navy-900'
        }`}
        style={{ letterSpacing: '-0.02em' }}
      >
        {headline}
      </h2>
      {intro && (
        <p
          className={`mt-5 max-w-2xl text-base leading-relaxed sm:text-lg ${
            dark ? 'text-mist-300' : 'text-navy-800/70'
          } ${align === 'center' ? 'mx-auto' : ''}`}
        >
          {intro}
        </p>
      )}
    </Reveal>
  );
}
