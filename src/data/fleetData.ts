export type ServiceOption =
  | '32-Seater Bus Hire'
  | 'Trailer Hire'
  | '32-Seater Bus with Trailer';

export type GalleryCategory = 'all' | 'buses' | 'interior' | 'trailer';

export interface FleetPhoto {
  id: string;
  src: string;
  alt: string;
  title: string;
  caption: string;
  category: Exclude<GalleryCategory, 'all'>;
  objectPosition?: string;
}

export interface ContactPhone {
  display: string;
  raw: string;
  href: string;
  label: string;
}

export const BRAND_ASSETS = {
  fullLogo:
    '/assets/aistudio/EXCLUSIVE_RIDES_transport_final_logo_transparent_9016c9ee.png',
  markLogo:
    '/assets/aistudio/EXCLUSIVE_RIDES_transport_final_logo_d6727077.png',
} as const;

export const BUSINESS_INFO = {
  name: 'EXCLUSIVE RIDES',
  tagline: 'Travel in Comfort, Arrive in Style.',
  location: 'Mutare, Zimbabwe',
  coverage: 'Bus hire from Mutare to destinations anywhere in Zimbabwe.',
  phones: [
    {
      display: '0787 357 181',
      raw: '0787357181',
      href: 'tel:0787357181',
      label: 'Primary Booking Line',
    },
    {
      display: '0774 093 471',
      raw: '0774093471',
      href: 'tel:0774093471',
      label: 'Enquiries & Quotes',
    },
    {
      display: '0773 157 509',
      raw: '0773157509',
      href: 'tel:0773157509',
      label: 'Transport Desk',
    },
  ] as ContactPhone[],
} as const;

export const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About Us', href: '#about' },
  { label: 'Our Fleet', href: '#fleet' },
  { label: 'Our Services', href: '#services' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Contact', href: '#contact' },
] as const;

/**
 * All 7 authentic vehicle photographs supplied by EXCLUSIVE RIDES.
 * Zero duplicates and zero stock or AI-generated imagery.
 */
export const FLEET_PHOTOS: FleetPhoto[] = [
  {
    id: 'bus-trailer-side',
    src: '/assets/aistudio/file_00000000ba8c61f585b12e478ddf3c9d_4cd2cf7c.png',
    alt: 'EXCLUSIVE RIDES white 32-seater bus hitched to a utility luggage trailer in daylight',
    title: '32-Seater Bus with Trailer',
    caption: 'Full side profile of our 32-seater bus hitched to a luggage trailer, ready for group departures from Mutare.',
    category: 'buses',
    objectPosition: 'object-center',
  },
  {
    id: 'bus-sunset-mutare',
    src: '/assets/aistudio/file_00000000c858622fb68431ea331857bb_88180421.png',
    alt: 'EXCLUSIVE RIDES 32-seater bus parked with open door against sunlit Mutare hills at sunset',
    title: '32-Seater Bus in Mutare',
    caption: 'Our 32-seater passenger bus photographed in the Mutare hills during golden hour.',
    category: 'buses',
    objectPosition: 'object-[50%_45%]',
  },
  {
    id: 'trailer-loaded-sunset',
    src: '/assets/aistudio/file_00000000f3c461f9814f725983a44c1f_6414044d.png',
    alt: 'Rear view of EXCLUSIVE RIDES 32-seater bus towing a luggage trailer at dusk',
    title: 'Trailer Hire Setup',
    caption: 'Optional trailer hitched to our 32-seater bus for groups travelling with additional luggage or cargo.',
    category: 'trailer',
    objectPosition: 'object-[50%_55%]',
  },
  {
    id: 'fleet-front-three-quarter',
    src: '/assets/aistudio/20260814_152758_11e169de.jpg',
    alt: 'Two EXCLUSIVE RIDES white 32-seater buses parked together in Mutare',
    title: 'EXCLUSIVE RIDES 32-Seater Fleet',
    caption: 'Two 32-seater buses from the EXCLUSIVE RIDES fleet parked at our Mutare base.',
    category: 'buses',
    objectPosition: 'object-[50%_52%]',
  },
  {
    id: 'fleet-rear-view',
    src: '/assets/aistudio/IMG-20261003-WA0044_3ac86301.jpg',
    alt: 'Rear exterior view of two EXCLUSIVE RIDES white 32-seater buses parked side by side',
    title: 'Rear Fleet Profile',
    caption: 'Rear view of our white 32-seater passenger buses ready for long-distance Zimbabwe routes.',
    category: 'buses',
    objectPosition: 'object-[50%_56%]',
  },
  {
    id: 'cabin-patterned-seats',
    src: '/assets/aistudio/file_00000000420861f784a64b71bb5156ef_f0039f45.png',
    alt: 'Interior passenger seating inside an EXCLUSIVE RIDES 32-seater bus',
    title: 'Passenger Cabin Seating',
    caption: 'Interior view of passenger seating inside our 32-seater bus.',
    category: 'interior',
    objectPosition: 'object-center',
  },
  {
    id: 'cabin-brown-seats',
    src: '/assets/aistudio/IMG-20261003-WA0043_eb2e6768.jpg',
    alt: 'Interior view looking down the rows of passenger seats inside an EXCLUSIVE RIDES 32-seater bus',
    title: 'Interior Seating & Overhead Racks',
    caption: 'Inside view of passenger seating rows and cabin windows aboard our 32-seater bus.',
    category: 'interior',
    objectPosition: 'object-center',
  },
];

export const BUS_CAROUSEL_PHOTOS: FleetPhoto[] = [
  FLEET_PHOTOS[0],
  FLEET_PHOTOS[1],
  FLEET_PHOTOS[3],
  FLEET_PHOTOS[4],
  FLEET_PHOTOS[5],
  FLEET_PHOTOS[6],
];

export const TRAILER_PHOTOS: FleetPhoto[] = [
  FLEET_PHOTOS[2],
  FLEET_PHOTOS[0],
];

export const WHY_CHOOSE_ITEMS = [
  {
    number: '01',
    title: 'Focused 32-Seater Transport',
    description:
      'We focus exclusively on 32-seater bus hire, giving groups a dedicated passenger transport option suited to organised journeys and group travel.',
  },
  {
    number: '02',
    title: 'Mutare Base, Nationwide Coverage',
    description:
      'Based in Mutare, we provide bus hire to destinations anywhere in Zimbabwe so your group can depart smoothly and reach your destination together.',
  },
  {
    number: '03',
    title: 'Optional Trailer Availability',
    description:
      'Need extra space for bags or group gear? Request a trailer alongside your 32-seater bus hire or enquire directly about trailer rental.',
  },
  {
    number: '04',
    title: 'Direct & Straightforward Enquiries',
    description:
      'Request a quotation online in minutes or speak directly with our Mutare team on any of our three dedicated telephone lines.',
  },
] as const;
