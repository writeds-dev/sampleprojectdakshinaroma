"use client";
import React from 'react';
import { Quote, Award, Leaf, ArrowRight, Sparkles } from 'lucide-react';

export default function DakshinGalleryAbout() {
  return (
    <section className="bg-white py-24 lg:py-40 px-6 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        
        <div className="flex flex-col lg:flex-row gap-20">
          
          {/* --- LEFT: THE VISUAL GALLERY --- */}
          <div className="lg:w-1/2 relative">
            <div className="relative z-10">
              {/* Main Image in an Arch Shape */}
              <div className="w-full aspect-[4/5] rounded-t-full overflow-hidden border-[12px] border-stone-50 shadow-2xl">
                <img 
                  src="https://images.pexels.com/photos/1307698/pexels-photo-1307698.jpeg" 
                  alt="Heritage Kitchen" 
                  className="w-full h-full object-cover"
                />
              </div>
              
              {/* Floating Stat Card */}
              <div className="absolute top-1/2 -left-10 bg-red-900 text-white p-8 shadow-2xl hidden xl:block">
                <p className="text-5xl font-light mb-1">40+</p>
                <p className="text-[10px] uppercase tracking-widest opacity-70">Years of Culinary <br/> Excellence</p>
              </div>
            </div>

            {/* Decorative Element: Stone Texture Block */}
            <div className="absolute -bottom-10 -right-10 w-64 h-64 bg-stone-100 -z-10 rounded-full"></div>
          </div>

          {/* --- RIGHT: THE CONTENT --- */}
          <div className="lg:w-1/2 flex flex-col justify-center">
            <div className="space-y-10">
              <div className="space-y-4">
                <div className="flex items-center gap-3 text-red-800 font-bold text-xs uppercase tracking-widest">
                  <Sparkles size={16} />
                  <span>The Dakshin Legacy</span>
                </div>
                <h2 className="text-5xl lg:text-7xl font-serif text-stone-900 leading-tight">
                  Where Spice <br /> 
                  <span className="italic">Meets Story.</span>
                </h2>
              </div>

              <div className="space-y-6 max-w-lg">
                <p className="text-stone-500 text-xl font-light leading-relaxed">
                  Our kitchen is a sanctuary where the past is preserved. We don't just cook; we curate flavors that have traveled through decades of South Indian history.
                </p>
                
                <div className="grid grid-cols-2 gap-8 py-8 border-y border-stone-100">
                  <div className="flex gap-4">
                    <Award className="text-red-800 shrink-0" size={24} />
                    <div>
                      <h4 className="font-bold text-stone-900">Heritage Award</h4>
                      <p className="text-sm text-stone-400">Authentic Recipes</p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <Leaf className="text-red-800 shrink-0" size={24} />
                    <div>
                      <h4 className="font-bold text-stone-900">100% Organic</h4>
                      <p className="text-sm text-stone-400">Hand-Picked Spices</p>
                    </div>
                  </div>
                </div>

                <div className="pt-4 flex items-center gap-10">
                   <button className="bg-stone-900 text-white px-8 py-4 rounded-full flex items-center gap-3 group hover:bg-red-800 transition-all">
                      Explore Our Roots
                      <ArrowRight size={18} className="group-hover:translate-x-2 transition-transform" />
                   </button>
                   
                   <div className="flex -space-x-3">
                      {[1,2,3].map(i => (
                        <div key={i} className="w-10 h-10 rounded-full border-2 border-white bg-stone-200 overflow-hidden">
                           <img src={`https://i.pravatar.cc/100?img=${i+10}`} alt="Chef" />
                        </div>
                      ))}
                      <div className="pl-6 flex flex-col justify-center">
                         <p className="text-[10px] font-bold uppercase text-stone-400">Mastered by</p>
                         <p className="text-xs font-bold text-stone-900">Elite Spice Masters</p>
                      </div>
                   </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* --- FULL WIDTH QUOTE STRIP --- */}
        <div className="mt-32 relative py-20 bg-stone-50 flex justify-center items-center px-10">
           <Quote className="absolute top-10 left-10 text-stone-200" size={80} />
           <p className="text-2xl md:text-4xl font-serif text-stone-700 text-center leading-relaxed max-w-4xl">
             "We believe that the most powerful flavors are the ones that remind you of home, even if you’ve never been there before."
           </p>
           <Quote className="absolute bottom-10 right-10 text-stone-200 rotate-180" size={80} />
        </div>

      </div>
    </section>
  );
}