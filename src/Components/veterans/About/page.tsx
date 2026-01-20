import React from 'react';
import Image from 'next/image';
import { Quote } from 'lucide-react'; 

const AffordableHousingOverlap = () => {
  return (
    <section className="relative py-20 lg:py-32 bg-gray-50 overflow-hidden font-sans">
      <div className="absolute top-0 left-0 w-full h-2/3 bg-blue-900 rounded-br-[80px] lg:rounded-br-[150px] -z-10" />

      <div className="container mx-auto px-6 lg:px-12">
        <div className="flex flex-col lg:flex-row items-center">
          <div className="relative w-full lg:w-1/2 h-[400px] lg:h-[600px] rounded-2xl overflow-hidden shadow-2xl z-0">
            <Image
              src="/veterns/4.webp"
              alt="Military housing support"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>
          <div className="w-full lg:w-1/2 z-10 mt-8 lg:mt-0 lg:-ml-16">
            <div className="bg-white p-8 lg:p-12 rounded-2xl shadow-xl border-l-8 border-orange-500">
              <h2 className="text-3xl lg:text-4xl font-extrabold text-gray-900 mb-6 leading-tight">
                Providing Affordable Housing for <span className="text-blue-900">US Veterans</span>
              </h2>
              
              <div className="space-y-6 text-gray-600">
                <p className="text-lg leading-relaxed">
                  We all know how important it is to have a safe and stable place to call home, right? Well, imagine the significance of this for the heroes who have dedicated their lives to protecting our rights and freedom.
                </p>
                
                <div className="relative pl-6">
                  <Quote className="absolute left-0 top-0 h-4 w-4 text-orange-400 rotate-180" />
                  <p className="text-lg leading-relaxed italic text-gray-700 font-medium">
                    Our mission is to empower veterans and ensure their successful reintegration into society through access to safe and stable housing.
                  </p>
                </div>

                <p className="text-sm text-gray-500 font-semibold uppercase tracking-wider mt-4">
                  — Housing for Cause Initiative
                </p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default AffordableHousingOverlap;