import type {
  AdvisoryService,
  CurrencyCode,
  MarketArticle,
  Property,
  Testimonial,
} from '../types/realEstate';

export const HERO_IMAGE = '/src/assets/images/hero_luxora_estate_1795779772273.jpg';
export const INTERIOR_LIVING_IMAGE = '/src/assets/images/interior_living_gallery_1795779774288.jpg';
export const INTERIOR_DUSK_IMAGE = '/src/assets/images/interior_dusk_pavilion_1795779774697.jpg';
export const KYOTO_SANCTUARY_IMAGE = '/src/assets/images/prop_kyoto_sanctuary_1795779774330.jpg';

export const CURRENCY_RATES: Record<CurrencyCode, { symbol: string; rate: number }> = {
  USD: { symbol: '$', rate: 1 },
  EUR: { symbol: '€', rate: 0.92 },
  GBP: { symbol: '£', rate: 0.79 },
};

export function formatCurrency(priceUsd: number, currency: CurrencyCode): string {
  const { symbol, rate } = CURRENCY_RATES[currency];
  const converted = Math.round(priceUsd * rate);
  return `${symbol}${converted.toLocaleString('en-US')}`;
}

export const PROPERTIES: Property[] = [
  {
    id: 'azure-residence-malibu',
    title: 'The Azure Residence',
    location: 'Malibu Coastline',
    region: 'California, USA',
    marketRegion: 'North America',
    priceUsd: 12500000,
    category: 'Coastal Villa',
    statusTag: 'Exclusive',
    bedrooms: 6,
    bathrooms: 7.5,
    sqft: 8450,
    lotSize: '1.4 Acres',
    yearBuilt: 2025,
    architect: 'Studio Halcyon',
    energyRating: 'Net-Zero Solar + Geothermal',
    projectedYieldPct: 5.4,
    imageUrl: '/src/assets/images/prop_azure_malibu_1795779772798.jpg',
    galleryImages: [
      '/src/assets/images/prop_azure_malibu_1795779772798.jpg',
      '/src/assets/images/interior_living_gallery_1795779774288.jpg',
      '/src/assets/images/hero_luxora_estate_1795779772273.jpg',
    ],
    summary: 'Cantilevered coastal cedar and glass pavilion suspended above the Pacific shoreline.',
    description:
      'Anchored into a private coastal bluff along Malibu Point, The Azure Residence pairs hand-milled Western red cedar with structural travertine and acoustic low-iron glazing. Pocket glass walls erase the boundary between the main gallery salon and a heated infinity terrace facing uninterrupted ocean horizons.',
    highlights: [
      '140-foot oceanfront bluff frontage with private cove access',
      'Zero-edge heated travertine infinity pool and sunken fire lounge',
      '1,200-bottle temperature-controlled subterranean wine gallery',
      'Integrated KNX smart environmental and circadian lighting suite',
    ],
    spatialBreakdown: [
      { zone: 'Main Ocean Pavilion', sqft: 4650, detail: 'Double-height gallery, chef kitchen, primary suite' },
      { zone: 'Upper Guest Wing', sqft: 2100, detail: 'Four ocean-facing suites with private loggias' },
      { zone: 'Subterranean Wellness & Wine', sqft: 1700, detail: 'Thermal plunge, screening salon, 1,200-bottle cellar' },
    ],
  },
  {
    id: 'skyline-penthouse-ny',
    title: 'Skyline Penthouse',
    location: 'New York',
    region: 'Manhattan, USA',
    marketRegion: 'North America',
    priceUsd: 8200000,
    category: 'Penthouse',
    statusTag: 'Featured',
    bedrooms: 4,
    bathrooms: 4.5,
    sqft: 5120,
    lotSize: '2,400 sq ft Sky Terrace',
    yearBuilt: 2024,
    architect: 'Kestrel & Partners',
    energyRating: 'LEED Platinum Certified',
    projectedYieldPct: 4.9,
    imageUrl: '/src/assets/images/prop_skyline_penthouse_1795779773211.jpg',
    galleryImages: [
      '/src/assets/images/prop_skyline_penthouse_1795779773211.jpg',
      '/src/assets/images/insight_urban_towers_1795779775875.jpg',
      '/src/assets/images/interior_living_gallery_1795779774288.jpg',
    ],
    summary: 'Duplex glass residence crowned by a cantilevered plunge pool and 360-degree skyline vistas.',
    description:
      'Spanning the top two levels of an intimate architectural tower, Skyline Penthouse offers museum-grade gallery proportions, custom blackened steel fenestration, and a private elevator foyer. An outdoor travertine loggia hosts a glass-walled cantilevered lap pool suspended above the terrace canopy.',
    highlights: [
      'Direct keyed elevator entry to both residence levels',
      'Glass-walled cantilevered heated plunge pool and summer kitchen',
      '13-foot clear ceiling heights with museum track illumination',
      '24-hour white-glove concierge and private subterranean valet',
    ],
    spatialBreakdown: [
      { zone: 'Lower Entertaining Gallery', sqft: 2950, detail: 'Corner living salon, dining hall, library study' },
      { zone: 'Upper Private Sanctuary', sqft: 2170, detail: 'Full-floor primary suite, dressing gallery, 3 guest suites' },
      { zone: 'Cantilevered Sky Loggia', sqft: 2400, detail: 'Glass-walled heated plunge pool and dining pavilion' },
    ],
  },
  {
    id: 'alpine-retreat-aspen',
    title: 'Alpine Retreat',
    location: 'Aspen',
    region: 'Colorado, USA',
    marketRegion: 'North America',
    priceUsd: 5900000,
    category: 'Alpine Estate',
    statusTag: 'New Arrival',
    bedrooms: 5,
    bathrooms: 5,
    sqft: 6200,
    lotSize: '2.8 Acres',
    yearBuilt: 2024,
    architect: 'Nordic Timber Collective',
    energyRating: 'Passive House Envelope',
    projectedYieldPct: 6.1,
    imageUrl: '/src/assets/images/prop_alpine_retreat_1795779774615.jpg',
    galleryImages: [
      '/src/assets/images/prop_alpine_retreat_1795779774615.jpg',
      '/src/assets/images/interior_dusk_pavilion_1795779774697.jpg',
      '/src/assets/images/interior_living_gallery_1795779774288.jpg',
    ],
    summary: 'Charred steel and warm redwood mountain sanctuary with direct views of the Maroon Bells.',
    description:
      'Crafted for year-round alpine living, Alpine Retreat merges standing-seam charcoal zinc with reclaimed Douglas fir ceilings and triple-pane floor-to-ceiling glazing. Heated stone terraces lead seamlessly to private backcountry trails and an outdoor cedar wellness pavilion.',
    highlights: [
      'Ski-in trail access with bespoke heated gear and boot room',
      'Hydronic radiant stone flooring throughout all interior levels',
      'Outdoor hot spring plunge terrace and cedar barrel sauna',
      'Acoustic media lounge and dedicated private executive study',
    ],
    spatialBreakdown: [
      { zone: 'Timber Great Hall', sqft: 3100, detail: 'Panoramic ridge glazing, basalt hearth, culinary suite' },
      { zone: 'Alpine Bedroom Wing', sqft: 2050, detail: 'Five en-suite mountain bedrooms with cedar balconies' },
      { zone: 'Ski Lounge & Sauna Deck', sqft: 1050, detail: 'Heated boot vault, cedar sauna, outdoor spring plunge' },
    ],
  },
  {
    id: 'villa-cap-ferrat',
    title: 'Villa Cap Ferrat',
    location: 'French Riviera',
    region: 'Saint-Jean-Cap-Ferrat, France',
    marketRegion: 'Europe',
    priceUsd: 18750000,
    category: 'Coastal Villa',
    statusTag: 'Off-Market',
    bedrooms: 7,
    bathrooms: 8,
    sqft: 10800,
    lotSize: '2.1 Acres',
    yearBuilt: 2025,
    architect: 'Atelier Côte d’Azur',
    energyRating: 'HQE Mediterranean Gold',
    projectedYieldPct: 5.8,
    imageUrl: '/src/assets/images/prop_riviera_villa_1795779773920.jpg',
    galleryImages: [
      '/src/assets/images/prop_riviera_villa_1795779773920.jpg',
      '/src/assets/images/prop_azure_malibu_1795779772798.jpg',
      '/src/assets/images/interior_living_gallery_1795779774288.jpg',
    ],
    summary: 'Sculptural limestone coastal estate framed by ancient olive groves and Mediterranean vistas.',
    description:
      'Set above the crystalline waters of Cap Ferrat, this monolithic limestone villa celebrates Mediterranean light through dramatic concrete cantilevers and terraced botanical gardens. Every primary suite opens onto sea-facing stone loggias overlooking a mirror-calm saltwater infinity pool.',
    highlights: [
      '25-meter saltwater infinity pool with underwater acoustic system',
      'Separate two-bedroom guest house and private security lodge',
      'Private helipad clearance and tender mooring 4 minutes away',
      'Landscaped terraced gardens with century-old olive trees',
    ],
    spatialBreakdown: [
      { zone: 'Principal Seafront Villa', sqft: 7600, detail: 'Reception salons, five sea-view suites, summer dining loggia' },
      { zone: 'Garden Guest Bastide', sqft: 1950, detail: 'Independent two-bedroom guest pavilion amidst olive terraces' },
      { zone: 'Spa & Collector Vault', sqft: 1250, detail: 'Hammam, fitness pavilion, staff residence' },
    ],
  },
  {
    id: 'kyoto-limestone-pavilion',
    title: 'Kyoto Limestone Pavilion',
    location: 'Kyoto',
    region: 'Higashiyama, Japan',
    marketRegion: 'Asia-Pacific',
    priceUsd: 7400000,
    category: 'Sanctuary',
    statusTag: 'Architectural Icon',
    bedrooms: 4,
    bathrooms: 4,
    sqft: 4850,
    lotSize: '0.9 Acres',
    yearBuilt: 2023,
    architect: 'Takahashi & Studio',
    energyRating: 'CASBEE S-Rank',
    projectedYieldPct: 4.6,
    imageUrl: '/src/assets/images/prop_kyoto_sanctuary_1795779774330.jpg',
    galleryImages: [
      '/src/assets/images/prop_kyoto_sanctuary_1795779774330.jpg',
      '/src/assets/images/interior_living_gallery_1795779774288.jpg',
      '/src/assets/images/interior_dusk_pavilion_1795779774697.jpg',
    ],
    summary: 'Contemplative courtyard residence arranged around a tranquil reflecting pool and moss garden.',
    description:
      'Hidden behind hand-honed limestone privacy walls in historic Higashiyama, this single-story courtyard sanctuary balances Hinoki cypress joinery with modern structural steel spans. Shoji-filtered daylight dances across calm courtyard waters throughout every season.',
    highlights: [
      'Central basalt reflecting courtyard with stepping stone bridge',
      'Authentic Hinoki cypress soaking bath overlooking moss garden',
      'Dedicated tea pavilion and museum-climate art storage vault',
      'Seismic base-isolation foundation engineered to Tier-1 standards',
    ],
    spatialBreakdown: [
      { zone: 'East Living & Tea Wing', sqft: 2350, detail: 'Tatami tea salon, oak dining gallery, courtyard verandah' },
      { zone: 'West Private Suites', sqft: 1750, detail: 'Primary sanctuary and three garden-facing guest quarters' },
      { zone: 'Hinoki Bathhouse & Vault', sqft: 750, detail: 'Cypress onsen bath and climate-controlled art archive' },
    ],
  },
  {
    id: 'oakridge-glasshouse-napa',
    title: 'The Oakridge Glasshouse',
    location: 'Napa Valley',
    region: 'St. Helena, California',
    marketRegion: 'North America',
    priceUsd: 9600000,
    category: 'Sanctuary',
    bedrooms: 5,
    bathrooms: 6,
    sqft: 6900,
    lotSize: '4.5 Acres',
    yearBuilt: 2025,
    architect: 'Verve Architecture',
    energyRating: 'LEED Gold + Microgrid',
    projectedYieldPct: 5.2,
    imageUrl: '/src/assets/images/interior_dusk_pavilion_1795779774697.jpg',
    galleryImages: [
      '/src/assets/images/interior_dusk_pavilion_1795779774697.jpg',
      '/src/assets/images/hero_luxora_estate_1795779772273.jpg',
      '/src/assets/images/interior_living_gallery_1795779774288.jpg',
    ],
    summary: 'Timber-and-glass estate nestled beneath heritage valley oaks with private vineyard rows.',
    description:
      'Designed around a 200-year-old coastal live oak, The Oakridge Glasshouse unfolds as a sequence of warm timber pavilions connected by breezeways. Floor-to-ceiling bronze-anodized glazing opens onto outdoor dining terraces and two acres of organic Cabernet vines.',
    highlights: [
      '2.2 acres of producing hillside estate Cabernet vineyard',
      'Detached architectural guest studio and tasting pavilion',
      'Whole-estate solar array with dual battery storage resilience',
      'Chef’s scullery kitchen with Gaggenau and La Cornue suite',
    ],
    spatialBreakdown: [
      { zone: 'Central Glass Pavilion', sqft: 3800, detail: 'Vaulted timber great room, scullery, outdoor hearth terrace' },
      { zone: 'Vineyard Guest Quarters', sqft: 1900, detail: 'Three private guest suites facing heritage oak grove' },
      { zone: 'Estate Wine & Tasting Barn', sqft: 1200, detail: 'Barrel cellar, private tasting room, equipment studio' },
    ],
  },
  {
    id: 'obsidian-canyon-estate',
    title: 'Obsidian Canyon Estate',
    location: 'Beverly Hills',
    region: 'Los Angeles, USA',
    marketRegion: 'North America',
    priceUsd: 22400000,
    category: 'Coastal Villa',
    statusTag: 'Private Offering',
    bedrooms: 7,
    bathrooms: 9,
    sqft: 12400,
    lotSize: '1.9 Acres',
    yearBuilt: 2026,
    architect: 'Morrow Atelier',
    energyRating: 'Net-Positive Solar',
    projectedYieldPct: 5.0,
    imageUrl: '/src/assets/images/hero_luxora_estate_1795779772273.jpg',
    galleryImages: [
      '/src/assets/images/hero_luxora_estate_1795779772273.jpg',
      '/src/assets/images/interior_living_gallery_1795779774288.jpg',
      '/src/assets/images/prop_azure_malibu_1795779772798.jpg',
    ],
    summary: 'Multi-level cantilevered bronze, cedar, and architectural concrete compound overlooking the basin.',
    description:
      'Commanding a promontory ridge in Trousdale Estates, Obsidian Canyon Estate weaves architectural concrete terraces, warm cedar louvers, and museum-scale entertaining decks into the hillside terrain. Includes a 10-car subterranean collector gallery.',
    highlights: [
      '10-car glass-enclosed collector motor gallery and turntable',
      'Private wellness wing with cold plunge, hammam, and Pilates studio',
      'Double-height great room with 24-foot motorized glass facade',
      'Dual-gated private motor court with security command suite',
    ],
    spatialBreakdown: [
      { zone: 'Promontory Main Level', sqft: 5400, detail: '24-ft glass great room, architectural kitchen, horizon deck' },
      { zone: 'Upper Residence Suites', sqft: 3800, detail: 'Primary ridge sanctuary plus five en-suite bedrooms' },
      { zone: 'Subterranean Collector Gallery', sqft: 3200, detail: '10-car automotive salon, hammam spa, screening theater' },
    ],
  },
  {
    id: 'one-tribeca-sky-residence',
    title: 'One Tribeca Sky Residence',
    location: 'New York',
    region: 'Tribeca, Manhattan',
    marketRegion: 'North America',
    priceUsd: 14800000,
    category: 'Penthouse',
    bedrooms: 5,
    bathrooms: 5.5,
    sqft: 6350,
    lotSize: '1,850 sq ft Wrap Loggia',
    yearBuilt: 2025,
    architect: 'Alder & Stone Architects',
    energyRating: 'Zero-Carbon All-Electric',
    projectedYieldPct: 4.8,
    imageUrl: '/src/assets/images/insight_urban_towers_1795779775875.jpg',
    galleryImages: [
      '/src/assets/images/insight_urban_towers_1795779775875.jpg',
      '/src/assets/images/prop_skyline_penthouse_1795779773211.jpg',
      '/src/assets/images/interior_living_gallery_1795779774288.jpg',
    ],
    summary: 'Full-floor corner sky residence capturing Hudson River sunsets and downtown skyline panoramas.',
    description:
      'Occupying the entire 52nd floor above historic Tribeca, this glass-wrapped residence showcases wide-plank Austrian white oak, custom travertine monolithic islands, and triple-aspect river-to-river light.',
    highlights: [
      'Full-floor 360-degree exposure from Hudson River to Midtown',
      'Dedicated staff quarters and service elevator access',
      'Private temperature-controlled wine & art vault on floor',
      'Direct access to private residents-only 75ft lap pool',
    ],
    spatialBreakdown: [
      { zone: 'Hudson Corner Gallery', sqft: 3450, detail: 'Sunlit river-view living room, formal dining, monolith kitchen' },
      { zone: 'Private North Wing', sqft: 2900, detail: 'Primary sanctuary, marble bath, four corner bedrooms' },
      { zone: 'Wraparound Sky Loggia', sqft: 1850, detail: 'Heated stone terrace overlooking downtown Manhattan' },
    ],
  },
];

