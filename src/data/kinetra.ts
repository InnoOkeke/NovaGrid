export interface VerifiedStat {
  id: string;
  figure: string;
  label: string;
  detail: string;
  source: string;
  year: string;
}

export interface ElectricityChallenge {
  code: string;
  title: string;
  summary: string;
  affectedGroups: string[];
  kinetraResponse: string;
}

export interface EcosystemSolution {
  id: string;
  number: string;
  name: string;
  shortTitle: string;
  tagline: string;
  icon: string;
  image: string;
  imageAlt: string;
  problem: string;
  solution: string;
  targetCustomers: string[];
  benefits: string[];
  deploymentModels: string[];
  ctaLabel: string;
  contactType: string;
}

export interface ApproachStep {
  step: string;
  title: string;
  description: string;
}

export interface Differentiator {
  number: string;
  title: string;
  description: string;
}

export interface StakeholderPathway {
  id: string;
  label: string;
  shortTitle: string;
  description: string;
  focusPrompt: string;
}

export interface ConceptualProfile {
  id: string;
  label: string;
  settlementType: string;
  solarYieldKwh: string;
  batterySoc: string;
  productiveLoadShare: string;
  activeMetersLabel: string;
  autonomyHours: string;
  generationCurve: number[];
  demandCurve: number[];
  batteryHealthBars: { label: string; value: number; status: string }[];
  subscriptionMix: { tier: string; share: number; note: string }[];
  alerts: { time: string; subsystem: string; note: string; severity: "nominal" | "advisory" }[];
}

export interface ImpactScenario {
  id: string;
  title: string;
  sector: string;
  image: string;
  imageAlt: string;
  baselineConstraint: string;
  kinetraIntervention: string;
  expectedOperationalShifts: string[];
  economicOutcomes: string[];
}

export const BRAND_NAME = "KINETRA";
export const COMPANY_LEGAL_NAME = "KINETRA ENERGY SOLUTIONS LIMITED";
export const SITE_TAGLINE = "Powering Communities. Creating Opportunities.";

export const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/solutions", label: "Solutions" },
  { href: "/impact", label: "Our Impact" },
  { href: "/technology", label: "Technology" },
  { href: "/contact", label: "Contact" },
];

export const VERIFIED_STATS: VerifiedStat[] = [
  {
    id: "access-gap",
    figure: "85M+",
    label: "People Without Electricity Access",
    detail:
      "Nigeria carries the largest absolute electricity access deficit globally, leaving tens of millions—especially in rural settlements—outside reliable power.",
    source: "World Bank / Tracking SDG7",
    year: "2023",
  },
  {
    id: "generators",
    figure: "~22M",
    label: "Petrol & Diesel Generators in Use",
    detail:
      "Small fossil-fuel generators power roughly 26% of Nigerian households and over 30% of MSMEs due to absent or unstable grid supply.",
    source: "World Bank",
    year: "2023",
  },
  {
    id: "annual-spend",
    figure: "$12B–$14B",
    label: "Estimated Annual Generator Spend",
    detail:
      "Households and businesses spend billions each year fueling, repairing, and maintaining petrol and diesel backup generators.",
    source: "World Bank / IFC",
    year: "2023",
  },
  {
    id: "dares-scale",
    figure: "$750M",
    label: "World Bank DARES Scale-Up Programme",
    detail:
      "International Development Association financing managed via Nigeria's REA to help private developers expand distributed solar mini-grids and clean access.",
    source: "World Bank / REA",
    year: "Dec 2023",
  },
];

