import type { MetadataRoute } from 'next';
import { site } from '../lib/site';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: site.fullName,
    short_name: 'Woodlem RAK',
    description: `${site.tagline}. ${site.intro}`,
    start_url: '/',
    display: 'standalone',
    background_color: '#ffffff',
    theme_color: '#16143c',
    icons: [
      { src: '/logo/icon-192.png', sizes: '192x192', type: 'image/png' },
      { src: '/logo/icon-512.png', sizes: '512x512', type: 'image/png' },
    ],
  };
}
