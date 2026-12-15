import { site } from '../lib/site';

export default function SchemaMarkup() {
  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': ['School', 'EducationalOrganization'],
        '@id': `${site.url}/#school`,
        name: site.fullName,
        alternateName: [site.nameAr, 'Woodlem RAK', 'WPS RAK'],
        slogan: site.tagline,
        description: `${site.intro} A ${site.group.name} school in ${site.location}, opening for the ${site.academicYear} academic year.`,
        url: site.url,
        logo: `${site.url}/logo/wps-rak-color.png`,
        image: `${site.url}/opengraph-image.jpg`,
        email: site.email,
        telephone: site.phone,
        address: { '@type': 'PostalAddress', addressLocality: 'Ras Al Khaimah', addressRegion: 'Ras Al Khaimah', addressCountry: 'AE' },
        areaServed: { '@type': 'City', name: 'Ras Al Khaimah' },
        contactPoint: { '@type': 'ContactPoint', contactType: 'admissions', telephone: site.phone, email: site.email, availableLanguage: ['English', 'Arabic'] },
        parentOrganization: { '@type': 'EducationalOrganization', name: 'Woodlem Educational Investment LLC', alternateName: site.group.name, url: 'https://woodlemeducation.com' },
        sameAs: Object.values(site.socials),
      },
      {
        '@type': 'WebSite',
        '@id': `${site.url}/#website`,
        url: site.url,
        name: site.fullName,
        inLanguage: 'en-AE',
        publisher: { '@id': `${site.url}/#school` },
      },
    ],
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />;
}
