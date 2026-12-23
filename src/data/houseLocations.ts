export type PhotoCategory =
  | "Exterior"
  | "Living areas"
  | "Kitchen"
  | "Bedrooms"
  | "Bathrooms"
  | "Technical";

export const PHOTO_CATEGORIES: readonly PhotoCategory[] = [
  "Exterior",
  "Living areas",
  "Kitchen",
  "Bedrooms",
  "Bathrooms",
  "Technical",
] as const;

export interface HousePhoto {
  url: string;
  caption: string;
  type: "hero" | "technical";
  category: PhotoCategory;
}

export interface HouseLocation {
  id: string;
  refCode: string;
  name: string;
  suburb: string;
  region:
    | "Clifton / Atlantic Seaboard"
    | "City Bowl / Table Mountain"
    | "Hout Bay / Peninsula"
    | "Northern Suburbs / West Coast"
    | "Cape Winelands / Franschhoek";
  style:
    | "Art & Design Residence"
    | "Contemporary Glass & Stone"
    | "Heritage Collector Manor"
    | "Resort Courtyard & Pond Estate"
    | "Contemporary White Hillside Villa"
    | "Modern Coastal Courtyard Villa"
    | "Modernist White Architectural Villa"
    | "Architectural Forest Stilt Retreat"
    | "Iconic Mid-Century Modernist Landmark"
    | "Private Gated Winelands Estate Villa"
    | "Private Gated Coastal Eco-Estate Villa"
    | "Coastal Hillside Glass & Timber Retreat";
  representation: string;
  scope: string;
  summary: string;
  heroImage: string;
  features: string[];
  rooms: string[];
  specs: {
    bedrooms: string;
    parking: string;
    access: string;
    lighting: string;
    crewSuitability: string;
    specialNotes: string;
  };
  photos: HousePhoto[];
}

