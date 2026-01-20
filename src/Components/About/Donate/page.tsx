import React from 'react';
import { Send, Target, Heart, ArrowRight } from 'lucide-react';

const DonateSectionSimple = () => {
  return (
    <div className="w-full font-sans bg-white">
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <span className="text-[#8dc63f] font-bold tracking-wider uppercase text-sm">Our Core Values</span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mt-2">Guiding Principles</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            <div className="flex flex-col p-6 bg-gray-50 rounded-r-xl border-l-4 border-[#8dc63f] hover:bg-green-50/50 transition-colors duration-300">
                <div className="flex items-center gap-4 mb-4">
                    <Send className="w-8 h-8 text-[#8dc63f] transform -rotate-45" />
                    <h3 className="text-2xl font-bold text-gray-800">Vision</h3>
                </div>
                <p className="text-gray-600 leading-relaxed">
                    We are committed to providing resources and support to vulnerable communities. 
                    Our vision is to create positive change by ensuring access to education, healthcare, and food 
                    for those who need it most.
                </p>
            </div>
            <div className="flex flex-col p-6 bg-gray-50 rounded-r-xl border-l-4 border-[#f09d4c] hover:bg-orange-50/50 transition-colors duration-300">
                <div className="flex items-center gap-4 mb-4">
                    <Target className="w-8 h-8 text-[#f09d4c]" />
                    <h3 className="text-2xl font-bold text-gray-800">Mission</h3>
                </div>
                <p className="text-gray-600 leading-relaxed">
                    Our mission is to serve those in need through the power of food. 
                    We strive to end hunger and bring communities together. Join us to make a tangible difference 
                    in the lives of the marginalized.
                </p>
            </div>

        </div>
      </section>
      <section className="bg-[#f09d4c] text-white py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          
          <h2 className="text-2xl md:text-3xl font-bold mb-8 leading-snug">
            "Join us in our effort to feed and nourish the <br className="hidden md:block" /> marginalised section of society."
          </h2>

          <div className="flex flex-col sm:flex-row justify-center gap-4">
             <a 
              href="https://my.thirstproject.org/fundraiser/2396528" 
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center bg-white text-[#f09d4c] hover:bg-gray-100 px-8 py-3 rounded-full font-bold transition-all shadow-md hover:shadow-lg"
            >
              <Heart className="w-5 h-5 mr-2 fill-current" />
              Support Good Cause
            </a>
            <a 
              href="/donate" 
              className="inline-flex items-center justify-center bg-transparent border-2 border-white text-white hover:bg-white/10 px-8 py-3 rounded-full font-bold transition-all"
            >
              Join Mission <ArrowRight className="w-5 h-5 ml-2" />
            </a>

          </div>
        </div>
      </section>

    </div>
  );
};

export default DonateSectionSimple;