export const CHALLENGES: ElectricityChallenge[] = [
  {
    code: "A",
    title: "Lack of Electricity Access",
    summary:
      "Millions of Nigerians—particularly in rural communities—live far from existing distribution lines or on infrastructure that delivers little dependable power, while individual solar hardware remains unaffordable upfront.",
    affectedGroups: [
      "Off-grid rural settlements",
      "Peri-urban fringe communities",
      "Low-income households",
    ],
    kinetraResponse:
      "Develop appropriately sized solar-powered mini-grids and distributed energy systems that bring reliable electricity directly into underserved communities.",
  },
  {
    code: "B",
    title: "Unreliable National Grid Supply",
    summary:
      "Grid-connected rural and semi-urban customers face frequent outages, severe voltage fluctuations, and unpredictable schedules that disrupt essential services and daily commerce.",
    affectedGroups: [
      "Retail shops & workshops",
      "Rural primary clinics",
      "Schools & processing centres",
    ],
    kinetraResponse:
      "Provide dependable solar generation paired with battery energy storage, smart monitoring, and suitable backup arrangements engineered around real customer demand.",
  },
  {
    code: "C",
    title: "Expensive Diesel & Petrol Generators",
    summary:
      "Small businesses spend heavily on fuel, engine repairs, lubricants, and replacement parts—eroding margins and trapping capital that could otherwise fund business growth.",
    affectedGroups: [
      "Cold-drink & retail vendors",
      "Artisans & barbershops",
      "Small manufacturers",
    ],
    kinetraResponse:
      "Help businesses transition from high-cost fuel generators to more predictable solar-and-storage electricity designed to lower operating volatility.",
  },
  {
    code: "D",
    title: "Agricultural Losses & Limited Productivity",
    summary:
      "Without reliable power for irrigation, cold storage, and agro-processing, farmers face post-harvest spoilage and miss higher-margin value addition in milling, rice, cassava, and palm oil.",
    affectedGroups: [
      "Smallholder farmers",
      "Agricultural cooperatives",
      "Rural food aggregators",
    ],
    kinetraResponse:
      "Deploy solar-powered productive-use agricultural hubs with irrigation, cold rooms, and processing equipment offered on accessible pay-as-you-use terms.",
  },
  {
    code: "E",
    title: "Limited Electricity Affordability",
    summary:
      "High upfront hardware costs lock rural households and micro-enterprises out of clean energy, even when monthly fuel expenses already strain budgets.",
    affectedGroups: [
      "Rural households",
      "Micro-traders & artisans",
      "Seasonal agricultural earners",
    ],
    kinetraResponse:
      "Design flexible daily, weekly, and monthly subscription and prepaid electricity models—supporting USSD and local payment agents where feasible.",
  },
  {
    code: "F",
    title: "Poor Maintenance & After-Sales Support",
    summary:
      "Solar installations across rural areas frequently fail prematurely when preventive servicing is absent or qualified technicians are hours away.",
    affectedGroups: [
      "Previously unserviced solar sites",
      "Public institutions",
      "Remote cooperatives",
    ],
    kinetraResponse:
      "Build a community-based support network combining trained local technicians, local energy agents, remote telemetry, battery diagnostics, and preventive maintenance.",
  },
  {
    code: "G",
    title: "Limited Access to Productive Electricity",
    summary:
      "Lighting alone does not transform a local economy; communities require three-phase or commercial-grade electricity capable of running income-generating machinery.",
    affectedGroups: [
      "Water pumping operators",
      "Milling & processing hubs",
      "Rural digital service centres",
    ],
    kinetraResponse:
      "Prioritise commercial and productive users alongside households so every kilowatt deployed directly supports local incomes and job creation.",
  },
];