export const HOUSE_LOCATIONS: HouseLocation[] = [
  {
    id: "house-of-karuna",
    refCode: "SAL-HOK-01",
    name: "House of Karuna",
    suburb: "Clifton",
    region: "Clifton / Atlantic Seaboard",
    style: "Art & Design Residence",
    representation: "Non-Exclusive Film & Stills Representation",
    scope: "Commercial Film & Photography Only",
    summary:
      "Distinctive multi-level private art and design residence on Clifton Road with panoramic Atlantic Ocean and Twelve Apostles vistas, gallery-grade eclectic interiors, penthouse suspended-bed suite, rooftop phoenix mural, sunken firepit pool terrace, dark cinema room, and a self-contained HMU/wardrobe flatlet.",
    heroImage: "/locations/houses/house-of-karuna/06-ocean-terrace.jpg",
    features: [
      "Ocean Views",
      "Mountain Views",
      "Pool",
      "Fine Art Interiors",
      "Rooftop / Terrace",
      "Penthouse Suite",
      "Art Bar",
      "Cinema Room",
      "HMU / Green Room",
    ],
    rooms: [
      "Ocean-facing outdoor dining terrace",
      "Double-level art dining & lounge gallery",
      "Penthouse lounge & suspended-bed suite",
      "Graffiti art bar with disco-ball ceiling",
      "Sunken firepit, pergola & pool deck",
      "Magazine-collage suite & Chesterfield lounge",
      "Dark cinema / media room (technical scout)",
      "Self-contained HMU / wardrobe flatlet",
    ],
    specs: {
      bedrooms: "5 Suites + Penthouse + Self-Contained Flatlet",
      parking: "Clifton Road street access & garage drop-off (small/medium unit shuttles recommended)",
      access: "Multi-level residence with exterior steps & black spiral stair to penthouse",
      lighting: "West-facing Atlantic afternoon & sunset light across terraces and penthouse",
      crewSuitability: "Vetted small-to-medium luxury commercial, fashion stills & prestige film crews",
      specialNotes: "Bespoke Fine Art Protection Protocol & prior written owner approval apply to all shoots.",
    },
    photos: [
      { url: "/locations/houses/house-of-karuna/06-ocean-terrace.jpg", caption: "Ocean-facing dining terrace overlooking Clifton & Atlantic horizon", type: "hero", category: "Exterior" },
      { url: "/locations/houses/house-of-karuna/01-facade-entry.jpg", caption: "Architectural street facade with iconic red peace-hand sculpture", type: "hero", category: "Exterior" },
      { url: "/locations/houses/house-of-karuna/02-pool-deck.jpg", caption: "Pool terrace & rear architectural elevation", type: "hero", category: "Exterior" },
      { url: "/locations/houses/house-of-karuna/03-firepit-garden.jpg", caption: "Sunlit rear garden, pergola lounge & sunken firepit", type: "hero", category: "Exterior" },
      { url: "/locations/houses/house-of-karuna/04-main-lounge.jpg", caption: "Main entrance gallery framing ocean views", type: "hero", category: "Living areas" },
      { url: "/locations/houses/house-of-karuna/05-dining-art-gallery.jpg", caption: "Collector dining hall with contemporary fine art & glass doors", type: "hero", category: "Living areas" },
      { url: "/locations/houses/house-of-karuna/07-twelve-apostles-view.jpg", caption: "Elevated Atlantic & Clifton coastline panorama", type: "hero", category: "Exterior" },
      { url: "/locations/houses/house-of-karuna/08-graffiti-art-bar.jpg", caption: "Custom graffiti art bar & disco-ball ceiling feature", type: "hero", category: "Living areas" },
      { url: "/locations/houses/house-of-karuna/09-collage-bedroom-suite.jpg", caption: "Editorial collage bedroom suite with ocean glimpse", type: "hero", category: "Bedrooms" },
      { url: "/locations/houses/house-of-karuna/10-chesterfield-clock-lounge.jpg", caption: "Chesterfield character lounge with oversized feature clock", type: "hero", category: "Living areas" },
      { url: "/locations/houses/house-of-karuna/11-penthouse-lounge.jpg", caption: "Penthouse glass-and-steel pavilion lounge", type: "hero", category: "Living areas" },
      { url: "/locations/houses/house-of-karuna/12-suspended-bed-suite.jpg", caption: "Penthouse suspended-bed master suite", type: "hero", category: "Bedrooms" },
      { url: "/locations/houses/house-of-karuna/13-rooftop-phoenix-mural.jpg", caption: "Rooftop deck with phoenix mural & ocean sunset aspect", type: "hero", category: "Exterior" },
      { url: "/locations/houses/house-of-karuna/14-tech-dark-cinema-room.jpg", caption: "Technical Scout: Dark cinema / TV media room (blackout-friendly)", type: "technical", category: "Technical" },
      { url: "/locations/houses/house-of-karuna/15-tech-hmu-flatlet.jpg", caption: "Technical Scout: Self-contained flatlet ideal for HMU / wardrobe / green room", type: "technical", category: "Technical" },
      { url: "/locations/houses/house-of-karuna/16-tech-clifton-rd-access.jpg", caption: "Technical Scout: Clifton Road driveway, street width & load-in access", type: "technical", category: "Technical" },
    ],
  },
  {
    id: "oliver-residence",
    refCode: "SAL-OLV-02",
    name: "Oliver Residence",
    suburb: "Hout Bay",
    region: "Hout Bay / Peninsula",
    style: "Contemporary Glass & Stone",
    representation: "Private Residence Film & Stills Representation",
    scope: "Commercial Film & Photography Only",
    summary:
      "Striking contemporary glass, natural sandstone, and black-clad architectural villa nestled beneath mature Hout Bay mountain pines. Features a soaring double-volume curtain-wall lounge, fluted-oak designer kitchen, turquoise lap pool with timber deck, covered outdoor veranda, luxury forest-view spa bath, and a wide private driveway for seamless crew load-in.",
    heroImage: "/locations/houses/oliver-residence/01-hero-villa-pool-mountains.jpg",
    features: [
      "Double-Volume Glass",
      "Mountain Views",
      "Pool",
      "Wide Driveway / Parking",
      "Fluted Oak Kitchen",
      "Spa Bathroom",
      "Study / Prod Office",
    ],
    rooms: [
      "Double-volume glass curtain-wall lounge",
      "Fluted-oak minimalist kitchen & island",
      "Turquoise lap pool, sun deck & manicured lawn",
      "Covered outdoor dining veranda",
      "Primary suite & corner mountain-view reading nook",
      "Freestanding tub spa bathroom overlooking trees",
      "Olive-green study / production office",
      "Wide private driveway & double garage",
    ],
    specs: {
      bedrooms: "4+ Bedrooms + Corner Lounge Suite + Study",
      parking: "Generous private paved driveway & double garage (easy crew & tech van access)",
      access: "Level ground-floor indoor-outdoor flow from driveway straight to main living & pool deck",
      lighting: "Abundant natural daylight through 6m double-volume north/west glazing + pine canopy shade",
      crewSuitability: "Ideal for international lifestyle commercials, automotive driveway spots, luxury furniture & fashion stills",
      specialNotes: "Quiet, private Hout Bay hillside setting with clean modern architectural backdrops.",
    },
    photos: [
      { url: "/locations/houses/oliver-residence/01-hero-villa-pool-mountains.jpg", caption: "Hero elevation: Double-volume glass villa, lap pool & Hout Bay pines", type: "hero", category: "Exterior" },
      { url: "/locations/houses/oliver-residence/02-architectural-facade-driveway.jpg", caption: "Black-clad & stone facade with wide private crew driveway", type: "technical", category: "Technical" },
      { url: "/locations/houses/oliver-residence/03-stone-clad-entry-garage.jpg", caption: "Sandstone architectural entry & double garage load-in zone", type: "technical", category: "Technical" },
      { url: "/locations/houses/oliver-residence/04-double-volume-glass-lounge.jpg", caption: "Soaring double-volume glass lounge with mountain outlook", type: "hero", category: "Living areas" },
      { url: "/locations/houses/oliver-residence/05-open-plan-living-view.jpg", caption: "Open-plan living room with oak floors & seamless deck sliders", type: "hero", category: "Living areas" },
      { url: "/locations/houses/oliver-residence/06-oak-floor-gallery-lounge.jpg", caption: "Elevated loft view over double-volume glass lounge & lap pool", type: "hero", category: "Living areas" },
      { url: "/locations/houses/oliver-residence/07-fluted-oak-kitchen.jpg", caption: "Designer fluted-oak kitchen island & integrated cabinetry", type: "hero", category: "Kitchen" },
      { url: "/locations/houses/oliver-residence/08-lap-pool-timber-deck.jpg", caption: "Turquoise lap pool & wide timber entertainment deck", type: "hero", category: "Exterior" },
      { url: "/locations/houses/oliver-residence/09-pool-mountain-backdrop.jpg", caption: "Poolside lounger vista framed by Hout Bay peaks", type: "hero", category: "Exterior" },
      { url: "/locations/houses/oliver-residence/10-covered-veranda-dining.jpg", caption: "Covered outdoor dining veranda, built-in pizza oven & Hout Bay mountain vista", type: "hero", category: "Exterior" },
      { url: "/locations/houses/oliver-residence/11-luxury-spa-bathroom.jpg", caption: "Spa bathroom with terrazzo walk-in rain shower, freestanding tub & forest window", type: "hero", category: "Bathrooms" },
      { url: "/locations/houses/oliver-residence/12-primary-bedroom-suite.jpg", caption: "Panoramic primary bedroom suite & mountain-view seating corner", type: "hero", category: "Bedrooms" },
      { url: "/locations/houses/oliver-residence/13-panoramic-mountain-nook.jpg", caption: "Upper-level corner glass lounge overlooking Hout Bay valley", type: "hero", category: "Living areas" },
      { url: "/locations/houses/oliver-residence/14-olive-study-prod-office.jpg", caption: "Olive-green study — ideal as production office or character set", type: "technical", category: "Technical" },
    ],
  },
  {
    id: "beezy-residence",
    refCode: "SAL-BZY-03",
    name: "Beezy Residence",
    suburb: "Higgovale / Tamboerskloof",
    region: "City Bowl / Table Mountain",
    style: "Heritage Collector Manor",
    representation: "Private Residence Film & Stills Representation",
    scope: "Commercial Film & Photography Only",
    summary:
      "Iconic white colonial heritage collector manor tucked directly beneath Table Mountain and Lion's Head. Showcases dramatic jewel-toned interiors — crimson crystal-chandelier salon, cobalt formal dining room, saffron gallery lounge, emerald farmhouse kitchen, stained-glass landing, coffered-dome zebra bathroom, outdoor rooftop soaking tub, and a sweeping private motor court.",
    heroImage: "/locations/houses/beezy-residence/01-hero-manor-table-mountain.jpg",
    features: [
      "Mountain Views",
      "Fine Art Interiors",
      "Wide Driveway / Parking",
      "Rooftop / Terrace",
      "Heritage Architecture",
      "Garden & Lawns",
      "HMU / Green Room",
    ],
    rooms: [
      "Sweeping white heritage garden facade & lawn with Table Mountain backdrop",
      "Double-volume black-and-white tiled entrance foyer & grand staircase",
      "Crimson fine-art salon with crystal chandelier",
      "Cobalt-blue formal dining hall with antique armoires",
      "Saffron collector lounge & emerald open-plan refectory kitchen",
      "Arched stained-glass stairwell landing",
      "Moody slate primary suite & coffered-dome zebra bathroom",
      "Private rooftop terrace with outdoor copper soaking tub",
    ],
    specs: {
      bedrooms: "4+ Character Suites + Multiple Salon & Gallery Rooms",
      parking: "Long curved private driveway, wide tarred motor court & triple-bay garage for tech vans",
      access: "Direct level ground-floor garden & kitchen load-in from paved forecourt",
      lighting: "Crisp City Bowl daylight with dramatic Lion's Head & Table Mountain backdrop from balconies and lawns",
      crewSuitability: "Ideal for prestige drama, high-fashion editorial, luxury interiors, music videos & character commercials",
      specialNotes: "Rich collector artwork and sculptural antiques throughout; standard fine-art care protocol applies.",
    },
    photos: [
      { url: "/locations/houses/beezy-residence/01-hero-manor-table-mountain.jpg", caption: "Hero elevation: White colonial manor, manicured lawn & Table Mountain backdrop", type: "hero", category: "Exterior" },
      { url: "/locations/houses/beezy-residence/02-colonial-garden-elevation.jpg", caption: "Heritage portico, stone well & sunlit mountain garden", type: "hero", category: "Exterior" },
      { url: "/locations/houses/beezy-residence/03-grand-entrance-staircase.jpg", caption: "Double-volume black-and-white tiled entrance hall & sweeping staircase", type: "hero", category: "Living areas" },
      { url: "/locations/houses/beezy-residence/04-crimson-art-salon.jpg", caption: "Crimson collector salon with crystal chandelier & curated art walls", type: "hero", category: "Living areas" },
      { url: "/locations/houses/beezy-residence/05-cobalt-formal-dining.jpg", caption: "Cobalt-blue formal dining room with tall antique armoires", type: "hero", category: "Living areas" },
      { url: "/locations/houses/beezy-residence/06-saffron-gallery-lounge.jpg", caption: "Saffron art gallery lounge opening to garden terrace", type: "hero", category: "Living areas" },
      { url: "/locations/houses/beezy-residence/07-emerald-farmhouse-kitchen.jpg", caption: "Character emerald-green open kitchen & long timber refectory table", type: "hero", category: "Kitchen" },
      { url: "/locations/houses/beezy-residence/08-mountain-view-balcony.jpg", caption: "Upper wrought-iron balcony framing Table Mountain & palm canopy", type: "hero", category: "Exterior" },
      { url: "/locations/houses/beezy-residence/09-stained-glass-landing.jpg", caption: "Arched stained-glass windows overlooking grand gallery stairwell", type: "hero", category: "Living areas" },
      { url: "/locations/houses/beezy-residence/10-slate-primary-suite.jpg", caption: "Moody slate-blue primary suite with Persian rugs & art walls", type: "hero", category: "Bedrooms" },
      { url: "/locations/houses/beezy-residence/11-coffered-dome-bathroom.jpg", caption: "Sculptural freestanding tub bathroom with patterned dome ceiling", type: "hero", category: "Bathrooms" },
      { url: "/locations/houses/beezy-residence/12-outdoor-copper-tub-terrace.jpg", caption: "Private whitewashed terrace with outdoor soaking tub & mountain views", type: "hero", category: "Bathrooms" },
      { url: "/locations/houses/beezy-residence/13-tech-motor-court-driveway.jpg", caption: "Technical Scout: Curved private tree-lined driveway approach below Table Mountain", type: "technical", category: "Technical" },
      { url: "/locations/houses/beezy-residence/14-tech-forecourt-garages.jpg", caption: "Technical Scout: Wide paved motor court & triple-bay garage load-in zone", type: "technical", category: "Technical" },
    ],
  },
  {
    id: "high-end-villa",
    refCode: "SAL-HND-04",
    name: "High End Villa",
    suburb: "Plattekloof / Panorama",
    region: "Northern Suburbs / West Coast",
    style: "Resort Courtyard & Pond Estate",
    representation: "Private Residence Film & Stills Representation",
    scope: "Commercial Film & Photography Only",
    summary:
      "Expansive resort-style architectural residence built around a tranquil koi reflection pond and palm-lined travertine deck. Features a lush botanical pergola dining patio, cocktail bar lounge, formal dining hall, timber-ceiling projection media room, glass sunroom, entertainer's kitchen, dedicated guest suites for HMU/green room, and a massive paved unit parking court.",
    heroImage: "/locations/houses/high-end-villa/00-hero-palm-forecourt-villa.jpg",
    features: [
      "Koi Pond / Garden",
      "Wide Driveway / Parking",
      "Cinema Room",
      "HMU / Green Room",
      "Art Bar",
      "Rooftop / Terrace",
    ],
    rooms: [
      "Palm-framed architectural entrance facade & expansive paved motor court",
      "Central koi reflection pond & palm travertine courtyard deck",
      "Botanical greenery-draped pergola outdoor dining terrace",
      "Rose-toned cocktail bar conservatory & formal banquet dining hall",
      "Timber-ceiling media / cinema projection lounge & sunlit private sitting lounge",
      "Corner glass palm-view sunroom with hanging cane chair",
      "Large granite entertainer's kitchen & commercial espresso bar",
      "Multiple en-suite guest bedrooms with freestanding-tub bath ideal for HMU / green room",
    ],
    specs: {
      bedrooms: "Multiple En-Suite Guest Suites + Dedicated Bar & Media Wings",
      parking: "Expansive paved private forecourt easily accommodating multiple tech vehicles & crew vans",
      access: "Step-free wide courtyard and forecourt staging access for heavy lighting & grip gear",
      lighting: "Open Northern Suburbs sunshine across the central water courtyard with shaded botanical patio cover",
      crewSuitability: "Excellent for multi-scene drama series, lifestyle TVCs, hospitality stand-ins & medium-to-large crews",
      specialNotes: "Built-in basecamp-friendly parking and generous indoor holding spaces minimize external unit logistics.",
    },
    photos: [
      { url: "/locations/houses/high-end-villa/00-hero-palm-forecourt-villa.jpg", caption: "Hero elevation: Palm-framed architectural estate facade & expansive paved arrival court", type: "hero", category: "Exterior" },
      { url: "/locations/houses/high-end-villa/01-hero-courtyard-pond-villa.jpg", caption: "Resort-style white villa wrapping around central koi reflection pond", type: "hero", category: "Exterior" },
      { url: "/locations/houses/high-end-villa/02-palm-water-feature-deck.jpg", caption: "Wide travertine deck overlooking koi pond, palm trees & glass wing", type: "hero", category: "Exterior" },
      { url: "/locations/houses/high-end-villa/04-botanical-pergola-patio.jpg", caption: "Lush hanging-greenery pergola terrace with long timber dining tables", type: "hero", category: "Exterior" },
      { url: "/locations/houses/high-end-villa/05-covered-garden-veranda.jpg", caption: "Covered botanical courtyard veranda with textured greenery pillars", type: "hero", category: "Exterior" },
      { url: "/locations/houses/high-end-villa/18-architectural-entrance-foyer.jpg", caption: "Daylight architectural entrance foyer & gallery hallway", type: "hero", category: "Living areas" },
      { url: "/locations/houses/high-end-villa/11-formal-banquet-dining-hall.jpg", caption: "Grand formal banquet dining hall with stone fireplace & curtained window wall", type: "hero", category: "Living areas" },
      { url: "/locations/houses/high-end-villa/12-espresso-coffee-bar-dining.jpg", caption: "Commercial espresso & coffee bar counter overlooking formal dining room", type: "hero", category: "Kitchen" },
      { url: "/locations/houses/high-end-villa/07-executive-dining-bar.jpg", caption: "Formal dining room & integrated timber bar counter", type: "hero", category: "Living areas" },
      { url: "/locations/houses/high-end-villa/06-ambient-bar-lounge.jpg", caption: "Ambient cocktail bar & lounge conservatory", type: "hero", category: "Living areas" },
      { url: "/locations/houses/high-end-villa/13-curved-mahogany-cocktail-bar.jpg", caption: "Curved mahogany cocktail bar counter inside rose-walled conservatory", type: "hero", category: "Living areas" },
      { url: "/locations/houses/high-end-villa/08-media-lounge-suite.jpg", caption: "Timber-ceiling media & projection lounge with leather corner seating", type: "hero", category: "Living areas" },
      { url: "/locations/houses/high-end-villa/14-timber-ceiling-courtyard-lounge.jpg", caption: "Wide-angle timber-ceiling lounge opening through glass doors to courtyard", type: "hero", category: "Living areas" },
      { url: "/locations/houses/high-end-villa/15-sunlit-white-sitting-lounge.jpg", caption: "Sunlit private sitting lounge & ideal talent green room", type: "hero", category: "Living areas" },
      { url: "/locations/houses/high-end-villa/09-glass-sunroom-lounge.jpg", caption: "Corner glass sunroom with hanging cane chair overlooking palm courtyard", type: "hero", category: "Living areas" },
      { url: "/locations/houses/high-end-villa/10-entertainers-kitchen.jpg", caption: "Spacious dark-wood & granite entertainer's kitchen", type: "hero", category: "Kitchen" },
      { url: "/locations/houses/high-end-villa/03-guest-suite-bedroom.jpg", caption: "Clean contemporary guest suite ideal for bedroom scenes or HMU / green room", type: "hero", category: "Bedrooms" },
      { url: "/locations/houses/high-end-villa/16-corner-master-guest-suite.jpg", caption: "Bright corner master guest suite with dual curtained windows", type: "hero", category: "Bedrooms" },
      { url: "/locations/houses/high-end-villa/17-freestanding-tub-ensuite-bath.jpg", caption: "Modern en-suite bathroom featuring freestanding soaking tub", type: "hero", category: "Bathrooms" },
      { url: "/locations/houses/high-end-villa/19-tech-unit-parking-forecourt.jpg", caption: "Technical Scout: Expansive paved forecourt for unit trucks & crew vehicles", type: "technical", category: "Technical" },
    ],
  },
  {
    id: "hout-bay-view",
    refCode: "SAL-HBV-05",
    name: "Hout Bay View",
    suburb: "Hout Bay",
    region: "Hout Bay / Peninsula",
    style: "Contemporary White Hillside Villa",
    representation: "Private Residence Film & Stills Representation",
    scope: "Commercial Film & Photography Only",
    summary:
      "Elevated multi-level contemporary white architectural villa commanding sweeping panoramic vistas across Hout Bay beach, the Atlantic Ocean, and Sentinel Peak. Boasts wrap-around glass living and dining pavilions, a sleek matte-black open-plan kitchen, glass-roofed conservatory dining room, ocean-view dining terrace, swimming pool with terraced lawn, and wide cobbled driveway access.",
    heroImage: "/locations/houses/hout-bay-view/01-hero-panoramic-ocean-terrace.jpg",
    features: [
      "Ocean Views",
      "Mountain Views",
      "Pool",
      "Double-Volume Glass",
      "Wide Driveway / Parking",
      "Rooftop / Terrace",
      "HMU / Green Room",
    ],
    rooms: [
      "Elevated ocean-and-bay panoramic outdoor dining terrace",
      "Wrap-around glass living room & bay-view dining pavilion",
      "Sleek matte-black open-plan designer kitchen & oak island",
      "Corner floor-to-ceiling sliding glass valley-view lounge",
      "Glass-roofed botanical conservatory dining room",
      "Minimalist travertine & glass-balustrade entrance hall",
      "Ocean-view primary suites with private glass sun balconies",
      "Terraced swimming pool, manicured lawn & shaded cobbled parking court",
    ],
    specs: {
      bedrooms: "Multiple Ocean-View En-Suite Bedrooms + Separate Glass Pavilions",
      parking: "Wide gated cobbled driveway leading to a large shaded level parking court for tech vans",
      access: "Clean contemporary foyer and wide sliding terrace doors across living levels",
      lighting: "Expansive natural coastal daylight from wrap-around glass facades with dramatic late-afternoon bay light",
      crewSuitability: "Prime for international luxury commercials, automotive arrival shots, lifestyle stills & modern drama",
      specialNotes: "Uninterrupted 180-degree Hout Bay ocean and mountain backdrops visible from both interior and terrace angles.",
    },
    photos: [
      { url: "/locations/houses/hout-bay-view/01-hero-panoramic-ocean-terrace.jpg", caption: "Hero vista: Elevated dining terrace overlooking Hout Bay beach, ocean & Sentinel Peak", type: "hero", category: "Exterior" },
      { url: "/locations/houses/hout-bay-view/02-white-villa-pool-mountains.jpg", caption: "Contemporary white multi-level architecture with swimming pool & mountain peaks", type: "hero", category: "Exterior" },
      { url: "/locations/houses/hout-bay-view/03-poolside-lawn-elevation.jpg", caption: "Poolside lawn, landscaped terraces & wrap-around glass facade", type: "hero", category: "Exterior" },
      { url: "/locations/houses/hout-bay-view/04-panoramic-glass-lounge.jpg", caption: "Wrap-around panoramic glass living room with mountain & valley outlook", type: "hero", category: "Living areas" },
      { url: "/locations/houses/hout-bay-view/05-bay-view-dining-pavilion.jpg", caption: "Light-filled glass dining pavilion with uninterrupted bay panorama", type: "hero", category: "Living areas" },
      { url: "/locations/houses/hout-bay-view/06-matte-black-kitchen-lounge.jpg", caption: "Sleek matte-black designer kitchen, timber island & open living area", type: "hero", category: "Kitchen" },
      { url: "/locations/houses/hout-bay-view/07-corner-glass-living-vista.jpg", caption: "Corner floor-to-ceiling glass lounge opening onto Hout Bay valley views", type: "hero", category: "Living areas" },
      { url: "/locations/houses/hout-bay-view/08-glass-conservatory-dining.jpg", caption: "Sunlit glass-roofed conservatory dining room framed by hillside greenery", type: "hero", category: "Living areas" },
      { url: "/locations/houses/hout-bay-view/09-minimalist-foyer-staircase.jpg", caption: "Clean travertine & glass-balustrade minimalist entrance hall", type: "hero", category: "Living areas" },
      { url: "/locations/houses/hout-bay-view/10-ocean-view-master-suite.jpg", caption: "Primary bedroom suite with panoramic bay-view balcony doors", type: "hero", category: "Bedrooms" },
      { url: "/locations/houses/hout-bay-view/11-glass-balcony-bay-vista.jpg", caption: "Private upper glass sun deck overlooking swimming pool & ocean", type: "hero", category: "Exterior" },
      { url: "/locations/houses/hout-bay-view/12-designer-stone-bathroom.jpg", caption: "Contemporary stone-clad double-vanity luxury bathroom", type: "hero", category: "Bathrooms" },
      { url: "/locations/houses/hout-bay-view/13-tech-cobbled-driveway-entry.jpg", caption: "Technical Scout: Wide gated cobbled private driveway & street arrival", type: "technical", category: "Technical" },
      { url: "/locations/houses/hout-bay-view/14-tech-shaded-parking-court.jpg", caption: "Technical Scout: Large shaded cobbled forecourt ideal for tech vans & staging", type: "technical", category: "Technical" },
    ],
  },
  {
    id: "de-heim-residence",
    refCode: "SAL-DHM-06",
    name: "De Heim Residence",
    suburb: "Milnerton / Table View",
    region: "Northern Suburbs / West Coast",
    style: "Modern Coastal Courtyard Villa",
    representation: "Private Residence Film & Stills Representation",
    scope: "Commercial Film & Photography Only",
    summary:
      "Crisp white rectilinear contemporary coastal villa in the Milnerton / Table View beachfront belt featuring a showstopping rooftop terrace with iconic direct Table Mountain and Atlantic skyline views. Includes a sheltered turquoise L-shaped lap pool and palm garden, warm hardwood open-plan living room with bold terracotta accent wall, modern island kitchen, upper sun balcony, and twin double-garage access.",
    heroImage: "/locations/houses/de-heim-residence/01-hero-courtyard-pool-villa.jpg",
    features: [
      "Ocean Views",
      "Mountain Views",
      "Pool",
      "Rooftop / Terrace",
      "Wide Driveway / Parking",
      "Spa Bathroom",
    ],
    rooms: [
      "Sheltered modern white courtyard garden & turquoise L-shaped lap pool",
      "Elevated rooftop deck with direct Table Mountain & ocean skyline views",
      "Open-plan hardwood living room with bold terracotta feature wall & wide sliders",
      "Contemporary stainless-and-oak kitchen & dining space",
      "Upper-level timber balcony overlooking lap pool & palm trees",
      "Minimalist freestanding oval-tub bathroom",
      "Clean modern street elevation & wide twin double-garage load-in",
    ],
    specs: {
      bedrooms: "3+ Contemporary Bedrooms + Rooftop Entertaining Deck",
      parking: "Twin double garages + wide flat paved coastal street frontage for easy crew load-in",
      access: "Flat, level coastal access from street and double garage straight into main courtyard & living wing",
      lighting: "Clean West Coast daylight with direct afternoon sun across the sheltered pool lawn and Table Mountain rooftop skyline",
      crewSuitability: "Ideal for summer lifestyle commercials, swimwear/fashion stills, furniture shoots & modern residential drama",
      specialNotes: "Private high-walled pool courtyard offers wind-sheltered shooting even on breezy coastal days.",
    },
    photos: [
      { url: "/locations/houses/de-heim-residence/01-hero-courtyard-pool-villa.jpg", caption: "Hero elevation: Clean white rectilinear coastal villa, lush lawn & lap pool", type: "hero", category: "Exterior" },
      { url: "/locations/houses/de-heim-residence/02-rooftop-table-mountain-deck.jpg", caption: "Rooftop stone terrace with iconic direct Table Mountain & ocean skyline views", type: "hero", category: "Exterior" },
      { url: "/locations/houses/de-heim-residence/03-poolside-lounger-deck.jpg", caption: "Sheltered poolside lounger deck framed by modern white architecture", type: "hero", category: "Exterior" },
      { url: "/locations/houses/de-heim-residence/04-turquoise-lap-pool-palms.jpg", caption: "Turquoise lap pool, manicured lawn & tropical palm backdrop", type: "hero", category: "Exterior" },
      { url: "/locations/houses/de-heim-residence/05-modern-courtyard-balcony.jpg", caption: "Inner courtyard elevation showing cantilevered upper balcony & wide glass sliders", type: "hero", category: "Exterior" },
      { url: "/locations/houses/de-heim-residence/06-open-plan-timber-lounge.jpg", caption: "Wide hardwood-floor living room flowing seamlessly onto poolside deck", type: "hero", category: "Living areas" },
      { url: "/locations/houses/de-heim-residence/07-terracotta-living-garden.jpg", caption: "Vibrant terracotta feature-wall lounge opening to sunlit pool patio", type: "hero", category: "Living areas" },
      { url: "/locations/houses/de-heim-residence/08-modern-kitchen-dining.jpg", caption: "Contemporary oak-and-stainless island kitchen & warm dining zone", type: "hero", category: "Kitchen" },
      { url: "/locations/houses/de-heim-residence/09-upper-timber-balcony-pool.jpg", caption: "Sunny upper-level timber veranda looking down over lap pool & palms", type: "hero", category: "Exterior" },
      { url: "/locations/houses/de-heim-residence/10-freestanding-tub-bathroom.jpg", caption: "Minimalist spa bathroom with freestanding oval tub & clerestory light", type: "hero", category: "Bathrooms" },
      { url: "/locations/houses/de-heim-residence/11-tech-modern-street-facade.jpg", caption: "Technical Scout: Clean contemporary street facade & flat coastal frontage", type: "technical", category: "Technical" },
      { url: "/locations/houses/de-heim-residence/12-tech-double-garage-access.jpg", caption: "Technical Scout: Spacious double garage for direct equipment staging & load-in", type: "technical", category: "Technical" },
    ],
  },
  {
    id: "the-cube",
    refCode: "SAL-CUB-07",
    name: "The Cube",
    suburb: "Hout Bay",
    region: "Hout Bay / Peninsula",
    style: "Modernist White Architectural Villa",
    representation: "Private Residence Film & Stills Representation",
    scope: "Commercial Film & Photography Only",
    summary:
      "Striking minimalist white geometric villa set within a lush palm-fringed Hout Bay estate. Features bold rectilinear modernist architecture, a glowing turquoise swimming pool with slatted timber dining pergola, an elevated green-lawn roof terrace framing dramatic mountain peaks, circular glass dining room, minimalist sage kitchen, architectural concrete bathrooms, and a sweeping cobbled arrival driveway.",
    heroImage: "/locations/houses/the-cube/01-hero-white-cube-pool.jpg",
    features: [
      "Mountain Views",
      "Pool",
      "Double-Volume Glass",
      "Rooftop / Terrace",
      "Wide Driveway / Parking",
      "HMU / Green Room",
    ],
    rooms: [
      "Modernist white rectilinear architectural facade & palm-lined garden",
      "Turquoise swimming pool, sun loungers & slatted timber pergola dining deck",
      "Elevated landscaped green-lawn roof terrace with mountain panorama",
      "Circular glass-walled dining room opening to pool terrace",
      "Minimalist sage-and-white designer kitchen & courtyard glazing",
      "Light-filled open-plan lounge with floor-to-ceiling sheer drapes",
      "Mountain-view primary & guest suites + architectural concrete walk-in shower bath",
      "Wide gated cobbled driveway & shaded arrival forecourt",
    ],
    specs: {
      bedrooms: "4+ Minimalist En-Suite Bedrooms + Upper Green Roof Courtyard",
      parking: "Wide private gated cobbled driveway & spacious arrival forecourt for crew vans and tech vehicles",
      access: "Easy ground-level indoor-outdoor flow from cobbled arrival straight into pool deck and living wings",
      lighting: "Clean wrap-around Hout Bay valley daylight with bright white architectural bounce surfaces",
      crewSuitability: "Ideal for international automotive, fashion stills, minimalist luxury TVCs & contemporary drama",
      specialNotes: "Expansive clean white modernist elevations and elevated green roof terrace offer multiple distinct hero looks on one estate.",
    },
    photos: [
      { url: "/locations/houses/the-cube/01-hero-white-cube-pool.jpg", caption: "Hero elevation: Minimalist white Cube villa, turquoise pool & palm garden", type: "hero", category: "Exterior" },
      { url: "/locations/houses/the-cube/02-pergola-poolside-dining.jpg", caption: "Slatted timber pergola outdoor dining terrace overlooking swimming pool", type: "hero", category: "Exterior" },
      { url: "/locations/houses/the-cube/03-modernist-white-facade.jpg", caption: "Sculptural rectilinear white facade & cantilevered balcony framed by palms", type: "hero", category: "Exterior" },
      { url: "/locations/houses/the-cube/04-green-roof-mountain-terrace.jpg", caption: "Elevated green-lawn roof terrace with skylights & sweeping Hout Bay mountain peaks", type: "hero", category: "Exterior" },
      { url: "/locations/houses/the-cube/05-upper-courtyard-mountain-view.jpg", caption: "Minimalist upper white architectural courtyard & mountain backdrop", type: "hero", category: "Exterior" },
      { url: "/locations/houses/the-cube/06-pool-palms-mountain-vista.jpg", caption: "Poolside sun deck framed by mature palms & mountain silhouette", type: "hero", category: "Exterior" },
      { url: "/locations/houses/the-cube/07-circular-glass-dining-room.jpg", caption: "Curved glass-walled dining room with sculptural chandelier & garden outlook", type: "hero", category: "Living areas" },
      { url: "/locations/houses/the-cube/08-minimalist-sage-kitchen.jpg", caption: "Contemporary sage-accent kitchen opening directly to glass courtyard", type: "hero", category: "Kitchen" },
      { url: "/locations/houses/the-cube/09-open-plan-lounge-sheers.jpg", caption: "Bright open-plan living wing with soft floor-to-ceiling sheer drapes", type: "hero", category: "Living areas" },
      { url: "/locations/houses/the-cube/10-mountain-view-primary-suite.jpg", caption: "Upper primary bedroom suite with corner mountain-view glazing & balcony", type: "hero", category: "Bedrooms" },
      { url: "/locations/houses/the-cube/11-contemporary-guest-suite.jpg", caption: "Serene contemporary guest suite ideal for bedroom scenes or HMU", type: "hero", category: "Bedrooms" },
      { url: "/locations/houses/the-cube/12-architectural-concrete-bath.jpg", caption: "Architectural stone-and-glass walk-in shower luxury bathroom", type: "hero", category: "Bathrooms" },
      { url: "/locations/houses/the-cube/13-tech-sweeping-driveway-arrival.jpg", caption: "Technical Scout: Wide cobbled private driveway & sweeping estate arrival", type: "technical", category: "Technical" },
      { url: "/locations/houses/the-cube/14-tech-gated-entry-unit-access.jpg", caption: "Technical Scout: Wide gated street entrance for smooth tech van & crew load-in", type: "technical", category: "Technical" },
    ],
  },
  {
    id: "amara-moon",
    refCode: "SAL-AMR-08",
    name: "Amara Moon",
    suburb: "Hout Bay Forest",
    region: "Hout Bay / Peninsula",
    style: "Architectural Forest Stilt Retreat",
    representation: "Non-Exclusive Film & Stills Representation",
    scope: "Commercial Film & Photography Only",
    summary:
      "Architectural timber and glass stilt retreat situated in the lush canopy of Hout Bay forest. Features an elevated dark-cladding main residence and standalone pine-canopy A-frame glass cabin, sunlit timber lap-pool deck, shaded pergola firepit lounge, double-volume glass-gable loft living room, soaring hardwood studio pavilion, tranquil forest pond walkway, and gated stone driveway with timber staging barn.",
    heroImage: "/locations/houses/amara-moon/01-hero-forest-stilt-retreat.jpg",
    features: [
      "Forest / Nature Retreat",
      "Pool",
      "Double-Volume Glass",
      "Koi Pond / Garden",
      "Wide Driveway / Parking",
      "HMU / Green Room",
    ],
    rooms: [
      "Architectural dark-timber & glass main stilt residence in Hout Bay forest canopy",
      "Standalone timber & glass A-frame cabin nestled beneath tall pines",
      "Sunlit timber lap-pool deck & shaded firepit pergola lounge",
      "Double-volume glass-gable living room looking directly into forest foliage",
      "Soaring timber-clad A-frame studio pavilion with loft mezzanine",
      "Romantic pitched-roof A-frame skylight master suites & treetop balcony",
      "Timber-decked forest pond & stone garden walkway",
      "Stone-pillared gated forest driveway & timber double-door staging barn",
    ],
    specs: {
      bedrooms: "Main Stilt Loft Residence + Standalone Forest A-Frame Cabin",
      parking: "Stone-pillared gated driveway leading to level gravel forecourt & timber double-door gear barn",
      access: "Direct gravel drive access to pool deck, timber barn staging, and main cabin stairs",
      lighting: "Dappled Hout Bay forest canopy daylight paired with open sunlit clearings across the timber pool deck",
      crewSuitability: "Ideal for wellness/eco-luxury commercials, music videos, romantic retreats, architectural editorial & nature dramas",
      specialNotes: "Multiple standalone timber-and-glass structures set privately within mature Hout Bay forest canopy; signed non-exclusive representation on file.",
    },
    photos: [
      { url: "/locations/houses/amara-moon/01-hero-forest-stilt-retreat.jpg", caption: "Hero elevation: Architectural timber & glass stilt retreat in the Hout Bay forest canopy", type: "hero", category: "Exterior" },
      { url: "/locations/houses/amara-moon/02-aframe-cabin-pine-canopy.jpg", caption: "Standalone timber-and-glass A-frame cabin nestled among tall Hout Bay pines", type: "hero", category: "Exterior" },
      { url: "/locations/houses/amara-moon/03-forest-lap-pool-deck.jpg", caption: "Sunlit timber lap-pool deck surrounded by mature forest trees", type: "hero", category: "Exterior" },
      { url: "/locations/houses/amara-moon/04-timber-pergola-firepit-deck.jpg", caption: "Shaded timber pergola lounge & outdoor firepit terrace beside the pool", type: "hero", category: "Exterior" },
      { url: "/locations/houses/amara-moon/05-sun-loungers-pool-canopy.jpg", caption: "Wide poolside timber sun deck framed by lush forest foliage", type: "hero", category: "Exterior" },
      { url: "/locations/houses/amara-moon/06-double-volume-timber-studio.jpg", caption: "Soaring double-volume A-frame timber studio pavilion with loft mezzanine", type: "hero", category: "Living areas" },
      { url: "/locations/houses/amara-moon/07-glass-gable-forest-lounge.jpg", caption: "Double-height glass-gable living room framing the Hout Bay forest canopy", type: "hero", category: "Living areas" },
      { url: "/locations/houses/amara-moon/08-loft-living-open-kitchen.jpg", caption: "Bright vaulted open-plan lounge, wood stove & glass-balustrade mezzanine", type: "hero", category: "Kitchen" },
      { url: "/locations/houses/amara-moon/09-mezzanine-living-dining.jpg", caption: "Airy vaulted loft living and kitchen interior with warm hardwood floors", type: "hero", category: "Living areas" },
      { url: "/locations/houses/amara-moon/10-aframe-skylight-master-suite.jpg", caption: "Pitched-roof A-frame master suite with skylights & warm timber flooring", type: "hero", category: "Bedrooms" },
      { url: "/locations/houses/amara-moon/11-loft-bedroom-forest-balcony.jpg", caption: "Upper loft bedroom suite opening onto private forest-canopy Juliet balcony", type: "hero", category: "Bedrooms" },
      { url: "/locations/houses/amara-moon/12-forest-koi-pond-walkway.jpg", caption: "Tranquil timber-decked forest pond & stone garden walkway", type: "hero", category: "Exterior" },
      { url: "/locations/houses/amara-moon/13-tech-stone-pillar-gate-entry.jpg", caption: "Technical Scout: Stone-pillared gated forest entrance & driveway approach", type: "technical", category: "Technical" },
      { url: "/locations/houses/amara-moon/14-tech-timber-barn-staging-court.jpg", caption: "Technical Scout: Level gravel forecourt & timber barn for crew parking / gear staging", type: "technical", category: "Technical" },
    ],
  },
  {
    id: "die-es",
    refCode: "SAL-DES-09",
    name: "Die Es",
    suburb: "Camps Bay",
    region: "Clifton / Atlantic Seaboard",
    style: "Iconic Mid-Century Modernist Landmark",
    representation: "Private Residence Film & Stills Representation",
    scope: "Commercial Film & Photography Only",
    summary:
      "Internationally celebrated mid-century modernist architectural residence perched on the Camps Bay slopes overlooking the Atlantic Ocean. Renowned for its sweeping catenary vaulted pine-timber ceilings, raw board-formed concrete living hall with cable-suspended floating timber staircase, sculptural fireplace hearth, rounded porthole doorways, sky-blue vertical brise-soleil gallery, oculus skylight tunnel corridor, and signature white perforated courtyard wall.",
    heroImage: "/locations/houses/die-es/01-hero-ocean-living-floating-stair.jpg",
    features: [
      "Ocean Views",
      "Fine Art Interiors",
      "Double-Volume Glass",
      "Rooftop / Terrace",
      "Mid-Century Modernist",
      "Floating Staircase",
    ],
    rooms: [
      "Board-formed concrete living hall with cable-suspended floating timber staircase",
      "Sculptural hearth fireplace lounge & built-in library wall overlooking Camps Bay",
      "Sunlit dining hall with grand piano opening onto perforated masonry courtyard",
      "Authentic mid-century timber, white plaster & cobalt-accented kitchen",
      "Catenary vaulted pine-timber library bedroom suite",
      "Arched ocean-view study & bathroom with rounded porthole doorways",
      "Sky-blue vertical timber brise-soleil gallery overlooking Atlantic horizon",
      "Sculptural white organic corridor illuminated by circular rooftop oculus skylight",
    ],
    specs: {
      bedrooms: "3+ Sculptural Architectural Suites + Vaulted Library & Sun Gallery",
      parking: "Upper Camps Bay hillside street & carport drop-off (small/medium tech vans & shuttle workflow recommended)",
      access: "Terraced natural stone garden pathway leading to organic sculptural entrance tunnel",
      lighting: "West-facing Atlantic afternoon & golden-hour light streaming through arched ocean glazing, louvers & roof oculus",
      crewSuitability: "World-class editorial setting for luxury fashion campaigns (fragrance/couture), architectural film, prestige TVCs & music videos",
      specialNotes: "Celebrated South African modernist heritage landmark; strict architectural & fine-art protection protocol applies.",
    },
    photos: [
      { url: "/locations/houses/die-es/01-hero-ocean-living-floating-stair.jpg", caption: "Hero interior: Ocean-view concrete living hall & cable-suspended floating timber staircase", type: "hero", category: "Living areas" },
      { url: "/locations/houses/die-es/02-floating-staircase-hearth.jpg", caption: "Sculptural suspended floating staircase & cavernous whitewashed hearth", type: "hero", category: "Living areas" },
      { url: "/locations/houses/die-es/03-panoramic-ocean-lounge.jpg", caption: "Panoramic Camps Bay living hall with terracotta tiles & Atlantic vista", type: "hero", category: "Living areas" },
      { url: "/locations/houses/die-es/04-fireplace-library-sunken-lounge.jpg", caption: "Built-in wrap-around fireplace lounge, library shelves & glass orb pendant", type: "hero", category: "Living areas" },
      { url: "/locations/houses/die-es/05-courtyard-dining-piano-hall.jpg", caption: "Sunlit dining hall with grand piano opening onto signature perforated courtyard", type: "hero", category: "Living areas" },
      { url: "/locations/houses/die-es/06-modernist-character-kitchen.jpg", caption: "Mid-century modernist character kitchen with cobalt tile & warm timber joinery", type: "hero", category: "Kitchen" },
      { url: "/locations/houses/die-es/07-vaulted-timber-library-suite.jpg", caption: "Iconic catenary vaulted pine-timber ceiling & floor-to-ceiling library bedroom", type: "hero", category: "Bedrooms" },
      { url: "/locations/houses/die-es/08-arched-window-ocean-study.jpg", caption: "Arched timber-vaulted ocean study with rounded porthole doorway", type: "hero", category: "Living areas" },
      { url: "/locations/houses/die-es/09-blue-louvre-sun-gallery.jpg", caption: "Curved timber-vaulted gallery lined with sky-blue vertical brise-soleil louvers", type: "hero", category: "Living areas" },
      { url: "/locations/houses/die-es/10-sculptural-oculus-entry-corridor.jpg", caption: "Organic sculptural white plaster tunnel corridor beneath circular oculus skylight", type: "hero", category: "Living areas" },
      { url: "/locations/houses/die-es/11-vaulted-ocean-view-bath.jpg", caption: "Arched mid-century ocean-view bathroom & louvered study landing", type: "hero", category: "Bathrooms" },
      { url: "/locations/houses/die-es/12-perforated-wall-courtyard.jpg", caption: "Private sunlit dining patio framed by signature perforated white screen wall", type: "hero", category: "Exterior" },
      { url: "/locations/houses/die-es/13-tech-sculptural-exterior-facade.jpg", caption: "Technical Scout: Sculptural wave roofline, chimney & cantilevered ocean turret", type: "technical", category: "Technical" },
      { url: "/locations/houses/die-es/14-tech-stone-entry-driveway-access.jpg", caption: "Technical Scout: Stone-walled terraced arrival path & upper hillside carport", type: "technical", category: "Technical" },
    ],
  },
  {
    id: "ermitage-franschhoek",
    refCode: "SAL-ERM-10",
    name: "Ermitage Lakeview Villa",
    suburb: "L'Ermitage Estate, Franschhoek",
    region: "Cape Winelands / Franschhoek",
    style: "Private Gated Winelands Estate Villa",
    representation: "Private Residence Film & Stills Representation",
    scope: "Commercial Film & Photography Allowed",
    summary:
      "French-Provence inspired lakeview villa located inside the private gated L'Ermitage Chateau & Villas estate in Franschhoek (Cape Winelands). Opens directly onto a wrought-iron balcony framing tranquil lake reflections and dramatic Franschhoek mountain peaks, paired with sunlit terracotta open-plan living, a cast-iron wood fireplace, circular navy-velvet dining room, patterned-tile character kitchen, King extra-length suite with freestanding corner spa bathtub, and access to the estate's stone-fountain courtyard pool.",
    heroImage: "/locations/houses/ermitage-franschhoek/01-hero-lakeview-balcony.jpg",
    features: [
      "Private Gated Estate",
      "Mountain Views",
      "Pool",
      "Rooftop / Terrace",
      "Koi Pond / Garden",
      "Spa Bathroom",
      "Fireplace",
      "Lakefront Views",
      "Winelands Estate",
    ],
    rooms: [
      "Wrought-iron lakeview balcony bar framing tranquil lake & Franschhoek peaks",
      "French-inspired Ermitage estate courtyard pool with tiered stone fountain",
      "Open-plan terracotta-floor living lounge with cast-iron wood fireplace",
      "Circular glass dining room with navy velvet chairs & crystal chandelier",
      "Terracotta-floor character kitchen with patterned splashback & gas range",
      "Lakeview King extra-length master suite with French doors & floor mirror",
      "In-suite freestanding corner spa bathtub beside terrace doors",
      "Private cobbled estate arrival court, garage parking & lavender-lined lane",
    ],
    specs: {
      bedrooms: "1 King Extra-Length Suite + 1.5 Baths + Sunroom & Workspace",
      parking: "Free private on-premises parking garage + Ermitage estate guest bays",
      access: "Private gated L'Ermitage estate security entry & keypad self-check-in; level cobbled courtyard & pool access",
      lighting: "Bright natural Franschhoek Valley daylight streaming through full-length lakeview doors & sunroom glazing",
      crewSuitability: "Ideal for luxury travel/wine commercials, intimate fashion stills, romantic lifestyle shoots & boutique small crews",
      specialNotes: "Located inside the private gated L'Ermitage estate in Franschhoek (Cape Winelands). Commercial photography & commercial filming explicitly permitted; estate quiet hours (23:00–07:00) and prior written booking approval apply.",
    },
    photos: [
      { url: "/locations/houses/ermitage-franschhoek/01-hero-lakeview-balcony.jpg", caption: "Hero vista: Wrought-iron balcony bar overlooking tranquil lake & Franschhoek mountain peaks", type: "hero", category: "Exterior" },
      { url: "/locations/houses/ermitage-franschhoek/02-estate-fountain-pool.jpg", caption: "French-inspired Ermitage estate courtyard pool with tiered stone fountain & mountain backdrop", type: "hero", category: "Exterior" },
      { url: "/locations/houses/ermitage-franschhoek/03-poolside-lounger-terrace.jpg", caption: "Sunlit poolside lounger deck & umbrellas beneath Franschhoek peaks", type: "hero", category: "Exterior" },
      { url: "/locations/houses/ermitage-franschhoek/04-panoramic-balcony-doors.jpg", caption: "Symmetrical open French doors framing lake reflections & valley vineyards", type: "hero", category: "Exterior" },
      { url: "/locations/houses/ermitage-franschhoek/05-upper-bistro-balcony.jpg", caption: "Private upper wrought-iron bistro balcony with lake & mountain panorama", type: "hero", category: "Exterior" },
      { url: "/locations/houses/ermitage-franschhoek/06-lakeview-fireplace-lounge.jpg", caption: "Open-plan terracotta lounge with cast-iron wood fireplace opening to lakeview balcony", type: "hero", category: "Living areas" },
      { url: "/locations/houses/ermitage-franschhoek/07-sunlit-living-sofa-balcony.jpg", caption: "Bright coastal-toned living hall with sectional sofa & full-width balcony glazing", type: "hero", category: "Living areas" },
      { url: "/locations/houses/ermitage-franschhoek/08-living-bar-table-vista.jpg", caption: "Indoor-outdoor lakeview bar table & lounge framing mountain silhouettes", type: "hero", category: "Living areas" },
      { url: "/locations/houses/ermitage-franschhoek/09-blue-velvet-dining-room.jpg", caption: "Circular glass dining room with navy velvet armchairs & crystal chandelier", type: "hero", category: "Living areas" },
      { url: "/locations/houses/ermitage-franschhoek/10-dining-hall-bistro-overview.jpg", caption: "Open-plan dining & wrought-iron bistro nook with tiled French entrance", type: "hero", category: "Living areas" },
      { url: "/locations/houses/ermitage-franschhoek/11-terracotta-tiled-kitchen.jpg", caption: "Terracotta-floor character kitchen with patterned splashback, gas range & open dining flow", type: "hero", category: "Kitchen" },
      { url: "/locations/houses/ermitage-franschhoek/12-bistro-nook-kitchen-view.jpg", caption: "Wrought-iron coffee & workspace nook looking through to open kitchen", type: "hero", category: "Living areas" },
      { url: "/locations/houses/ermitage-franschhoek/13-lakeview-king-master-suite.jpg", caption: "Lake-and-mountain-view King master suite with French doors, floor mirror & velvet sofa", type: "hero", category: "Bedrooms" },
      { url: "/locations/houses/ermitage-franschhoek/14-king-suite-bedroom-angle.jpg", caption: "Serene tufted King extra-length bed suite with sheer drapes & woven rug", type: "hero", category: "Bedrooms" },
      { url: "/locations/houses/ermitage-franschhoek/15-in-suite-corner-spa-bath.jpg", caption: "In-suite freestanding corner spa bathtub positioned beside lakeview terrace doors", type: "hero", category: "Bathrooms" },
      { url: "/locations/houses/ermitage-franschhoek/16-double-vanity-marble-bath.jpg", caption: "Full marble double-vanity bathroom with glass walk-in shower & terracotta tiles", type: "hero", category: "Bathrooms" },
      { url: "/locations/houses/ermitage-franschhoek/17-cobalt-guest-powder-room.jpg", caption: "Bold cobalt-blue guest powder room with patterned geometric splashback", type: "hero", category: "Bathrooms" },
      { url: "/locations/houses/ermitage-franschhoek/20-unit12-vine-draped-facade.jpg", caption: "Vine-draped gabled Villa 12 entrance, terracotta steps & pergola carport", type: "technical", category: "Exterior" },
      { url: "/locations/houses/ermitage-franschhoek/18-tech-estate-fountain-arrival.jpg", caption: "Technical Scout: Ermitage estate cobbled arrival court, fountain & white gabled villa facade", type: "technical", category: "Technical" },
      { url: "/locations/houses/ermitage-franschhoek/21-estate-cobbled-mountain-lane.jpg", caption: "Cobbled Ermitage estate street lined with wildflower beds, lavender & Franschhoek peaks", type: "technical", category: "Exterior" },
      { url: "/locations/houses/ermitage-franschhoek/23-tech-estate-street-approach.jpg", caption: "Technical Scout: Wide cobbled estate lane & villa frontage for smooth vehicle staging", type: "technical", category: "Technical" },
    ],
  },
  {
    id: "11-oriole",
    refCode: "SAL-ORI-11",
    name: "11 Oriole Lake Michelle",
    suburb: "Lake Michelle Eco-Estate, Noordhoek",
    region: "Hout Bay / Peninsula",
    style: "Private Gated Coastal Eco-Estate Villa",
    representation: "Private Residence Film & Stills Representation",
    scope: "Commercial Film & Photography Only",
    summary:
      "Light-filled contemporary coastal lakefront villa located inside the private gated Lake Michelle Eco-Estate in Noordhoek (Southern Peninsula, Cape Town). Combines crisp whitewashed vaulted timber-beam interiors, an expansive turquoise swimming pool and manicured lakeside lawn, open-plan teal lounge and kitchen island, grand piano overlooking the pool, sculptural freestanding bath, loft suite with panoramic mountain-and-lake windows, and private driveway and garage load-in.",
    heroImage: "/locations/houses/11-oriole/06.jpg",
    features: [
      "Private Gated Estate",
      "Mountain Views",
      "Pool",
      "Double-Volume Glass",
      "Rooftop / Terrace",
      "Wide Driveway / Parking",
      "Spa Bathroom",
      "Lakefront Views",
      "Grand Piano",
    ],
    rooms: [
      "Expansive turquoise swimming pool, sun terrace & lakeside manicured lawn",
      "Whitewashed vaulted-beam teal lounge & open-plan dining hall",
      "Contemporary kitchen with island, pendant lighting & timber joinery",
      "Sunlit living wing with curved sofa & grand piano overlooking the pool",
      "Upper loft master bedroom with panoramic windows, terrace & vanity",
      "Sculptural freestanding-tub bathroom & character ladder bath",
      "Covered garden veranda & leafy lakefront grounds",
      "Private paved driveway & double garage inside gated estate",
    ],
    specs: {
      bedrooms: "4+ Light-Filled Suites Including Loft Suite & Garden Bedrooms",
      parking: "Private paved driveway & double garage inside the secure gated Lake Michelle Eco-Estate",
      access: "Level ground-floor indoor-outdoor flow from driveway straight to pool terrace & main living hall",
      lighting: "Crisp, luminous all-day Noordhoek coastal daylight bouncing off white vaulted ceilings & poolside glazing",
      crewSuitability: "Ideal for international lifestyle commercials, interior/homeware stills, automotive driveway spots & prestige editorial",
      specialNotes: "Located inside the private gated Lake Michelle Eco-Estate in Noordhoek (Southern Peninsula). Prior written owner approval & estate security access registration apply.",
    },
    photos: [
      { url: "/locations/houses/11-oriole/06.jpg", caption: "House and swimming pool", type: "hero", category: "Exterior" },
      { url: "/locations/houses/11-oriole/19.jpg", caption: "Teal lounge and dining area", type: "hero", category: "Living areas" },
      { url: "/locations/houses/11-oriole/21.jpg", caption: "Dining area and kitchen", type: "hero", category: "Kitchen" },
      { url: "/locations/houses/11-oriole/16.jpg", caption: "Entrance hall", type: "hero", category: "Living areas" },
      { url: "/locations/houses/11-oriole/01.jpg", caption: "Front lawn", type: "hero", category: "Exterior" },
      { url: "/locations/houses/11-oriole/17.jpg", caption: "Freestanding bath", type: "hero", category: "Bathrooms" },
      { url: "/locations/houses/11-oriole/13.jpg", caption: "Sunlit lounge", type: "hero", category: "Living areas" },
      { url: "/locations/houses/11-oriole/29.jpg", caption: "Kitchen with pendant light", type: "hero", category: "Kitchen" },
      { url: "/locations/houses/11-oriole/26.jpg", caption: "Loft windows", type: "hero", category: "Bedrooms" },
      { url: "/locations/houses/11-oriole/05.jpg", caption: "Poolside lawn", type: "hero", category: "Exterior" },
      { url: "/locations/houses/11-oriole/15.jpg", caption: "Bedroom with portrait", type: "hero", category: "Bedrooms" },
      { url: "/locations/houses/11-oriole/20.jpg", caption: "Loft vanity", type: "hero", category: "Bathrooms" },
      { url: "/locations/houses/11-oriole/27.jpg", caption: "Piano overlooking the pool", type: "hero", category: "Living areas" },
      { url: "/locations/houses/11-oriole/22.jpg", caption: "Kitchen island", type: "hero", category: "Kitchen" },
      { url: "/locations/houses/11-oriole/03.jpg", caption: "Garden gate", type: "hero", category: "Exterior" },
      { url: "/locations/houses/11-oriole/24.jpg", caption: "Curved sofa", type: "hero", category: "Living areas" },
      { url: "/locations/houses/11-oriole/25.jpg", caption: "Garden bedroom", type: "hero", category: "Bedrooms" },
      { url: "/locations/houses/11-oriole/09.jpg", caption: "Covered terrace", type: "hero", category: "Exterior" },
      { url: "/locations/houses/11-oriole/12.jpg", caption: "Lounge and media wall", type: "hero", category: "Living areas" },
      { url: "/locations/houses/11-oriole/28.jpg", caption: "Kitchen cabinetry", type: "hero", category: "Kitchen" },
      { url: "/locations/houses/11-oriole/04.jpg", caption: "Rear facade", type: "hero", category: "Exterior" },
      { url: "/locations/houses/11-oriole/11.jpg", caption: "Teal bedroom", type: "hero", category: "Bedrooms" },
      { url: "/locations/houses/11-oriole/14.jpg", caption: "Bathroom with ladder", type: "hero", category: "Bathrooms" },
      { url: "/locations/houses/11-oriole/18.jpg", caption: "Lounge facing the garden", type: "hero", category: "Living areas" },
      { url: "/locations/houses/11-oriole/08.jpg", caption: "View from the garden", type: "hero", category: "Exterior" },
      { url: "/locations/houses/11-oriole/23.jpg", caption: "Loft bedroom", type: "hero", category: "Bedrooms" },
      { url: "/locations/houses/11-oriole/02.jpg", caption: "Front gable", type: "hero", category: "Exterior" },
      { url: "/locations/houses/11-oriole/30.jpg", caption: "Bedroom with terrace", type: "hero", category: "Bedrooms" },
      { url: "/locations/houses/11-oriole/07.jpg", caption: "Terrace and lawn", type: "hero", category: "Exterior" },
      { url: "/locations/houses/11-oriole/10.jpg", caption: "Garden trees", type: "hero", category: "Exterior" },
      { url: "/locations/houses/11-oriole/00.jpg", caption: "Driveway and garage", type: "technical", category: "Technical" },
    ],
  },
  {
    id: "west-lodge",
    refCode: "SAL-WST-12",
    name: "West Lodge",
    suburb: "Scarborough",
    region: "Hout Bay / Peninsula",
    style: "Coastal Hillside Glass & Timber Retreat",
    representation: "Private Residence Film & Stills Representation",
    scope: "Commercial Film & Photography Only",
    summary:
      "Elevated coastal hillside retreat perched at 108 Hilltop Street above Scarborough village (12 km from Cape Point Nature Reserve). Features sweeping 180-degree Atlantic Ocean and mountain views, a glass-front open-plan stone-and-timber living hall, carved natural rock-face interiors, the signature oversized round porthole window in the Dock Room, a sunken sunset deck, coastal firepit, covered outdoor bar, 5 en-suite bedrooms including the private two-storey Heavenly House chalet, and authentic Southern Peninsula coastal backdrops.",
    heroImage: "/locations/houses/west-lodge/01-hero-terrace-scarborough-ocean.jpg",
    features: [
      "Ocean Views",
      "Mountain Views",
      "Double-Volume Glass",
      "Rooftop / Terrace",
      "Forest / Nature Retreat",
      "Fine Art Interiors",
      "Firepit & Outdoor Bar",
    ],
    rooms: [
      "Sunken ocean-view deck & coastal firepit overlooking Scarborough village",
      "Glass-front open-plan stone-and-timber main lounge & dining hall",
      "Open-plan slate & timber kitchens (main house & Heavenly House chalet)",
      "Dock Room suite with oversized round ocean window, fireplace & private courtyard",
      "Covered outdoor bar lounge & stone-stepped botanical courtyard",
      "Upstairs library/workspace & TV lounge backed by illuminated carved rock face",
      "5 en-suite ocean- & garden-view bedrooms including elevated two-storey Heavenly House chalet",
      "Sculptural carved rock-face & timber walk-in en-suite bathrooms",
    ],
    specs: {
      bedrooms: "5 En-Suite Bedrooms (Dock, Deck, Portside, Starboard & Heavenly House 2-Storey Chalet)",
      parking: "On-property parking limited to a maximum of 3 vehicles total; larger unit trucks must stage off-site with shuttle transfers",
      access: "Hillside stairs-only access from entry up to main lodge & Heavenly House (no lift or step-free entry; plan compact grip/lighting load-in)",
      lighting: "Expansive 180° west-facing Atlantic Ocean & mountain daylight with dramatic golden-hour sunsets across the sunken deck",
      crewSuitability: "Best suited to boutique fashion stills, architectural/editorial shoots, luxury lifestyle TVCs & small-to-medium crews (10–25 pax)",
      specialNotes: "Situated at 108 Hilltop Street, Scarborough (12 km from Cape Point Nature Reserve). Prior written owner approval required; ideal for 'Shoot & Stay' retreats (sleeps up to 10, ages 12+).",
    },
    photos: [
      { url: "/locations/houses/west-lodge/01-hero-terrace-scarborough-ocean.jpg", caption: "Hero elevation: Sunken terrace & stone walls overlooking Scarborough & Atlantic Ocean", type: "hero", category: "Exterior" },
      { url: "/locations/houses/west-lodge/02-main-stone-timber-lounge.jpg", caption: "Main open-plan stone & timber lounge with leather seating, wood stove & staircase", type: "hero", category: "Living areas" },
      { url: "/locations/houses/west-lodge/03-open-plan-dining-kitchen.jpg", caption: "Open-plan dining hall & contemporary slate kitchen beneath timber mezzanine", type: "hero", category: "Kitchen" },
      { url: "/locations/houses/west-lodge/04-coastal-firepit-overlook.jpg", caption: "Elevated coastal firepit terrace sweeping across Scarborough village & bay", type: "hero", category: "Exterior" },
      { url: "/locations/houses/west-lodge/05-covered-outdoor-bar-deck.jpg", caption: "Covered outdoor bar & ocean-facing lounge deck with mountain backdrop", type: "hero", category: "Exterior" },
      { url: "/locations/houses/west-lodge/06-sunset-deck-louvre-doors.jpg", caption: "Golden-hour sunset deck with folding timber louvre doors & glass corner", type: "hero", category: "Exterior" },
      { url: "/locations/houses/west-lodge/07-round-window-dock-room.jpg", caption: "Signature Dock Room reading corner with oversized round ocean window & wood stove", type: "hero", category: "Living areas" },
      { url: "/locations/houses/west-lodge/08-timber-staircase-stone-hallway.jpg", caption: "Feature natural stone wall hallway & floating timber staircase", type: "hero", category: "Living areas" },
      { url: "/locations/houses/west-lodge/09-kitchen-island-bar-stools.jpg", caption: "Timber-topped kitchen island & pendant-lit counter with beamed ceiling", type: "hero", category: "Kitchen" },
      { url: "/locations/houses/west-lodge/10-seaview-master-bedroom.jpg", caption: "Sea-view master suite with exposed timber beams & panoramic coastal window seat", type: "hero", category: "Bedrooms" },
      { url: "/locations/houses/west-lodge/11-garden-window-bedroom.jpg", caption: "Sunlit guest bedroom with dual steel-framed garden-facing windows", type: "hero", category: "Bedrooms" },
      { url: "/locations/houses/west-lodge/12-timber-guest-bedroom.jpg", caption: "Spacious guest suite with warm timber headboard & bespoke finishes", type: "hero", category: "Bedrooms" },
      { url: "/locations/houses/west-lodge/13-rockface-ensuite-bathroom.jpg", caption: "Sculptural en-suite bathroom framed against natural carved rock face", type: "hero", category: "Bathrooms" },
      { url: "/locations/houses/west-lodge/14-timber-walkin-ensuite-bath.jpg", caption: "Timber vanity en-suite bathroom with glass walk-in rain shower", type: "hero", category: "Bathrooms" },
      { url: "/locations/houses/west-lodge/15-botanical-courtyard-bench.jpg", caption: "Stone-walled sheltered botanical courtyard with custom timber bench", type: "hero", category: "Exterior" },
      { url: "/locations/houses/west-lodge/16-stone-steps-garden-patio.jpg", caption: "Rustic sandstone garden steps leading down to shaded bistro courtyard", type: "hero", category: "Exterior" },
      { url: "/locations/houses/west-lodge/17-scarborough-beach-headland-view.jpg", caption: "Unobstructed coastal vista of Scarborough beach, reef & southern headland", type: "hero", category: "Exterior" },
      { url: "/locations/houses/west-lodge/18-tech-entrance-porthole-facade.jpg", caption: "Technical Scout: Lodge entrance facade showing signature round porthole window & levels", type: "technical", category: "Technical" },
      { url: "/locations/houses/west-lodge/19-tech-hillside-steps-access.jpg", caption: "Technical Scout: Hillside stepped entry path from arrival gate up to main lodge", type: "technical", category: "Technical" },
    ],
  },
];

