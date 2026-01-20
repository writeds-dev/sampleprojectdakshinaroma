import React from 'react';
import { ArrowUpRight, Heart, Users, Leaf } from 'lucide-react';

const projectsData = [
  {
    id: '01',
    title: 'Meal Prep Drives',
    description: 'We prepare fresh, nutritious meals with care and hygiene to support underprivileged individuals facing food insecurity.',
    colorClass: 'bg-[#FF8F66]',
    textColor: 'text-orange-900',
    icon: <Heart className="w-8 h-8 text-orange-900" />,
  },
  {
    id: '02',
    title: 'Food Distribution',
    description: 'Our volunteers distribute meals across communities, ensuring dignity, compassion, and access to healthy food for everyone.',
    colorClass: 'bg-[#A495FF]',
    textColor: 'text-purple-900',
    icon: <Users className="w-8 h-8 text-purple-900" />,
  },
  {
    id: '03',
    title: 'Donation Impact',
    description: 'Every contribution directly supports cooking, packaging, and delivery of meals—turning generosity into real change.',
    colorClass: 'bg-[#A2E657]',
    textColor: 'text-green-900',
    icon: <Leaf className="w-8 h-8 text-green-900" />,
  },
];

const ProjectsSection = () => {
  return (
    <section className="bg-white py-24 font-sans px-4 md:px-8">
      <div className="max-w-7xl mx-auto">

        {/* --- Header Section --- */}
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8 border-b border-gray-100 pb-8">
          <div className="max-w-2xl">
            <span className="inline-block py-1 px-3 rounded-full bg-orange-100 text-orange-600 text-xs font-bold uppercase tracking-widest mb-4">
              Our Initiatives
            </span>
            <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 leading-tight">
              Cooking meals. <br />
              <span className="text-orange-500">Creating Impact.</span>
            </h2>
          </div>

          <p className="text-gray-500 max-w-md text-lg leading-relaxed mb-2">
            Cooking For Cause is dedicated to fighting hunger by transforming compassion into action.
          </p>
        </div>

        {/* --- Bento Grid Layout --- */}

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">

          {projectsData.map((project) => (
            <div
              key={project.id}
              className={`group relative ${project.colorClass} rounded-[2.5rem] p-8 md:p-10 flex flex-col justify-between h-[400px] transition-transform duration-500 hover:-translate-y-2`}
            >

              {/* Top Row: Number & Icon */}
              <div className="flex justify-between items-start">
                <span className={`text-6xl font-black opacity-20 ${project.textColor}`}>
                  {project.id}
                </span>
                <div className="w-14 h-14 bg-white/30 backdrop-blur-md rounded-full flex items-center justify-center">
                  {project.icon}
                </div>
              </div>

              {/* Bottom Row: Content */}
              <div>
                <h3 className={`text-3xl font-bold mb-4 ${project.textColor} leading-tight`}>
                  {project.title}
                </h3>
                <p className={`text-base font-medium opacity-80 leading-relaxed mb-8 ${project.textColor}`}>
                  {project.description}
                </p>

                {/* Button */}
                <button className="flex items-center gap-2 font-bold text-sm uppercase tracking-wider group-hover:gap-4 transition-all duration-300">
                  Learn More <ArrowUpRight className="w-5 h-5" />
                </button>
              </div>

            </div>
          ))}

        </div>

        {/* --- Bottom Link --- */}
        <div className="mt-16 text-center">
          <a href="/donate" className="inline-block border-b-2 border-gray-200 pb-1 text-gray-500 hover:text-orange-500 hover:border-orange-500 transition-colors font-medium">
            View our full impact report &rarr;
          </a>
        </div>

      </div>
    </section>
  );
};

export default ProjectsSection;