import { motion } from 'motion/react';

export default function AboutBrand() {
  return (
    <section id="about" className="py-32 px-6 md:px-12 max-w-[1400px] mx-auto bg-[#FAF9F6] border-b border-black/10">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        {/* Text Area */}
        <div className="flex flex-col justify-center order-2 lg:order-1">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-8 overflow-hidden"
          >
             <h2 className="title-reveal font-syne text-5xl md:text-7xl font-black uppercase tracking-tighter text-[#111111] leading-none">
               Beyond <br/>
               <span className="font-display italic font-light text-[#C5A880]">Clothing.</span>
             </h2>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, width: 0 }}
            whileInView={{ opacity: 1, width: '48px' }}
            viewport={{ once: true }}
            transition={{ delay: 0.3, duration: 1 }}
            className="h-[2px] bg-[#C5A880] mb-8"
          />

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            className="text-xl md:text-2xl font-display font-light italic text-gray-600 leading-relaxed max-w-lg mb-8"
          >
            "Nexora is not just clothing. It's identity, confidence, and future street culture."
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5 }}
            className="text-gray-500 font-sans text-sm max-w-md leading-relaxed mb-10"
          >
            Founded in 2026, we aim to bridge the gap between high-end luxury fashion and the raw aesthetics of street culture. Every stitch, fabric detail, and silhouette is engineered for the individuals who dictate tomorrow.
          </motion.p>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.6 }}
          >
            <a href="#shop" className="inline-block border-b border-black pb-1.5 font-bold uppercase tracking-[0.2em] text-[10px] text-[#111111] hover:text-[#C5A880] hover:border-[#C5A880] transition-colors">
              Discover Our Story
            </a>
          </motion.div>
        </div>

        {/* High Fashion Photography Showcase */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          className="relative h-[600px] w-full order-1 lg:order-2 group overflow-hidden border border-black/5 shadow-xs bg-neutral-100"
        >
          <img 
            src="https://images.unsplash.com/photo-1617137968427-859240800fa6?q=80&w=1200&auto=format&fit=crop" 
            alt="Nexora Brand Vision"
            className="w-full h-full object-cover grayscale-[35%] group-hover:grayscale-0 transition-all duration-1000 scale-103 group-hover:scale-100"
          />
          <div className="absolute inset-0 bg-gradient-to-tr from-black/60 via-transparent to-transparent"></div>
          
          <div className="absolute bottom-8 left-8 right-8 flex justify-between items-end z-10">
            <div className="text-white font-mono text-[9px] uppercase tracking-[0.3em]">
              Vision [2026]
            </div>
            <div className="w-14 h-14 border border-white/30 rounded-full flex items-center justify-center backdrop-blur-xs group-hover:bg-[#C5A880] group-hover:border-[#C5A880] group-hover:text-white transition-all duration-500 cursor-pointer">
              <span className="font-bold uppercase text-[8px] tracking-[0.2em] text-white">Play</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
