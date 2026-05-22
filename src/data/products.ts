import { Product } from '../types';

export interface DynamicProduct extends Product {
  tag: 'new-arrival' | 'best-seller' | 'limited';
  brand: string;
  imageAlt?: string;
}

export const DYNAMIC_RECORDS: DynamicProduct[] = [
  // --- HOODIES (6 ITEMS) ---
  {
    id: 'h1',
    name: 'Phantom Oversized Hoodie',
    price: 120,
    image: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?q=80&w=800&auto=format&fit=crop',
    category: 'Hoodies',
    rating: 4.9,
    tag: 'new-arrival',
    brand: 'NEXORA ATHLETICS'
  },
  {
    id: 'h2',
    name: 'Sandstorms Boxy Hoodie',
    price: 135,
    image: 'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?q=80&w=800&auto=format&fit=crop',
    category: 'Hoodies',
    rating: 4.8,
    tag: 'best-seller',
    brand: 'NEXORA CORE'
  },
  {
    id: 'h3',
    name: 'Midnight Heavyweight Hoodie',
    price: 150,
    image: 'https://images.unsplash.com/photo-1564557287817-3785e38ec0f5?q=80&w=800&auto=format&fit=crop',
    category: 'Hoodies',
    rating: 5.0,
    tag: 'limited',
    brand: 'NEXORA BOUTIQUE'
  },
  {
    id: 'h4',
    name: 'Alabaster Raw-Hem Hoodie',
    price: 110,
    image: 'https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?q=80&w=800&auto=format&fit=crop',
    category: 'Hoodies',
    rating: 4.7,
    tag: 'new-arrival',
    brand: 'NEXORA ESSENTIALS'
  },
  {
    id: 'h5',
    name: 'Atmospheric Acid-Wash Hoodie',
    price: 165,
    image: 'https://images.unsplash.com/photo-1513258496099-48168024aec0?q=80&w=800&auto=format&fit=crop',
    category: 'Hoodies',
    rating: 4.9,
    tag: 'best-seller',
    brand: 'NEXORA LABS'
  },
  {
    id: 'h6',
    name: 'Distressed Charcoal Hoodie',
    price: 145,
    image: 'https://images.unsplash.com/photo-1609743522653-52354461eb27?q=80&w=800&auto=format&fit=crop',
    category: 'Hoodies',
    rating: 4.8,
    tag: 'limited',
    brand: 'NEXORA LABS'
  },

  // --- SWEATERS (6 ITEMS) ---
  {
    id: 's1',
    name: 'Aoyama Knit High-Neck',
    price: 195,
    image: 'https://images.unsplash.com/photo-1614975058789-41316d0e2e9c?q=80&w=800&auto=format&fit=crop',
    category: 'Sweaters',
    rating: 4.9,
    tag: 'new-arrival',
    brand: 'NEXORA BOUTIQUE'
  },
  {
    id: 's2',
    name: 'Nomad Ribbed Wool Sweater',
    price: 210,
    image: 'https://images.unsplash.com/photo-1574164904299-3a102b110380?q=80&w=800&auto=format&fit=crop',
    category: 'Sweaters',
    rating: 5.0,
    tag: 'limited',
    brand: 'NEXORA LABS'
  },
  {
    id: 's3',
    name: 'Elysium Slate Crewneck',
    price: 180,
    image: 'https://images.unsplash.com/photo-1620799139507-2a76f79a2f4d?q=80&w=800&auto=format&fit=crop',
    category: 'Sweaters',
    rating: 4.7,
    tag: 'best-seller',
    brand: 'NEXORA ESSENTIALS'
  },
  {
    id: 's4',
    name: 'Tuscan Sun Cozy Knit',
    price: 220,
    image: 'https://images.unsplash.com/photo-1517231925375-be9b880c2f60?q=80&w=800&auto=format&fit=crop',
    category: 'Sweaters',
    rating: 4.8,
    tag: 'new-arrival',
    brand: 'NEXORA CORE'
  },
  {
    id: 's5',
    name: 'Vintage Mock-Neck Pullover',
    price: 240,
    image: 'https://images.unsplash.com/photo-1578587018452-892bacefd3f2?q=80&w=800&auto=format&fit=crop',
    category: 'Sweaters',
    rating: 4.9,
    tag: 'best-seller',
    brand: 'NEXORA BOUTIQUE'
  },
  {
    id: 's6',
    name: 'Hanging Alpaca Cardigan',
    price: 265,
    image: 'https://images.unsplash.com/photo-1516762689617-e1cffcef479d?q=80&w=800&auto=format&fit=crop',
    category: 'Sweaters',
    rating: 5.0,
    tag: 'limited',
    brand: 'NEXORA ATHLETICS'
  },

  // --- FOOTWEAR (6 ITEMS) ---
  {
    id: 'f1',
    name: 'Aero Tech Sneaker v2',
    price: 295,
    image: 'https://images.unsplash.com/photo-1608231387042-66d1773070a5?q=80&w=800&auto=format&fit=crop',
    category: 'Footwear',
    rating: 5.0,
    tag: 'limited',
    brand: 'NEXORA LABS'
  },
  {
    id: 'f2',
    name: 'Apex Synth Runner',
    price: 260,
    image: 'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?q=80&w=800&auto=format&fit=crop',
    category: 'Footwear',
    rating: 4.8,
    tag: 'new-arrival',
    brand: 'NEXORA ATHLETICS'
  },
  {
    id: 'f3',
    name: 'Vanguard Street Trainer',
    price: 180,
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=800&auto=format&fit=crop',
    category: 'Footwear',
    rating: 4.7,
    tag: 'best-seller',
    brand: 'NEXORA CORE'
  },
  {
    id: 'f4',
    name: 'Cloud Craft Cushion Shoe',
    price: 210,
    image: 'https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?q=80&w=800&auto=format&fit=crop',
    category: 'Footwear',
    rating: 4.9,
    tag: 'new-arrival',
    brand: 'NEXORA ESSENTIALS'
  },
  {
    id: 'f5',
    name: 'Monolith Tactical Boot',
    price: 380,
    image: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?q=80&w=800&auto=format&fit=crop',
    category: 'Footwear',
    rating: 5.0,
    tag: 'limited',
    brand: 'NEXORA BOUTIQUE'
  },
  {
    id: 'f6',
    name: 'Desert Marauder Boot',
    price: 320,
    image: 'https://images.unsplash.com/photo-1539185441755-769473a23570?q=80&w=800&auto=format&fit=crop',
    category: 'Footwear',
    rating: 4.9,
    tag: 'best-seller',
    brand: 'NEXORA LABS'
  },

  // --- CYBER UTILITY (5 ITEMS) ---
  {
    id: 'cu1',
    name: 'Cybernetic Utility Vest',
    price: 245,
    image: 'https://images.unsplash.com/photo-1542272454315-4c01d7abdf4a?q=80&w=800&auto=format&fit=crop',
    category: 'Cyber Utility',
    rating: 4.9,
    tag: 'limited',
    brand: 'NEXORA LABS'
  },
  {
    id: 'cu2',
    name: 'Kevlar Tech Harness',
    price: 195,
    image: 'https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?q=80&w=800&auto=format&fit=crop',
    category: 'Cyber Utility',
    rating: 4.8,
    tag: 'new-arrival',
    brand: 'NEXORA LABS'
  },
  {
    id: 'cu3',
    name: 'Metamorphic Tech Parka',
    price: 380,
    image: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?q=80&w=800&auto=format&fit=crop',
    category: 'Cyber Utility',
    rating: 5.0,
    tag: 'limited',
    brand: 'NEXORA LABS'
  },
  {
    id: 'cu4',
    name: 'Tactical Recon Jacket',
    price: 410,
    image: 'https://images.unsplash.com/photo-1495105787522-5334e3ffa0ef?q=80&w=800&auto=format&fit=crop',
    category: 'Cyber Utility',
    rating: 4.9,
    tag: 'new-arrival',
    brand: 'NEXORA BOUTIQUE'
  },
  {
    id: 'cu5',
    name: 'Sub-Zero Combat Shell',
    price: 460,
    image: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?q=80&w=800&auto=format&fit=crop',
    category: 'Cyber Utility',
    rating: 5.0,
    tag: 'best-seller',
    brand: 'NEXORA LABS'
  },

  // --- OVERSIZED TEES (3 ITEMS) ---
  {
    id: 't1',
    name: 'Studio Oversized Tee',
    price: 75,
    image: 'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?q=80&w=800&auto=format&fit=crop',
    category: 'Oversized Tees',
    rating: 4.8,
    tag: 'best-seller',
    brand: 'NEXORA CORE'
  },
  {
    id: 't2',
    name: 'Eclipse Essential Tee',
    price: 65,
    image: 'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?q=80&w=800&auto=format&fit=crop',
    category: 'Oversized Tees',
    rating: 4.7,
    tag: 'new-arrival',
    brand: 'NEXORA ESSENTIALS'
  },
  {
    id: 't3',
    name: 'Cyberpunk Graphic Tee',
    price: 85,
    image: 'https://images.unsplash.com/photo-1523398002811-999aa8d951f5?q=80&w=800&auto=format&fit=crop',
    category: 'Oversized Tees',
    rating: 4.9,
    tag: 'limited',
    brand: 'NEXORA ATHLETICS'
  },

  // --- ACCESSORIES (4 ITEMS) ---
  {
    id: 'a1',
    name: 'Tactical Matte Belt',
    price: 45,
    image: 'https://images.unsplash.com/photo-1611080922880-998851413a1e?q=80&w=800&auto=format&fit=crop',
    category: 'Accessories',
    rating: 4.6,
    tag: 'best-seller',
    brand: 'NEXORA ESSENTIALS'
  },
  {
    id: 'a2',
    name: 'Modular Chest Rig',
    price: 135,
    image: 'https://images.unsplash.com/photo-1511556532299-8f662fc26c06?q=80&w=800&auto=format&fit=crop',
    category: 'Accessories',
    rating: 4.9,
    tag: 'new-arrival',
    brand: 'NEXORA LABS'
  },
  {
    id: 'a3',
    name: 'Obsidian Cargo Pants',
    price: 185,
    image: 'https://images.unsplash.com/photo-1550639525-c97d455acf70?q=80&w=800&auto=format&fit=crop',
    category: 'Accessories',
    rating: 4.8,
    tag: 'best-seller',
    brand: 'NEXORA CORE'
  },
  {
    id: 'a4',
    name: 'Archival Wool Trenchcoat',
    price: 450,
    image: 'https://images.unsplash.com/photo-1544022613-e87ca75a784a?q=80&w=800&auto=format&fit=crop',
    category: 'Accessories',
    rating: 5.0,
    tag: 'limited',
    brand: 'NEXORA BOUTIQUE'
  }
];

export const DYNAMIC_PRODUCTS: DynamicProduct[] = DYNAMIC_RECORDS;

export const POPULAR_BRANDS = [
  'NEXORA LABS',
  'NEXORA ESSENTIALS',
  'NEXORA BOUTIQUE',
  'NEXORA CORE',
  'NEXORA ATHLETICS'
];

export const TRENDING_SEARCHES = [
  'Tech Parka',
  'Utility Vest',
  'Oversized Hoodie',
  'Archival Trench',
  'Aero Sneakers'
];
