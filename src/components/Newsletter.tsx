import { motion } from 'motion/react';

export default function Newsletter() {
  return (
    <section className="py-24 px-6 md:px-12 relative overflow-hidden bg-[#FAF9F6] flex justify-center border-b border-black/10">
      {/* Background warm shimmer */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-[#C5A880]/10 blur-[120px] rounded-full pointer-events-none"></div>
      
      <div className="relative z-10 w-full max-w-3xl flex flex-col items-center text-center">
        <motion.span 
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-[#C5A880] text-[9px] uppercase tracking-[0.3em] font-extrabold mb-4 block"
        >
          Join The Consortium
        </motion.span>
        
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="font-display text-4xl md:text-5xl font-light italic text-[#111111] tracking-tight mb-6"
        >
          Access Exclusive Drops
        </motion.h2>
        
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="text-gray-500 text-sm md:text-base mb-12 max-w-xl font-sans"
        >
          Subscribe to receive early access to limited edition pieces, secret archival sales, and brand updates. No spam, just substance.
        </motion.p>
        
        <motion.form 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          onSubmit={(e) => e.preventDefault()}
          className="w-full relative flex flex-col sm:flex-row gap-2 sm:gap-0"
        >
          <input 
            type="email" 
            placeholder="ENTER YOUR EMAIL" 
            className="w-full bg-[#FAF9F6] border border-black/10 px-6 py-5 text-[#111111] placeholder:text-gray-400 focus:outline-none focus:border-[#C5A880] focus:ring-1 focus:ring-[#C5A880] transition-colors tracking-[0.2em] text-[10px] uppercase font-bold"
            required
          />
          <button 
            type="submit"
            className="px-8 py-5 bg-[#111111] text-white font-bold uppercase tracking-[0.2em] text-[10px] hover:bg-[#C5A880] transition-colors sm:-ml-1 group cursor-pointer"
          >
            <span className="relative z-10">Subscribe</span>
          </button>
        </motion.form>
      </div>
    </section>
  );
}
