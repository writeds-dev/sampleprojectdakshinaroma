import React from 'react';
import { ArrowUpRight } from 'lucide-react';

const projects = [
  {
    id: 1,
    title: "Cooking Classes for Change",
    category: "Community",
    description: "Monthly chef-led cooking classes raising funds for clean water initiatives.",
    isActive: true,
    image: "/Home/5.webp"
  },
  {
    id: 2,
    title: "Clean Water Initiative",
    category: "Infrastructure",
    description: "Building freshwater wells in Uganda to support The Thirst Project.",
    isActive: false,
    image: "/Home/6.webp"
  },
  {
    id: 3,
    title: "Education Support",
    category: "Education",
    description: "Donations to Ekal Vidyalaya providing education in underserved rural India.",
    isActive: false,
    image: "/Home/7.webp"
  },
  {
    id: 4,
    title: "Sustainable Garden",
    category: "Sustainability",
    description: "Partnering with Feed Hunger Now to build gardens for independence.",
    isActive: false,
    image: "/Home/8.webp"
  },
];

const RecentWork = () => {
  return (
    <section className="py-20 px-4 bg-white">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
          <div className="max-w-xl">
            <h4 className="text-[#bef264] font-semibold tracking-wider uppercase text-sm mb-3">
              Our Impact
            </h4>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 leading-tight">
              Driving change through <br />
              <span className="text-gray-500">meaningful actions.</span>
            </h2>
          </div>
          <p className="text-gray-600 max-w-sm text-sm md:text-base leading-relaxed">
            Discover the initiatives where we channel our resources to build a better future for communities worldwide.
          </p>
        </div>

        {/* Modern Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6">
          {projects.map((project) => (
            <div 
              key={project.id} 
              className="group relative h-[450px] w-full overflow-hidden rounded-[2.5rem] cursor-pointer"
            >
              {/* Background Image with Zoom Effect */}
              <div className="absolute inset-0 w-full h-full">
                <img 
                  src={project.image} 
                  alt={project.title} 
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                />
                {/* Gradient Overlay - Darker at bottom for text readability */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-80 transition-opacity duration-300 group-hover:opacity-90" />
              </div>

              {/* Floating Action Button (Top Right) */}
              <div className={`absolute top-6 right-6 w-14 h-14 rounded-full flex items-center justify-center backdrop-blur-md border border-white/20 transition-all duration-300
                ${project.isActive 
                  ? "bg-[#bef264] text-black rotate-45" 
                  : "bg-white/10 text-white group-hover:bg-[#bef264] group-hover:text-black group-hover:rotate-45"
                }`}
              >
                <ArrowUpRight className="w-6 h-6" />
              </div>

              {/* Content (Bottom) */}
              <div className="absolute bottom-0 left-0 w-full p-8 md:p-10 transform transition-transform duration-500 translate-y-2 group-hover:translate-y-0">
                {/* Category Tag */}
                <span className="inline-block px-3 py-1 mb-3 text-xs font-medium tracking-wide text-white border border-white/30 rounded-full backdrop-blur-sm">
                  {project.category}
                </span>

                <h3 className="text-2xl md:text-3xl font-bold text-white mb-3 leading-snug">
                  {project.title}
                </h3>
                
                <p className="text-gray-300 text-sm md:text-base leading-relaxed max-w-md opacity-0 transform translate-y-4 transition-all duration-500 group-hover:opacity-100 group-hover:translate-y-0 delay-75">
                  {project.description}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default RecentWork;