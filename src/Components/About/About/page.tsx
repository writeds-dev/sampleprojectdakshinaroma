import React from 'react';
import { ArrowRight, Heart, Calendar, Globe } from 'lucide-react';

const AboutUsModern = () => {
  return (
    <section className="bg-white py-20 md:py-32 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          <div className="order-2 lg:order-1">

            <span className="inline-block py-1 px-3 rounded-full bg-orange-100 text-orange-600 text-xs font-bold uppercase tracking-widest mb-6">
              Who We Are
            </span>
            <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-6 leading-tight font-serif">
              Empowering communities through the <span className="text-orange-500 italic">joy of food.</span>
            </h2>
            <p className="text-lg text-gray-600 mb-6 leading-relaxed">
              Cooking For Cause is a non-profit organization that exists to help communities that are struggling for better health, education, clean water, and food.
            </p>
            <p className="text-gray-500 mb-8 leading-relaxed">
              From raising awareness about the global water crisis with the Thirst Project to building freshwater wells in Uganda, we empower and connect people. We have raised over <strong>$6,000 in just five months</strong> to bring clean drinking water to those in need.
            </p>

            <div className="flex items-center gap-6 mb-10">
              <button className="flex items-center gap-2 text-gray-900 font-bold border-b-2 border-orange-500 pb-1 hover:text-orange-600 transition-colors">
                Read Our Full Story <ArrowRight className="w-4 h-4" />
              </button>

              <span className="font-cursive text-3xl text-gray-400 rotate-[-5deg] ml-auto lg:ml-0">
                Cooking For Cause
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-8 border-t border-gray-100">
              <div className="flex flex-col">
                <Calendar className="w-6 h-6 text-orange-500 mb-2" />
                <span className="text-sm font-bold text-gray-900">Est. 2020</span>
                <span className="text-xs text-gray-500">Mission Started</span>
              </div>
              <div className="flex flex-col">
                <Heart className="w-6 h-6 text-orange-500 mb-2" />
                <span className="text-sm font-bold text-gray-900">100%</span>
                <span className="text-xs text-gray-500">Earnings Donated</span>
              </div>
              <div className="flex flex-col">
                <Globe className="w-6 h-6 text-orange-500 mb-2" />
                <span className="text-sm font-bold text-gray-900">Global</span>
                <span className="text-xs text-gray-500">Community Impact</span>
              </div>

            </div>

          </div>
          <div className="order-1 lg:order-2 relative">
            <div className="relative z-10 rounded-3xl overflow-hidden shadow-2xl aspect-[4/5]">
              <img
                src="/Home/1.webp"
                alt="Community work"
                className="w-full h-full object-cover"
              />
            </div>


            <div className="absolute -bottom-12 -left-12 w-3/5 aspect-square rounded-2xl overflow-hidden shadow-xl border-4 border-white z-20 hidden md:block">
              <img
                src="/Home/4.webp"
                alt="Cooking together"
                className="w-full h-full object-cover"
              />
            </div>


            <div className="absolute top-10 -right-10 w-64 h-64 bg-orange-100 rounded-full mix-blend-multiply filter blur-3xl opacity-70 -z-10"></div>
            <div className="absolute -bottom-10 left-10 w-64 h-64 bg-blue-100 rounded-full mix-blend-multiply filter blur-3xl opacity-70 -z-10"></div>

          </div>

        </div>
      </div>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Great+Vibes&display=swap');
        .font-cursive {
          font-family: 'Great Vibes', cursive;
        }
      `}</style>
    </section>
  );
};

export default AboutUsModern;