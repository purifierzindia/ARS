
export const WEB3FORMS_ACCESS_KEY = "c7bda570-d2df-47ab-a062-dfa7f3cc0465";

export const CONTACT_INFO = {
  phone: "9667551581",
  phoneDisplay: "96675 51581",
  whatsappLink: "https://wa.me/919667551581",
  location: "Delhi NCR, India",
  serviceAreas: ["Delhi", "Noida", "Ghaziabad", "Gurgaon", "Faridabad"]
};

export const SERVICES = [
  {
    title: "RO Service @ ₹99",
    description: "Comprehensive cleaning and checkup.",
    features: ["Doorstep service", "Genuine filters check", "Same-day visit"],
    icon: "service"
  },
  {
    title: "RO Repair",
    description: "Expert repair for all RO brands.",
    features: ["Motor repair", "Membrane replacement", "Leakage fix"],
    icon: "repair"
  },
  {
    title: "Installation",
    description: "Professional mounting and setup.",
    features: ["New RO installation", "Re-installation", "Leak-proof setup"],
    icon: "install"
  },
  {
    title: "AMC Plans",
    description: "Annual Maintenance Contracts.",
    features: ["Priority support", "Scheduled visits", "Spare parts included"],
    icon: "amc"
  }
];

export const SPECIAL_OFFER = {
  title: "Copper RO Sale",
  price: "₹3699",
  features: [
    "RO + UF + TDS + Copper Alkaline",
    "12L Storage Tank",
    "Free Delivery",
    "1 Year Warranty",
    "Same-Day Delivery"
  ]
};

export interface ROModelItem {
  id: string;
  name: string;
  colorName: string;
  colorHex: string;
  tagline: string;
  category: 'all' | 'popular' | 'luxury' | 'copper' | 'budget';
  badge?: string;
  price: number;
  originalPrice: number;
  capacity: string;
  technology: string;
  warranty: string;
  features: string[];
  popular?: boolean;
  image?: string;
  fallbackImage?: string;
  modelDesignType?: 'aroma' | 'swift' | 'omega' | 'astar' | 'sage' | 'curvv' | 'glanza' | 'era' | 'innovica' | 'genius' | 'utc';
}

