import type { ReactNode } from 'react';

export default function SectionHeading({
  eyebrow,
  title,
  children,
  align = 'left',
  tone = 'dark',
}: {
  eyebrow: string;
  title: ReactNode;
  children?: ReactNode;
  align?: 'left' | 'center';
  tone?: 'dark' | 'light';
}) {
  const light = tone === 'light';
  return (
    <div className={align === 'center' ? 'mx-auto max-w-3xl text-center' : 'max-w-2xl'}>
      <p className={`eyebrow ${light ? '!text-gold' : ''}`}>{eyebrow}</p>
      <h2 className={`mt-4 text-[clamp(2rem,4vw,3rem)] font-medium leading-[1.1] tracking-[-0.02em] ${light ? 'text-white' : 'text-ink'}`}>{title}</h2>
      {children && <p className={`mt-5 text-[16px] leading-relaxed ${light ? 'text-white/65' : 'text-muted'}`}>{children}</p>}
    </div>
  );
}
