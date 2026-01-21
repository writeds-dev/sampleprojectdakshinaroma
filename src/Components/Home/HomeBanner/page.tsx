"use client";
import { useState, useEffect } from 'react';
import { ArrowRight, ArrowLeft, Utensils, MoveUpRight, Clock, MapPin, Instagram } from 'lucide-react';

const sliderImages = [
  "https://images.pexels.com/photos/17308207/pexels-photo-17308207.png",
  "https://images.pexels.com/photos/33430559/pexels-photo-33430559.jpeg",
  "https://images.pexels.com/photos/35267270/pexels-photo-35267270.jpeg"
];

export default function PremiumSouthIndianHero() {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => nextSlide(), 6000);
    return () => clearInterval(interval);
  }, [currentSlide]);

  const nextSlide = () => setCurrentSlide((prev) => (prev === sliderImages.length - 1 ? 0 : prev + 1));
  const prevSlide = () => setCurrentSlide((prev) => (prev === 0 ? sliderImages.length - 1 : prev - 1));

  return (
    <div className="relative min-h-screen w-full bg-[#0F0F0F] overflow-hidden font-sans">
      
      {/* --- BACKGROUND IMAGE LAYER --- */}
      <div className="absolute inset-0 z-0">
        {sliderImages.map((img, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
              index === currentSlide ? "opacity-60 scale-100" : "opacity-0 scale-105"
            }`}
          >
            <img src={img} alt="Hero" className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-transparent to-black/90"></div>
          </div>
        ))}
      </div>

      {/* --- MAIN CONTENT OVERLAY --- */}
      <div className="relative z-10 flex flex-col min-h-screen">
        
        {/* Top Navigation / Branding placeholder */}
        <nav className="flex justify-between items-center px-8 lg:px-16 py-8">
            <div className="text-white font-black text-2xl tracking-tighter">
                DAKSHIN<span className="text-[#FFC107]">.</span>
            </div>
            <div className="hidden md:flex gap-8 text-white/70 text-xs font-bold uppercase tracking-widest">
                <a href="#" className="hover:text-[#FFC107] transition-colors">Menu</a>
                <a href="#" className="hover:text-[#FFC107] transition-colors">Our Story</a>
                <a href="#" className="hover:text-[#FFC107] transition-colors">Locations</a>
            </div>
        </nav>

        <div className="flex-1 flex flex-col justify-center px-8 lg:px-16 pb-20">
          <div className="max-w-4xl">
            {/* Animated Tagline */}
            <div className="overflow-hidden mb-4">
                <span className="inline-block text-[#FFC107] text-sm font-bold uppercase tracking-[0.4em] animate-reveal">
                  Est. 1974 • Bengaluru
                </span>
            </div>

            {/* Huge Cinematic Headline */}
            <h1 className="text-6xl md:text-8xl lg:text-9xl font-black text-white leading-[0.9] tracking-tighter mb-8">
              CRAFTING <br />
              <span className="text-transparent border-t border-b border-white/20 bg-clip-text bg-gradient-to-r from-white via-white/50 to-white/10">
                TRADITION
              </span>
            </h1>

            <p className="text-gray-300 text-lg md:text-xl max-w-xl mb-12 leading-relaxed font-light">
              We don't just serve food; we preserve a legacy. Experience the crunch of 
              stone-ground batter and the aroma of fresh curry leaves.
            </p>

            {/* Modern CTA Group */}
            <div className="flex flex-wrap gap-6">
              <button className="group relative bg-[#FFC107] text-black px-12 py-5 rounded-sm font-black uppercase text-xs tracking-[0.2em] overflow-hidden transition-all hover:pr-16">
                <span className="relative z-10">Reserve a Seat</span>
                <ArrowRight className="absolute right-4 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-all" />
              </button>

              <button className="flex items-center gap-4 text-white font-bold uppercase text-xs tracking-[0.2em] border-b-2 border-white/20 pb-1 hover:border-[#FFC107] transition-all">
                Explore The Menu <MoveUpRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* --- BOTTOM BAR: CONTROLS & INFO --- */}
        <div className="flex flex-col lg:flex-row items-end lg:items-center justify-between px-8 lg:px-16 py-10 border-t border-white/10 bg-black/40 backdrop-blur-md">
          
          {/* Socials / Location */}
          <div className="flex gap-10 mb-8 lg:mb-0">
             <div className="flex flex-col gap-1">
                <span className="text-[10px] text-white/40 uppercase font-bold tracking-widest">Visit Us</span>
                <span className="text-white text-sm font-medium">99 Spice Garden, Indiranagar</span>
             </div>
             <div className="flex flex-col gap-1">
                <span className="text-[10px] text-white/40 uppercase font-bold tracking-widest">Hours</span>
                <span className="text-white text-sm font-medium">07:00 — 23:00</span>
             </div>
          </div>

          {/* Slider Controls */}
          <div className="flex items-center gap-6">
            <div className="flex gap-2">
                {sliderImages.map((_, idx) => (
                    <div key={idx} className={`h-[2px] transition-all duration-500 ${idx === currentSlide ? "w-12 bg-[#FFC107]" : "w-6 bg-white/20"}`} />
                ))}
            </div>
            <div className="flex gap-[1px]">
                <button onClick={prevSlide} className="p-4 bg-white/5 hover:bg-[#FFC107] hover:text-black text-white transition-all">
                    <ArrowLeft className="w-5 h-5" />
                </button>
                <button onClick={nextSlide} className="p-4 bg-white/5 hover:bg-[#FFC107] hover:text-black text-white transition-all">
                    <ArrowRight className="w-5 h-5" />
                </button>
            </div>
          </div>

        </div>
      </div>

      {/* STYLIZED FLOATING BADGE (Fixed Corner) */}
      <div className="fixed top-1/2 right-[-60px] -translate-y-1/2 rotate-90 z-50 hidden lg:block">
         <div className="flex items-center gap-4 bg-white px-6 py-3">
            <Instagram className="w-4 h-4 text-black -rotate-90" />
            <span className="text-black text-[10px] font-black uppercase tracking-[0.3em]">Follow the journey</span>
         </div>
      </div>

    </div>
  );
}