export const SOLUTIONS: EcosystemSolution[] = [
  {
    id: "communities",
    number: "01",
    name: "KINETRA Communities",
    shortTitle: "Communities",
    tagline: "Solar-powered community mini-grids built for reliability and growth.",
    icon: "/brand/icons/icon-communities.svg",
    image: "/images/hero-community-solar.jpg",
    imageAlt: "Solar mini-grid array overlooking a modern sunlit Nigerian rural community",
    problem:
      "Underserved rural settlements sit beyond viable grid extension or endure prolonged outages, limiting household safety, evening commerce, and civic life.",
    solution:
      "Appropriately engineered solar generation, battery storage, and local distribution networks delivering dependable electricity across entire settlements.",
    targetCustomers: [
      "Off-grid rural communities",
      "Underserved peri-urban clusters",
      "Community development associations",
    ],
    benefits: [
      "Dependable household electrification",
      "Community street lighting for safety and evening trade",
      "Shared commercial power for local enterprises",
      "Dedicated supply for essential civic institutions",
      "Modular architecture that scales as demand grows",
    ],
    deploymentModels: [
      "Isolated community solar-hybrid mini-grids",
      "Interconnected mini-grids with local distribution partnerships",
      "Phased modular capacity expansion",
    ],
    ctaLabel: "Bring Power to Your Community",
    contactType: "community",
  },
  {
    id: "business",
    number: "02",
    name: "KINETRA Business",
    shortTitle: "Business",
    tagline: "Predictable clean energy for rural shops, workshops, and enterprises.",
    icon: "/brand/icons/icon-business.svg",
    image: "/images/rural-business-workshop.jpg",
    imageAlt: "Nigerian rural business owner operating modern retail refrigeration powered by clean energy",
    problem:
      "Rural businesses lose profits to unpredictable fuel prices, noisy petrol/diesel generators, voltage damage, and frequent engine repairs.",
    solution:
      "Reliable commercial-grade solar and battery power sized around real shop and workshop demand—replacing generator dependence without upfront capital barriers.",
    targetCustomers: [
      "Retail shops & cold-drink vendors",
      "Restaurants & hospitality spots",
      "Welding, carpentry & tailoring workshops",
      "Small manufacturers & commercial centres",
    ],
    benefits: [
      "Reduced reliance on expensive petrol and diesel",
      "Stable voltage protecting commercial appliances and motors",
      "Extended evening operating hours",
      "Predictable energy budgeting",
    ],
    deploymentModels: [
      "Commercial mini-grid anchor connections",
      "Dedicated commercial solar-plus-storage packages",
      "Flexible metered commercial tariffs",
    ],
    ctaLabel: "Explore Business Solutions",
    contactType: "business",
  },
  {
    id: "agriculture",
    number: "03",
    name: "KINETRA Agriculture",
    shortTitle: "Agriculture",
    tagline: "Productive-use energy hubs that reduce waste and multiply farm value.",
    icon: "/brand/icons/icon-agriculture.svg",
    image: "/images/agriculture-cold-storage.jpg",
    imageAlt: "Nigerian farmers loading fresh produce at a solar-powered cold storage hub",
    problem:
      "Lack of electricity forces smallholder farmers to sell perishable crops rapidly at low prices and prevents local value-added processing.",
    solution:
      "Solar-powered agricultural hubs combining irrigation, cold storage, and agro-processing machinery—accessible on pay-as-you-use service models.",
    targetCustomers: [
      "Agricultural cooperatives",
      "Smallholder & commercial farmers",
      "Grain, rice, cassava & palm oil processors",
      "Fresh produce aggregators",
    ],
    benefits: [
      "Cold storage and refrigeration to curb post-harvest spoilage",
      "Solar-powered water pumping and drip/surface irrigation",
      "Local grain milling, rice, cassava, and palm oil processing",
      "Usage-based equipment access without heavy upfront purchase",
    ],
    deploymentModels: [
      "Community solar agricultural processing hubs",
      "Pay-as-you-use cold room and milling services",
      "Cooperative anchor-load partnerships",
    ],
    ctaLabel: "Request an Energy Assessment",
    contactType: "agriculture",
  },
  {
    id: "home",
    number: "04",
    name: "KINETRA Home",
    shortTitle: "Home",
    tagline: "Flexible, smart-metered household subscriptions without heavy upfront costs.",
    icon: "/brand/icons/icon-home.svg",
    image: "/images/field-engineer-minigrid.jpg",
    imageAlt: "KINETRA field energy technician inspecting smart metering and mini-grid hardware",
    problem:
      "Most rural families cannot afford to buy complete standalone solar home systems outright, leaving them reliant on candles, kerosene, or costly fuel.",
    solution:
      "Affordable Energy-as-a-Service household connections managed via smart prepaid meters and accessible local payment channels.",
    targetCustomers: [
      "Rural households",
      "Home-based micro-traders",
      "Off-grid residential compounds",
    ],
    benefits: [
      "Zero prohibitive upfront solar equipment purchase",
      "Flexible daily, weekly, and monthly subscription options",
      "Prepaid smart metering with transparent usage visibility",
      "Designed for USSD and local energy agent top-ups",
    ],
    deploymentModels: [
      "Mini-grid residential smart-meter connections",
      "Tiered household power packages",
      "Local energy agent assisted billing",
    ],
    ctaLabel: "Explore Residential Access",
    contactType: "community",
  },
  {
    id: "community-services",
    number: "05",
    name: "KINETRA Community Services",
    shortTitle: "Community Services",
    tagline: "Dependable solar infrastructure for clinics, schools, clean water, and digital access.",
    icon: "/brand/icons/icon-community-services.svg",
    image: "/images/community-health-clinic.jpg",
    imageAlt: "Modern rural Nigerian healthcare clinic powered by rooftop solar panels",
    problem:
      "Essential civic services—vaccine refrigeration, maternity lighting, clean water pumping, and digital learning—collapse when power is missing or erratic.",
    solution:
      "Dedicated, resilient solar-and-storage systems engineered specifically for public-purpose infrastructure and civic institutions.",
    targetCustomers: [
      "Primary healthcare centres & clinics",
      "Rural schools & vocational centres",
      "Community boreholes & water schemes",
      "Rural digital access & learning centres",
    ],
    benefits: [
      "Continuous cold-chain reliability for vaccines and medicines",
      "Safe 24/7 lighting for maternity and emergency care",
      "Reliable clean water pumping via solar boreholes",
      "Powered classrooms, street lighting, and rural digital hubs",
    ],
    deploymentModels: [
      "Institutional anchor connections on community mini-grids",
      "Dedicated institutional solar-storage systems",
      "Public-private-development co-funded deployments",
    ],
    ctaLabel: "Partner on Civic Infrastructure",
    contactType: "development",
  },
  {
    id: "intelligence",
    number: "06",
    name: "KINETRA Intelligence",
    shortTitle: "Intelligence",
    tagline: "Digital energy management, smart metering, and predictive maintenance.",
    icon: "/brand/icons/icon-intelligence.svg",
    image: "/images/field-engineer-minigrid.jpg",
    imageAlt: "KINETRA field engineer reviewing digital system telemetry on a tablet",
    problem:
      "Distributed energy infrastructure fails when operators lack real-time visibility into battery health, load growth, faults, and payment flows.",
    solution:
      "A unified monitoring and management platform integrating smart meters, battery telemetry, automated billing, and field technician dispatch.",
    targetCustomers: [
      "KINETRA operations & local technicians",
      "Institutional & DFI partners",
      "Community energy committees",
    ],
    benefits: [
      "Generation, storage, and demand analytics",
      "Proactive battery health monitoring and fault alerting",
      "Predictive maintenance scheduling before outages occur",
      "Transparent metering, USSD reconciliation, and expansion planning",
    ],
    deploymentModels: [
      "Cloud-connected telemetry & smart-meter layer",
      "Field technician mobile diagnostic workflow",
      "Portfolio-level partner reporting",
    ],
    ctaLabel: "Explore the Platform",
    contactType: "technology",
  },
];