export const MARKET_ARTICLES: MarketArticle[] = [
  {
    id: 'smart-homes-luxury-real-estate',
    category: 'INVESTMENT',
    date: 'Oct 24, 2025',
    readTime: '5 min read',
    title: 'The Future of Smart Homes in Luxury Real Estate',
    excerpt:
      'How invisible building automation, microgrid energy independence, and circadian wellness environments now command an 18% resale premium.',
    imageUrl: '/src/assets/images/interior_living_gallery_1795779774288.jpg',
    author: 'Elena Rostova',
    authorRole: 'Head of Global Research',
    content: [
      'Discerning global buyers have moved far beyond visible touchscreens and novelty voice gadgets. Across prime coastal and urban trophy markets, architectural technology is now evaluated by how quietly it disappears into natural materials.',
      'Our 2025 Valmont Portfolio Index tracking 340 ultra-prime transactions above $5M reveals that residences equipped with autonomous solar-plus-battery microgrids, hospital-grade air filtration, and circadian lighting systems closed 28% faster than comparable traditional homes.',
      'Crucially, institutional-grade security and redundant acoustic glazing have become top-three selection criteria for family offices acquiring turn-key international residences.',
    ],
  },
  {
    id: 'minimalism-modern-architecture',
    category: 'DESIGN',
    date: 'Oct 18, 2025',
    readTime: '4 min read',
    title: 'Minimalism: Why Less is More in Modern Architecture',
    excerpt:
      'Why tactile limestone, weathered cedar, and generous negative space outperform ornamental excess in long-term architectural value.',
    imageUrl: '/src/assets/images/interior_dusk_pavilion_1795779774697.jpg',
    author: 'Julian Vance',
    authorRole: 'Chief Architectural Curator',
    content: [
      'True architectural minimalism is never sterile. When stripped of decorative noise, every structural proportion, shadow line, and material junction carries total responsibility for how a room feels.',
      'In properties from Kyoto to Malibu, architects are returning to honest, age-worthy materials—honed Roman travertine, board-formed concrete, and oiled white oak—that deepen in patina over decades rather than dating with seasonal trends.',
      'Residences rooted in proportion and natural daylight consistently demonstrate stronger multi-decade capital preservation across market cycles.',
    ],
  },
  {
    id: 'global-property-hotspots',
    category: 'MARKET',
    date: 'Oct 12, 2025',
    readTime: '6 min read',
    title: 'Global Property Hotspots for 2026 and Beyond',
    excerpt:
      'Cross-border capital flows point toward coastal Mediterranean enclaves, alpine wellness hubs, and low-density urban sanctuaries.',
    imageUrl: '/src/assets/images/insight_urban_towers_1795779775875.jpg',
    author: 'Marcus Chen',
    authorRole: 'Managing Director, Capital Markets',
    content: [
      'Private wealth mobility continues to reshape prime residential demand. Rather than concentrating exclusively in traditional financial capitals, buyers are building balanced multi-climate portfolios spanning urban penthouses and regenerative rural estates.',
      'Saint-Jean-Cap-Ferrat, Aspen, Kyoto, and Manhattan’s boutique architectural towers lead Valmont’s 2026 conviction list, driven by strict land-supply constraints and sustained international buyer liquidity.',
      'Our 12 global advisory offices provide discreet off-market access to nearly 40% of regional trophy inventory before public listing.',
    ],
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 'sterling',
    quote:
      "The team at Valmont Estates didn't just find us a house; they uncovered a sanctuary that perfectly aligns with our lifestyle. Their attention to detail and market knowledge is unmatched.",
    author: 'James Sterling',
    role: 'Property Investor · Sterling Capital',
    location: 'Malibu, CA',
    propertyAcquired: 'The Azure Residence',
  },
  {
    id: 'vance',
    quote:
      'From private off-market previews in Cap Ferrat to cross-border structuring, Valmont delivered clarity at every milestone. Within six weeks we closed on a generational limestone estate.',
    author: 'Claire Beaumont',
    role: 'Managing Principal · Beaumont Family Office',
    location: 'Saint-Jean-Cap-Ferrat',
    propertyAcquired: 'Villa Cap Ferrat',
  },
  {
    id: 'takahashi',
    quote:
      'Their architectural curation team immediately understood structural quality, acoustic privacy, and microclimate orientation. They saved us months of unvetted tours.',
    author: 'Kenji Watanabe',
    role: 'Founder · Kanso Ventures',
    location: 'Kyoto & New York',
    propertyAcquired: 'Kyoto Limestone Pavilion',
  },
];