export const RO_MODELS: ROModelItem[] = [
  {
    id: "aroma-black",
    name: "Aroma RO Water Purifier",
    colorName: "Matte Black",
    colorHex: "#1e293b",
    tagline: "Smart LED Display with Zinc + Copper + Alkaline Technology",
    category: "luxury",
    badge: "🔥 Best Seller",
    price: 6499,
    originalPrice: 12999,
    capacity: "10-12 Litres",
    technology: "RO + UV + TDS + Zinc + Copper + Alkaline",
    warranty: "1 Year Complete Warranty",
    image: "https://i.postimg.cc/Y2gp0n3b/IMG-20260802-WA0006(1).jpg",
    fallbackImage: "/images/model-2.jpg",
    features: [
      "Smart LED Display indicators (Power, Purifying, Full)",
      "Triple Enrichment: Zinc + Copper + Alkaline",
      "Powered by Innovation - Sleek Matte Black Body",
      "Food Grade 10-12L Antibacterial Tank"
    ],
    popular: true
  },
  {
    id: "aroma-pink",
    name: "Aroma RO Water Purifier",
    colorName: "Blush Pink / Rose Gold",
    colorHex: "#e2b6a6",
    tagline: "Designer Blush Pink Finish with Smart LED & Alkaline Boost",
    category: "luxury",
    badge: "✨ Designer Edition",
    price: 6999,
    originalPrice: 13999,
    capacity: "10-12 Litres",
    technology: "RO + UV + TDS + Zinc + Copper + Alkaline",
    warranty: "1 Year Complete Warranty",
    image: "https://i.postimg.cc/m2sTHYXj/IMG-20260802-WA0016(1).jpg",
    fallbackImage: "/images/model-5.jpg",
    features: [
      "Exclusive Blush Pink / Pastel Rose Gold exterior",
      "Smart LED Display with status indicators",
      "Active Copper, Zinc & pH Alkaline balancing",
      "High TDS water purification up to 2000 ppm"
    ],
    popular: true
  },
  {
    id: "swift-white",
    name: "Swift RO Water Purifier",
    colorName: "Pearl White",
    colorHex: "#f8fafc",
    tagline: "Nexus Series Transparent Upper Cabinet & Diaphragm Pump",
    category: "popular",
    badge: "⭐ Top Rated",
    price: 5499,
    originalPrice: 10999,
    capacity: "10-12 Litres",
    technology: "RO + UV + UF + TDS + Copper Alkaline",
    warranty: "1 Year Complete Warranty",
    image: "https://i.postimg.cc/pXHPFfGs/IMG-20260802-WA0005(1).jpg",
    fallbackImage: "/images/model-1.jpg",
    features: [
      "100% Pure Water with Transparent Filter Chamber",
      "Heavy-duty Diaphragm Booster Pump",
      "Copper Alkaline Infusion Technology",
      "Visible Water Level Indicator"
    ],
    popular: true
  },
  {
    id: "swift-black",
    name: "Swift RO Water Purifier",
    colorName: "Midnight Black",
    colorHex: "#0f172a",
    tagline: "Nexus Aquafresh Copper Alkaline with Geometric Accent",
    category: "popular",
    badge: "⚡ Fast Flow",
    price: 5499,
    originalPrice: 10999,
    capacity: "10-12 Litres",
    technology: "RO + UV + UF + TDS + Copper Alkaline",
    warranty: "1 Year Complete Warranty",
    image: "https://i.postimg.cc/GhCbyF7z/IMG-20260802-WA0017(1).jpg",
    fallbackImage: "/images/model-6.jpg",
    features: [
      "Next Generation Nexus Copper Alkaline cartridge",
      "Transparent top module for easy filter inspection",
      "Heavy Duty 24V SMPS with surge protection",
      "Antimicrobial storage tank"
    ]
  },
  {
    id: "omega-white",
    name: "Omega Pro+ Luxury Edition",
    colorName: "Pure White & Cyan",
    colorHex: "#f1f5f9",
    tagline: "Luxury Edition with Taste of Purity & FDA/CE Certification",
    category: "budget",
    badge: "💰 Best Value",
    price: 4499,
    originalPrice: 8999,
    capacity: "10-12 Litres",
    technology: "RO + UV + TDS + Zinc Copper Alkaline",
    warranty: "1 Year Complete Warranty",
    image: "https://i.postimg.cc/5NVfCB7R/IMG-20260802-WA0009(2).jpg",
    fallbackImage: "/images/model-4.jpg",
    features: [
      "3-in-1 Triple Power Zinc + Copper + Alkaline",
      "Powerful Multi-Stage Filtration Process",
      "Dry Run Protection & Intelligent Auto-Rinse",
      "Transparent Upper Cabinet with Clear Sediment Filter"
    ],
    popular: true
  },
  {
    id: "omega-black",
    name: "Omega Pro+ Luxury Edition",
    colorName: "Obsidian Black & Bronze",
    colorHex: "#18181b",
    tagline: "Luxury Edition with 3-in-1 Mineral Infusion & Chrome Tap",
    category: "popular",
    badge: "🏆 Luxury Look",
    price: 4999,
    originalPrice: 9999,
    capacity: "10-12 Litres",
    technology: "RO + UV + TDS + Zinc Copper Alkaline",
    warranty: "1 Year Complete Warranty",
    image: "https://i.postimg.cc/TY6TDV7k/IMG-20260802-WA0007(1).jpg",
    fallbackImage: "/images/model-3.jpg",
    features: [
      "Natural Alkaline & Taste Enhancer technology",
      "Self-suction high pressure booster pump",
      "FDA/CE tested food-grade components",
      "Luxury bronze geometric finish"
    ]
  },
  {
    id: "a-star",
    name: "A-Star RO Water Purifier",
    colorName: "Glossy Black & Copper",
    colorHex: "#27272a",
    tagline: "Flow Life Next Gen Technology with 3-Layer Protection",
    category: "popular",
    badge: "⭐ Next Gen",
    price: 5499,
    originalPrice: 10999,
    capacity: "10-12 Litres",
    technology: "RO + UV + UF + TDS + Zinc Copper Alkaline",
    warranty: "1 Year Complete Warranty",
    image: "https://i.postimg.cc/PrjdwW3B/IMG-20260816-WA0010.jpg",
    fallbackImage: "/images/model-16.jpg",
    features: [
      "3-Layer Protection: Zinc, Copper, Alkaline",
      "Next Gen filtration with intelligent auto-rinse",
      "Multi-stage mineral retention for sweet water taste",
      "Transparent dome with visible filter cartridges"
    ]
  },
  {
    id: "sage-white",
    name: "Aquax Sage RO Water Purifier",
    colorName: "Glacier White & Royal Blue",
    colorHex: "#ffffff",
    tagline: "Smart Edifying LED Display with Zinc Enriched Ions",
    category: "luxury",
    badge: "💎 Smart LED",
    price: 5999,
    originalPrice: 11999,
    capacity: "12-15 Litres",
    technology: "RO + UV + UF + TDS + Zinc Copper Alkaline",
    warranty: "1 Year Complete Warranty",
    image: "https://i.postimg.cc/8PST6RXS/IMG-20260809-WA0004.jpg",
    fallbackImage: "/images/model-8.jpg",
    features: [
      "Smart Edifying LED Display Panel (Power, Purify, Full)",
      "Zinc Enriched Ions + Active Copper + Alkaline",
      "High storage 15L capacity cabinet",
      "Designer chrome faucet with splash-free flow"
    ]
  },
  {
    id: "sage-black",
    name: "Aquax Sage RO Water Purifier",
    colorName: "Midnight Black & Bronze",
    colorHex: "#111827",
    tagline: "Smart Edifying LED Display with Triple Power Minerals",
    category: "luxury",
    badge: "💎 Smart LED",
    price: 5999,
    originalPrice: 11999,
    capacity: "12-15 Litres",
    technology: "RO + UV + UF + TDS + Zinc Copper Alkaline",
    warranty: "1 Year Complete Warranty",
    image: "https://i.postimg.cc/WbvskGYP/IMG-20260809-WA0003.jpg",
    fallbackImage: "/images/model-7.jpg",
    features: [
      "Smart Edifying LED Display with status lights",
      "Zinc Enriched Active Alkaline mineral cartridge",
      "Heavy duty RO membrane removes 99.9% heavy metals",
      "Stunning Matte Black & Bronze dual tone"
    ]
  },
  {
    id: "curvv-white",
    name: "Curvv Organic Series RO",
    colorName: "Arctic White & Rose Trim",
    colorHex: "#fafafa",
    tagline: "Organic Series Heavy Metal Removed & Essential Minerals",
    category: "luxury",
    badge: "🌿 15L Organic Tank",
    price: 5999,
    originalPrice: 11999,
    capacity: "15 Litres",
    technology: "RO + UV + TDS + Zinc Copper Alkaline",
    warranty: "1 Year Complete Warranty",
    image: "https://i.postimg.cc/WbvskGYV/IMG-20260809-WA0005.jpg",
    fallbackImage: "/images/model-9.jpg",
    features: [
      "Extra large 15 Litres food-grade storage capacity",
      "Smart LED Indicator with multi-stage verification",
      "Organic Series - Tested for heavy metal removal",
      "Retains essential natural minerals & electrolytes"
    ],
    popular: true
  },
  {
    id: "curvv-black",
    name: "Curvv Organic Series RO",
    colorName: "Velvet Black & Rose Trim",
    colorHex: "#09090b",
    tagline: "15L Jumbo Organic Series with Smart LED & Zinc Copper",
    category: "luxury",
    badge: "🌿 15L Organic Tank",
    price: 5999,
    originalPrice: 11999,
    capacity: "15 Litres",
    technology: "RO + UV + TDS + Zinc Copper Alkaline",
    warranty: "1 Year Complete Warranty",
    image: "https://i.postimg.cc/fTfDjV1Q/IMG-20260809-WA0010.jpg",
    fallbackImage: "/images/model-14.jpg",
    features: [
      "15 Litres large antibacterial water storage",
      "Smart LED Indicator with digital status alerts",
      "Active Zinc + Copper + Alkaline 3-in-1 cartridge",
      "Heavy metal protection & chemical-free purification"
    ]
  },
  {
    id: "glanza",
    name: "Glanza Next Gen RO",
    colorName: "Dual Tone Black & Gold",
    colorHex: "#1c1917",
    tagline: "Digital LED Display with Superior Power of Alkaline",
    category: "luxury",
    badge: "👑 Digital LED",
    price: 6499,
    originalPrice: 12999,
    capacity: "10-12 Litres",
    technology: "RO + UV + TDS + Zinc Copper Alkaline",
    warranty: "1 Year Complete Warranty",
    image: "https://i.postimg.cc/c4SdnRkd/IMG-20260816-WA0009.jpg",
    fallbackImage: "/images/model-15.jpg",
    features: [
      "Digital LED Display with multi-mode indicators",
      "Flow Life Superior Power of Alkaline technology",
      "Next Gen honeycomb design with gold accent",
      "High recovery membrane with long filter life"
    ]
  },
  {
    id: "era-urban-grey",
    name: "Aqua Era Elite Series RO",
    colorName: "Urban Grey & Silver",
    colorHex: "#4b5563",
    tagline: "Pure. Premium. Powerful. with Fluted Aesthetic & Tap",
    category: "luxury",
    badge: "✨ Elite Series",
    price: 6999,
    originalPrice: 13999,
    capacity: "9-10 Litres",
    technology: "RO + UV + TDS + Multi Stage Purification",
    warranty: "1 Year Complete Warranty",
    image: "https://i.postimg.cc/c4SdnRkx/IMG-20260809-WA0006.jpg",
    fallbackImage: "/images/model-10.jpg",
    features: [
      "Contemporary fluted acrylic front glass design",
      "Urban Grey matte body with chrome push-lever tap",
      "'Drink on Time' smart indicator alert system",
      "Multi-stage high purity ultra-filtration"
    ],
    popular: true
  },
  {
    id: "innovica",
    name: "Aqua Innovica Lavish Series",
    colorName: "Lavish Matte Black & Rose Gold",
    colorHex: "#171717",
    tagline: "Luxurious Significance with 3-in-1 Zinc Copper Alkaline",
    category: "luxury",
    badge: "👑 Ultra Luxury",
    price: 7999,
    originalPrice: 15999,
    capacity: "10-12 Litres",
    technology: "RO + UV + TDS + Zinc Copper Alkaline",
    warranty: "1 Year Complete Warranty",
    image: "https://i.postimg.cc/X7bnCf1N/IMG-20260809-WA0007.jpg",
    fallbackImage: "/images/model-11.jpg",
    features: [
      "Lavish Luxurious Significance designer cabinet",
      "3-in-1 Zinc + Copper + Alkaline natural mineralizer",
      "Dust-proof enclosed cabinet with front water dispenser",
      "LED status indicators for Power, Purifying & Full"
    ],
    popular: true
  },
  {
    id: "genius",
    name: "Genius Smart LED RO",
    colorName: "Matte Black & Copper Bronze",
    colorHex: "#1c1917",
    tagline: "Smart LED Display with Built-in Lever Dispenser",
    category: "luxury",
    badge: "🔥 Smart Dispenser",
    price: 7499,
    originalPrice: 14999,
    capacity: "10-12 Litres",
    technology: "RO + UV + TDS + Zinc Copper Alkaline",
    warranty: "1 Year Complete Warranty",
    image: "https://i.postimg.cc/RVBvH7pV/IMG-20260809-WA0008.jpg",
    fallbackImage: "/images/model-12.jpg",
    features: [
      "Smart LED Display with automated health monitors",
      "Integrated push-lever one-touch water dispenser",
      "Guaranteed best quality high performance booster pump",
      "Transparent water reserve view panel"
    ],
    popular: true
  },
  {
    id: "aqua-c3",
    name: "Aqua C3 UTC Water Purifier",
    colorName: "Modular Dual Tone (Black / White)",
    colorHex: "#334155",
    tagline: "Under-The-Counter (UTC) Concealed RO with Pressure Tank",
    category: "luxury",
    badge: "💎 Under-Sink UTC",
    price: 8999,
    originalPrice: 17999,
    capacity: "10 Litres Pressurized Tank",
    technology: "Under-Counter RO + UV + TDS + Alkaline + SS Faucet",
    warranty: "1 Year Complete Warranty",
    image: "https://i.postimg.cc/dtjwmhgM/IMG-20260809-WA0009.jpg",
    fallbackImage: "/images/model-13.jpg",
    features: [
      "Under-the-counter concealed installation saves kitchen space",
      "Sleek and contemporary compact cabinet with LED lights",
      "Includes external hydropneumatic pressurized tank",
      "Stainless steel designer counter faucet included"
    ],
    popular: true
  }
];