export const APPROACH_STEPS: ApproachStep[] = [
  {
    step: "01",
    title: "Understand Community Energy Needs",
    description:
      "Engage community leaders, business owners, cooperatives, and institutions early to map real social and economic priorities.",
  },
  {
    step: "02",
    title: "Assess Electricity Demand",
    description:
      "Conduct granular load audits covering households, shops, cold storage, milling, and civic infrastructure to avoid under- or over-sizing.",
  },
  {
    step: "03",
    title: "Design Suitable Infrastructure",
    description:
      "Engineer modular solar PV, battery storage, distribution lines, and smart metering tailored to each site's productive-use profile.",
  },
  {
    step: "04",
    title: "Deploy Reliable Renewable Systems",
    description:
      "Construct resilient mini-grids and agricultural hubs to Nigerian technical and safety standards while training local support personnel.",
  },
  {
    step: "05",
    title: "Monitor & Maintain Infrastructure",
    description:
      "Combine KINETRA Intelligence remote diagnostics with local technicians and energy agents for rapid fault response and preventive care.",
  },
  {
    step: "06",
    title: "Expand as Communities Grow",
    description:
      "Scale generation and storage capacity in modular stages as new enterprises launch and productive electricity demand rises.",
  },
];

export const DIFFERENTIATORS: Differentiator[] = [
  {
    number: "01",
    title: "Energy as a Service",
    description:
      "Customers access dependable electricity through flexible prepaid and subscription plans without buying expensive solar equipment upfront.",
  },
  {
    number: "02",
    title: "Community-Centred Infrastructure",
    description:
      "Communities participate directly through local hiring, technician training, energy agent roles, and structured stakeholder alignment.",
  },
  {
    number: "03",
    title: "Productive Energy",
    description:
      "We prioritise income-generating businesses, cold storage, irrigation, and agro-processing alongside households so power drives prosperity.",
  },
  {
    number: "04",
    title: "Technology-Driven Operations",
    description:
      "Smart meters, battery diagnostics, and predictive maintenance analytics keep uptime high and operating costs disciplined.",
  },
  {
    number: "05",
    title: "Local Support Network",
    description:
      "Trained local technicians and community energy agents deliver rapid on-the-ground service while creating skilled rural jobs.",
  },
  {
    number: "06",
    title: "Scalable Infrastructure",
    description:
      "Modular engineering allows generation and storage capacity to expand seamlessly as local economies electrify and grow.",
  },
];