export const ADVISORY_SERVICES: AdvisoryService[] = [
  {
    number: '01.',
    title: 'Buy Property',
    headline: 'Private Acquisition & Off-Market Access',
    description:
      'Direct representation for prime coastal villas, architectural penthouses, and discreet off-market family estates across 12 global capitals.',
    deliverable: 'Tailored shortlist in 48 hours',
  },
  {
    number: '02.',
    title: 'Sell Property',
    headline: 'Editorial Positioning & Qualified Buyers',
    description:
      'Architectural cinema production, bespoke private syndication, and direct outreach to vetted ultra-high-net-worth principals worldwide.',
    deliverable: '98% list-to-sale retention',
  },
  {
    number: '03.',
    title: 'Valuation',
    headline: 'Institutional Asset & Land Valuation',
    description:
      'Rigorous comparable analysis incorporating architectural pedigree, view-corridor permanence, replacement cost, and cross-border yield modeling.',
    deliverable: 'Comprehensive dossier within 5 days',
  },
  {
    number: '04.',
    title: 'Architectural Advisory',
    headline: 'Bespoke Restoration & Design Advisory',
    description:
      'Pre-acquisition structural feasibility, sustainably engineered retrofits, and collaboration with Pritzker-caliber architects and landscape studios.',
    deliverable: 'Turnkey project stewardship',
  },
];

export const GLOBAL_OFFICES = [
  'New York',
  'Los Angeles',
  'Aspen',
  'London',
  'Paris',
  'Nice',
  'Zurich',
  'Milan',
  'Dubai',
  'Singapore',
  'Tokyo',
  'Kyoto',
];
