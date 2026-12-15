import Image from 'next/image';
import logoColor from '../public/logo/wps-rak-color.svg';
import logoWhite from '../public/logo/wps-rak-white.svg';
import markColor from '../public/logo/mark-color.svg';
import markWhite from '../public/logo/mark-white.svg';
import { site } from '../lib/site';

/** Icon-only mark (official vector). Use tone="light" on dark backgrounds. */
export function LogoMark({ className = '', tone = 'dark' }: { className?: string; tone?: 'dark' | 'light' }) {
  return <Image src={tone === 'light' ? markWhite : markColor} alt="" className={`w-auto ${className}`} />;
}

/** Official Woodlem Park School, Ras Al-Khaimah lockup (vector, from the brand PDF). */
export default function Logo({ tone = 'dark', className = 'h-10 md:h-12', priority = false }: { tone?: 'dark' | 'light'; className?: string; priority?: boolean }) {
  return <Image src={tone === 'light' ? logoWhite : logoColor} alt={site.fullName} priority={priority} className={`w-auto ${className}`} />;
}
