import Image from 'next/image';

/**
 * Optimised cover image that fills its positioned parent
 * (Next.js serves AVIF/WebP at the right size for each screen).
 */
export default function Photo({
  src,
  alt = '',
  className = '',
  priority = false,
  sizes = '100vw',
}: {
  src: string;
  alt?: string;
  className?: string;
  priority?: boolean;
  sizes?: string;
}) {
  return <Image src={src} alt={alt} fill priority={priority} sizes={sizes} quality={78} className={`object-cover ${className}`} />;
}
