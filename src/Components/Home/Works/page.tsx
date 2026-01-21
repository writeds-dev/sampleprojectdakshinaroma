"use client";
import React from 'react';
import { ArrowRight, MoveUpRight, Plus } from 'lucide-react';

const experienceData = [
  {
    id: '01',
    title: 'Heritage Recipes',
    subtitle: 'Ancient Tradition',
    description: 'Slow-cooked in clay pots with hand-ground spices passed through generations.',
    image: 'https://images.pexels.com/photos/35267280/pexels-photo-35267280.jpeg',
    width: 'lg:col-span-7',
  },
  {
    id: '02',
    title: 'Coastal Spices',
    subtitle: 'The Malabar Route',
    description: 'Directly sourced peppercorns and fresh coconut milk defining our soul.',
    image: 'https://images.pexels.com/photos/28674566/pexels-photo-28674566.jpeg',
    width: 'lg:col-span-5',
  },
  {
    id: '03',
    title: 'Sadhya Art',
    subtitle: 'Banana Leaf Feasting',
    description: 'A rhythmic multi-course journey served with legendary South Indian warmth.',
    image: 'https://images.pexels.com/photos/34217291/pexels-photo-34217291.jpeg',
    width: 'lg:col-span-5',
  },
  {
    id: '04',
    title: 'Master Chefs',
    subtitle: 'Culinary Craft',
    description: 'Our masters bringing decades of expertise to every single tempering.',
    image: 'https://images.pexels.com/photos/2102934/pexels-photo-2102934.jpeg',
    width: 'lg:col-span-7',
  },
];

const HeritageGallery = () => {
  return (
    <section className="bg-[#FCFAF8] py-24 px-6 lg:px-16 font-sans">
      <div className="max-w-[1600px] mx-auto">
        
        {/* --- MINIMALIST HEADER --- */}
        <header className="mb-24 flex flex-col md:flex-row justify-between items-end gap-12">
          <div className="space-y-4">
            <span className="text-orange-800 text-[11px] font-bold uppercase tracking-[0.4em] flex items-center gap-3">
              <span className="w-6 h-[1px] bg-orange-800"></span>
              Our Philosophy
            </span>
            <h2 className="text-6xl md:text-6xl font-serif text-stone-900 tracking-tight leading-none">
              Culinary<span className=" text-stone-400 font-light"> Archives</span>
            </h2>
          </div>
          <div className="max-w-xs pb-4">
            <p className="text-stone-500 text-sm leading-relaxed mb-6">
              A curated visual journey through the soul of South Indian gastronomy—where every tempering is an act of preservation.
            </p>
            <div className="h-[1px] w-full bg-stone-200"></div>
          </div>
        </header>

        {/* --- ASYMMETRIC GRID --- */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {experienceData.map((item, index) => (
            <div
              key={item.id}
              className={`group relative ${item.width} overflow-hidden bg-stone-100 rounded-3xl transition-all duration-700`}
            >
              {/* IMAGE WRAPPER */}
              <div className="aspect-[16/11] lg:aspect-auto lg:h-[600px] overflow-hidden">
                <img 
                  src={item.image} 
                  alt={item.title} 
                  className="w-full h-full object-cover transition-transform duration-[1.5s] group-hover:scale-105"
                />
              </div>

              {/* FLOATING GLASS CONTENT PANEL */}
              <div className="absolute bottom-6 left-6 right-6 p-8 bg-white/80 backdrop-blur-md rounded-2xl border border-white/40 shadow-xl transition-all group-hover:bg-white group-hover:translate-y-[-10px]">
                <div className="flex justify-between items-start mb-6">
                  <div>
                    <span className="text-[10px] font-bold text-orange-800 uppercase tracking-widest block mb-1">
                      {item.subtitle}
                    </span>
                    <h3 className="text-3xl font-serif text-stone-900 leading-none">
                      {item.title}
                    </h3>
                  </div>
                  <div className="w-10 h-10 rounded-full border border-stone-200 flex items-center justify-center bg-black">
                    <MoveUpRight size={18} />
                  </div>
                </div>
                
                <p className="text-stone-500 text-sm leading-relaxed max-w-sm mb-6 ">
                  {item.description}
                </p>

                <div className="flex items-center gap-4">
                  <span className="text-[10px] font-black text-stone-300 uppercase tracking-widest">Archive {item.id}</span>
                  <div className="h-[1px] flex-1 bg-stone-100"></div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* --- CURATED FOOTER --- */}
        <footer className="mt-32 text-center">
          <button className="group relative inline-flex items-center gap-6 px-12 py-6 bg-stone-900 text-white rounded-full overflow-hidden transition-all hover:pr-16">
            <span className="text-sm font-bold uppercase tracking-[0.2em]">Step into our Heritage</span>
            <div className="absolute right-6 opacity-0 group-hover:opacity-100 transition-all">
              <ArrowRight size={20} />
            </div>
          </button>
          
          <div className="mt-12 flex justify-center gap-12 text-stone-300 font-bold text-[10px] uppercase tracking-[0.4em]">
             <span>Chennai</span>
             <span>•</span>
             <span>Malabar</span>
             <span>•</span>
             <span>Andhra</span>
          </div>
        </footer>

      </div>
    </section>
  );
};

export default HeritageGallery;