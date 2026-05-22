import { motion } from 'motion/react';
import { ArrowRight, ShoppingBag } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { Product } from '../types';

const dropProduct: Product = {
  id: 'vest-004',
  name: 'The Cyber Utility Vest',
  price: 245,
  image: 'https://images.unsplash.com/photo-1542272454315-4c01d7abdf4a?q=80&w=1200&auto=format&fit=crop',
  category: 'Utility',
  rating: 4.9
};

export default function NewArrivals() {
  const { addToCart } = useCart();

  return (
    <section id="new-arrival" className="relative py-32 overflow-hidden bg-[#F5F5F3] border-y border-black/5">
      
      {/* Decorative large light scrolling marquee */}
      <div className="absolute top-1/2 -translate-y-1/2 left-0 whitespace-nowrap z-0 opacity-[0.02] pointer-events-none overflow-hidden select-none">
        <motion.div 
          animate={{ x: [0, -1000] }} 
          transition={{ repeat: Infinity, duration: 35, ease: "linear" }}
          className="text-[14rem] font-black uppercase tracking-tighter"
        >
          LIMITED DROP LIMITED DROP LIMITED DROP LIMITED DROP 
        </motion.div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 flex flex-col lg:flex-row items-center gap-12 lg:gap-24">
        {/* Product Imagery Frame */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="w-full lg:w-1/2 aspect-[4/5] relative group"
        >
          <div className="absolute inset-0 border border-black/10 translate-x-4 translate-y-4"></div>
          <img 
            src={dropProduct.image} 
            alt={dropProduct.name}
            className="w-full h-full object-cover z-10 relative grayscale-[25%] group-hover:grayscale-0 transition-all duration-700"
          />
          {/* Status Badge */}
          <div className="absolute top-6 left-6 z-20 glass px-4 py-2 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-accent animate-pulse"></span>
            <span className="text-[9px] font-bold uppercase tracking-[0.2em] text-[#111111]">Drop 004 Active</span>
          </div>
        </motion.div>

        {/* Storytelling Product Information Content */}
        <div className="w-full lg:w-1/2 flex flex-col items-start pr-0 lg:pr-12">
          <motion.span 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-accent text-[9px] uppercase tracking-[0.3em] font-extrabold mb-4 block"
          >
            // LIMITED RUN ITEM
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-display text-5xl md:text-6xl font-light italic text-[#111111] tracking-tight mb-6 leading-tight"
          >
            The Cyber Utility Vest
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-gray-500 text-sm md:text-base mb-8 leading-relaxed max-w-md font-sans"
          >
            Engineered for the urban landscape. Premium waterproof matte-nylon textile featuring modular quick-clip magnetic pockets, premium metallic zippers, and fully breathable cooling mesh lining. Strictly limited production run.
          </motion.p>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="flex flex-col sm:flex-row items-stretch sm:items-center gap-6 w-full sm:w-auto"
          >
            <button 
              onClick={() => addToCart(dropProduct, 'L')}
              className="px-10 py-4.5 bg-[#111111] text-white text-[11px] uppercase tracking-[0.2em] font-bold hover:bg-[#C5A880] transition-colors flex items-center justify-center gap-2 cursor-pointer duration-300"
            >
              Access Drop <ShoppingBag size={14} />
            </button>
            <div className="flex items-center gap-3">
              <span className="font-mono text-2xl tracking-tighter font-semibold text-[#111111]">${dropProduct.price}.00</span>
              <span className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">(Complimentary DHL)</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
