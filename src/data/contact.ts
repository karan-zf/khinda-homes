export interface ContactInfo {
  companyName: string;
  address: string;
  street: string;
  cityProvincePostal: string;
  country: string;
  postalCode: string;
  fullAddress: string;
  phone: string;
  phoneHref: string;
  email: string;
  officeHours: string;
  officeHoursLines: string[];
  socialMedia: string;
  instagramUrl: string;
  directionsUrl: string;
  mapEmbedUrl: string;
}

export const contactInfo: ContactInfo = {
  companyName: 'Khinda Limited',
  address: '107-242C Powder Dr, Fort McMurray AB T9K 0B6, Canada',
  street: '107-242C Powder Dr',
  cityProvincePostal: 'Fort McMurray AB T9K 0B6',
  country: 'Canada',
  postalCode: 'T9K 0B6',
  fullAddress: '107-242C Powder Dr, Fort McMurray AB T9K 0B6, Canada',
  phone: '+1 (780) 804-3245',
  phoneHref: 'tel:+17808043245',
  email: 'info@khindaltd.com',
  officeHours: 'Monday to Friday 9:00 am to 6:00 pm\nWeekends by appointment',
  officeHoursLines: ['Monday to Friday · 9:00 AM – 6:00 PM', 'Weekends by appointment'],
  socialMedia: '@khinda_ltd',
  instagramUrl: 'https://www.instagram.com/khinda_ltd/',
  directionsUrl:
    'https://maps.apple.com/place?address=107-242C%20Powder%20Dr,%20Fort%20McMurray%20AB%20T9K%200B6,%20Canada&coordinate=56.757760,-111.460354&name=107-242C%20Powder%20Dr&map=h',
  mapEmbedUrl:
    'https://maps.google.com/maps?q=56.757760,-111.460354&ll=56.757760,-111.460354&z=16&output=embed',
};

export interface CompanySpec {
  label: string;
  value: string;
}

export const companySpecs: CompanySpec[] = [
  { label: 'Office', value: 'Fort McMurray, AB' },
  { label: 'Service Areas', value: 'Alberta · British Columbia' },
  { label: 'Ownership', value: 'Family-Owned' },
  { label: 'Coverage', value: 'Licensed · Insured · WCB' },
  { label: 'Core Trades', value: 'Millwork · Painting · Flooring' },
  { label: 'Additional Scope', value: 'Renovations · Basements · Exteriors' },
  { label: 'Hours', value: 'Mon–Fri, 9:00 AM – 6:00 PM' },
];

export interface ProvincialServiceArea {
  province: string;
  code: string;
  locations: string[];
}

export const serviceAreasByProvince: ProvincialServiceArea[] = [
  {
    province: 'Alberta',
    code: 'AB',
    locations: [
      'Fort McMurray',
      'Calgary',
      'Edmonton',
      'Red Deer',
      'Airdrie',
      'Chestermere',
      'Cochrane',
      'Okotoks',
      'Strathmore',
      'Canmore',
      'Banff',
    ],
  },
  {
    province: 'British Columbia',
    code: 'BC',
    locations: ['Vancouver', 'Surrey', 'Victoria', 'Abbotsford'],
  },
];
