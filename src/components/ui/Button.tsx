import { AnchorHTMLAttributes } from 'react';

type Variant = 'primary' | 'light' | 'outline-light' | 'outline-dark';

const styles: Record<Variant, string> = {
  primary:
    'bg-med-600 text-white hover:bg-med-700 shadow-sm shadow-med-700/20',
  light: 'bg-white text-navy-900 hover:bg-mist-100',
  'outline-light':
    'border border-white/50 text-white hover:border-white hover:bg-white/10',
  'outline-dark':
    'border border-navy-800/25 text-navy-800 hover:border-navy-800/60 hover:bg-navy-900/5',
};

export default function Button({
  variant = 'primary',
  className = '',
  children,
  ...rest
}: { variant?: Variant } & AnchorHTMLAttributes<HTMLAnchorElement>) {
  return (
    <a
      className={`inline-flex items-center justify-center gap-2 rounded-full px-7 py-3 text-sm font-semibold tracking-normal transition-colors ${styles[variant]} ${className}`}
      {...rest}
    >
      {children}
    </a>
  );
}
