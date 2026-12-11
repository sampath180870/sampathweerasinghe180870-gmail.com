export type TripTabKey = 'airport' | 'driver' | 'custom';

export interface TripTabConfig {
  key: TripTabKey;
  label: string;
  icon: string;
  originLabel: string;
  originDefault: string;
  destLabel: string;
  destPlaceholder: string;
  submitLabel: string;
}

export interface CoreService {
  id: string;
  title: string;
  description: string;
  icon: string;
  tone: 'primary' | 'secondary';
  highlights: string[];
  startingRate: string;
  recommendedTab: TripTabKey;
  prefillDest: string;
}

export interface AirportRoute {
  id: string;
  from: string;
  to: string;
  duration: string;
}

export interface VehicleOption {
  id: string;
  name: string;
  capacity: string;
  luggage: string;
  idealFor: string;
  features: string[];
  imageUrl?: string;
  imageAlt?: string;
}

export interface ItineraryDay {
  day: number;
  title: string;
  summary: string;
  overnight: string;
}

export interface TourPackage {
  id: string;
  title: string;
  category: string;
  categoryTone: 'primary' | 'secondary';
  durationLabel: string;
  daysCount: number;
  basePricePerGuest: number;
  routeSummary: string;
  imageUrl: string;
  imageAlt: string;
  highlights: string[];
  itinerary: ItineraryDay[];
}

export interface QuoteSubmission {
  id: string;
  createdAt: string;
  serviceType: string;
  origin: string;
  destination: string;
  travelersAndDates: string;
  language?: string;
  email?: string;
  estimatedPrice?: string;
  notes?: string;
}

export const CHAUFFEUR_LANGUAGES = ['English', 'Hindi', 'Arabic', 'Spanish'] as const;
export type ChauffeurLanguage = (typeof CHAUFFEUR_LANGUAGES)[number];

export const HERO_IMAGE = {
  url: 'https://lh3.googleusercontent.com/aida/ALJJyrA2a5mMLHK0-VX0bBtvuldfv_zvwb8NEeFrpmVY7XBgd-RTQoqEXstkR0GhJn7okchgBTBMbvPdtTIjbWiNlj5uMbSO-HMpg5HqTkHuhFW7fLOJ5R9jSf8jmC-MB_HwhMl6DK_AlyfZMRnGpDfUIEehs7q1c07ygBLv71CgT-Weg1KdGJ6Ise-Q0sRDwYaAreoQBxE4yJ2bjACQoQtD6RVJLqsmW5L9nyb4z2TtkXR3vGctUmQp4svscIhGP7jJFA',
  alt: 'Sigiriya Lion Rock rising above misty Sri Lankan rainforest at sunrise',
};

export const DRIVER_IMAGE = {
  url: '/src/assets/images/kdh_van_coastal_sea_1797017599757.jpg',
  alt: 'White Toyota KDH high-roof touring van parked along a palm-lined Sri Lankan coastal road overlooking the turquoise sea',
};

export const KDH_FLAT_ROOF_IMAGE = {
  url: '/src/assets/images/kdh_van_flat_roof_sea_1797017711462.jpg',
  alt: 'White Toyota KDH flat-roof touring van parked along a palm-lined Sri Lankan coastal road overlooking the turquoise sea',
};

export const TRIP_TABS: Record<TripTabKey, TripTabConfig> = {
  airport: {
    key: 'airport',
    label: 'Airport Pickup',
    icon: 'flight_land',
    originLabel: 'Arrival or pickup',
    originDefault: 'Colombo BIA Airport (CMB)',
    destLabel: 'Drop-off hotel or city',
    destPlaceholder: 'e.g. Galle Fort, Colombo 03, Kandy',
    submitLabel: 'Request Pickup Quote',
  },
  driver: {
    key: 'driver',
    label: 'Private Driver',
    icon: 'directions_car',
    originLabel: 'Start city',
    originDefault: 'Colombo / Negombo',
    destLabel: 'Vehicle preference',
    destPlaceholder: 'Sedan, SUV, KDH Flat-Roof or High-Roof Van',
    submitLabel: 'Check Driver Availability',
  },
  custom: {
    key: 'custom',
    label: 'Custom Tour',
    icon: 'route',
    originLabel: 'Arrival month',
    originDefault: 'January 2027',
    destLabel: 'Preferred regions',
    destPlaceholder: 'e.g. Sigiriya, Ella, Yala, South Coast',
    submitLabel: 'Build Custom Itinerary',
  },
};

