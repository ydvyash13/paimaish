// Data and Types for Paimaish Luxury Interior Design App

export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
  image: string;
  details: string[];
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  location: string;
  rating: number;
  text: string;
  date: string;
  avatar: string;
}

export interface Project {
  id: string;
  title: string;
  category: "kitchen" | "wardrobe" | "living" | "bedroom" | "turnkey";
  categoryLabel: string;
  image: string;
  size: string;
  duration: string;
  description: string;
  location: string;
  features: string[];
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

// 1. SERVICES DATA
export const SERVICES: Service[] = [
  {
    id: "kitchen",
    title: "Bespoke Modular Kitchens",
    description: "Ergonomic, high-end modular cuisines integrating elite German accessories and custom stonework.",
    icon: "chef-hat",
    image: "/src/assets/images/kitchen_interior_1779892791663.png",
    details: [
      "German soft-close systems (Blum & Hafele)",
      "Premium quartz and Italian marble countertops",
      "Hidden sensory lighting & anti-fingerprint surfaces",
      "Custom appliance integration for an seamless profile",
    ],
  },
  {
    id: "wardrobes",
    title: "Luxury Wardrobes & Closets",
    description: "Premium floor-to-ceiling closets incorporating glass layouts, pull-out organizers, and leather finishes.",
    icon: "folder-kanban",
    image: "/src/assets/images/wardrobe_interior_1779892811782.png",
    details: [
      "Tinted acoustic glass and sleek aluminum profile doors",
      "Integrated micro-sensor warm LED strip profiles",
      "Tailor-made valet rods, watch organizers, and velvet trays",
      "Premium lacquer coatings and hand-stitched leather panels",
    ],
  },
  {
    id: "ceilings",
    title: "Architectural Ceilings & Lighting",
    description: "Dynamic false ceiling configurations styled with subtle cove detailing and designer ambient lighting grids.",
    icon: "lightbulb",
    image: "https://picsum.photos/seed/ceilings/800/600",
    details: [
      "Seamless moisture-resistant gypsum plasterboard designs",
      "Anodized shadow-gap profiles for floating visual effects",
      "Strategic layered cove lighting and magnetic tracks",
      "Acoustic damping integration for home theaters & suites",
    ],
  },
  {
    id: "turnkey",
    title: "Complete Turnkey Interior Execution",
    description: "End-to-end management spanning design layouts, material selections, construction, and final curation.",
    icon: "layers",
    image: "/src/assets/images/hero_interior_1779892769851.png",
    details: [
      "Dedicated senior design consultant and project manager",
      "Accurate 3D renders prior to structural work",
      "Strict millimeter-perfect civil, carpentry, and electrical sync",
      "Deep post-construction cleaning and luxury furnishing",
    ],
  },
];

// 2. PROJECT PORTFOLIO
export const PROJECTS: Project[] = [
  {
    id: "proj-1",
    title: "The Emerald Penthouse",
    category: "turnkey",
    categoryLabel: "Turnkey Residence",
    image: "/src/assets/images/hero_interior_1779892769851.png",
    size: "4,500 Sq Ft",
    duration: "14 Weeks",
    location: "DLF Phase 5, Gurugram",
    description: "A breathtaking full-home design harmonizing opulent dark green finishes, bespoke gold brass accents, and custom velvet furniture with panoramic sky views.",
    features: ["Italian Statuario flooring", "Deep teal accent wall finishes", "Automated motorized drapery", "Custom glass-enclosed bar lounge"],
  },
  {
    id: "proj-2",
    title: "Bespoke Matte Culinary Suite",
    category: "kitchen",
    categoryLabel: "Modular Kitchen",
    image: "/src/assets/images/kitchen_interior_1779892791663.png",
    size: "320 Sq Ft",
    duration: "5 Weeks",
    location: "M3M Golf Estate, Gurugram",
    description: "Bespoke matte forest green millwork, hidden gold profiles, and premium quartz surfaces designed around smart touch-to-open German appliances.",
    features: ["Hafele electronic smart drawers", "Calacatta Gold quartz backsplash", "Hidden dynamic breakfast pantry", "Zero-fingerprint matte coatings"],
  },
  {
    id: "proj-3",
    title: "Aura Walk-in Wardrobe",
    category: "wardrobe",
    categoryLabel: "Luxury Wardrobes",
    image: "/src/assets/images/wardrobe_interior_1779892811782.png",
    size: "240 Sq Ft",
    duration: "4 Weeks",
    location: "Vipul Belmonte, Sector 53",
    description: "An elegant textured-walnut walk-in closet engineered with micro-sensor LED lighting profiles, luxurious storage drawers, and glass display panels.",
    features: ["Soft velvet watch and jewelry drawer trays", "Acoustic tinted-glass sliding panels", "Inbuilt biometric lock chest", "Warm ambient backlighting"],
  },
  {
    id: "proj-4",
    title: "Warm Minimalist Living Room",
    category: "living",
    categoryLabel: "Living Space",
    image: "https://images.unsplash.com/photo-1618219908412-a29a1bb7b86e?auto=format&fit=crop&q=80&w=1200",
    size: "600 Sq Ft",
    duration: "6 Weeks",
    location: "Central Park Resorts, Sohna Road",
    description: "A calm, neutral-toned family living space fusing cream stucco walls, comfortable low-profile custom seating, and striking bronze accents.",
    features: ["Micro-cement textured wall coating", "Solid brass custom fireplace mantel", "Curved bouclé sofas", "Hidden acoustic audio setup"],
  },
  {
    id: "proj-5",
    title: "Monolithic Master Bedroom",
    category: "bedroom",
    categoryLabel: "Elegant Bedroom",
    image: "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&q=80&w=1200",
    size: "420 Sq Ft",
    duration: "5 Weeks",
    location: "The Camellias, Gurugram",
    description: "An oasis of quiet luxury utilizing a custom wood-slat headboard wall, dynamic recessed cove lighting, and deep emerald accents.",
    features: ["Fluted walnut headboard panels", "Silk-infused custom carpeting", "Golden brass geometric pendant grids", "En-suite makeup vanity station"],
  },
  {
    id: "proj-6",
    title: "The Golden Horizon Residence",
    category: "turnkey",
    categoryLabel: "Turnkey Villa",
    image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&q=80&w=1200",
    size: "6,200 Sq Ft",
    duration: "18 Weeks",
    location: "Sohna Road Villas",
    description: "Architectural redesign of a multi-generational villa focusing on grand entryways, double-height ceilings, gold gilding, and sophisticated marble styling.",
    features: ["Double-height brass water fountain wall", "Custom crystal tiered chandeliers", "Imported Greek marble portals", "Private spa room interior"],
  },
];

// 3. TESTIMONIALS
export const TESTIMONIALS: Testimonial[] = [
  {
    id: "test-1",
    name: "Meenakshi Chaudhary",
    role: "Art Director & Curator",
    location: "The Camellias, Gurugram",
    rating: 5,
    text: "Paimaish has completely redefined how we experience our home. Their execution was flawless, but what amazed me most was their dedication to maintaining a sophisticated palette. The gold and deep teal finishes feel deeply regal yet incredibly understated. It indeed represents inspiring a better living.",
    date: "March 2026",
    avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=150",
  },
  {
    id: "test-2",
    name: "Rajesh Singhania",
    role: "Founder, Singhania Capital",
    location: "DLF Magnolias, Gurugram",
    rating: 5,
    text: "For me, timing and precise delivery are critical. Paimaish delivered our turnkey duplex villa two days ahead of schedule. The finish on the modular kitchens and the integrated smart closets is exceptional. Millimeter-perfect craftsmanship that rivals the best Italian factories.",
    date: "April 2026",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150",
  },
  {
    id: "test-3",
    name: "Dr. Ananya Iyer",
    role: "Chief Cardiologist",
    location: "Golf Course Extension Road",
    rating: 5,
    text: "We wanted a home that would feel calming after high-stress hospital hours. The designers at Paimaish listened, chose a beautiful off-white plaster theme, and added warm lighting profiles that are pure bliss. It feels like returning to an ultra-luxury boutique resort daily.",
    date: "May 2026",
    avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=150",
  },
];

// 4. FAQ
export const FAQs: FAQItem[] = [
  {
    id: "faq-1",
    question: "What is the typical timeline for an end-to-end turnkey interior project?",
    answer: "A standard 3 BHK apartment takes between 10 to 12 weeks, while larger penthouses and villas take 14 to 18 weeks. This covers thorough initial layout selection, custom factory fabrication, delivery, civil adjustments, styling, and final handover.",
  },
  {
    id: "faq-2",
    question: "How does Paimaish guarantee execution quality and precision?",
    answer: "All our modular systems-including kitchen shutters, glass wardrobes, and carcass panels-are precision-fabricated on top-tier high-accuracy CNC machinery. Our on-site supervisors use laser leveling for millimeter-perfect alignment, and we enforce a rigorous 80-point inspection check before hand-over.",
  },
  {
    id: "faq-3",
    question: "How does the Live Cost Estimator work?",
    answer: "Our estimator is calibrated with current premium and luxury material index rates in Gurugram and surrounding regions. It breaks down costs based on space configurations, specific items, and luxury tiers—ranging from our highly refined Classic package up to highly custom Bespoke Opulence.",
  },
  {
    id: "faq-4",
    question: "Do you offer post-installation warranties?",
    answer: "Absolutely. We stand behind our work. All our bespoke kitchen and wardrobe hardware, profile systems, and engineered wood works come with a comprehensive 10-year manufacturer-backed warranty on physical integrity.",
  },
  {
    id: "faq-5",
    question: "Can I choose my own smart appliances or does the package bundle them?",
    answer: "We support both. We partner directly with premium brands like Hafele, Siemens, and Miele to offer bundled integrations. However, if you have already sourced custom appliances, our design studio will configure custom millwork matching your precise device manuals.",
  }
];

// 5. COST ESTIMATION PARAMETERS
export interface SpacePriceConfig {
  name: string;
  baseSqFt: number;
  multiplier: number;
}

export const BHK_CONFIGS: Record<string, SpacePriceConfig> = {
  "1-bhk": { name: "1 BHK Apartment", baseSqFt: 650, multiplier: 1.0 },
  "2-bhk": { name: "2 BHK Apartment", baseSqFt: 1100, multiplier: 1.4 },
  "3-bhk": { name: "3 BHK Apartment", baseSqFt: 1600, multiplier: 1.85 },
  "4-bhk": { name: "4 BHK Spacious Apartment", baseSqFt: 2200, multiplier: 2.3 },
  "penthouse-villa": { name: "Independent Villa / Penthouse", baseSqFt: 3500, multiplier: 3.2 },
  "commercial-office": { name: "Premium Commercial / Workspace", baseSqFt: 1200, multiplier: 1.6 },
};

export interface EstimatorItem {
  id: string;
  name: string;
  icon: string;
  baseCost: number; // cost in INR for base 1BHK / factor
  description: string;
}

export const ESTIMATOR_ITEMS: EstimatorItem[] = [
  {
    id: "kitchen",
    name: "Luxury Modular Kitchen",
    icon: "chef-hat",
    baseCost: 240000,
    description: "Premium counter, dual soft-close drawers, and tall pantry unit.",
  },
  {
    id: "wardrobe-master",
    name: "Master Room Accent Wardrobe",
    icon: "wardrobe",
    baseCost: 110000,
    description: "Glass profile cabinet doors, premium warm ledger strips.",
  },
  {
    id: "wardrobe-secondary",
    name: "Additional Bedroom Closets",
    icon: "closet",
    baseCost: 85000,
    description: "Sliding floor-to-ceiling sleek lacquer-treated cabinets.",
  },
  {
    id: "living-styling",
    name: "Living & Dining Room Styling",
    icon: "armchair",
    baseCost: 160000,
    description: "Designer panelling, custom TV console unit, metal inserts.",
  },
  {
    id: "ceiling-lighting",
    name: "False Ceiling & Ambience Grid",
    icon: "sun",
    baseCost: 70000,
    description: "Full cove ceiling with aluminum profiles and spotlights.",
  },
  {
    id: "painting-paper",
    name: "Elite Painting & Textures",
    icon: "paint-brush",
    baseCost: 60000,
    description: "Stucco texture features, anti-fungal paint, metal trims.",
  },
  {
    id: "flooring-civil",
    name: "Luxury Stonework & Flooring",
    icon: "grid",
    baseCost: 130000,
    description: "Premium large-format vitrified tiling or engineered wood overlay.",
  },
];

export interface QualityPackage {
  id: "classic" | "premium" | "bespoke";
  name: string;
  multiplier: number;
  tagline: string;
  features: string[];
}

export const QUALITY_PACKAGES: QualityPackage[] = [
  {
    id: "classic",
    name: "Classic Elegance",
    multiplier: 1.0,
    tagline: "Highly refined design with supreme materials & durability.",
    features: [
      "BWR commercial laminate shutters",
      "Sturdy Hettich/Sleek hardware systems",
      "Standard quartz countertops (15mm)",
      "Premium acrylic emulsion wall coatings",
      "3-year executive warranty service"
    ]
  },
  {
    id: "premium",
    name: "Premium Grandeur",
    multiplier: 1.45,
    tagline: "High gloss acrylics, glass cabinetry, and enhanced detailing.",
    features: [
      "Anti-fingerprint matte coatings & lacquered acrylics",
      "Sleek aluminum profiles & tinted glass panel doors",
      "German Hafele soft-close automation",
      "Premium Calacatta grade composite stone counter",
      "Accent timber woodwork / designer wood-slats",
      "10-year comprehensive warranty"
    ]
  },
  {
    id: "bespoke",
    name: "Bespoke Opulence",
    multiplier: 2.1,
    tagline: "Ultimate hand-curated design with imported fittings & automation.",
    features: [
      "Exquisite Italian PU leather and metallic lacquer finish",
      "Elite Blum Legrabox soft-motion automated cabinetry",
      "Natural premium marbles / exotic Greek stone surfaces",
      "Smart motion-activated ambient cove lighting strips",
      "Design concierge direct coordination with top architect",
      "Lifetime privileged call-out maintenance support"
    ]
  }
];
