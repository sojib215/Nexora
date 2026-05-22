import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, ShoppingBag, Star, Heart, ArrowRight, Sparkles, Sliders } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { DYNAMIC_PRODUCTS } from '../data/products';

// Define the categories info
const CATEGORIES_INFO = [
  {
    key: 'Oversized Tees',
    title: 'Oversized Tees',
    subtitle: 'Relatively loose, draping forms for premium ease.',
    image: 'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?q=80&w=800&auto=format&fit=crop',
    tag: 'Classic'
  },
  {
    key: 'Hoodies',
    title: 'Hoodies',
    subtitle: 'Thick organic heavyweight cotton formulations.',
    image: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?q=80&w=800&auto=format&fit=crop',
    tag: 'Drop Selected'
  },
  {
    key: 'Sweaters',
    title: 'Sweaters',
    subtitle: 'Intricately knit alpaca and merino wool layers.',
    image: 'https://images.unsplash.com/photo-1614975058789-41316d0e2e9c?q=80&w=800&auto=format&fit=crop',
    tag: 'Hand-Finished'
  },
  {
    key: 'Footwear',
    title: 'Footwear',
    subtitle: 'Vanguard, athletic, and rugged silhouette options.',
    image: 'https://images.unsplash.com/photo-1608231387042-66d1773070a5?q=80&w=800&auto=format&fit=crop',
    tag: 'Vanguard series'
  },
  {
    key: 'Cyber Utility',
    title: 'Cyber Utility',
    subtitle: 'Modular technical jackets, tactical combat structures.',
    image: 'https://images.unsplash.com/photo-1542272454315-4c01d7abdf4a?q=80&w=800&auto=format&fit=crop',
    tag: 'Auto Rotating'
  },
  {
    key: 'Accessories',
    title: 'Accessories',
    subtitle: 'Accented modular components, belts, chest rigs.',
    image: 'https://images.unsplash.com/photo-1611080922880-998851413a1e?q=80&w=800&auto=format&fit=crop',
    tag: 'Modular'
  }
];

// Rotating Unsplash photos for the Cyber Utility card
const CYBER_UTILITY_PHOTOS = [
  'https://images.unsplash.com/photo-1542272454315-4c01d7abdf4a?q=80&w=800&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?q=80&w=800&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1551028719-00167b16eac5?q=80&w=800&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1495105787522-5334e3ffa0ef?q=80&w=800&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1507679799987-c73779587ccf?q=80&w=800&auto=format&fit=crop'
];