export const CORE_VALUES = [
  {
    title: "Innovation",
    description:
      "Applying practical smart-metering, storage, and productive-use engineering to solve real rural energy bottlenecks.",
  },
  {
    title: "Reliability",
    description:
      "Designing infrastructure for continuous service, disciplined battery management, and rapid local maintenance.",
  },
  {
    title: "Accessibility",
    description:
      "Removing upfront hardware barriers with flexible subscription and USSD-compatible payment pathways.",
  },
  {
    title: "Sustainability",
    description:
      "Replacing polluting diesel and petrol generators with clean, long-life solar infrastructure.",
  },
  {
    title: "Community Empowerment",
    description:
      "Training local technicians and energy agents so communities share ownership in operational success.",
  },
  {
    title: "Operational Excellence",
    description:
      "Building toward institutional-grade governance, safety compliance, and transparent performance reporting.",
  },
];

export const STAKEHOLDER_PATHWAYS: StakeholderPathway[] = [
  {
    id: "community",
    label: "Communities Seeking Electricity",
    shortTitle: "Communities",
    description:
      "Community leaders, development committees, or town unions exploring solar mini-grid deployment.",
    focusPrompt: "Tell us about your community location, estimated households, and local businesses.",
  },
  {
    id: "business",
    label: "Rural Businesses",
    shortTitle: "Rural Businesses",
    description:
      "Shops, cold-storage operators, workshops, and commercial centres looking to replace fuel generators.",
    focusPrompt: "Share your business type, daily operating hours, and current generator or grid challenges.",
  },
  {
    id: "agriculture",
    label: "Agricultural Cooperatives",
    shortTitle: "Agriculture",
    description:
      "Farmer groups and agro-processors seeking solar irrigation, cold rooms, milling, or processing hubs.",
    focusPrompt: "Describe your primary crops, processing needs, and cooperative membership.",
  },
  {
    id: "investor",
    label: "Investors & Project Financiers",
    shortTitle: "Investors",
    description:
      "Impact investors, climate funds, and institutional capital partners aligned with African energy infrastructure.",
    focusPrompt: "Let us know your investment mandate and preferred partnership structure.",
  },
  {
    id: "development",
    label: "Development Organisations",
    shortTitle: "Development Partners",
    description:
      "DFIs, foundations, and multilateral initiatives supporting rural electrification and productive use.",
    focusPrompt: "Share your programme focus areas and target regions across Nigeria.",
  },
  {
    id: "government",
    label: "Government Agencies",
    shortTitle: "Government",
    description:
      "Federal and state energy ministries, rural electrification bodies, and regulatory stakeholders.",
    focusPrompt: "Tell us about state or community electrification priorities you would like to discuss.",
  },
  {
    id: "technology",
    label: "Technology & Infrastructure Partners",
    shortTitle: "Tech & EPC Partners",
    description:
      "OEMs, smart-meter providers, battery suppliers, and engineering firms exploring collaboration.",
    focusPrompt: "Describe your hardware, software, or EPC capabilities and integration scope.",
  },
];

