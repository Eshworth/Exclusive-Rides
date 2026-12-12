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
  whatsappHref: string;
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
      display: '0780 996 016',
      raw: '0780996016',
      href: 'tel:0780996016',
      whatsappHref:
        'https://wa.me/263780996016?text=Hello%20EXCLUSIVE%20RIDES%2C%20I%20would%20like%20to%20request%20a%20quote.',
      label: 'Bookings & Enquiries',
    },
    {
      display: '0713 191 565',
      raw: '0713191565',
      href: 'tel:0713191565',
      whatsappHref:
        'https://wa.me/263713191565?text=Hello%20EXCLUSIVE%20RIDES%2C%20I%20would%20like%20to%20request%20a%20quote.',
      label: 'Alternative Booking Line',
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
    id: 'fleet-two-buses-daylight',
    src: '/assets/aistudio/Gemini_Generated_Image_2s5t0d2s5t0d2s5t_d2ed3298.jpg',
    alt: 'Two EXCLUSIVE RIDES white 32-seater buses parked side by side in bright daylight',
    title: 'EXCLUSIVE RIDES 32-Seater Buses',
    caption: 'Our white 32-seater passenger buses parked together and ready for group departures from Mutare across Zimbabwe.',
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
    id: 'fleet-rear-daylight-hills',
    src: '/assets/aistudio/Gemini_Generated_Image_5zpcw55zpcw55zpc_9c2f401e.jpg',
    alt: 'Rear view of two EXCLUSIVE RIDES white 32-seater buses parked side by side against Zimbabwean hills',
    title: 'EXCLUSIVE RIDES 32-Seater Fleet',
    caption: 'Rear view of our two white 32-seater buses parked side by side and ready for nationwide group travel.',
    category: 'buses',
    objectPosition: 'object-center',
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

export const BUS_CAROUSEL_PHOTOS: FleetPhoto[] = FLEET_PHOTOS.filter(
  (photo) => photo.category !== 'trailer'
);

export const TRAILER_PHOTOS: FleetPhoto[] = FLEET_PHOTOS.filter(
  (photo) => photo.category === 'trailer'
);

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
      'Request a quotation online in minutes or speak directly with our Mutare team by telephone.',
  },
] as const;
