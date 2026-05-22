import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Heart, ShoppingBag, Star, X, Sparkles, ArrowRight } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { DYNAMIC_PRODUCTS, POPULAR_BRANDS, DynamicProduct } from '../data/products';

type ProductFilter = 'all' | 'new-arrival' | 'best-seller' | 'limited';

export default function FeaturedProducts() {
  const { addToCart } = useCart();
  const [activeFilter, setActiveFilter] = useState<ProductFilter>('all');
  const [selectedBrand, setSelectedBrand] = useState<string | null>(null);
  const [sortBy, setSortBy] = useState<'default' | 'price-low' | 'price-high' | 'rating'>('default');
  const [isSorting, setIsSorting] = useState(false);
  const [favorites, setFavorites] = useState<string[]>([]);
  const [selectedSizes, setSelectedSizes] = useState<Record<string, string>>({});

  // Active category state for the detailed slide-over reveal
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  const toggleFavorite = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((favId) => favId !== id) : [...prev, id]
    );
  };

  const changeProductSize = (productId: string, size: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setSelectedSizes((prev) => ({ ...prev, [productId]: size }));
  };

  // Filter based on active tab and optionally selected brand
  const filteredProducts = DYNAMIC_PRODUCTS.filter((product) => {
    const matchesTab = activeFilter === 'all' || product.tag === activeFilter;
    const matchesBrand = !selectedBrand || product.brand === selectedBrand;
    return matchesTab && matchesBrand;
  });

  // Sort filtered products based on selection
  const sortedProducts = [...filteredProducts].sort((a, b) => {
    if (sortBy === 'price-low') {
      return a.price - b.price;
    }
    if (sortBy === 'price-high') {
      return b.price - a.price;
    }
    if (sortBy === 'rating') {
      return b.rating - a.rating;
    }
    return 0; // default
  });

  // Extract exactly ONE representative product per category style from sorted selection
  const representativeProducts: DynamicProduct[] = [];
  const categoriesSeen = new Set<string>();

  sortedProducts.forEach((product) => {
    if (!categoriesSeen.has(product.category)) {
      categoriesSeen.add(product.category);
      representativeProducts.push(product);
    }
  });

  // Get all products inside the currently selected category for the explorer sheet modal
  const relatedCategoryProducts = selectedCategory
    ? DYNAMIC_PRODUCTS.filter(p => p.category.toLowerCase() === selectedCategory.toLowerCase())
    : [];

  // Sort products within the category modal as well for flawless consistency
  const sortedRelatedCategoryProducts = [...relatedCategoryProducts].sort((a, b) => {
    if (sortBy === 'price-low') {
      return a.price - b.price;
    }
    if (sortBy === 'price-high') {
      return b.price - a.price;
    }
    if (sortBy === 'rating') {
      return b.rating - a.rating;
    }
    return 0;
  });

  return (
    <section id="shop" className="py-28 px-6 md:px-12 max-w-[1400px] mx-auto bg-[#FAF9F6]">
      {/* Editorial Header Section */}
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end mb-16 border-b border-black/10 pb-8 gap-8">
        <div>
          <span className="text-[#C5A880] text-[10px] uppercase tracking-[0.35em] font-extrabold block mb-2">
            // FILTER BY DESIGN CATEGORIES
          </span>
          <h2 className="font-display text-4xl md:text-5xl font-light italic text-[#111111] tracking-tight">
            Contemporary Silhouettes
          </h2>
          <p className="text-gray-400 text-[10px] mt-2 font-mono uppercase tracking-widest leading-none">
            Showing representative models. Click to explore full classification.
          </p>
        </div>

        {/* Dynamic Interactive Filter Tabs */}
        <div className="flex flex-wrap gap-4 items-center">
          <div className="flex gap-2 bg-black/[0.03] p-1 border border-black/5 rounded-none">
            {([
              { id: 'all', label: 'All Editions' },
              { id: 'new-arrival', label: 'New Arrivals' },
              { id: 'best-seller', label: 'Best Sellers' },
              { id: 'limited', label: 'Limited Run' }
            ] as const).map((tab) => (
              <button
                key={tab.id}
                onClick={() => {
                  setIsSorting(true);
                  setActiveFilter(tab.id);
                  setSelectedBrand(null); // Reset brand filter on tab change for clean UX
                  setTimeout(() => setIsSorting(false), 450);
                }}
                className={`px-4 py-2 text-[10px] uppercase tracking-[0.15em] font-bold transition-all cursor-pointer ${
                  activeFilter === tab.id
                    ? 'bg-[#111111] text-white shadow-xs'
                    : 'text-gray-400 hover:text-[#111111]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Quick Select Brand Filter */}
          <select
            value={selectedBrand || ''}
            onChange={(e) => {
              setIsSorting(true);
              setSelectedBrand(e.target.value || null);
              setTimeout(() => setIsSorting(false), 450);
            }}
            className="px-4 py-2 bg-transparent border border-black/10 text-[10px] uppercase tracking-[0.15em] font-bold text-[#111111] outline-none hover:border-black/30 transition-colors cursor-pointer"
          >
            <option value="">Filter Brand (All)</option>
            {POPULAR_BRANDS.map((brand) => (
              <option key={brand} value={brand}>
                {brand}
              </option>
            ))}
          </select>

          {/* Product Sorting Dropdown */}
          <select
            value={sortBy}
            onChange={(e) => {
              const val = e.target.value as 'default' | 'price-low' | 'price-high' | 'rating';
              setIsSorting(true);
              setSortBy(val);
              setTimeout(() => setIsSorting(false), 450);
            }}
            className="px-4 py-2 bg-transparent border border-black/10 text-[10px] uppercase tracking-[0.15em] font-bold text-[#111111] outline-none hover:border-black/30 transition-colors cursor-pointer font-sans"
            id="product-sort-dropdown"
          >
            <option value="default">Sort: Default</option>
            <option value="price-low">Price: Low-to-High</option>
            <option value="price-high">Price: High-to-Low</option>
            <option value="rating">Rating: High-to-Low</option>
          </select>
        </div>
      </div>

      {/* Grid Display showing exactly ONE product per category */}
      <motion.div 
        layout
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12"
      >
        <AnimatePresence mode="popLayout">
          {representativeProducts.map((product) => {
            const isFavorited = favorites.includes(product.id);
            const currentSize = selectedSizes[product.id] || 'M';

            // Find how many total items exist in this category to show an interactive badge
            const totalInclass = DYNAMIC_PRODUCTS.filter(p => p.category === product.category).length;

            return (
              <motion.div
                layout
                key={product.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                whileHover={{ y: -6, scale: 1.02 }}
                transition={{
                  type: 'spring',
                  stiffness: 260,
                  damping: 28,
                  layout: { type: 'spring', stiffness: 220, damping: 28 }
                }}
                onClick={() => setSelectedCategory(product.category)}
                className="group flex flex-col justify-between cursor-pointer border border-transparent hover:border-black/5 hover:bg-white hover:shadow-xl p-3 transition-[border-color,background-color,box-shadow] duration-300 ease-out"
              >
                <div>
                  {/* Aspect Square Image Frame Wrapper (Fixed sizing, no clipping) */}
                  <div className="relative aspect-square sm:aspect-[3/4] max-h-[460px] bg-[#EAEAEA] overflow-hidden mb-5 border border-black/5 shadow-xs">
                    
                    {/* Badge panel */}
                    <div className="absolute top-4 left-4 z-20 flex flex-col gap-1.5 pointer-events-none">
                      <span className="px-2.5 py-1 bg-[#111111] text-white text-[8px] font-extrabold uppercase tracking-widest shadow-xs">
                        {product.category}
                      </span>
                      <span className="px-2.5 py-1 bg-[#C5A880] text-white text-[8px] font-bold uppercase tracking-widest shadow-xs">
                        {totalInclass} SILHOUETTES MATCHING
                      </span>
                    </div>

                    <img
                      src={product.image}
                      alt={product.name}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover grayscale-[30%] group-hover:grayscale-0 group-hover:scale-103 transition-all duration-[900ms] ease-out"
                    />

                    {/* Quick Button Panel Overlay */}
                    <div className="absolute top-4 right-4 translate-x-12 opacity-0 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300 flex flex-col gap-2 z-20">
                      <button
                        onClick={(e) => toggleFavorite(product.id, e)}
                        className={`w-10 h-10 flex items-center justify-center rounded-full border border-black/5 bg-white shadow-xs hover:bg-[#FAF9F6] transition-colors cursor-pointer ${
                          isFavorited ? 'text-red-500' : 'text-[#111111]'
                        }`}
                      >
                        <Heart size={14} fill={isFavorited ? 'currentColor' : 'none'} />
                      </button>
                    </div>

                    {/* Re-indexing / Sorting Shimmer Loader */}
                    <AnimatePresence>
                      {isSorting && (
                        <motion.div
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                          className="absolute inset-0 bg-[#FAF9F6]/85 backdrop-blur-[2px] z-30 flex flex-col items-center justify-center space-y-2 pointer-events-none"
                        >
                          <motion.div
                            animate={{ rotate: 360 }}
                            transition={{ repeat: Infinity, duration: 0.8, ease: "linear" }}
                            className="w-5 h-5 border-2 border-[#C5A880] border-t-transparent rounded-full"
                          />
                          <span className="text-[8px] font-mono tracking-[0.2em] text-[#C5A880] font-bold animate-pulse">
                            RE-SORTING...
                          </span>
                        </motion.div>
                      )}
                    </AnimatePresence>

                    {/* Reveal related items ribbon at bottom of card */}
                    <div className="absolute bottom-0 left-0 right-0 py-3.5 bg-black/90 backdrop-blur-xs text-white text-center z-10 translate-y-full group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-300">
                      <span className="text-[9px] uppercase tracking-[0.25em] font-extrabold flex items-center justify-center gap-1.5">
                        EXPLORE DISPENSATION <ArrowRight size={11} className="text-[#C5A880]" />
                      </span>
                    </div>
                  </div>

                  {/* Brand & Name Labels */}
                  <div className="flex flex-col mb-4">
                    <div className="flex justify-between items-center mb-1">
                      <span className="text-gray-400 text-[8.5px] uppercase tracking-[0.2em] font-extrabold">
                        {product.brand}
                      </span>
                      <span className="font-mono text-[9px] font-bold text-[#C5A880] uppercase">
                        [REPRESENTATIVE STUDY]
                      </span>
                    </div>
                    <h3 className="font-display italic font-light text-[#111111] text-xl leading-snug group-hover:text-[#C5A880] transition-colors duration-300">
                      {product.name}
                    </h3>
                  </div>
                </div>

                {/* Rating & Pricing Bottom Bar */}
                <div className="flex justify-between items-center border-t border-black/5 pt-3">
                  <span className="font-mono text-sm font-semibold text-[#111111]">
                    ${product.price}.00
                  </span>
                  <div className="flex items-center gap-1">
                    <Star size={11} className="text-[#C5A880] fill-[#C5A880]" />
                    <span className="text-[9px] uppercase tracking-wider text-gray-400 font-bold">
                      {product.rating}
                    </span>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </motion.div>

      {/* Empty Fallback UX state */}
      {representativeProducts.length === 0 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center py-20 border border-dashed border-black/10 mt-12 bg-black/[0.01]"
        >
          <p className="font-display text-xl italic text-gray-400 mb-2">No silhouette classifications matched these filters</p>
          <button
            onClick={() => {
              setActiveFilter('all');
              setSelectedBrand(null);
            }}
            className="text-[10px] uppercase tracking-[0.2em] font-black underline hover:text-[#C5A880] transition-colors cursor-pointer"
          >
            Reset Filters
          </button>
        </motion.div>
      )}

      {/* GORGEOUS MODAL/DRAWER OVERLAY: CATEGORY REVEAL DRAWER */}
      <AnimatePresence>
        {selectedCategory && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedCategory(null)}
              className="fixed inset-0 z-50 bg-[#111111]/75 backdrop-blur-md cursor-pointer"
            />

            {/* Content Drawer Panel (Slide up / Scale up seamlessly) */}
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 30 }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed inset-x-4 md:inset-x-12 top-10 bottom-10 z-50 bg-[#FAF9F6] border border-black/10 shadow-2xl flex flex-col overflow-hidden max-w-[1400px] mx-auto"
            >
              {/* Subtle architectural background */}
              <div className="absolute inset-0 bg-[radial-gradient(#111111_[0.8px],transparent_0.8px)] [background-size:20px_20px] opacity-[0.02] pointer-events-none" />

              {/* Modal Header */}
              <div className="relative z-10 flex justify-between items-center px-6 md:px-12 py-8 border-b border-black/10 bg-[#FAF9F6]/90 backdrop-blur-md">
                <div className="flex items-center gap-3">
                  <Sparkles size={16} className="text-[#C5A880] animate-pulse" />
                  <div>
                    <span className="text-[#C5A880] text-[9px] uppercase tracking-[0.35em] font-black block leading-none mb-1">
                      CLASSIFICATION STUDY // ACTIVE LIST
                    </span>
                    <h4 className="font-display italic text-2xl md:text-3xl font-light text-[#111111] leading-none">
                      {selectedCategory} Archive Archive Group
                    </h4>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <span className="hidden sm:inline font-mono text-[9px] text-gray-400 uppercase tracking-widest">
                    RESOLVED // {relatedCategoryProducts.length} SILHOUETTES ACTIVE
                  </span>
                  <button
                    onClick={() => setSelectedCategory(null)}
                    className="flex items-center gap-2 px-4 py-2 bg-[#111111] hover:bg-[#C5A880] text-white font-extrabold text-[9px] uppercase tracking-[0.2em] transition-colors cursor-pointer"
                  >
                    <X size={12} />
                    <span>DISMISS STUDY</span>
                  </button>
                </div>
              </div>

              {/* Products Area Inside Sheet - Vertically Scrollable with Fixed Sizing */}
              <div className="flex-1 overflow-y-auto px-6 md:px-12 py-10 relative z-10">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                  {sortedRelatedCategoryProducts.map((p, idx) => {
                    const isFav = favorites.includes(p.id);
                    const currentSize = selectedSizes[p.id] || 'M';

                    return (
                      <motion.div
                        layout
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        whileHover={{ y: -6, scale: 1.02 }}
                        transition={{
                          type: 'spring',
                          stiffness: 260,
                          damping: 28,
                          layout: { type: 'spring', stiffness: 220, damping: 28 }
                        }}
                        key={p.id}
                        className="group flex flex-col justify-between bg-white border border-black/[0.05] p-4 shadow-sm hover:shadow-xl transition-[border-color,background-color,box-shadow] duration-300 ease-out"
                      >
                        <div>
                          {/* Image box - Strictly formatted for fixed size e-commerce */}
                          <div className="relative aspect-square sm:aspect-[3/4] bg-[#EDEDED] overflow-hidden mb-4 border border-black/[0.03]">
                            {/* Re-indexing / Sorting Shimmer Loader */}
                            <AnimatePresence>
                              {isSorting && (
                                <motion.div
                                  initial={{ opacity: 0 }}
                                  animate={{ opacity: 1 }}
                                  exit={{ opacity: 0 }}
                                  className="absolute inset-0 bg-[#FAF9F6]/85 backdrop-blur-[1px] z-30 flex flex-col items-center justify-center space-y-2 pointer-events-none"
                                >
                                  <motion.div
                                    animate={{ rotate: 360 }}
                                    transition={{ repeat: Infinity, duration: 0.8, ease: "linear" }}
                                    className="w-4 h-4 border-2 border-[#C5A880] border-t-transparent rounded-full"
                                  />
                                  <span className="text-[7.5px] font-mono tracking-[0.2em] text-[#C5A880] font-bold animate-pulse">
                                    RE-SORTING...
                                  </span>
                                </motion.div>
                              )}
                            </AnimatePresence>

                            <img
                              src={p.image}
                              alt={p.name}
                              referrerPolicy="no-referrer"
                              className="w-full h-full object-cover grayscale-[20%] group-hover:grayscale-0 group-hover:scale-103 transition-transform duration-[600ms]"
                            />

                            {/* Overlay tag badge */}
                            <span className="absolute top-3 left-3 px-2 py-0.5 bg-[#111111] text-white text-[7.5px] font-bold uppercase tracking-widest pointer-events-none">
                              {p.tag}
                            </span>

                            {/* Favorite toggle overlays */}
                            <button
                              onClick={(e) => toggleFavorite(p.id, e)}
                              className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/95 shadow-md flex items-center justify-center hover:bg-white text-gray-700 hover:text-red-500 transition-colors cursor-pointer"
                            >
                              <Heart size={12} fill={isFav ? '#ef4444' : 'none'} className={isFav ? 'text-red-500' : ''} />
                            </button>

                            {/* Interactive size popups inside modal */}
                            <div className="absolute bottom-3 left-3 right-3 opacity-0 group-hover:opacity-100 translate-y-1.5 group-hover:translate-y-0 transition-all duration-300 bg-white/95 backdrop-blur-xs p-1.5 flex items-center justify-between text-[8px] font-bold">
                              <span className="text-gray-400 font-extrabold uppercase">SLOTS :</span>
                              <div className="flex gap-1.5">
                                {['S', 'M', 'L', 'XL'].map((s) => (
                                  <button
                                    key={s}
                                    onClick={(e) => changeProductSize(p.id, s, e)}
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

                          {/* Info Column */}
                          <div className="mb-2">
                            <span className="text-[8px] uppercase tracking-widest text-[#C5A880] font-extrabold block mb-0.5">
                              {p.brand}
                            </span>
                            <h5 className="font-display italic text-lg leading-tight text-[#111111] hover:text-[#C5A880] transition-colors duration-300">
                              {p.name}
                            </h5>
                          </div>
                        </div>

                        {/* Add to checkout actions panel */}
                        <div>
                          <div className="flex justify-between items-center my-3 text-xs border-t border-black/[0.05] pt-3">
                            <span className="font-mono text-sm font-semibold text-[#111111]">${p.price}.00</span>
                            <div className="flex items-center gap-0.5 text-[#C5A880]">
                              <Star size={10} className="fill-[#C5A880]" />
                              <span className="text-[9px] font-bold font-mono">{p.rating}</span>
                            </div>
                          </div>

                          <button
                            onClick={() => addToCart(p, currentSize)}
                            className="w-full py-2.5 bg-[#111111] hover:bg-[#C5A880] text-white font-extrabold text-[8.5px] uppercase tracking-widest transition-colors cursor-pointer flex items-center justify-center gap-2"
                          >
                            <ShoppingBag size={11} />
                            <span>ADD TO BAG ({currentSize})</span>
                          </button>
                        </div>
                      </motion.div>
                    );
                  })}
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </section>
  );
}
