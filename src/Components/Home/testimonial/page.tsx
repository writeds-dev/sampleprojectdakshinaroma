"use client"
import React, { useState } from 'react';
import { Plus, Minus, HelpCircle, ArrowRight } from 'lucide-react';

const faqData = [
  {
    question: "Where do the donations go?",
    answer: "100% of the proceeds from our cooking classes and events go directly to our partner projects, such as the Thirst Project for building wells in Uganda and Ekal Vidyalaya for rural education."
  },
  {
    question: "Are my donations tax-deductible?",
    answer: "Yes, Cooking for Cause is a registered 501(c)(3) non-profit organization. All monetary donations are tax-deductible to the extent allowed by law."
  },
  {
    question: "Can I volunteer even if I can't cook?",
    answer: "Absolutely! We need help with event planning, logistics, social media, and food distribution. There is a role for everyone, regardless of culinary skill."
  },
  {
    question: "How can I sign up for a cooking class?",
    answer: "You can view our upcoming schedule on the 'Events' page. Spaces are limited, so we recommend registering early to secure your spot."
  },
  {
    question: "Do you accept food donations?",
    answer: "Yes, we accept non-perishable food items for our local food drives. Please contact us directly to coordinate a drop-off time and location."
  }
];

const CharityFAQ = () => {
  // State to track which FAQ is open. null means all closed.
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="w-full bg-white py-20 lg:py-28 font-sans overflow-hidden">
      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-24 items-start">
          
          {/* === LEFT COLUMN: Header & Info === */}
          <div className="lg:col-span-5 relative z-10">
            <span className="inline-block py-1 px-3 rounded-full bg-orange-100 text-orange-600 text-xs font-bold uppercase tracking-widest mb-6">
              Support & Help
            </span>
            
            <h2 className="text-2xl md:text-3xl font-medium text-gray-900 leading-tight mb-6">
              Common questions about our cause.
            </h2>
            
            <p className="text-gray-500 text-lg leading-relaxed mb-8">
              Everything you need to know about how we work, where your money goes, and how you can make a difference.
            </p>

            <button className="group flex items-center gap-3 text-gray-900 font-bold border-b-2 border-orange-500 pb-1 hover:text-orange-600 transition-colors">
              Ask a different question <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </button>

            {/* Decorative Wavy Shape (Background of Left Col) */}
            <div className="absolute top-1/2 left-0 -translate-x-1/2 -translate-y-1/2 w-[150%] h-[150%] -z-10 opacity-50 pointer-events-none hidden lg:block">
               <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" className="w-full h-full text-orange-50 fill-current">
                 <path d="M44.7,-76.4C58.9,-69.2,71.8,-59.1,81.6,-46.6C91.4,-34.1,98.1,-19.2,95.8,-4.9C93.5,9.4,82.2,23.1,71.2,34.8C60.2,46.5,49.5,56.2,37.4,65.7C25.3,75.2,11.9,84.5,-0.6,85.6C-13.1,86.6,-25.1,79.4,-36.8,71.3C-48.5,63.2,-59.9,54.2,-68.8,43.2C-77.7,32.2,-84.1,19.2,-84.8,5.8C-85.5,-7.6,-80.5,-21.4,-72.1,-33C-63.7,-44.6,-51.9,-54,-39.3,-61.9C-26.7,-69.8,-13.4,-76.2,1.2,-78.3C15.8,-80.4,30.5,-78.3,44.7,-76.4Z" transform="translate(100 100) scale(0.8)" />
               </svg>
            </div>
          </div>

          {/* === RIGHT COLUMN: FAQ Accordion === */}
          <div className="lg:col-span-7 flex flex-col gap-4">
            {faqData.map((item, index) => {
              const isOpen = openIndex === index;
              return (
                <div 
                  key={index} 
                  className={`border border-gray-100 rounded-2xl transition-all duration-300 ${isOpen ? 'bg-white shadow-lg shadow-orange-500/5 border-transparent' : 'bg-gray-50/50 hover:bg-white'}`}
                >
                  <button 
                    onClick={() => toggleFAQ(index)}
                    className="w-full flex items-center justify-between p-6 text-left focus:outline-none"
                  >
                    <span className={`text-lg font-bold transition-colors ${isOpen ? 'text-orange-600' : 'text-gray-900'}`}>
                      {item.question}
                    </span>
                    <span className={`ml-4 p-2 rounded-full transition-colors ${isOpen ? 'bg-orange-100 text-orange-600' : 'bg-gray-100 text-gray-400'}`}>
                      {isOpen ? <Minus size={20} /> : <Plus size={20} />}
                    </span>
                  </button>
                  
                  {/* Expandable Content */}
                  <div 
                    className={`overflow-hidden transition-all duration-300 ease-in-out ${isOpen ? 'max-h-40 opacity-100' : 'max-h-0 opacity-0'}`}
                  >
                    <div className="p-6 pt-0 text-gray-600 leading-relaxed">
                      {item.answer}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

        </div>
      </div>
    </section>
  );
};

export default CharityFAQ;