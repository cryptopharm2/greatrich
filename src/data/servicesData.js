export const IMAGES = {
  heroAgroHaulage: '/src/assets/images/hero_greatrich_agro_truck_1797513938232.jpg',
  farmlandEstate: '/src/assets/images/farmland_agro_estate_1797513619836.jpg',
  livestockRanch: '/src/assets/images/livestock_farming_ranch_1797513618530.jpg',
  agroProduceHaulage: '/src/assets/images/agro_produce_haulage_1797513619983.jpg',
  agroGreenhouseEstate: '/src/assets/images/agro_greenhouse_estate_1797513620133.jpg',
  commercialTruckFleet: '/src/assets/images/commercial_truck_fleet_1797512799642.jpg',
  haulageHeavyTruck: '/src/assets/images/haulage_heavy_truck_1797512798722.jpg',
};

export const SERVICE_DROPDOWN_OPTIONS = [
  { label: 'All Services', value: 'all', targetId: 'services', route: '/' },
  { label: 'Farmland Buying & Selling', value: 'farmlands', targetId: 'farmlands', route: '/farmlands' },
  { label: 'Agro Real Estate', value: 'agro-real-estate', targetId: 'farmlands', route: '/real-estate' },
  { label: 'Livestock Farming', value: 'livestock', targetId: 'livestock', route: '/livestock' },
  { label: 'Moving Farm Goods', value: 'logistics', targetId: 'logistics', route: '/logistics' },
  { label: 'Truck Rentals & Sales', value: 'truck-rentals', targetId: 'truck-rentals', route: '/truck-rentals' },
];

export const FEATURED_SERVICES = {
  main: {
    id: 'farmland-featured',
    category: 'AGRO REAL ESTATE & FARMLANDS',
    title: 'Buying & Selling Verified Farmlands and Agro-Estates',
    description:
      'Acquire productive arable farmlands, pastureland, and structured agricultural estates, or list genuine farmland properties through trusted agribusiness representation.',
    image: IMAGES.farmlandEstate,
    imageAlt: 'Expansive fertile green arable farmland plots with neat crop rows and farm management building',
    ctaLabel: 'EXPLORE FARMLANDS',
    targetId: 'farmlands',
  },
  sideCards: [
    {
      id: 'livestock-featured',
      category: 'LIVESTOCK FARMING',
      title: 'Commercial Livestock Farming & Pasture Operations',
      description:
        'Structured cattle, small-ruminant, and poultry farming built on biosecure barns and sustainable feed systems.',
      image: IMAGES.livestockRanch,
      imageAlt: 'Cattle grazing on green pasture beside modern ventilated livestock farm barns',
      targetId: 'livestock',
    },
    {
      id: 'agro-haulage-featured',
      category: 'FARM GOODS HAULAGE',
      title: 'Moving Farm Produce & Harvests Across Nigeria',
      description:
        'Dedicated haulage moving grains, fresh produce, feed, and agricultural inputs safely from farm gates to markets.',
      image: IMAGES.agroProduceHaulage,
      imageAlt: 'Commercial agro-logistics truck being loaded with stacked farm produce crates and harvest sacks',
      targetId: 'logistics',
    },
    {
      id: 'fleet-featured',
      category: 'TRUCK RENTALS & SALES',
      title: 'Commercial Agro-Transport Trucks for Hire & Sale',
      description:
        'Heavy-duty cargo, flatbed, and tipper trucks available for farm operations, harvest season, and agribusiness fleets.',
      image: IMAGES.commercialTruckFleet,
      imageAlt: 'Row of commercial cargo, flatbed, and tipper trucks parked at logistics depot',
      targetId: 'truck-rentals',
    },
  ],
};

