import { useEffect, useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, ShoppingBag, Search, ShoppingCart, ArrowRight } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { DYNAMIC_PRODUCTS, POPULAR_BRANDS, TRENDING_SEARCHES } from '../data/products';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const { cartCount, setCartOpen, addToCart } = useCart();
  const searchInputRef = useRef<HTMLInputElement>(null);
  const lastScrollY = useRef(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      setIsScrolled(currentScrollY > 50);

      if (mobileMenuOpen || searchOpen) {
        setIsVisible(true);
        lastScrollY.current = currentScrollY;
        return;
      }

      // Hide header on scroll down, show on scroll up
      if (currentScrollY > lastScrollY.current && currentScrollY > 100) {
        setIsVisible(false);
      } else {
        setIsVisible(true);
      }
      lastScrollY.current = currentScrollY;
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [mobileMenuOpen, searchOpen]);

  // Autofocus the search input when search overlay is opened
  useEffect(() => {
    if (searchOpen && searchInputRef.current) {
      setTimeout(() => searchInputRef.current?.focus(), 150);
    }
  }, [searchOpen]);

  // Filter products based on search query
  const filteredProducts = searchQuery.trim() === ''
    ? []
    : DYNAMIC_PRODUCTS.filter(product => 
        product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.brand.toLowerCase().includes(searchQuery.toLowerCase())
      );

  const featuredSuggestions = DYNAMIC_PRODUCTS.slice(4, 7); // Show some products as suggestions when query is empty

  const navLinks = ['Shop', 'Collections', 'Boutique', 'New Arrival', 'Limited Drop'];

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: isVisible ? 0 : -120 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className={`fixed top-0 left-0 right-0 z-40 transition-[background-color,border-color,padding] duration-300 border-b ${
          isScrolled 
            ? 'bg-[#FAF9F6]/85 backdrop-blur-xl border-black/10 py-0' 
            : 'bg-transparent border-transparent py-2'
        }`}
      >
        <div className="w-full flex justify-between items-center px-6 md:px-12 h-20">
          <div className="flex items-center gap-12">
            {/* Logo */}
            <a href="#" className="text-2xl font-black font-syne tracking-tighter text-[#111111] uppercase select-none z-50">
              NEXORA
            </a>

            {/* Desktop Nav Links */}
            <div className="hidden lg:flex gap-8 text-[11px] uppercase tracking-[0.2em] font-bold text-[#111111]/60">
              {navLinks.map((link) => (
                <a
                  key={link}
                  href={`#${link.toLowerCase().replace(' ', '-')}`}
                  className={`hover:text-[#111111] transition-colors relative group duration-300 ${
                    link === 'New Arrival' ? 'text-[#111111]' : link === 'Limited Drop' ? 'text-accent' : ''
                  }`}
                >
                  {link}
                  <span className="absolute -bottom-1 left-0 w-0 h-[1.5px] bg-[#111111] transition-all duration-300 group-hover:w-full"></span>
                </a>
              ))}
            </div>
          </div>

          {/* Desktop Right Side */}
          <div className="hidden lg:flex items-center gap-8 text-[11px] uppercase tracking-[0.2em] font-bold text-[#111111]/80">
            <button 
              onClick={() => setSearchOpen(true)}
              className="flex items-center gap-2 hover:text-[#C5A880] transition-colors cursor-pointer group"
            >
              <Search size={14} className="group-hover:scale-110 transition-transform" />
              <span>Search</span>
            </button>
            <button 
              onClick={() => setCartOpen(true)}
              className="relative flex items-center gap-2 hover:text-[#C5A880] transition-colors cursor-pointer"
            >
              <ShoppingBag size={14} />
              <span>Bag</span>
              <span className="absolute -top-2 -right-3 w-4.5 h-4.5 bg-[#111111] text-white rounded-full text-[9px] flex items-center justify-center font-bold font-mono shadow-xs">
                {cartCount}
              </span>
            </button>
          </div>

          {/* Mobile Right Side Controls */}
          <div className="flex lg:hidden items-center gap-6">
            <button 
              onClick={() => setSearchOpen(true)}
              className="text-[#111111] p-1 cursor-pointer"
            >
              <Search size={18} />
            </button>
            <button 
              onClick={() => setCartOpen(true)}
              className="relative text-[#111111] p-1 cursor-pointer"
            >
              <ShoppingBag size={18} />
              <span className="absolute -top-1.5 -right-2 w-4 h-4 bg-[#111111] text-white rounded-full text-[8px] flex items-center justify-center font-bold font-mono">
                {cartCount}
              </span>
            </button>
            <button
              className="text-[#111111] z-50 relative p-1 cursor-pointer"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X size={20} /> : (
                <div className="w-6 h-4 flex flex-col justify-between cursor-pointer">
                  <div className="h-[2px] w-full bg-[#111111]"></div>
                  <div className="h-[2px] w-2/3 bg-[#111111] self-end"></div>
                </div>
              )}
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Modern, Spacious Search Overlay Modal */}
      <AnimatePresence>
        {searchOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => {
                setSearchOpen(false);
                setSearchQuery('');
              }}
              className="fixed inset-0 z-50 bg-[#111111]/45 backdrop-blur-xs cursor-pointer"
            />

            {/* Content Drawer Dropdown Panel */}
            <motion.div
              initial={{ y: '-100%' }}
              animate={{ y: 0 }}
              exit={{ y: '-100%' }}
              transition={{ type: 'spring', damping: 28, stiffness: 220 }}
              className="fixed top-0 left-0 right-0 z-50 bg-[#FAF9F6] border-b border-black/10 shadow-2xl overflow-y-auto max-h-[90vh] pb-12"
            >
              <div className="max-w-[1400px] mx-auto px-6 md:px-12 pt-8">
                {/* Search Bar Input Row */}
                <div className="flex items-center justify-between border-b border-black/10 pb-6 mb-8">
                  <div className="flex items-center gap-4 flex-1">
                    <Search size={22} className="text-[#C5A880]" />
                    <input
                      ref={searchInputRef}
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="SEARCH THE ENTIRE COLLECTION..."
                      className="w-full text-base md:text-xl font-normal tracking-wide text-[#111111] bg-transparent outline-none placeholder:text-gray-400 capitalize"
                    />
                    {searchQuery && (
                      <button 
                        onClick={() => setSearchQuery('')}
                        className="text-gray-400 hover:text-[#111111] text-xs font-mono font-bold uppercase tracking-widest cursor-pointer"
                      >
                        Clear
                      </button>
                    )}
                  </div>
                  <button
                    onClick={() => {
                      setSearchOpen(false);
                      setSearchQuery('');
                    }}
                    className="ml-6 w-11 h-11 border border-black/5 rounded-full flex items-center justify-center hover:bg-black/5 text-[#111111] transition-colors cursor-pointer"
                  >
                    <X size={18} />
                  </button>
                </div>

                {/* Suggestions Grid & Live Results */}
                <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
                  {/* Left Column: Trending keywords or Matching Products */}
                  <div className="md:col-span-4 space-y-8 border-r border-black/[0.05] pr-0 md:pr-10">
                    <div>
                      <h4 className="text-[10px] uppercase tracking-[0.25em] font-extrabold text-[#C5A880] mb-4">// TRENDING SEARCHES</h4>
                      <div className="flex flex-col gap-3">
                        {TRENDING_SEARCHES.map((query) => (
                          <button
                            key={query}
                            onClick={() => setSearchQuery(query)}
                            className="text-left text-sm font-medium hover:text-[#C5A880] transition-colors flex items-center justify-between group py-1 border-b border-black/[0.02] cursor-pointer"
                          >
                            <span>{query}</span>
                            <ArrowRight size={12} className="opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300" />
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <h4 className="text-[10px] uppercase tracking-[0.25em] font-extrabold text-[#C5A880] mb-4">// BRAND DIRECTORY</h4>
                      <div className="flex flex-wrap gap-2">
                        {POPULAR_BRANDS.map((brand) => (
                          <button
                            key={brand}
                            onClick={() => setSearchQuery(brand)}
                            className="px-3.5 py-1.5 border border-black/10 hover:border-black/30 hover:bg-black/5 rounded-none text-[9px] uppercase tracking-[0.15em] font-bold text-gray-500 hover:text-[#111111] transition-all cursor-pointer"
                          >
                            {brand}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Right Column: Search Results */}
                  <div className="md:col-span-8">
                    {searchQuery.trim() !== '' ? (
                      <div>
                        <div className="flex justify-between items-center mb-6">
                          <h4 className="text-[10px] uppercase tracking-[0.25em] font-extrabold text-gray-400">
                            Search Results ({filteredProducts.length})
                          </h4>
                          <span className="text-[9px] text-[#C5A880] uppercase tracking-widest font-bold">
                            Matches found
                          </span>
                        </div>

                        {filteredProducts.length === 0 ? (
                          <div className="py-12 text-center">
                            <p className="font-display text-lg italic text-gray-400 mb-2">No items found matching your keyphrase</p>
                            <p className="text-xs text-gray-500">Try checking spelling, brand labels, or search terms.</p>
                          </div>
                        ) : (
                          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                            {filteredProducts.map((product) => (
                              <div
                                key={product.id}
                                className="group relative border border-black/[0.05] p-3 hover:shadow-md transition-all duration-300 bg-white"
                              >
                                <div className="aspect-square sm:aspect-[4/5] bg-neutral-100 overflow-hidden mb-4 relative">
                                  <img 
                                    src={product.image} 
                                    alt={product.name} 
                                    referrerPolicy="no-referrer"
                                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-103" 
                                  />
                                  <button
                                    onClick={() => addToCart(product, 'L')}
                                    className="absolute bottom-2 right-2 w-9 h-9 bg-[#111111] hover:bg-[#C5A880] text-white flex items-center justify-center rounded-full transition-colors opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 duration-300 cursor-pointer shadow-md"
                                  >
                                    <ShoppingCart size={13} />
                                  </button>
                                </div>
                                <span className="text-[8px] uppercase tracking-widest text-[#C5A880] font-extrabold block mb-1">
                                  {product.category}
                                </span>
                                <h5 className="font-display font-light italic text-sm text-[#111111] group-hover:text-[#C5A880] transition-colors leading-snug mb-2">
                                  {product.name}
                                </h5>
                                <div className="font-mono text-xs font-semibold text-[#111111]">
                                  ${product.price}.00
                                </div>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    ) : (
                      <div>
                        <h4 className="text-[10px] uppercase tracking-[0.25em] font-extrabold text-[#C5A880] mb-6">// POPULAR HIGHLIGHTED SELECTIONS</h4>
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                          {featuredSuggestions.map((product) => (
                            <div
                              key={product.id}
                              onClick={() => {
                                addToCart(product, 'M');
                                setSearchOpen(false);
                              }}
                              className="group relative border border-black/[0.03] p-3 hover:border-black/10 hover:shadow-md transition-all duration-300 bg-white cursor-pointer"
                            >
                              <div className="aspect-square sm:aspect-[4/5] bg-neutral-100 overflow-hidden mb-4 relative">
                                <img 
                                  src={product.image} 
                                  alt={product.name} 
                                  referrerPolicy="no-referrer"
                                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-103" 
                                />
                                <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                                  <span className="px-3 py-1.5 bg-white text-[#111111] font-bold text-[8px] uppercase tracking-widest shadow-xs">
                                    Quick Buy
                                  </span>
                                </div>
                              </div>
                              <span className="text-[8px] uppercase tracking-widest text-gray-400 font-extrabold block mb-1">
                                {product.brand}
                              </span>
                              <h5 className="font-display font-light italic text-sm text-[#111111] group-hover:text-[#C5A880] transition-colors leading-snug mb-2">
                                {product.name}
                              </h5>
                              <div className="font-mono text-xs font-semibold text-gray-600">
                                ${product.price}.00
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: '-100%' }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: '-100%' }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-30 bg-[#FAF9F6] flex flex-col items-center justify-between p-4 pt-24 pb-12 overflow-y-auto"
          >
            {/* Nav links container - ultra compact */}
            <div className="flex flex-col items-center space-y-4 w-full my-auto">
              <span className="text-[8px] uppercase tracking-[0.35em] text-[#C5A880] font-black mb-2 select-none">
                // ARCHIVE DIRECTORY
              </span>
              {navLinks.map((link, i) => (
                <motion.a
                  key={link}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.05 * i, duration: 0.4 }}
                  href={`#${link.toLowerCase().replace(' ', '-')}`}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`text-base sm:text-lg font-black font-syne tracking-[0.15em] uppercase transition-colors py-1 ${
                    link === 'New Arrival' 
                      ? 'text-[#111111]' 
                      : link === 'Limited Drop' 
                      ? 'text-[#C5A880]' 
                      : 'text-[#111111]/60 hover:text-[#111111]'
                  }`}
                >
                  {link}
                </motion.a>
              ))}
            </div>

            {/* Bottom Actions and Support Info - Compact and clear */}
            <div className="w-full flex flex-col items-center space-y-4 border-t border-black/5 pt-4">
              <button 
                className="flex items-center gap-2 hover:text-[#111111] cursor-pointer text-[10px] uppercase tracking-[0.2em] font-black text-[#111111]/70" 
                onClick={() => {
                  setMobileMenuOpen(false);
                  setSearchOpen(true);
                }}
              >
                <Search size={12} className="text-[#C5A880]" />
                <span>Search Archives</span>
              </button>

              <div className="text-center font-mono text-[7px] text-gray-400 uppercase tracking-widest leading-relaxed">
                <span className="block">SUPPORT: SUPPORT@NEXORA.CO</span>
                <span className="block mt-0.5">&copy; {new Date().getFullYear()} NEXORA SYSTEM</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