export const AIRPORT_ROUTES: AirportRoute[] = [
  { id: 'cmb-negombo', from: 'CMB Airport', to: 'Negombo Hotels', duration: '25 mins' },
  { id: 'cmb-colombo', from: 'CMB Airport', to: 'Colombo City (01–07)', duration: '45 mins' },
  { id: 'cmb-kandy', from: 'CMB Airport', to: 'Kandy', duration: '3h 15m' },
  { id: 'cmb-sigiriya', from: 'CMB Airport', to: 'Sigiriya / Dambulla', duration: '3h 30m' },
  { id: 'cmb-galle', from: 'CMB Airport', to: 'Galle Fort / Unawatuna', duration: '2h 15m' },
  { id: 'cmb-ella', from: 'CMB Airport', to: 'Ella / Bandarawela', duration: '5h 30m' },
];

export const VEHICLE_FLEET: VehicleOption[] = [
  {
    id: 'sedan',
    name: 'Executive Touring Sedan',
    capacity: '1–3 Guests',
    luggage: '3 Medium Suitcases',
    idealFor: 'Solo travelers and couples seeking comfortable highway and hill-country cruising.',
    features: ['SLTDA-licensed English, Hindi, Arabic & Spanish chauffeurs', 'Fuel, highway tolls & parking included', 'Dual-zone A/C & chilled bottled water'],
  },
  {
    id: 'suv',
    name: 'Highland Crossover SUV',
    capacity: '1–4 Guests',
    luggage: '4 Large Suitcases',
    idealFor: 'Extra ground clearance for tea-estate tracks, Knuckles foothills, and longer scenic loops.',
    features: ['Elevated panoramic viewing windows', 'Chauffeur accommodation & meals covered', 'Complimentary local SIM & Wi-Fi hotspot'],
  },
  {
    id: 'kdh-flat',
    name: 'Toyota KDH Flat-Roof Van',
    capacity: '3–5 Guests',
    luggage: '5 Large Suitcases',
    idealFor: 'Small families and groups wanting spacious seating with a nimble, flat-roof profile for hill-country roads.',
    features: ['Compact standard-roof agility on highland bends', 'Dual A/C cabin with wide panoramic windows', 'Generous rear luggage bay & USB charging'],
    imageUrl: '/src/assets/images/kdh_van_flat_roof_sea_1797017711462.jpg',
    imageAlt: 'White Toyota KDH flat-roof touring van parked along a palm-lined Sri Lankan coastal road overlooking the turquoise sea',
  },
  {
    id: 'kdh',
    name: 'Toyota KDH High-Roof Van',
    capacity: '4–7 Guests',
    luggage: '7 Large Suitcases',
    idealFor: 'Families and larger groups traveling together with generous headroom, legroom, and luggage capacity.',
    features: ['Reclining captain seats & rear A/C vents', 'Child safety seats available on request', 'Flexible daily mileage with local guide insights'],
    imageUrl: '/src/assets/images/kdh_van_coastal_sea_1797017599757.jpg',
    imageAlt: 'White Toyota KDH high-roof touring van parked along a palm-lined Sri Lankan coastal road overlooking the turquoise sea',
  },
];

