import { Instagram, Twitter, Facebook, Youtube, Mail, ArrowUpRight } from 'lucide-react';
import React, { useState } from 'react';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setEmail('');
      setTimeout(() => setSubscribed(false), 5000);
    }
  };

  return (
    <footer id="contact" className="bg-[#F5F5F3] pt-24 pb-12 px-6 md:px-12 border-t border-black/10">
      <div className="max-w-7xl mx-auto">
        
        {/* Top Newsletter & Contact Division */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pb-16 mb-16 border-b border-black/10 items-start">
          
          {/* Newsletter Input */}
          <div className="lg:col-span-7">
            <span className="text-[#C5A880] text-[9px] uppercase tracking-[0.3em] font-extrabold block mb-3">
              // COMMUNICATIONS DIVISION
            </span>
            <h3 className="font-display text-2xl md:text-3xl font-light italic text-[#111111] mb-4">
              Join the Vanguard Collection
            </h3>
            <p className="text-gray-500 font-sans text-xs leading-relaxed max-w-lg mb-6 uppercase tracking-[0.05em]">
              Subscribe to access late-night secret lookbooks, rapid limited drops, and archival sales. Form and substance, straight to your inbox.
            </p>
            
            <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-2 max-w-md w-full">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="ENTER EMAIL ADDRESS"
                className="flex-1 bg-white border border-black/10 px-4 py-3.5 text-[10px] uppercase tracking-wider font-bold text-[#111111] placeholder:text-gray-400 focus:outline-none focus:border-[#C5A880] transition-colors"
              />
              <button 
                type="submit" 
                className="px-6 py-3.5 bg-[#111111] hover:bg-[#C5A880] text-white font-extrabold text-[9px] uppercase tracking-widest transition-colors cursor-pointer"
              >
                {subscribed ? 'CONFIRMED' : 'SUBSCRIBE'}
              </button>
            </form>
            {subscribed && (
              <p className="text-[#C5A880] text-[9px] font-mono mt-2 uppercase tracking-widest font-bold">
                ✓ YOU HAVE BEEN ADDED TO THE NEXORA CONSORTIUM.
              </p>
            )}
          </div>

          {/* Contact Support Division */}
          <div className="lg:col-span-5 flex flex-col items-start lg:items-end lg:text-right">
            <span className="text-gray-400 text-[9px] uppercase tracking-[0.3em] font-extrabold block mb-3">
              // RESPONSE TERMINAL
            </span>
            <span className="text-[10px] uppercase tracking-widest text-[#111111]/60 font-medium block mb-1">
              DIRECT INQUIRIES & HELP:
            </span>
            <a 
              href="mailto:support@nexora.co" 
              className="text-xl md:text-2xl font-mono font-black hover:text-[#C5A880] transition-colors tracking-tight text-[#111111] border-b border-black/5 pb-1 flex items-center gap-1.5"
            >
              SUPPORT@NEXORA.CO
              <ArrowUpRight size={16} className="opacity-60" />
            </a>
            <p className="text-gray-400 text-[9px] font-mono mt-2 uppercase tracking-wider leading-none">
              AVAILABLE 24/7 / SEAMLESS WORLDWIDE DISPATCH
            </p>
          </div>
        </div>

        {/* Existing Grid Links */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 mb-24">
          {/* Brand Info */}
          <div className="col-span-1 md:col-span-2 lg:col-span-1">
            <h3 className="font-syne text-2xl font-black uppercase tracking-tighter text-[#111111] mb-6">NEXORA</h3>
            <p className="text-gray-500 font-sans text-xs leading-relaxed max-w-xs mb-8 uppercase tracking-[0.1em]">
              A premium fashion brand defining the intersection between high-end luxury silhouettes and modern technical wear.
            </p>
            <div className="flex items-center gap-4">
              <a href="#" className="w-10 h-10 border border-black/10 flex items-center justify-center text-gray-500 hover:text-[#C5A880] hover:border-[#C5A880] transition-all">
                <Instagram size={14} />
              </a>
              <a href="#" className="w-10 h-10 border border-black/10 flex items-center justify-center text-gray-500 hover:text-[#C5A880] hover:border-[#C5A880] transition-all">
                <Twitter size={14} />
              </a>
              <a href="#" className="w-10 h-10 border border-black/10 flex items-center justify-center text-gray-500 hover:text-[#C5A880] hover:border-[#C5A880] transition-all">
                <Facebook size={14} />
              </a>
              <a href="#" className="w-10 h-10 border border-black/10 flex items-center justify-center text-gray-500 hover:text-[#C5A880] hover:border-[#C5A880] transition-all">
                <Youtube size={14} />
              </a>
            </div>
          </div>

          {/* Shop links */}
          <div>
            <h4 className="font-bold uppercase tracking-[0.2em] text-[10px] text-[#111111] mb-6">Shop Editions</h4>
            <ul className="space-y-4">
              {['All Products', 'New Arrivals', 'Oversized Tees', 'Hoodies', 'Accessories', 'Sale'].map(link => (
                <li key={link}>
                  <a href="#" className="text-gray-500 hover:text-[#C5A880] transition-colors text-[10px] uppercase tracking-[0.2em] font-semibold">{link}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Support links */}
          <div>
            <h4 className="font-bold uppercase tracking-[0.2em] text-[10px] text-[#111111] mb-6">Support</h4>
            <ul className="space-y-4">
              {['FAQ', 'Shipping & Returns', 'Size Guide', 'Track Order', 'Contact Us'].map(link => (
                <li key={link}>
                  <a href="#" className="text-gray-500 hover:text-[#C5A880] transition-colors text-[10px] uppercase tracking-[0.2em] font-semibold">{link}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal links */}
          <div>
            <h4 className="font-bold uppercase tracking-[0.2em] text-[10px] text-[#111111] mb-6">Legal</h4>
            <ul className="space-y-4">
              {['Terms of Service', 'Privacy Policy', 'Cookie Policy', 'Accessibility'].map(link => (
                <li key={link}>
                  <a href="#" className="text-gray-500 hover:text-[#C5A880] transition-colors text-[10px] uppercase tracking-[0.2em] font-semibold">{link}</a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-black/10">
          <div className="flex items-center gap-4 mb-4 md:mb-0">
            <span className="flex items-center gap-2 text-gray-400 text-[9px] uppercase tracking-[0.2em] font-bold">
              <span className="w-2 h-2 bg-[#C5A880] rounded-full animate-pulse"></span>
              Live Drop: 12:00 UTC
            </span>
          </div>
          <p className="text-gray-400 text-[9px] uppercase tracking-[0.2em] font-bold mb-4 md:mb-0">
            &copy; {new Date().getFullYear()} NEXORA COLLECTIVE. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <span className="text-gray-400 text-[9px] font-bold uppercase tracking-[0.2em]">Visa</span>
            <span className="text-gray-400 text-[9px] font-bold uppercase tracking-[0.2em]">Mastercard</span>
            <span className="text-gray-400 text-[9px] font-bold uppercase tracking-[0.2em]">Amex</span>
            <span className="text-gray-400 text-[9px] font-bold uppercase tracking-[0.2em]">Apple Pay</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