export default function FeaturedCategories() {
  const { addToCart } = useCart();
  
  // Rotating banner for Cyber Utility (triggered every 2 seconds)
  const [cyberPhotoIndex, setCyberPhotoIndex] = useState(0);
  
  // Interactive selected category block (default null, "well hidden")
  const [activeCategory, setActiveCategory] = useState<string | null>(null);

  // Favorites collection state
  const [favorites, setFavorites] = useState<string[]>([]);
  const [selectedSizes, setSelectedSizes] = useState<Record<string, string>>({});

  // Dynamic Anchor Ref for auto-scroll UX helper
  const drawerAnchorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const interval = setInterval(() => {
      setCyberPhotoIndex((prev) => (prev + 1) % CYBER_UTILITY_PHOTOS.length);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  // Smooth scroll helper when drawer arrives
  useEffect(() => {
    if (activeCategory && drawerAnchorRef.current) {
      setTimeout(() => {
        drawerAnchorRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 300);
    }
  }, [activeCategory]);

  const toggleFavorite = (productId: string) => {
    setFavorites((prev) =>
      prev.includes(productId) ? prev.filter((id) => id !== productId) : [...prev, productId]
    );
  };

  const getFilteredProductsOfCategory = (categoryKey: string) => {
    return DYNAMIC_PRODUCTS.filter(
      (p) => p.category.toLowerCase() === categoryKey.toLowerCase()
    );
  };

  return (
    <section id="collections" className="py-24 px-6 md:px-12 max-w-[1400px] mx-auto bg-[#FAF9F6] border-t border-black/[0.05]">
      
      {/* Editorial Title */}
      <div className="flex flex-col md:flex-row justify-between items-end mb-16 border-b border-black/10 pb-8">
        <div>
          <span className="text-[#C5A880] text-[9px] uppercase tracking-[0.35em] font-extrabold block mb-2">
            // CURATED ARCHIVES & DYNAMIC SECTIONS
          </span>
          <h2 className="font-display text-4xl md:text-5xl italic font-light text-[#111111] tracking-tight">
            Curated Form Classifications
          </h2>
          <p className="text-gray-400 text-[10px] font-mono mt-1 uppercase tracking-widest">
            Click on any archive configuration to inspect hidden silhouettes.
          </p>
        </div>
        <div className="flex items-center gap-2 mt-4 md:mt-0 font-mono text-[9px] uppercase tracking-widest text-[#C5A880]">
          <span className="w-1.5 h-1.5 bg-[#C5A880] rounded-full animate-ping" />
          <span>Interactive Vault Engine v2.0</span>
        </div>
      </div>

      {/* Grid structure for the Categories */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {CATEGORIES_INFO.map((category) => {
          const isCyber = category.key === 'Cyber Utility';
          const itemsCount = getFilteredProductsOfCategory(category.key).length;
          const isSelected = activeCategory === category.key;

          return (
            <motion.div
              layoutId={`card-${category.key}`}
              key={category.key}
              onClick={() => {
                // If it is already selected, close it. Otherwise open.
                setActiveCategory(activeCategory === category.key ? null : category.key);
              }}
              whileHover={{ y: -6 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className={`group relative h-[380px] overflow-hidden bg-[#1E1E1E] border cursor-pointer select-none ${
                isSelected 
                  ? 'border-[#C5A880] ring-1 ring-[#C5A880]' 
                  : 'border-black/5 hover:border-black/20'
              }`}
            >
              {/* Image renderer with linear slider helper on Cyber Utility */}
              {isCyber ? (
                <div className="absolute inset-0 w-full h-full bg-neutral-900">
                  <AnimatePresence mode="popLayout">
                    <motion.img
                      key={cyberPhotoIndex}
                      src={CYBER_UTILITY_PHOTOS[cyberPhotoIndex]}
                      alt="Cyber Utility Slide"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 0.8 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 1, ease: 'linear' }}
                      className="absolute inset-0 w-full h-full object-cover grayscale-[30%] group-hover:grayscale-0"
                    />
                  </AnimatePresence>
                </div>
              ) : (
                <img
                  src={category.image}
                  alt={category.title}
                  className="absolute inset-0 w-full h-full object-cover grayscale-[50%] group-hover:grayscale-0 group-hover:scale-103 transition-all duration-[1200ms] ease-out opacity-80"
                />
              )}

              {/* Minimal Gradient wash for typography readability */}
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/35 to-transparent z-10" />

              {/* Status Header pill */}
              <div className="absolute top-6 left-6 z-20 flex justify-between items-center right-6">
                <span className="px-2.5 py-1 bg-white/95 backdrop-blur-xs text-[8px] font-extrabold uppercase tracking-widest text-[#111111] shadow-xs">
                  {category.tag}
                </span>
                {isCyber && (
                  <span className="font-mono text-[7.5px] uppercase tracking-widest text-[#C5A880] font-black bg-black/50 px-2 py-1">
                    [Photo Auto-Rotation]
                  </span>
                )}
              </div>

              {/* Card Meta Content */}
              <div className="absolute inset-x-8 bottom-8 z-20 flex flex-col">
                <span className="text-[#C5A880] text-[8.5px] uppercase tracking-[0.25em] font-extrabold mb-1">
                  ARCHIVES // {itemsCount} PROFILE{itemsCount !== 1 ? 'S' : ''}
                </span>
                
                <h3 className="text-2xl font-display italic text-white font-light tracking-wide mb-2 flex items-center gap-2">
                  <span>{category.title}</span>
                  <ArrowRight size={14} className="opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300 text-[#C5A880]" />
                </h3>
                
                <p className="text-zinc-400 text-[10.5px] leading-relaxed line-clamp-2 pr-4">
                  {category.subtitle}
                </p>

                <div className="mt-4 pt-4 border-t border-white/10 flex items-center justify-between">
                  <span className="text-[9px] uppercase tracking-widest font-black text-[#C5A880] group-hover:text-white transition-colors">
                    {isSelected ? 'COLLAPSE RETRIEVAL' : 'RETRIEVE SILHOUETTES'}
                  </span>
                  <span className="w-5 h-5 border border-white/20 rounded-full flex items-center justify-center text-white/50 group-hover:text-white group-hover:border-white transition-all text-[10px] font-mono">
                    {isSelected ? '−' : '+'}
                  </span>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Anchor Ref for Scroll into view */}
      <div ref={drawerAnchorRef} className="h-2" />

      {/* REACTIVE ACTIVE PORT (THE DYNAMIC ARCHIVE DRAWER) */}
      <AnimatePresence mode="wait">
        {activeCategory && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ type: 'spring', damping: 25, stiffness: 120 }}
            className="overflow-hidden mt-14"
          >
            <div className="bg-white border border-black/10 p-6 md:p-12 relative shadow-xl">
              
              {/* Subtle tech background grids */}
              <div className="absolute inset-0 bg-[radial-gradient(#111111_[0.75px],transparent_0.75px)] [background-size:16px_16px] opacity-[0.03] pointer-events-none" />

              {/* Drawer Top Header Row */}
              <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-center mb-10 border-b border-black/5 pb-6">
                <div>
                  <div className="flex items-center gap-2 mb-1.5">
                    <Sparkles size={13} className="text-[#C5A880]" />
                    <span className="text-[9px] uppercase tracking-[0.3em] font-extrabold text-[#C5A880]">
                      SECURE RETRIEVAL PORT ACTIVE
                    </span>
                  </div>
                  <h4 className="font-display italic text-3xl font-light text-[#111111]">
                    Archive Profile Collection: {activeCategory}
                  </h4>
                </div>

                <div className="flex items-center gap-4 mt-4 md:mt-0">
                  <span className="text-[9px] text-gray-400 font-mono uppercase">
                    RESOLVED ({getFilteredProductsOfCategory(activeCategory).length} SILHOUETTES FOUND)
                  </span>
                  <button
                    onClick={() => setActiveCategory(null)}
                    className="flex items-center gap-2 px-4 py-2 bg-[#111111] hover:bg-[#C5A880] text-white font-extrabold text-[9px] uppercase tracking-[0.2em] transition-colors cursor-pointer"
                  >
                    <X size={12} />
                    <span>CLOSE DRAWER</span>
                  </button>
                </div>
              </div>

              {/* Dynamic Sub product inventory */}
              {getFilteredProductsOfCategory(activeCategory).length === 0 ? (
                <div className="text-center py-16">
                  <p className="font-display italic text-gray-400 text-lg mb-2">No silhouettes loaded for {activeCategory}</p>
                  <p className="text-xs text-gray-500">Inventory update in progress via server hooks.</p>
                </div>
              ) : (
                <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                  {getFilteredProductsOfCategory(activeCategory).map((product, pIdx) => {
                    const isFav = favorites.includes(product.id);
                    const currentSize = selectedSizes[product.id] || 'M';

                    return (
                      <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: pIdx * 0.08, duration: 0.5 }}
                        key={product.id}
                        className="group flex flex-col justify-between border border-black/5 p-4 bg-[#FAF9F6] hover:bg-white hover:shadow-lg transition-all duration-300"
                      >
                        <div>
                          {/* Image Box */}
                          <div className="relative aspect-square sm:aspect-[3/4] bg-neutral-100 overflow-hidden mb-4 border border-black/[0.03]">
                            <img
                              src={product.image}
                              alt={product.name}
                              referrerPolicy="no-referrer"
                              className="w-full h-full object-cover grayscale-[20%] group-hover:grayscale-0 group-hover:scale-103 transition-transform duration-700"
                            />

                            {/* Overlaid Badges */}
                            <div className="absolute top-3 left-3 pointer-events-none">
                              <span className="px-2 py-0.5 bg-[#111111] text-white text-[7.5px] font-bold uppercase tracking-widest">
                                {product.tag}
                              </span>
                            </div>

                            {/* Favorite Button Overlay */}
                            <button
                              onClick={() => toggleFavorite(product.id)}
                              className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/90 shadow-md flex items-center justify-center hover:bg-white text-gray-700 hover:text-red-500 transition-colors cursor-pointer"
                            >
                              <Heart size={12} fill={isFav ? '#ef4444' : 'none'} className={isFav ? 'text-red-500' : ''} />
                            </button>

                            {/* Multi Size selector popup inside card */}
                            <div className="absolute bottom-3 left-3 right-3 opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-300 bg-white/95 backdrop-blur-xs p-1.5 flex items-center justify-between text-[8px] font-bold">
                              <span className="text-gray-400 font-extrabold uppercase ml-1">SLOTS :</span>
                              <div className="flex gap-1.5">
                                {['S', 'M', 'L', 'XL'].map((s) => (
                                  <button
                                    key={s}
                                    onClick={() => setSelectedSizes(prev => ({ ...prev, [product.id]: s }))}
                                    className={`w-5 h-5 flex items-center justify-center border ${
                                      currentSize === s 
                                        ? 'bg-[#111111] text-white border-black' 
                                        : 'border-black/5 hover:bg-black/5 text-[#111111]'
                                    }`}
                                  >
                                    {s}
                                  </button>
                                ))}
                              </div>
                            </div>
                          </div>

                          {/* Info Labels */}
                          <div className="mb-2">
                            <span className="text-[8px] uppercase tracking-widest text-gray-400 font-extrabold block mb-0.5">
                              {product.brand}
                            </span>
                            <h5 className="font-display italic text-lg leading-tight text-[#111111] group-hover:text-[#C5A880] transition-colors">
                              {product.name}
                            </h5>
                          </div>
                        </div>

                        {/* Buy section bar */}
                        <div>
                          <div className="flex justify-between items-center my-3 text-xs border-t border-black/[0.05] pt-3">
                            <span className="font-mono text-sm font-semibold text-[#111111]">${product.price}.00</span>
                            <div className="flex items-center gap-0.5 text-[#C5A880]">
                              <Star size={10} className="fill-[#C5A880]" />
                              <span className="text-[9px] font-bold font-mono">{product.rating}</span>
                            </div>
                          </div>

                          <button
                            onClick={() => addToCart(product, currentSize)}
                            className="w-full py-2.5 bg-[#111111] hover:bg-[#C5A880] text-white font-extrabold text-[8.5px] uppercase tracking-widest transition-colors cursor-pointer flex items-center justify-center gap-2"
                          >
                            <ShoppingBag size={11} />
                            <span>RETRIEVE TO BAG ({currentSize})</span>
                          </button>
                        </div>
                      </motion.div>
                    );
                  })}
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

    </section>
  );
}