export const CORE_SERVICES: CoreService[] = [
  {
    id: 'sightseeing',
    title: 'Sri Lanka Sightseeing Tours',
    description: 'Curated day trips and multi-stop loops covering Colombo, Galle Fort, Bentota, and Nuwara Eliya.',
    icon: 'photo_camera',
    tone: 'primary',
    startingRate: 'From $95 / day tour',
    recommendedTab: 'custom',
    prefillDest: 'Colombo, Galle Fort & Bentota loop',
    highlights: [
      'Private Colombo architecture & street-food heritage walk',
      'Dutch-era Galle Fort ramparts sunset excursion',
      'Bentota river mangrove boat safari & mask workshop',
      'Flexible pacing with photo stops along coastal roads',
    ],
  },
  {
    id: 'eco-tourism',
    title: 'Nature & Eco-Tourism',
    description: 'Transport to Yala and Udawalawe wildlife parks, Sinharaja rainforest trailheads, and highland tea-country routes.',
    icon: 'forest',
    tone: 'secondary',
    startingRate: 'Transport & trail transfers',
    recommendedTab: 'custom',
    prefillDest: 'Sinharaja, Ella & Udawalawe route',
    highlights: [
      'Direct private transport to Yala, Udawalawe & Wilpattu park gates',
      'Scenic highland transfers to Sinharaja and Knuckles trailheads',
      'Flexible stops at waterfalls, tea estates, and viewpoints',
      'Punctual early-morning pickups for dawn safaris',
    ],
  },
  {
    id: 'cultural',
    title: 'Cultural & Historical Tours',
    description: "Guided transport to Sigiriya, Anuradhapura, Polonnaruwa, Dambulla Cave Temple, and Kandy's Temple of the Tooth.",
    icon: 'temple_buddhist',
    tone: 'primary',
    startingRate: 'Heritage route transport',
    recommendedTab: 'custom',
    prefillDest: 'Sigiriya, Polonnaruwa & Kandy',
    highlights: [
      'Early-morning drop-off at Sigiriya Lion Rock',
      'Seamless transfers between all Cultural Triangle UNESCO sites',
      'Evening drop-off and pickup at Sri Dalada Maligawa, Kandy',
      'Door-to-door chauffeur coordination to your chosen hotels',
    ],
  },
  {
    id: 'secure-transport',
    title: 'Secure Journey Transport',
    description: 'Vetted chauffeurs and insured vehicles throughout your trip—hotels and meals are excluded and arranged by your own wishes.',
    icon: 'verified_user',
    tone: 'secondary',
    startingRate: 'Transport-only coverage',
    recommendedTab: 'driver',
    prefillDest: 'Full-journey private vehicle & chauffeur',
    highlights: [
      'SLTDA-licensed, vetted multilingual chauffeurs (EN / HI / AR / ES)',
      'Modern air-conditioned sedans, SUVs, and KDH vans',
      'Door-to-door drop-offs at hotels & restaurants of your choice',
      '24/7 Colombo dispatch support throughout your journey',
    ],
  },
  {
    id: 'customized-foreign',
    title: 'Customized Foreign Tours',
    description: 'Flexible transport pacing for solo travelers, couples, and families—including scenic train station luggage transfers.',
    icon: 'tune',
    tone: 'primary',
    startingRate: 'Tailored route transport',
    recommendedTab: 'custom',
    prefillDest: 'Kandy to Ella train + South Coast',
    highlights: [
      'Luggage transfer while you ride the scenic Kandy–Ella train',
      'Honeymoon, family, or photography-focused route pacing',
      'Complete freedom to book your preferred hotels and dining',
      '24/7 Colombo travel desk support on WhatsApp throughout stay',
    ],
  },
];

