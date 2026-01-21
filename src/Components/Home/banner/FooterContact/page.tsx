"use client";
import React from 'react';
import { ArrowUpRight, Star } from 'lucide-react';

const signatureDishes = [
  {
    id: 1,
    title: "Crispy Ghee Roast",
    tags: "Crispy • Fragrant • Classic",
    description: "Golden brown perfection served with stone-ground chutney.",
    image: "https://images.pexels.com/photos/20422133/pexels-photo-20422133.jpeg" 
  },
  {
    id: 2,
    title: "Heritage Feast",
    tags: "Heritage • Feast • Tradition",
    description: "A complete journey through the coastal flavors of the South.",
    image: "https://images.pexels.com/photos/6576317/pexels-photo-6576317.jpeg"
  },
  {
    id: 3,
    title: "Signature Idlis",
    tags: "Soft • Steamed • Authentic",
    description: "Cloud-like steamed rice cakes with aromatic sambar.",
    image: "https://images.pexels.com/photos/14831540/pexels-photo-14831540.jpeg"
  }
];

export default function CulinaryCircles() {
  return (
    <section className="py-24 px-6 bg-white font-sans overflow-hidden">
      <div className="max-w-7xl mx-auto">
        
        {/* --- HEADER --- */}
        <div className="flex flex-col items-center text-center mb-20">
          <h2 className="text-4xl md:text-6xl font-[900] text-black tracking-tighter uppercase mb-4">
            The Culinary Circles
          </h2>
          <div className="flex items-center gap-4">
            <span className="h-[1px] w-12 bg-black"></span>
            <p className="text-gray-400 font-bold uppercase tracking-[0.3em] text-[10px]">
              Signature Flavors of the South
            </p>
            <span className="h-[1px] w-12 bg-black"></span>
          </div>
        </div>

        {/* --- CIRCLE GRID --- */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-16 lg:gap-12">
          {signatureDishes.map((dish) => (
            <div key={dish.id} className="group relative flex flex-col items-center">
              
              {/* Image & Animation Container */}
              <div className="relative w-72 h-72 md:w-80 md:h-80 mb-10 flex items-center justify-center">
                
                {/* Rotating Circular Text */}
                <div className="absolute inset-0 animate-[spin_12s_linear_infinite] group-hover:animate-[spin_6s_linear_infinite] transition-all duration-700">
                  <svg className="w-full h-full" viewBox="0 0 100 100">
                    <path
                      id={`circlePath-${dish.id}`}
                      d="M 50, 50 m -42, 0 a 42,42 0 1,1 84,0 a 42,42 0 1,1 -84,0"
                      fill="none"
                    />
                    <text className="text-[5.5px] font-black uppercase tracking-[0.25em] fill-black">
                      <textPath xlinkHref={`#circlePath-${dish.id}`} startOffset="0%">
                        • {dish.tags} • {dish.tags} 
                      </textPath>
                    </text>
                  </svg>
                </div>

                {/* The Dish Image Container */}
                <div className="w-60 h-60 md:w-64 md:h-64 rounded-full overflow-hidden border border-gray-100 shadow-2xl relative z-10 p-2 bg-white transition-all duration-700 group-hover:scale-105 group-hover:border-black">
                  <div className="w-full h-full rounded-full overflow-hidden relative">
                    <img 
                      src={dish.image} 
                      alt={dish.title} 
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
                    />
                    {/* Dark Overlay on Hover */}
                    <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  </div>
                </div>

                {/* Chef's Pick Badge (Floating) */}
                <div className="absolute top-8 right-8 bg-[#FFC107] text-black w-10 h-10 rounded-full flex items-center justify-center z-20 shadow-xl scale-0 group-hover:scale-100 transition-transform duration-500">
                  <Star className="w-4 h-4 fill-current" />
                </div>
              </div>

              {/* Dish Content Card (Appears on Hover) */}
              <div className="text-center relative">
                <h4 className="text-2xl font-black text-black mb-2 uppercase tracking-tighter transition-all group-hover:text-[#8B0000]">
                  {dish.title}
                </h4>
                
                <div className="max-h-0 group-hover:max-h-32 transition-all duration-500 overflow-hidden opacity-0 group-hover:opacity-100">
                    <p className="text-gray-500 text-sm font-medium leading-relaxed max-w-[250px] mx-auto mb-4">
                        {dish.description}
                    </p>
                    <button className="inline-flex items-center gap-2 text-black text-[10px] font-black uppercase tracking-widest border-b border-black pb-1 hover:text-[#8B0000] hover:border-[#8B0000] transition-all">
                        Experience Taste <ArrowUpRight className="w-3 h-3" />
                    </button>
                </div>
              </div>

            </div>
          ))}
        </div>

        {/* --- VIEW ALL FOOTER --- */}
        <div className="mt-24 border-t border-gray-100 pt-10 flex justify-center">
            <button className="group flex items-center gap-6 px-12 py-5 bg-black text-white rounded-full font-black text-[10px] uppercase tracking-[0.4em] hover:bg-[#8B0000] transition-all active:scale-95 shadow-2xl">
                View All Experiences
                <div className="w-6 h-6 bg-white rounded-full flex items-center justify-center group-hover:rotate-45 transition-transform duration-500">
                    <ArrowUpRight className="w-4 h-4 text-black" />
                </div>
            </button>
        </div>

      </div>
    </section>
  );
}