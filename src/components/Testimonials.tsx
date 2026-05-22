import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { Testimonial } from '../types';

const testimonials: Testimonial[] = [
  {
    id: '1',
    name: 'Marcus Chen',
    review: 'The quality of the oversized drops is unmatchable. Nexora has completely redefined my daily aesthetic. Pure luxury.',
    image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=200&auto=format&fit=crop'
  },
  {
    id: '2',
    name: 'Sarah Jenkins',
    review: 'I have never felt more confident. The futuristic cut of the jackets combined with premium fabrics makes every piece a statement.',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=200&auto=format&fit=crop'
  },
  {
    id: '3',
    name: 'David Rossi',
    review: 'Shipping was incredibly fast, but the unboxing experience alone was worth it. Nexora is setting the new standard for streetwear.',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&auto=format&fit=crop'
  }
];

export default function Testimonials() {
  const [current, setCurrent] = useState(0);

  const next = () => {
    setCurrent((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1));
  };

  const prev = () => {
    setCurrent((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1));
  };

  return (
    <section className="py-28 px-6 md:px-12 bg-[#F5F5F3] flex flex-col items-center justify-center overflow-hidden border-b border-black/5">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-16"
      >
        <span className="text-[#C5A880] text-[9px] uppercase tracking-[0.3em] font-extrabold mb-2 block">The Community</span>
        <h2 className="font-display text-4xl font-light italic text-[#111111] tracking-tight">Voices of the Future</h2>
      </motion.div>

      <div className="relative w-full max-w-4xl mx-auto h-[350px] md:h-[250px] flex items-center justify-center">
        <AnimatePresence mode="wait">
          <motion.div
            key={current}
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -40 }}
            transition={{ duration: 0.5, ease: "easeInOut" }}
            className="absolute inset-0 flex flex-col items-center text-center px-4"
          >
            <Quote size={40} className="text-[#C5A880]/25 mb-6" />
            <p className="font-display text-xl md:text-2xl font-light italic leading-relaxed mb-8 text-gray-700">
              "{testimonials[current].review}"
            </p>
            <div className="flex items-center gap-4">
              <img 
                src={testimonials[current].image} 
                alt={testimonials[current].name} 
                className="w-11 h-11 rounded-full object-cover border border-black/10 grayscale"
              />
              <span className="font-bold uppercase text-[9px] tracking-[0.2em] text-[#111111]">
                {testimonials[current].name}
              </span>
            </div>
          </motion.div>
        </AnimatePresence>
        
        {/* Navigation Arrows */}
        <div className="absolute top-1/2 -translate-y-1/2 w-full flex justify-between pointer-events-none">
          <button 
            onClick={prev}
            className="pointer-events-auto w-11 h-11 border border-black/10 rounded-full flex items-center justify-center hover:bg-white hover:text-[#C5A880] hover:border-black/30 transition-colors md:-translate-x-12 bg-white/70 backdrop-blur-xs cursor-pointer text-[#111111] shadow-xs"
          >
            <ChevronLeft size={16} />
          </button>
          <button 
            onClick={next}
            className="pointer-events-auto w-11 h-11 border border-black/10 rounded-full flex items-center justify-center hover:bg-white hover:text-[#C5A880] hover:border-black/30 transition-colors md:translate-x-12 bg-white/70 backdrop-blur-xs cursor-pointer text-[#111111] shadow-xs"
          >
            <ChevronRight size={16} />
          </button>
        </div>
      </div>
      
      {/* Indicators */}
      <div className="flex gap-2 mt-8">
        {testimonials.map((_, i) => (
          <button 
            key={i}
            onClick={() => setCurrent(i)}
            className={`h-1 transition-all duration-300 cursor-pointer ${i === current ? 'w-8 bg-[#111111]' : 'w-2 bg-[#111111]/15'}`}
          />
        ))}
      </div>
    </section>
  );
}