export const TOUR_PACKAGES: TourPackage[] = [
  {
    id: 'cultural-triangle',
    title: 'Cultural Triangle & Kandy',
    category: 'Cultural & Historical',
    categoryTone: 'primary',
    durationLabel: '6 Days / 5 Nights',
    daysCount: 6,
    basePricePerGuest: 680,
    routeSummary: 'Colombo · Sigiriya · Polonnaruwa · Dambulla · Kandy. Secure private vehicle and chauffeur throughout (hotels & meals excluded).',
    imageUrl: 'https://lh3.googleusercontent.com/aida/ALJJyrBKP0R6vaq_8D_DpqU0DyR-UglCdcAGNR6ic8dQC_KmPsIHXYZGUseLmpl4T0dN2ofIyl3cBIfx9tI9b-dltaurGviZpR238mVXJc1YOY5zJvWAZfm8eAtVzxKeamIREICcL-OwCYCas31hAliG9lN8oMkxj6ezax5SSCfTeA9tugczoRSory2a8nSxa8wHqkzwl6GbSj2ma7puwLENzgog7gNW0jxP_HWhSWhfwrZeO_6r63ZyS-7McBNP9gc',
    imageAlt: 'Temple pavilions beside Kandy Lake at golden hour in Sri Lanka',
    highlights: [
      'Flight-tracked CMB airport welcome & secure private transport throughout',
      'Early-morning transport to Sigiriya Rock Fortress',
      'Private vehicle access across Polonnaruwa ruins',
      'Door-to-door drops at your chosen hotels & dining spots',
    ],
    itinerary: [
      { day: 1, title: 'CMB Arrival & Dambulla Foothills', summary: 'Meet your chauffeur at Bandaranaike International Airport and transfer north to your chosen Sigiriya/Habarana hotel.', overnight: 'Sigiriya / Habarana' },
      { day: 2, title: 'Sigiriya Lion Rock & Village Trail', summary: 'Dawn drop-off at the 5th-century citadel followed by relaxed afternoon countryside touring.', overnight: 'Sigiriya / Habarana' },
      { day: 3, title: 'Medieval Capital of Polonnaruwa', summary: 'Private transport across Gal Vihara rock sculptures and royal palace ruins at your own pace.', overnight: 'Sigiriya / Habarana' },
      { day: 4, title: 'Dambulla Cave Temple to Kandy', summary: 'Visit the painted Buddhist caves and a Matale spice grove en route to Kandy.', overnight: 'Kandy' },
      { day: 5, title: 'Royal Botanical Gardens & Temple of the Tooth', summary: 'Morning drop-off at Peradeniya Gardens followed by evening temple ceremony transport.', overnight: 'Kandy' },
      { day: 6, title: 'Scenic Descent to Colombo or BIA', summary: 'Optional tea factory stop before comfortable drop-off in Colombo or at the airport.', overnight: 'Departure' },
    ],
  },
  {
    id: 'highland-eco',
    title: 'Highland Tea & Eco-Trails',
    category: 'Nature & Eco-Tourism',
    categoryTone: 'secondary',
    durationLabel: '8 Days / 7 Nights',
    daysCount: 8,
    basePricePerGuest: 890,
    routeSummary: 'Knuckles Range · Nuwara Eliya · Scenic Train to Ella · Udawalawe Safari. Private chauffeur-driven transport throughout (hotels & meals excluded).',
    imageUrl: 'https://lh3.googleusercontent.com/aida/ALJJyrB2eEBgiC4u0yU7dsKVjArbjqILrjqN98piVnvqn09jt6R-V0DGwlyyRMj58KFy3U1kwosd8O35pg6src3AV5GyPDuphZrLFijlyQFBTAkpoXeBn-NG2fNv_X8UF7Gs7_wLYWyWLpMCMIvRqmDCa6CSvMzs_DGniZbUKfdzpwcCp8hhbC0cyjMMDQZVHhgUlqcD9ScDgnuXpTYlki3spBsePcUUQE56zxswP6uf3VO9NBkMoOeJ1Q',
    imageAlt: 'Misty emerald tea plantations and Nine Arch Bridge in Ella, Sri Lanka',
    highlights: [
      'Private luggage transfer while you ride the Nanu Oya–Ella train',
      'Mountain-ready transport to Knuckles & Horton Plains trailheads',
      'Direct private transfer to Udawalawe park entrance',
      'Hotels and meals arranged by guests as they wish',
    ],
    itinerary: [
      { day: 1, title: 'Airport Meet & Kandy Hills', summary: 'Arrive at CMB and wind upward into Kandy to your chosen accommodation.', overnight: 'Kandy' },
      { day: 2, title: 'Knuckles Mountain Range Trek', summary: 'Morning transfer to Knuckles trailheads past terraced paddies and waterfalls.', overnight: 'Knuckles Foothills' },
      { day: 3, title: 'Ramboda Falls & Nuwara Eliya', summary: 'Scenic drive with a Ceylon tea factory stop before drop-off in Nuwara Eliya.', overnight: 'Nuwara Eliya' },
      { day: 4, title: 'Horton Plains Dawn Transfer', summary: 'Early morning transport to Horton Plains entrance for World’s End and Baker’s Falls.', overnight: 'Nuwara Eliya' },
      { day: 5, title: 'Blue Train to Ella', summary: 'Drop-off at Nanu Oya station; your driver carries your luggage ahead and meets you in Ella.', overnight: 'Ella' },
      { day: 6, title: 'Nine Arch Bridge & Little Adam’s Peak', summary: 'Local sightseeing transfers around Nine Arch Bridge and Ella Gap viewpoints.', overnight: 'Ella' },
      { day: 7, title: 'Udawalawe Elephant Safari', summary: 'Descend to the southern plains for late-afternoon access to Udawalawe National Park.', overnight: 'Udawalawe' },
      { day: 8, title: 'Return to Colombo / Airport', summary: 'Morning transfer back via the Southern Expressway for your onward flight or coastal stop.', overnight: 'Departure' },
    ],
  },
  {
    id: 'galle-safari',
    title: 'Galle Fort & Southern Safari',
    category: 'Sightseeing & Coast',
    categoryTone: 'primary',
    durationLabel: '5 Days / 4 Nights',
    daysCount: 5,
    basePricePerGuest: 610,
    routeSummary: 'Yala National Park · Weligama · Galle Fort · Bentota. Secure chauffeur-driven transport from CMB arrival to airport drop-off (hotels & meals excluded).',
    imageUrl: 'https://lh3.googleusercontent.com/aida/ALJJyrCFC2l4HAls2ETtvnchpOPLEdloyic94T6m7z88nCVzh2vS18YkFEXeKkseXuzY13LarS2DVBXJWuZNCnQHEUlrF4b39Zfyg9RcG2gCe5WJX2MGWw4e_OoGPEmQ0_iyyM0QdLo3gmBhOS_N2a_arvEeMfkIerbbSiydy7zSkPvPd7uxcQEKSUWbTIuR0tpLrrYqHMDe_O_spCo70YqwzHwZlyuROmnPlhyqX1PShfqTpFqdY13UvveDAwSeoA',
    imageAlt: 'Galle Fort stone ramparts overlooking the Indian Ocean at sunset',
    highlights: [
      'Express highway transfer to Yala National Park gateway',
      'Flexible coastal transport between Weligama, Galle Fort & Bentota',
      'Hotels and meals arranged by guests according to their own wishes',
      'Direct Southern Expressway transfer back to CMB Airport',
    ],
    itinerary: [
      { day: 1, title: 'CMB Arrival to Yala Wilderness', summary: 'Express transfer south to Tissamaharama for a quiet evening beside the national park border.', overnight: 'Yala' },
      { day: 2, title: 'Dawn Leopard Safari in Yala', summary: 'Early-morning transfer to the Yala park gate, then scenic coastal drive to Weligama.', overnight: 'Weligama' },
      { day: 3, title: 'Southern Coast & Galle Fort', summary: 'Morning beach leisure followed by a guided walking tour of Galle Fort’s lighthouse and ramparts.', overnight: 'Galle Fort' },
      { day: 4, title: 'Bentota River & Coastal Villa', summary: 'Explore cinnamon islands along the Madu Ganga estuary before unwinding by the ocean.', overnight: 'Bentota' },
      { day: 5, title: 'Colombo Highlights & Airport Drop-off', summary: 'Optional Colombo city stop for tea shopping before timely arrival at CMB Airport.', overnight: 'Departure' },
    ],
  },
  {
    id: 'classic-island-10',
    title: 'Classic Island Discovery',
    category: 'Signature Circuit',
    categoryTone: 'secondary',
    durationLabel: '10 Days / 9 Nights',
    daysCount: 10,
    basePricePerGuest: 1180,
    routeSummary: 'Sigiriya · Kandy · Nuwara Eliya · Ella Train · Yala Safari · Galle Fort. Our bestselling 10-day coast-to-highlands private circuit.',
    imageUrl: '/src/assets/images/tour_10_days_bridge_1797018256533.jpg',
    imageAlt: 'Scenic blue highland train crossing Nine Arch Bridge surrounded by misty tea hills in Ella, Sri Lanka',
    highlights: [
      'Private chauffeur-guide from CMB arrival through coastal departure',
      'Sigiriya Lion Rock & Dambulla Cave Temple UNESCO visits',
      'Reserved scenic hill-country train from Nanu Oya to Ella',
      'Yala dawn leopard safari & sunset walk along Galle Fort',
    ],
    itinerary: [
      { day: 1, title: 'CMB Arrival & Negombo Lagoon', summary: 'Meet your multilingual chauffeur at Colombo BIA and unwind beside the lagoon.', overnight: 'Negombo' },
      { day: 2, title: 'Dambulla Caves & Sigiriya Village', summary: 'Drive north into the Cultural Triangle for temple murals and a quiet lakefront evening.', overnight: 'Sigiriya' },
      { day: 3, title: 'Sigiriya Lion Rock & Minneriya Safari', summary: 'Sunrise fortress climb followed by an afternoon elephant gathering jeep safari.', overnight: 'Sigiriya' },
      { day: 4, title: 'Matale Spice Gardens to Kandy', summary: 'Journey to the hill capital for Peradeniya Gardens and Temple of the Tooth.', overnight: 'Kandy' },
      { day: 5, title: 'Tea Estates & Nuwara Eliya', summary: 'Ascend past Ramboda waterfalls and tour a working Ceylon tea factory.', overnight: 'Nuwara Eliya' },
      { day: 6, title: 'Scenic Highland Train to Ella', summary: 'Ride through emerald tea valleys and misty ridges while your chauffeur meets you at Ella station.', overnight: 'Ella' },
      { day: 7, title: 'Nine Arch Bridge & Ravana Falls', summary: 'Morning bridge walk and Little Adam’s Peak trail before heading toward Yala.', overnight: 'Yala' },
      { day: 8, title: 'Yala Dawn Leopard Safari & South Coast', summary: 'Sunrise 4x4 wildlife drive followed by coastal transfer to Weligama or Tangalle.', overnight: 'South Coast' },
      { day: 9, title: 'UNESCO Galle Fort & Bentota', summary: 'Guided fort ramparts walk, Dutch church history, and relaxed oceanfront evening.', overnight: 'Galle / Bentota' },
      { day: 10, title: 'Colombo City & Airport Drop-off', summary: 'Optional Colombo heritage stop before smooth transfer to CMB Airport.', overnight: 'Departure' },
    ],
  },
  {
    id: 'wildlife-highlands-12',
    title: 'Highlands, Wildlife & East Coast',
    category: 'Nature & Eco-Tourism',
    categoryTone: 'secondary',
    durationLabel: '12 Days / 11 Nights',
    daysCount: 12,
    basePricePerGuest: 1420,
    routeSummary: 'Wilpattu · Sigiriya · Knuckles · Ella · Yala · Tangalle. Twelve days balancing two national parks, mountain trails, and palm beaches.',
    imageUrl: '/src/assets/images/tour_12_days_safari_1797018258435.jpg',
    imageAlt: 'Wild Sri Lankan leopard resting on a sunlit granite boulder in Yala National Park at dawn',
    highlights: [
      'Dual wildlife safaris in Wilpattu and Yala National Parks',
      'Guided cloud-forest trekking in the Knuckles Range',
      'Horton Plains & Ella highland train journey',
      'Three nights unwinding along quiet southern palm bays',
    ],
    itinerary: [
      { day: 1, title: 'CMB Arrival & Wilpattu Border', summary: 'Transfer northwest toward Sri Lanka’s largest and quietest national park.', overnight: 'Wilpattu' },
      { day: 2, title: 'Full-Day Wilpattu Leopard & Sloth Bear Safari', summary: 'Explore natural villu lakes with an experienced wildlife tracker.', overnight: 'Wilpattu' },
      { day: 3, title: 'Anuradhapura Sacred City & Sigiriya', summary: 'Walk ancient stupas and bodhi shrines before settling near Sigiriya.', overnight: 'Sigiriya' },
      { day: 4, title: 'Sigiriya Rock & Polonnaruwa Cycling', summary: 'Morning citadel climb and afternoon ruins tour by bicycle or private vehicle.', overnight: 'Sigiriya' },
      { day: 5, title: 'Knuckles Mountain Eco-Retreat', summary: 'Drive into mist-wrapped cloud forests for village trails and waterfalls.', overnight: 'Knuckles' },
      { day: 6, title: 'Kandy Cultural Heritage', summary: 'Explore Kandy’s lakeside markets, Royal Botanical Gardens, and evening ceremony.', overnight: 'Kandy' },
      { day: 7, title: 'Highland Tea Bungalow Stay', summary: 'Winding tea-country drive with estate tasting in Nuwara Eliya.', overnight: 'Nuwara Eliya' },
      { day: 8, title: 'Horton Plains & Train to Ella', summary: 'Dawn trek to World’s End followed by the afternoon blue train to Ella.', overnight: 'Ella' },
      { day: 9, title: 'Ella Ridge Walk to Yala', summary: 'Morning stroll across Nine Arch Bridge before descending to Yala.', overnight: 'Yala' },
      { day: 10, title: 'Yala Sunrise Safari & Tangalle', summary: 'Dawn game drive followed by secluded beach check-in in Tangalle.', overnight: 'Tangalle' },
      { day: 11, title: 'Southern Coast & Galle Fort', summary: 'Leisurely ocean morning and sunset walk along Galle Fort’s sea wall.', overnight: 'Galle' },
      { day: 12, title: 'Expressway to Colombo Airport', summary: 'Direct transfer to Bandaranaike International Airport for your flight home.', overnight: 'Departure' },
    ],
  },
  {
    id: 'grand-serendib-14',
    title: 'Two-Week Grand Serendib Loop',
    category: 'Cultural & Historical',
    categoryTone: 'primary',
    durationLabel: '14 Days / 13 Nights',
    daysCount: 14,
    basePricePerGuest: 1690,
    routeSummary: 'Anuradhapura · Trincomalee · Sigiriya · Polonnaruwa · Kandy · Tea Country · Yala · Galle. A complete two-week island circuit.',
    imageUrl: '/src/assets/images/tour_14_days_heritage_1797018258218.jpg',
    imageAlt: 'Ancient stone pillars and brick stupas of Sri Lanka Cultural Triangle reflected in a lotus pond at sunset',
    highlights: [
      'All five UNESCO Cultural Triangle monuments at an unhurried pace',
      'Trincomalee coral bay & Nilaveli snorkeling excursion',
      'Kandy–Ella scenic rail journey with private luggage transfer',
      'Secure private transport to Yala, Mirissa & Galle Fort',
    ],
    itinerary: [
      { day: 1, title: 'CMB Arrival & Coastal Negombo', summary: 'Warm airport welcome and private transfer to your chosen Negombo stay.', overnight: 'Negombo' },
      { day: 2, title: 'Ancient Kingdom of Anuradhapura', summary: 'Discover 2,000-year-old stupas, stone reservoirs, and sacred temples.', overnight: 'Anuradhapura' },
      { day: 3, title: 'Mihintale to Trincomalee Coast', summary: 'Climb the birthplace of Sri Lankan Buddhism en route to the east coast.', overnight: 'Trincomalee' },
      { day: 4, title: 'Pigeon Island & Koneswaram Cliff Temple', summary: 'Morning coastal transfer to Nilaveli and sunset drop-off at Swami Rock.', overnight: 'Trincomalee' },
      { day: 5, title: 'Polonnaruwa Ruins & Sigiriya', summary: 'Private transport between royal courtyards and Gal Vihara rock carvings.', overnight: 'Sigiriya' },
      { day: 6, title: 'Sigiriya Fortress & Dambulla Caves', summary: 'Early citadel drop-off and golden-temple cave frescoes.', overnight: 'Sigiriya' },
      { day: 7, title: 'Matale Heritage & Kandy', summary: 'Travel south into Kandy’s cool hills for evening temple transport.', overnight: 'Kandy' },
      { day: 8, title: 'Kandy Artisan Trails & Tea Hills', summary: 'Visit Peradeniya Gardens and climb into misty Nuwara Eliya.', overnight: 'Nuwara Eliya' },
      { day: 9, title: 'Highland Train to Ella', summary: 'Iconic mountain railway ride while your chauffeur transfers your luggage to Ella.', overnight: 'Ella' },
      { day: 10, title: 'Ella Waterfalls & Udawalawe', summary: 'Visit Diyaluma or Ravana Falls before evening arrival near Udawalawe.', overnight: 'Udawalawe' },
      { day: 11, title: 'Udawalawe Safari to Yala', summary: 'Morning park drop-off followed by transfer toward the Yala border.', overnight: 'Yala' },
      { day: 12, title: 'Yala Dawn Safari & Weligama Bay', summary: 'Sunrise park transfer and afternoon drive to your chosen southern coast stay.', overnight: 'Weligama' },
      { day: 13, title: 'Galle Fort Heritage & Bentota', summary: 'Drop-off at Dutch-era ramparts and coastal drive to Bentota.', overnight: 'Galle / Bentota' },
      { day: 14, title: 'Colombo Highlights & Departure', summary: 'Curated Colombo shopping or cafe stop before CMB airport drop-off.', overnight: 'Departure' },
    ],
  },
  {
    id: 'complete-odyssey-21',
    title: 'Three-Week Complete Sri Lanka Odyssey',
    category: 'Grand Expedition',
    categoryTone: 'primary',
    durationLabel: '21 Days / 20 Nights',
    daysCount: 21,
    basePricePerGuest: 2480,
    routeSummary: 'Kalpitiya · Jaffna · Trincomalee · Cultural Triangle · Knuckles · Tea Country · Sinharaja · Yala · Galle. Every corner of the island.',
    imageUrl: '/src/assets/images/tour_21_days_coast_1797018259029.jpg',
    imageAlt: 'Tranquil turquoise bay with wooden outrigger catamaran and palm-fringed beach in Sri Lanka at sunset',
    highlights: [
      'Northern peninsula discovery in Jaffna, Delft Island & Nallur Temple',
      'East coast bays in Trincomalee & Pasikudah plus Kalpitiya dolphin coast',
      'Full Cultural Triangle, Knuckles Range, Tea Country & Sinharaja rainforest',
      'Dedicated multilingual chauffeur-guide for all 21 days',
    ],
    itinerary: [
      { day: 1, title: 'CMB Arrival & Negombo', summary: 'Airport meet-and-greet and gentle coastal recovery after your flight.', overnight: 'Negombo' },
      { day: 2, title: 'Kalpitiya Peninsula', summary: 'Drive north along quiet lagoons to the wind-swept Kalpitiya coast.', overnight: 'Kalpitiya' },
      { day: 3, title: 'Dolphin Cruise & Wilpattu', summary: 'Morning offshore boat trip followed by transfer to Wilpattu.', overnight: 'Wilpattu' },
      { day: 4, title: 'Wilpattu Safari & Anuradhapura', summary: 'Dawn wildlife drive and afternoon arrival in the ancient northern capital.', overnight: 'Anuradhapura' },
      { day: 5, title: 'Anuradhapura to Jaffna Peninsula', summary: 'Cross Elephant Pass into Sri Lanka’s culturally distinct far north.', overnight: 'Jaffna' },
      { day: 6, title: 'Jaffna Fort, Nallur & Northern Islands', summary: 'Explore vibrant Hindu temples, palmyra groves, and historic Jaffna Fort.', overnight: 'Jaffna' },
      { day: 7, title: 'Delft Island Ferry Excursion', summary: 'Visit wild ponies, baobab trees, and coral walls on remote Delft Island.', overnight: 'Jaffna' },
      { day: 8, title: 'Eastward to Trincomalee', summary: 'Scenic cross-island drive to calm eastern turquoise beaches.', overnight: 'Trincomalee' },
      { day: 9, title: 'Trincomalee Reef & Lagoon Day', summary: 'Free beach day for snorkeling, kayaking, or whale-watching in season.', overnight: 'Trincomalee' },
      { day: 10, title: 'Pasikudah Bay', summary: 'Travel south along quiet east-coast fishing villages to shallow Pasikudah bay.', overnight: 'Pasikudah' },
      { day: 11, title: 'Polonnaruwa to Sigiriya', summary: 'Inland heritage drive through ancient lakes and Polonnaruwa ruins.', overnight: 'Sigiriya' },
      { day: 12, title: 'Sigiriya Lion Rock & Dambulla', summary: 'Sunrise citadel drop-off, scenic countryside loop, and Dambulla Cave Temple.', overnight: 'Sigiriya' },
      { day: 13, title: 'Knuckles Conservation Range', summary: 'Ascend into secluded cloud-forest valleys with trailhead drop-offs.', overnight: 'Knuckles' },
      { day: 14, title: 'Kandy Sacred City', summary: 'Descend to Kandy for Peradeniya gardens, crafts, and evening temple transport.', overnight: 'Kandy' },
      { day: 15, title: 'Nuwara Eliya Tea Country', summary: 'Winding waterfall route into classic Ceylon tea plantations.', overnight: 'Nuwara Eliya' },
      { day: 16, title: 'Horton Plains & Train to Ella', summary: 'Morning plateau transfer and iconic afternoon rail journey to Ella.', overnight: 'Ella' },
      { day: 17, title: 'Ella & Haputale Viewpoints', summary: 'Scenic transfers to Lipton’s Seat, Nine Arch Bridge, and mountain ridges.', overnight: 'Ella' },
      { day: 18, title: 'Yala National Park Safari', summary: 'Descend to the southern dry zone for afternoon Yala gate access.', overnight: 'Yala' },
      { day: 19, title: 'Sinharaja Rainforest & South Coast', summary: 'Transfer to UNESCO lowland rainforest trailheads or Tangalle cove.', overnight: 'Tangalle / Sinharaja' },
      { day: 20, title: 'Galle Fort & West Coast Finale', summary: 'Drop-off inside historic Galle Fort and flexible evening coastal transport.', overnight: 'Galle' },
      { day: 21, title: 'Colombo & Airport Departure', summary: 'Final Colombo city tour and timely transfer to CMB Airport.', overnight: 'Departure' },
    ],
  },
];

export const CUSTOM_REGIONS = [
  'Sigiriya & Cultural Triangle',
  'Kandy & Knuckles Range',
  'Nuwara Eliya & Ella Train',
  'Yala / Udawalawe Safari',
  'Galle Fort & South Coast',
  'Trincomalee & East Coast',
];