export function getHouseBySlug(slug: string): HouseLocation | undefined {
  return HOUSE_LOCATIONS.find((h) => h.id === slug);
}

/**
 * Returns a presentation-ordered photo array so the initial 3-photo bento spread
 * pairs the primary hero shot with a signature Living area shot and a Kitchen (or
 * distinct hero) shot, placing technical scout shots at the end.
 */
export function getOrderedPresentationPhotos(house: HouseLocation): HousePhoto[] {
  const photos = house.photos;
  if (photos.length <= 3) return [...photos];

  const picked: HousePhoto[] = [];
  const used = new Set<string>();

  const addIfAvailable = (p: HousePhoto | undefined) => {
    if (p && !used.has(p.url)) {
      picked.push(p);
      used.add(p.url);
    }
  };

  // Slot 0: Primary hero image
  addIfAvailable(photos.find((p) => p.url === house.heroImage) ?? photos[0]);

  // Slot 1: Signature Living areas hero shot
  addIfAvailable(
    photos.find((p) => p.type === "hero" && p.category === "Living areas" && !used.has(p.url)),
  );

  // Slot 2: Kitchen hero shot, or another distinct hero shot
  addIfAvailable(
    photos.find((p) => p.type === "hero" && p.category === "Kitchen" && !used.has(p.url)) ??
      photos.find((p) => p.type === "hero" && !used.has(p.url)),
  );

  // Remaining hero shots in curated order
  for (const p of photos) {
    if (p.type === "hero" && !used.has(p.url)) {
      picked.push(p);
      used.add(p.url);
    }
  }

  // Technical scout shots at the end
  for (const p of photos) {
    if (!used.has(p.url)) {
      picked.push(p);
      used.add(p.url);
    }
  }

  return picked;
}
