"use client";
import React from 'react';
import { Leaf, MapPin, ArrowRight } from 'lucide-react';

const DakshinSimpleMinimal = () => {
  return (
    <section className="bg-[#FCFBF8] py-20 px-6 lg:px-24 font-sans">
      <div className="max-w-6xl mx-auto">
        
        {/* --- SUBTLE TOP BAR --- */}
        <div className="flex justify-between items-center mb-16 pb-6 border-b border-stone-200">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-orange-700 rounded-full"></div>
            <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-stone-500">
              Est. 1984 • Dhaka
            </span>
          </div>
          <Leaf className="text-green-700/40" size={18} />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* LEFT: TEXT CONTENT */}
          <div className="order-2 lg:order-1">
            <h2 className="text-5xl md:text-6xl font-serif text-stone-900 leading-[1.1] mb-8">
              Purely Organic. <br />
              <span className="text-orange-800 italic">Authentically</span> <br />
              Dakshin.
            </h2>
            
            <p className="text-stone-600 text-lg font-light leading-relaxed mb-10 max-w-md">
              From the lush groves of the Western Ghats to your banana leaf. We celebrate the art of slow-cooked heritage.
            </p>

            <div className="space-y-6">
              <button className="flex items-center gap-4 bg-stone-900 text-white px-10 py-4 rounded-full hover:bg-orange-800 transition-colors group">
                <span className="text-sm font-bold uppercase tracking-widest">Reserve a Table</span>
                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </button>
              
              <div className="flex items-center gap-2 text-stone-400">
                <MapPin size={14} />
                <span className="text-xs uppercase tracking-tighter font-medium">Available in Dhaka & Chittagong</span>
              </div>
            </div>
          </div>

          {/* RIGHT: THE IMAGE (Framed & Clean) */}
          <div className="order-1 lg:order-2 relative">
            {/* The Border Frame */}
            <div className="absolute inset-0 border border-stone-200 translate-x-4 translate-y-4 -z-10 rounded-2xl"></div>
            
            <div className="aspect-[4/5] overflow-hidden rounded-2xl shadow-sm border border-stone-100">
              <img 
                src="https://images.unsplash.com/photo-1599940824399-b87987ceb72a?q=80&w=800" 
                alt="Traditional South Indian Spices" 
                className="w-full h-full object-cover transition-transform duration-[2s] hover:scale-110"
              />
            </div>

            {/* Floating Tag */}
            <div className="absolute -bottom-4 -left-4 bg-white px-6 py-4 shadow-xl border border-stone-50 rounded-lg">
              <span className="block text-[10px] font-black text-orange-800 uppercase tracking-widest">Signature</span>
              <span className="text-sm font-serif text-stone-900 italic">Malabar Tempering</span>
            </div>
          </div>

        </div>

        {/* --- BOTTOM FEATURES --- */}
        <div className="mt-24 grid grid-cols-2 md:grid-cols-4 gap-8">
          {['Stone Ground', 'Zero Additives', 'Heirloom Grains', 'Clay Pot Cooking'].map((feature) => (
            <div key={feature} className="text-center md:text-left border-l border-stone-200 pl-6">
              <span className="text-[10px] font-black uppercase tracking-widest text-stone-400 block mb-1">Feature</span>
              <p className="text-sm font-bold text-stone-800">{feature}</p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default DakshinSimpleMinimal;