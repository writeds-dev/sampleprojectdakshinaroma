import React from 'react';
import { Heart, ArrowRight } from 'lucide-react';

const CollaborationBanner = () => {
  return (
    <section className="py-24 px-4 bg-[#e5e5e5]">
      <div className="max-w-7xl mx-auto">

        <div className="flex flex-col md:flex-row justify-between items-center gap-12">

          {/* Left: Content */}
          <div className="max-w-2xl text-center md:text-left">
            <h2 className="text-2xl md:text-5xl font-serif text-black leading-[1.1] mb-6">
              Want to make an impact?Join our mission.
            </h2>
            <p className="text-gray-500 font-medium text-sm md:text-base tracking-wide">
              Your contribution helps us provide clean water and education to those in need.
            </p>
          </div>
          <div>
            <a
              href="https://www.gofundme.com/f/cooking-for-cause?utm_campaign=p_lico+share-sheet&utm_medium=chat&utm_source=whatsapp-visit"
              className="group relative inline-flex items-center gap-4 px-10 py-6 bg-[#B6F045] rounded-full overflow-hidden transition-all duration-300 hover:bg-orange-600 hover:scale-105 hover:shadow-2xl"
            >
              {/* Background decorative shine effect (optional) */}
              <div className="absolute top-0 left-0 w-full h-full bg-white/10 -translate-x-full skew-x-12 transition-transform duration-700 group-hover:translate-x-full" />

              <span className="relative text-black font-bold text-sm lg:text-md tracking-widest uppercase">
                Donate Now
              </span>

              <div className="relative flex items-center justify-center w-10 h-10 bg-white rounded-full text-black transition-transform duration-300 group-hover:rotate-12">
                <Heart className="w-5 h-5 fill-current" />
              </div>
            </a>

            {/* Optional helper text below button */}
            <p className="text-center mt-4 text-xs font-semibold text-gray-500 uppercase tracking-wider opacity-0 transform translate-y-2 transition-all duration-500 group-hover:opacity-100 group-hover:translate-y-0">
              Tax Deductible
            </p>
          </div>

        </div>
      </div>
    </section>
  );
};

export default CollaborationBanner;