// Company Information
export const COMPANY = {
  name: 'A2A Couriers North West Limited',
  tradingName: 'A2A Couriers',
  tagline: 'EXPRESS — SECURE — DIRECT',
  phone: '01254 393030',
  phoneHref: 'tel:01254393030',
  email: 'info@a2acouriers.co.uk',
  emailHref: 'mailto:info@a2acouriers.co.uk',
  mainSiteUrl: 'https://www.a2acouriers.co.uk',
  address: {
    line1: 'Junction 7 Business Park',
    line2: 'Blackburn Road',
    city: 'Accrington',
    postcode: 'BB5 5JW',
    full: 'Junction 7 Business Park, Blackburn Road, Accrington BB5 5JW',
  },
} as const;

// Page-Specific Location Data
export const LOCATION = {
  primary: 'Burnley',
  region: 'Lancashire',
  description: 'Burnley, Padiham & surrounding areas',
  postcodes: ['BB10', 'BB11', 'BB12'],
  towns: [
    {
      name: 'Burnley',
      postcodes: ['BB10', 'BB11', 'BB12'],
      areas: [
        'Burnley town centre',
        'Burnley Wood',
        'Burnley Lane',
        'Rose Hill',
        'Healey Wood',
        'Harle Syke',
        'Haggate',
        'Daneshouse',
        'Stoneyholme',
        'Brunshaw',
        'Pike Hill',
        'Gannow',
        'Ightenhill',
        'Whittlefield',
        'Rose Grove',
        'Habergham',
        'Lowerhouse',
        'Heasandford',
        'Queensgate',
        'Reedley',
        'Briercliffe',
        'Cliviger',
        'Dunnockshaw',
        'Habergham Eaves',
        'Hapton',
        'Worsthorne',
        'Hurstwood',
      ],
    },
    {
      name: 'Padiham',
      postcodes: ['BB12'],
      areas: [
        'Padiham town centre',
        'Simonstone',
        'Read',
        'Hapton Valley',
        'Shuttleworth Mead',
      ],
    },
  ],
  nearbyAreas: [
    'Nelson',
    'Colne',
    'Brierfield',
    'Barrowford',
    'Fence',
    'Wheatley Lane',
    'Higham',
    'Blacko',
    'Trawden',
    'Foulridge',
    'Laneshaw Bridge',
    'Sabden',
    'Newchurch-in-Pendle',
    'Roughlee',
    'Barley',
    'Accrington',
    'Clitheroe',
    'Rossendale',
    'Todmorden',
    'Barnoldswick',
  ],
} as const;

// Services
export const SERVICES = [
  {
    id: 'same-day',
    title: 'Same-Day Delivery',
    description:
      'Urgent collection and delivery across Burnley and beyond. We aim to collect within 60 minutes of your call.',
    icon: 'Zap',
  },
  {
    id: 'dedicated',
    title: 'Dedicated Vehicle',
    description:
      'Your parcel travels alone in a dedicated van - no sharing, no depots, no delays. Straight from A to B.',
    icon: 'Truck',
  },
  {
    id: 'nationwide',
    title: 'Nationwide Coverage',
    description:
      'Based locally but delivering nationally. From Burnley to anywhere in the UK, same-day or next-day.',
    icon: 'MapPin',
  },
  {
    id: 'time-critical',
    title: 'Time-Critical & Urgent',
    description:
      'When deadlines matter. Legal documents, medical supplies, and manufacturing parts delivered on time, every time.',
    icon: 'Clock',
  },
] as const;

// Trust Points
export const TRUST_POINTS = [
  { text: 'Collections within 60 minutes', icon: 'Timer' },
  { text: 'Dedicated direct delivery', icon: 'Route' },
  { text: 'No depots, no delays', icon: 'ShieldCheck' },
  { text: 'Fully insured & tracked', icon: 'Lock' },
  { text: 'Available 24/7', icon: 'Clock' },
  { text: 'Local drivers who know the area', icon: 'MapPinCheck' },
] as const;

// FAQ Data — these are critical for AI search optimisation
export const FAQS = [
  {
    question: 'How quickly can you collect from Burnley?',
    answer:
      'We aim to collect from anywhere in Burnley and surrounding BB10, BB11, and BB12 postcode areas within 60 minutes of your call. Our drivers are based locally in Lancashire so response times across Burnley, Padiham, and the surrounding area are fast.',
  },
  {
    question: 'Do you offer same-day courier services in Burnley?',
    answer:
      'Yes. Same-day delivery is our core service. Whether you need something collected from Burnley town centre, Burnley Bridge Business Park, Heasandford Industrial Estate, or anywhere in the BB10, BB11, or BB12 postcode areas, we can collect and deliver the same day.',
  },
  {
    question: 'What areas around Burnley do you cover?',
    answer:
      'We cover all of Burnley including Padiham, Hapton, Rose Grove, Briercliffe, Cliviger, Worsthorne, Lowerhouse, Reedley, Brunshaw, Ightenhill, and Gannow. We also serve nearby towns including Nelson, Colne, Brierfield, Barrowford, Fence, Todmorden, Accrington, and right across Lancashire and the Pennines. Nationwide delivery is available too.',
  },
  {
    question: 'How much does a same-day courier from Burnley cost?',
    answer:
      'Every delivery is different so we quote based on distance, vehicle size, and urgency. Give us a call on 01254 393030 or use the enquiry form for a quick, no-obligation quote. Whether it is a small parcel from Padiham or a pallet from Burnley Bridge Business Park, we will give you a fair price.',
  },
  {
    question: 'What size vehicles do you have available in the Burnley area?',
    answer:
      'We operate a range of vehicles from small vans for documents and parcels, through to Sprinter vans, Luton vans with tail lifts, and curtain-side vehicles for larger loads. Whatever you need collecting from the Burnley area, we have a vehicle to suit. Haulage options are available on request.',
  },
  {
    question: 'Do my parcels go through a depot or sorting centre?',
    answer:
      'No. Every delivery is dedicated and direct. Your item is collected from Burnley and delivered straight to the destination in the same vehicle. No depots, no transfers, no delays. That is what makes us different from standard parcel services.',
  },
  {
    question: 'Can you deliver from Burnley to anywhere in the UK?',
    answer:
      'Yes. While we are based locally in Lancashire, we provide nationwide same-day and next-day courier services. We regularly deliver from Burnley to London, Manchester, Birmingham, Leeds, Edinburgh, and everywhere in between. Cross-Pennine deliveries to Yorkshire are a daily run for us.',
  },
  {
    question: 'Are you available outside normal business hours?',
    answer:
      'Yes, we operate 24/7 including evenings, weekends, and bank holidays. Time-critical deliveries do not wait for office hours and neither do we. Whether it is an early morning collection from Nelson or a late-night urgent pickup from Burnley town centre, we are available.',
  },
  {
    question: 'Where exactly are you based?',
    answer:
      'Our base is at Junction 7 Business Park in Accrington, just a few minutes from Burnley via the M65. This means we can reach anywhere in Burnley, Padiham, Nelson, Colne, and the surrounding areas very quickly. Being right next to junction 7 of the M65 also gives us fast access to the motorway network for nationwide deliveries.',
  },
  {
    question: 'Do you cover the industrial estates around Burnley?',
    answer:
      'Yes. We regularly collect and deliver to all of Burnley\'s business and industrial areas including Burnley Bridge Business Park, Network 65, Heasandford Industrial Estate, Empire Business Park, Shuttleworth Mead, and Rossendale Road Industrial Estate. We understand that business deliveries are often time-sensitive and we treat them as a priority.',
  },
] as const;