export const AGRO_REAL_ESTATE_SOLUTIONS = [
  {
    id: 'farmland-buying-selling',
    category: 'Farmland Sales & Acquisition',
    filterGroup: 'sales',
    title: 'Buying & Selling Farmlands',
    locationPlaceholder: 'Arable Belts Nationwide · Verified Site Inspection',
    description:
      'Direct brokerage and acquisition of verified agricultural land for commercial crop cultivation, plantations, and agribusiness expansion.',
    image: IMAGES.farmlandEstate,
    imageAlt: 'Expansive green arable farmland plots with access roads',
    whatsappTopic: 'Buying or Selling Verified Farmland',
  },
  {
    id: 'agro-estate-dev',
    category: 'Agro-Estate Development',
    filterGroup: 'estates',
    title: 'Structured Agro-Estate Plots',
    locationPlaceholder: 'Delta, Lagos & Southern Corridors · Survey Brief on Request',
    description:
      'Accessible farm estate developments planned with perimeter layout, internal farm roads, and readiness for productive agricultural use.',
    image: IMAGES.agroGreenhouseEstate,
    imageAlt: 'Contemporary commercial agro-real-estate farmstead with greenhouses and cultivated plots',
    whatsappTopic: 'Structured Agro-Estate Plots',
  },
  {
    id: 'livestock-ranch-land',
    category: 'Pasture & Ranch Land',
    filterGroup: 'estates',
    title: 'Livestock & Ranching Land',
    locationPlaceholder: 'Grazing & Mixed-Use Zones · Request Soil & Water Brief',
    description:
      'Suitable acreage sourced for cattle ranching, goat and sheep breeding, poultry houses, feedlots, and integrated livestock production.',
    image: IMAGES.livestockRanch,
    imageAlt: 'Green pastureland and modern ventilated livestock barn facilities',
    whatsappTopic: 'Livestock & Ranching Land Sourcing',
  },
  {
    id: 'farmland-investment',
    category: 'Agro Land Banking',
    filterGroup: 'advisory',
    title: 'Agricultural Land Investment',
    locationPlaceholder: 'Growth Corridors · Investor Advisory Available',
    description:
      'Long-term agro real estate opportunities combining productive agricultural utility with steady land-value appreciation.',
    image: IMAGES.heroAgroHaulage,
    imageAlt: 'Cultivated farmlands and farmstead facilities bordering highway corridor',
    whatsappTopic: 'Agricultural Land Investment Opportunities',
  },
  {
    id: 'farmland-marketing',
    category: 'Farmland Brokerage',
    filterGroup: 'sales',
    title: 'Farmland Marketing & Representation',
    locationPlaceholder: 'Nigeria Nationwide · Owner & Buyer Representation',
    description:
      'Credible marketing and buyer matching for genuine farmland owners looking to sell agricultural holdings cleanly and efficiently.',
    image: IMAGES.farmlandEstate,
    imageAlt: 'Cultivated agricultural fields with farmstead office',
    whatsappTopic: 'Selling or Marketing Farmland Property',
  },
  {
    id: 'greenhouse-mechanized',
    category: 'Mechanized Farm Plots',
    filterGroup: 'advisory',
    title: 'Greenhouse & Irrigated Farm Plots',
    locationPlaceholder: 'All-Season Farming Zones · Technical Brief Available',
    description:
      'Agricultural parcels curated for year-round irrigated farming, greenhouse horticulture, and high-yield food production.',
    image: IMAGES.agroGreenhouseEstate,
    imageAlt: 'Irrigated agricultural plots and commercial greenhouses',
    whatsappTopic: 'Greenhouse & Irrigated Farm Plots',
  },
];

export const LOGISTICS_PILLARS = [
  {
    index: '01',
    title: 'Farm-to-Market Produce Haulage',
    description:
      'Timely transportation of freshly harvested crops, vegetables, fruits, and perishable food items from rural farms to urban wholesale markets.',
  },
  {
    index: '02',
    title: 'Bulk Grains, Tubers & Harvest Freight',
    description:
      'High-capacity movement of bagged maize, rice, cassava, yams, cocoa, palm produce, and processed agricultural commodities nationwide.',
  },
  {
    index: '03',
    title: 'Livestock, Feed & Input Transport',
    description:
      'Dedicated logistics moving animal feed, fertilizers, agro-chemicals, seedlings, and farm equipment directly to operating ranches and estates.',
  },
  {
    index: '04',
    title: 'Aggregation Hub & Warehouse Transfers',
    description:
      'Coordinated loading and B2B dispatch between farm aggregation points, food processors, cold-storage hubs, and commercial distributors.',
  },
  {
    index: '05',
    title: 'Seasonal & Contract Fleet Capacity',
    description:
      'Scalable commercial truck deployment supporting peak harvest cycles and recurring interstate agro-supply schedules across Nigeria.',
  },
];

