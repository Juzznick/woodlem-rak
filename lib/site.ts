/**
 * Single source of truth for school details.
 * Edit here and every page updates.
 * Items marked TODO are still placeholders.
 */
export const site = {
  name: 'Woodlem Park School',
  nameAr: 'مدرسة وودلم بارك',
  location: 'Ras Al-Khaimah',
  fullName: 'Woodlem Park School, Ras Al-Khaimah',
  tagline: 'Where Intelligence Meets Imagination',
  intro:
    'Introducing a new generation of learning driven by innovation, excellence, and opportunity.',
  academicYear: '2027–2028',
  curriculum: 'CBSE', // TODO: confirm the curriculum for the RAK campus (all Woodlem Park schools are CBSE)
  url: 'https://woodlemrak.ae',

  phone: '+971 50 576 5611',
  phoneHref: 'tel:+971505765611',
  whatsappHref: 'https://wa.me/971505765611',
  email: 'admissions@woodlemrak.ae',
  address: 'Ras Al-Khaimah, United Arab Emirates', // TODO: exact campus address
  mapQuery: 'Ras Al Khaimah, UAE', // TODO: exact campus location for the map

  /**
   * TODO: set this to the admissions leads system endpoint so website
   * enquiries flow straight in. While empty, the form falls back to opening
   * a pre-filled email to the admissions inbox (no enquiry is silently lost).
   */
  enquiryEndpoint: '',

  // TODO: swap for the school's own accounts once they exist (currently Woodlem Education's).
  socials: {
    instagram: 'https://www.instagram.com/woodlemeducation',
    facebook: 'https://www.facebook.com/woodlemeducation',
    youtube: 'https://www.youtube.com/channel/UC1fgWXScW0VGSBfX8pIXvtQ',
  },

  group: {
    name: 'Woodlem Education',
    established: '2017',
    students: '20,000+',
    nationalities: '100+',
    venture: '14th',
  },

  siblingSchools: [
    'Woodlem Park School, Al Jurf',
    'Woodlem American School, Al Jurf',
    'Woodlem Park School, Al Hamidiya',
    'Woodlem British School, Al Hamidiya',
    'Hampton Heights British Private School',
    'Woodlem Park School, Al Qusais',
    'Dewvale School, Al Quoz',
    'Hampton Heights International School',
  ],
};

export type NavItem = { label: string; href: string; desc?: string; children?: NavItem[] };

// Single-page site for the pre-launch phase — menu items jump to sections on the home page.
export const nav: NavItem[] = [
  { label: 'About', href: '/#welcome' },
  { label: 'Fees', href: '/#fees' },
  { label: 'Admissions', href: '/#enquire' },
  { label: 'Contact', href: '/#contact' },
];
