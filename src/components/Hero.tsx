import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative min-h-screen w-full flex flex-col justify-center items-center overflow-hidden bg-[#FAF9F6] pt-24 pb-16 px-6 md:px-12">
      {/* Decorative vertical lines for blueprint grid architectural fashion feel */}
      <div className="absolute inset-y-0 left-12 w-[1px] bg-black/[0.04] hidden md:block" />
      <div className="absolute inset-y-0 right-12 w-[1px] bg-black/[0.04] hidden md:block" />

      {/* Abstract warm organic color backdrop gradient */}
      <div className="absolute top-[20%] left-[10%] w-[500px] h-[500px] bg-[#C5A880]/10 blur-[130px] rounded-full pointer-events-none" />

      <div className="w-full max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10 my-auto">
        {/* Left column: Editorial texts and high-culture statements */}
        <div className="lg:col-span-7 flex flex-col items-start pr-0 lg:pr-12 order-2 lg:order-1">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-6"
          >
            <span className="inline-block px-3.5 py-1 border border-[#C5A880]/30 bg-[#C5A880]/10 text-[#C5A880] text-[10px] uppercase tracking-[0.3em] font-extrabold rounded-full">
              Autumn / Winter 2026 Collection
            </span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          >
            <h1 className="font-syne text-[65px] sm:text-[90px] md:text-[110px] font-black leading-[0.85] tracking-tighter text-[#111111] uppercase mb-8">
              WEAR THE <br />
              <span className="font-display italic font-light text-[#C5A880]">Future.</span>
            </h1>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-gray-500 max-w-lg text-sm md:text-base leading-relaxed mb-10 font-sans tracking-wide"
          >
            Nexora is not just clothing. It’s an exploration of technical silhouettes, fluid motion patterns, and highly functional urban street culture. Form, transformed.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full sm:w-auto"
          >
            <a
              href="#shop"
              className="px-10 py-4.5 bg-[#111111] text-white text-[11px] uppercase tracking-[0.2em] font-bold hover:bg-[#C5A880] transition-colors duration-300 text-center flex items-center justify-center gap-2"
            >
              Shop Collection <ArrowUpRight size={14} />
            </a>
            <a
              href="#about"
              className="px-10 py-4.5 border border-black/10 text-[#111111] text-[11px] uppercase tracking-[0.2em] font-bold hover:bg-black hover:text-white transition-all duration-300 text-center"
            >
              Discover Lookbook
            </a>
          </motion.div>

          {/* Mini Metadata Block */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="flex gap-12 mt-16 pt-8 border-t border-black/5 w-full max-w-md"
          >
            <div>
              <span className="block font-mono text-xs text-gray-400">01 / CONCEPT</span>
              <span className="text-xs uppercase tracking-wider text-[#111111] font-semibold">Minimalist Core</span>
            </div>
            <div>
              <span className="block font-mono text-xs text-gray-400">02 / TEXTILE</span>
              <span className="text-xs uppercase tracking-wider text-[#111111] font-semibold">Technical Mesh</span>
            </div>
            <div>
              <span className="block font-mono text-xs text-gray-400">03 / MANIFEST</span>
              <span className="text-xs uppercase tracking-wider text-[#111111] font-semibold">Sustainable Run</span>
            </div>
          </motion.div>
        </div>

        {/* Right column: Splendid asymmetrical fashion visual card */}
        <div className="lg:col-span-5 relative w-full flex justify-center order-1 lg:order-2">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-full max-w-sm aspect-[3/4] bg-neutral-200 overflow-hidden shadow-2xl group border border-black/5"
          >
            <img
              src="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=1200&auto=format&fit=crop"
              alt="Nexora Conceptual Model"
              className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
            />
            {/* Elegant luxury overlays */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            
            <div className="absolute bottom-6 left-6 text-white opacity-0 group-hover:opacity-100 transition-all duration-500 transform translate-y-2 group-hover:translate-y-0">
              <span className="block font-mono text-[9px] uppercase tracking-widest text-[#C5A880]">LOOK 042</span>
              <span className="font-playfair italic text-lg text-white">The Aero Shell Jumpsuit</span>
            </div>
          </motion.div>

          {/* Floating graphic element */}
          <div className="absolute -bottom-6 -left-6 bg-white border border-black/10 px-6 py-4 hidden md:block shadow-md">
            <span className="block font-syne font-black text-2xl tracking-tighter text-[#111111]">N / 26</span>
            <span className="text-[9px] uppercase tracking-widest text-gray-400">LIMITED DROP SERIES</span>
          </div>
        </div>
      </div>
    </section>
  );
}
