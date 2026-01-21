"use client";
import React from 'react';
import { ArrowUpRight, Heart, Star, Bed, Maximize } from 'lucide-react';

const regions = [
  {
    id: 1,
    name: "Chettinad Heritage",
    meta: "21-Ingredient Masalas",
    price: "₹1,200",
    rating: "4.98",
    image: "https://images.pexels.com/photos/28885201/pexels-photo-28885201.jpeg",
  },
  {
    id: 2,
    name: "Malabar Coastal",
    meta: "Coastal Coconut Silks",
    price: "₹950",
    rating: "4.95",
    image: "https://images.pexels.com/photos/32229637/pexels-photo-32229637.png",
  },
  {
    id: 3,
    name: "Karnataka Deccan",
    meta: "Soul of the Deccan",
    price: "₹880",
    rating: "4.92",
    image: "https://images.pexels.com/photos/9609848/pexels-photo-9609848.jpeg",
  },
  {
    id: 4,
    name: "Andhra Spice",
    meta: "The Guntur Heritage",
    price: "₹1,100",
    rating: "4.99",
    image: "https://images.pexels.com/photos/17223835/pexels-photo-17223835.jpeg",
  },
  {
    id: 5,
    name: "Tamil Temple",
    meta: "Temple-Style Feasts",
    price: "₹750",
    rating: "4.93",
    image: "https://images.pexels.com/photos/33430559/pexels-photo-33430559.jpeg",
  },
];

const DakshinLuxuryGallery = () => {
  return (
    <section className="bg-[#F8F7F2] py-24 px-6 lg:px-12 font-sans overflow-hidden">
      <div className="max-w-[1800px] mx-auto">
        
        {/* --- HEADER --- */}
        <div className="text-center mb-16 space-y-4">
          <span className="text-[#00A99D] font-black uppercase text-[11px] tracking-[0.2em] block">
            Discover Traditional Flavors in Vibrant States.
          </span>
          <h2 className="text-4xl md:text-6xl font-serif text-[#1F2E35] leading-tight max-w-4xl mx-auto">
            Traditional Plates Designed For <br /> Ultimate Culinary Feel
          </h2>
        </div>

        {/* --- LUXURY CARD GRID --- */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
          {regions.map((region) => (
            <div key={region.id} className="group cursor-pointer">
              
              {/* Image Container with Floating Badges */}
              <div className="relative aspect-[4/5] overflow-hidden rounded-2xl mb-4 shadow-sm group-hover:shadow-xl transition-all duration-500">
                <img 
                  src={region.image} 
                  alt={region.name}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                
                {/* Rating Badge */}
                <div className="absolute top-4 left-4 bg-white/20 backdrop-blur-md px-2 py-1 rounded-lg flex items-center gap-1 border border-white/30 transition-all group-hover:bg-white group-hover:text-black">
                    <Star className="w-3 h-3 fill-current text-white group-hover:text-yellow-500" />
                    <span className="text-white group-hover:text-black text-[11px] font-bold">{region.rating}</span>
                </div>

                {/* Like Button */}
                <button className="absolute top-4 right-4 bg-transparent text-white hover:text-red-500 transition-colors">
                    <Heart className="w-5 h-5" />
                </button>

                {/* Hover Overlay */}
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-500 flex items-center justify-center">
                    <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 scale-50 group-hover:scale-100 transition-all duration-500">
                        <ArrowUpRight className="text-black w-5 h-5" />
                    </div>
                </div>
              </div>

              {/* Info Section */}
              <div className="flex justify-between items-start mb-2">
                <h3 className="text-lg font-serif text-[#1F2E35] group-hover:text-[#00A99D] transition-colors">
                  {region.name}
                </h3>
                <div className="text-right">
                    <p className="text-[#B5926B] font-bold text-lg leading-none">{region.price}</p>
                    <span className="text-[10px] text-gray-400 font-bold uppercase tracking-tighter">Per Platter</span>
                </div>
              </div>

              {/* Metadata Detail Row */}
              <div className="flex items-center gap-4 border-t border-gray-200 pt-3">
                <div className="flex items-center gap-1 text-gray-400">
                    <Bed className="w-4 h-4" />
                    <span className="text-[11px] font-bold">Heritage</span>
                </div>
                <div className="flex items-center gap-1 text-gray-400">
                    <Maximize className="w-4 h-4" />
                    <span className="text-[11px] font-bold">Authentic</span>
                </div>
              </div>

            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default DakshinLuxuryGallery;