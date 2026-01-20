import React from 'react';

const WhatWeDoSection = () => {
  return (
    <section className="py-24 px-6 md:px-12 bg-white font-sans overflow-hidden">
      <div className="max-w-7xl mx-auto space-y-24 md:space-y-32">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <div className="relative group">
            <div className="absolute -inset-4 bg-orange-100 rounded-[3rem] rotate-[-2deg] transition-transform duration-500 group-hover:rotate-[-4deg] -z-10" />
            <div className="w-full h-[400px] md:h-[500px] rounded-[3rem] overflow-hidden shadow-xl">
              <img 
                src="/Home/3.webp" 
                alt="Volunteers helping community" 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </div>
          </div>
          <div className="text-left">
            <div className="relative inline-block mb-6">
              <h2 className="text-4xl md:text-6xl font-serif  text-gray-900 leading-tight z-10 relative">
                What <span className="text-lime-500">we do</span>
              </h2>
              <div className="absolute bottom-1 left-0 w-full h-3 bg-orange-200/50 -z-0 transform -rotate-1 rounded-full"></div>
            </div>
            
            <p className="text-gray-600 text-lg leading-relaxed mb-6">
              We offer life-changing resources such as clean water, food, medical aid, educational opportunities, and empowerment in the midst of unthinkable hardships.
            </p>
            <p className="text-gray-500 leading-relaxed font-light">
              Our view of poverty is complex and holistic. By inviting them to participate, we pay tribute to the individuals we serve. We are honored to be welcomed into the communities we support and to collaborate closely with local authorities to address their needs with innovative solutions that the communities themselves can carry out sustainably.
            </p>
          </div>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <div className="text-left order-2 lg:order-1">
            <div className="relative inline-block mb-6">
              <h2 className="text-4xl md:text-6xl font-serif  text-gray-900 leading-tight z-10 relative">
                Our <span className="text-lime-500">Approach</span>
              </h2>
               <div className="absolute bottom-1 left-0 w-full h-3 bg-[#bef264]/50 -z-0 transform rotate-1 rounded-full"></div>
            </div>
            <p className="text-gray-600 text-lg leading-relaxed mb-6">
              We believe that poverty is complex and dynamic. We think that overcoming poverty needs more than just offering raw resources.
            </p>
            <p className="text-gray-500 leading-relaxed font-light mb-6">
              Since we take a holistic approach, we aim to address weaker communities in order to end all forms of human poverty. Our programmatic development answers take care of vulnerable people’s relational, spiritual, and physical needs.
            </p>
            <p className="text-gray-500 leading-relaxed font-light">
              Through deliberate and purposeful community development, we strive for a world free from poverty. Our strategy enables us to collaborate with local leaders to create innovative solutions that are both long-lasting and put into practice by the communities themselves.
            </p>
          </div>
          <div className="relative group order-1 lg:order-2">
            <div className="absolute -inset-4 bg-[#bef264]/30 rounded-[3rem] rotate-[2deg] transition-transform duration-500 group-hover:rotate-[4deg] -z-10" />
            <div className="w-full h-[400px] md:h-[500px] rounded-[3rem] overflow-hidden shadow-xl">
              <img 
                src="/Home/5.webp" 
                alt="Team planning strategy" 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default WhatWeDoSection;