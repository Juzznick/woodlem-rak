/** Confirmed fee structure — Academic Year 2027–2028 (source: Fee Structure WPS Ras Al Khaimah, final). */
export const feeYear = '2027–2028';
export const feePdf = '/docs/wps-rak-fee-structure-2027-28.pdf';

export const tuition = [
  { grade: 'KG 1', annual: 8800, monthly: 795 },
  { grade: 'KG 2', annual: 8800, monthly: 795 },
  { grade: 'Grade 1', annual: 9350, monthly: 850 },
  { grade: 'Grade 2', annual: 9350, monthly: 850 },
  { grade: 'Grade 3', annual: 9900, monthly: 905 },
  { grade: 'Grade 4', annual: 10450, monthly: 960 },
  { grade: 'Grade 5', annual: 11000, monthly: 1015 },
  { grade: 'Grade 6', annual: 11550, monthly: 1070 },
  { grade: 'Grade 7', annual: 12100, monthly: 1125 },
  { grade: 'Grade 8', annual: 12650, monthly: 1180 },
  { grade: 'Grade 9', annual: 13200, monthly: 1235 },
  { grade: 'Grade 10', annual: 13750, monthly: 1290 },
];

export const otherFees = [
  { label: 'Application fee', value: 'AED 500', note: 'One time, non-refundable' },
  { label: 'Initial payment', value: 'AED 850', note: 'Adjustable in annual tuition fee' },
  { label: 'Transport fee', value: 'As per location', note: '' },
  { label: 'Uniforms & books', value: 'School store', note: 'Can be purchased from the school store' },
];

export const ageRequirements = [
  { grade: 'KG 1', age: '4 years old by 31 March' },
  { grade: 'KG 2', age: '5 years old by 31 March' },
  { grade: 'Grade 1', age: '6 years old by 31 March' },
];

export const documents = [
  'Birth certificate of the child',
  'Emirates ID copy of the child and sponsor',
  'Passport copy of the child and sponsor',
  'Visa copy of the child and sponsor',
  'Vaccination copy of the child',
  '4 recent passport-size photographs of the child',
  'Latest report card (if applicable)',
  'Transfer certificate (if applicable)',
];

export const grades = tuition.map((t) => t.grade);
export const aed = (n: number) => `AED ${n.toLocaleString('en-US')}`;