export const TRUCK_CATEGORIES = [
  {
    id: 'produce-cargo-trucks',
    category: 'Farm Produce Cargo Trucks',
    modeLabel: 'Rental or Purchase',
    filterGroup: 'produce',
    description:
      'Ventilated and covered cargo trucks built for moving bagged grains, crates of fresh produce, and packaged food goods cleanly.',
    image: IMAGES.agroProduceHaulage,
    imageAlt: 'Agro-logistics cargo truck loaded with produce crates and harvest sacks',
    whatsappTopic: 'Farm Produce Cargo Trucks (Rental / Purchase)',
  },
  {
    id: 'heavy-duty-agro',
    category: 'Heavy-Duty Agro Haulers',
    modeLabel: 'Rental or Purchase',
    filterGroup: 'heavy',
    description:
      'Long-haul tractor-trailer units engineered for interstate transport of bulk agricultural harvests and food industry consignments.',
    image: IMAGES.haulageHeavyTruck,
    imageAlt: 'Heavy-duty commercial tractor-trailer truck at logistics bay',
    whatsappTopic: 'Heavy-Duty Agro Haulers (Rental / Purchase)',
  },
  {
    id: 'flatbed-farm-trucks',
    category: 'Flatbed Farm & Equipment Trucks',
    modeLabel: 'Rental or Purchase',
    filterGroup: 'heavy',
    description:
      'Open-deck flatbed trucks ideal for transporting tractors, irrigation pipes, building materials for farmsteads, and palletized loads.',
    image: IMAGES.heroAgroHaulage,
    imageAlt: 'Commercial agro transport truck operating on highway beside farmlands',
    whatsappTopic: 'Flatbed Farm & Equipment Trucks (Rental / Purchase)',
  },
  {
    id: 'tipper-farm-trucks',
    category: 'Tipper & Land-Prep Trucks',
    modeLabel: 'Rental or Purchase',
    filterGroup: 'produce',
    description:
      'Heavy tipper trucks supporting farm access road grading, agricultural land preparation, bulk manure, and earthworks.',
    image: IMAGES.commercialTruckFleet,
    imageAlt: 'Commercial tipper and haulage vehicles in fleet yard',
    whatsappTopic: 'Tipper & Land-Prep Trucks (Rental / Purchase)',
  },
  {
    id: 'city-delivery-trucks',
    category: 'Market Delivery Trucks',
    modeLabel: 'Rental or Purchase',
    filterGroup: 'produce',
    description:
      'Agile commercial delivery trucks suited for distributing farm produce and livestock products to retail stores, hotels, and depots.',
    image: IMAGES.commercialTruckFleet,
    imageAlt: 'Commercial delivery fleet vehicles lined up at depot',
    whatsappTopic: 'Market Delivery Trucks (Rental / Purchase)',
  },
  {
    id: 'commercial-agro-vehicles',
    category: 'Commercial Agribusiness Vehicles',
    modeLabel: 'Rental or Purchase',
    filterGroup: 'heavy',
    description:
      'Dependable commercial transport vehicles configured for agribusinesses, cooperatives, and food distribution teams nationwide.',
    image: IMAGES.haulageHeavyTruck,
    imageAlt: 'Modern commercial transport fleet unit',
    whatsappTopic: 'Commercial Agribusiness Vehicles (Rental / Purchase)',
  },
];

export const WHY_CHOOSE_ITEMS = [
  {
    id: 'verified-farmlands',
    icon: 'MapPin',
    title: 'Verified Agro Real Estate',
    description: 'Transparent buying and selling of genuine farmlands and agricultural estates.',
  },
  {
    id: 'livestock-expertise',
    icon: 'Sprout',
    title: 'Sustainable Livestock Farming',
    description: 'Well-managed ranching and animal husbandry built for steady food supply.',
  },
  {
    id: 'farm-logistics',
    icon: 'Truck',
    title: 'Nationwide Farm-Goods Haulage',
    description: 'Dependable trucks moving harvests and agricultural goods across Nigeria.',
  },
  {
    id: 'integrated-excellence',
    icon: 'Award',
    title: 'End-to-End Agribusiness Trust',
    description: 'From acquiring the land to raising livestock and delivering produce to market.',
  },
];