export const CONCEPTUAL_PROFILES: ConceptualProfile[] = [
  {
    id: "mixed-community",
    label: "Rural Settlement Hub",
    settlementType: "Mini-Grid + Market Cluster",
    solarYieldKwh: "384 kWh",
    batterySoc: "86% SoC",
    productiveLoadShare: "62%",
    activeMetersLabel: "Tier Mix",
    autonomyHours: "19.5 hrs",
    generationCurve: [4, 18, 52, 86, 98, 92, 74, 38, 12, 0],
    demandCurve: [24, 28, 44, 62, 71, 68, 76, 84, 58, 32],
    batteryHealthBars: [
      { label: "Bank A — LFP Core", value: 97, status: "Nominal · 26.8°C" },
      { label: "Bank B — LFP Core", value: 96, status: "Nominal · 27.1°C" },
      { label: "Inverter Stage 1", value: 98, status: "96.4% Efficiency" },
      { label: "Reserve Autonomy", value: 86, status: "~19.5 hrs buffer" },
    ],
    subscriptionMix: [
      { tier: "Productive Business & Cold Storage", share: 48, note: "Commercial kWh tariff" },
      { tier: "Household Weekly / Monthly Plans", share: 34, note: "USSD & agent prepaid" },
      { tier: "Daily Micro-Top-Up Subscriptions", share: 18, note: "Entry household tier" },
    ],
    alerts: [
      {
        time: "08:15",
        subsystem: "PV Array String 2",
        note: "Peak irradiance ramp nominal — zero curtailment",
        severity: "nominal",
      },
      {
        time: "13:40",
        subsystem: "Cold Room Feeder",
        note: "Compressor start surge handled cleanly within reserve threshold",
        severity: "nominal",
      },
      {
        time: "16:05",
        subsystem: "Preventive Queue",
        note: "Scheduled dust-cleaning reminder flagged for local technician",
        severity: "advisory",
      },
    ],
  },
  {
    id: "agro-hub",
    label: "Agro-Processing Hub",
    settlementType: "Cold Chain & Milling Cluster",
    solarYieldKwh: "510 kWh",
    batterySoc: "79% SoC",
    productiveLoadShare: "84%",
    activeMetersLabel: "Pay-As-You-Use",
    autonomyHours: "15.0 hrs",
    generationCurve: [6, 24, 60, 92, 100, 96, 78, 42, 10, 0],
    demandCurve: [18, 30, 64, 88, 92, 85, 70, 52, 30, 22],
    batteryHealthBars: [
      { label: "Primary LFP Rack", value: 95, status: "Nominal · 28.0°C" },
      { label: "Peak Motor Buffer", value: 94, status: "Three-Phase Stable" },
      { label: "Cold Room Thermal Hold", value: 99, status: "Target Temp Held" },
      { label: "Reserve Autonomy", value: 79, status: "~15.0 hrs buffer" },
    ],
    subscriptionMix: [
      { tier: "Pay-As-You-Use Milling & Cassava", share: 54, note: "Per-kg / per-hour metering" },
      { tier: "Cold Storage Crate Subscriptions", share: 31, note: "Daily produce preservation" },
      { tier: "Solar Irrigation Pumping", share: 15, note: "Daytime direct-solar priority" },
    ],
    alerts: [
      {
        time: "10:20",
        subsystem: "Irrigation Pump Feeder",
        note: "Matched to surplus midday solar output automatically",
        severity: "nominal",
      },
      {
        time: "14:50",
        subsystem: "Mill Phase Balancer",
        note: "Thermal load sensor advisory — scheduled inspection queued",
        severity: "advisory",
      },
      {
        time: "18:10",
        subsystem: "Cold Storage Bank",
        note: "Transitioned seamlessly to battery reserve at sunset",
        severity: "nominal",
      },
    ],
  },
  {
    id: "clinic-civic",
    label: "Civic & Clinic Node",
    settlementType: "Healthcare, Water & School Cluster",
    solarYieldKwh: "218 kWh",
    batterySoc: "92% SoC",
    productiveLoadShare: "58%",
    activeMetersLabel: "Priority Critical Load",
    autonomyHours: "26.0 hrs",
    generationCurve: [5, 20, 55, 84, 94, 90, 72, 36, 10, 0],
    demandCurve: [20, 22, 35, 48, 52, 50, 46, 56, 48, 34],
    batteryHealthBars: [
      { label: "Medical Critical Bus", value: 99, status: "Priority Protected" },
      { label: "Borehole Solar Pump", value: 97, status: "Tank Fill Nominal" },
      { label: "School Digital Hub", value: 96, status: "Daytime Supply OK" },
      { label: "Reserve Autonomy", value: 92, status: "~26.0 hrs buffer" },
    ],
    subscriptionMix: [
      { tier: "Primary Health & Cold Chain", share: 46, note: "Protected critical tier" },
      { tier: "Community Borehole & Lighting", share: 32, note: "Civic service allocation" },
      { tier: "School & Digital Learning Centre", share: 22, note: "Daytime & evening study" },
    ],
    alerts: [
      {
        time: "07:30",
        subsystem: "Vaccine Cold Chain",
        note: "Continuous 24-hour temperature compliance logged",
        severity: "nominal",
      },
      {
        time: "12:15",
        subsystem: "Solar Borehole Controller",
        note: "Overhead community reservoir reached full capacity",
        severity: "nominal",
      },
      {
        time: "19:00",
        subsystem: "Public Street Lighting",
        note: "Dusk lighting circuit engaged automatically",
        severity: "nominal",
      },
    ],
  },
];

