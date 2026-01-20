import React from 'react';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';

const GetInvolvedSimple = () => {
  
  const actions = [
    {
      id: 1,
      title: "Volunteering Opportunities",
      description: "Offer your time and skills to organizations like Housing for Cause. Whether it's helping build homes, mentoring veterans, or assisting with administrative tasks, your hands-on support directly impacts lives.",
      image: "/about/3.webp",
      label: "Get Active",
      color: "text-blue-600"
    },
    {
      id: 2,
      title: "Donating to the Cause",
      description: "Your financial contributions are crucial. They help fund essential housing programs, construction materials, and support initiatives, creating tangible, affordable housing options for veterans.",
      image: "/about/4.webp",
      label: "Give Support",
      color: "text-orange-600"
    },
    {
      id: 3,
      title: "Advocacy for Policy",
      description: "Raise awareness and become a voice for veterans. We need advocates to push for policy changes at state and national levels that prioritize veteran housing needs and ensure long-term systemic solutions.",
      image: "/about/5.webp",
      label: "Speak Up",
      color: "text-blue-600"
    }
  ];

  return (
    <section className="bg-white py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-4">
            Ways to <span className="text-orange-500">Get Involved</span>
          </h2>
          <p className="text-gray-500 text-lg">
            Join us in our mission to provide stable housing for veterans. Here is how you can help.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {actions.map((item) => (
            <div key={item.id} className="group flex flex-col h-full bg-white">
              <div className="relative w-full h-64 rounded-2xl overflow-hidden mb-6 bg-gray-100">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
              </div>
              <div className="flex-1 flex flex-col">
                <span className={`text-sm font-bold uppercase tracking-wider mb-3 ${item.color}`}>
                  {item.label}
                </span>
                
                <h3 className="text-2xl font-bold text-gray-900 mb-4 group-hover:text-orange-600 transition-colors">
                  {item.title}
                </h3>
                
                <p className="text-gray-600 leading-relaxed mb-6 flex-1">
                  {item.description}
                </p>
                <button className="inline-flex items-center text-gray-900 font-semibold group-hover:text-orange-600 transition-colors">
                  Learn More <ArrowRight className="ml-2 w-4 h-4" />
                </button>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default GetInvolvedSimple;