export const IMPACT_SCENARIOS: ImpactScenario[] = [
  {
    id: "agro-preservation",
    title: "Agricultural Hub & Cold-Chain Scenario",
    sector: "Agriculture & Food Preservation",
    image: "/images/agriculture-cold-storage.jpg",
    imageAlt: "Farmers loading produce at a clean solar cold storage facility",
    baselineConstraint:
      "In an off-grid farming cluster, perishable tomatoes, peppers, and vegetables lose shelf life quickly after harvest, while grain and cassava processing depend on costly, unpredictable diesel mills.",
    kinetraIntervention:
      "Proposed solar agricultural hub pairing daytime direct-solar milling and irrigation with battery-backed cold rooms offered on pay-as-you-use fees.",
    expectedOperationalShifts: [
      "Replaces irregular diesel-powered milling with predictable solar capacity",
      "Enables multi-day produce cooling so farmers are not forced into distress sales",
      "Eliminates individual equipment capital barriers via shared usage fees",
    ],
    economicOutcomes: [
      "Lower post-harvest spoilage risk",
      "Higher local value capture from milled & processed staples",
      "New hub operator and local maintenance roles",
    ],
  },
  {
    id: "rural-msme",
    title: "Rural Commercial & Artisan Cluster Scenario",
    sector: "Small Businesses & Workshops",
    image: "/images/rural-business-workshop.jpg",
    imageAlt: "Rural Nigerian shop and workshop reliably powered by clean energy",
    baselineConstraint:
      "Rural barbershops, tailors, cold-drink sellers, and welding workshops lose significant revenue to daily petrol purchases, engine breakdowns, and early closing at dusk.",
    kinetraIntervention:
      "Proposed KINETRA Business mini-grid connections with smart prepaid metering and stable commercial voltage.",
    expectedOperationalShifts: [
      "Shifts businesses away from volatile daily fuel purchases and generator repairs",
      "Extends safe evening trading and service hours under clean lighting",
      "Protects freezers, clippers, and motors from voltage spikes",
    ],
    economicOutcomes: [
      "Improved net business cash flow",
      "Expansion into refrigeration and digital services",
      "Quieter, cleaner local commercial centres",
    ],
  },
  {
    id: "civic-resilience",
    title: "Clinic, School & Clean Water Scenario",
    sector: "Essential Community Services",
    image: "/images/community-health-clinic.jpg",
    imageAlt: "Modern rural healthcare clinic with rooftop solar PV",
    baselineConstraint:
      "Without dependable electricity, rural clinics struggle to preserve vaccines or light maternity wards at night, while schools lack power for digital learning.",
    kinetraIntervention:
      "Proposed KINETRA Community Services tier prioritizing continuous power for clinic cold chains, solar boreholes, street lights, and classrooms.",
    expectedOperationalShifts: [
      "24-hour protected power bus for vaccine refrigeration and clinical lighting",
      "Consistent clean water pumping via solar-powered boreholes",
      "Evening study and digital literacy enabled by reliable lighting",
    ],
    economicOutcomes: [
      "Stronger maternal and primary health readiness",
      "Reduced time spent fetching water",
      "Longer-term youth digital skill development",
    ],
  },
];
