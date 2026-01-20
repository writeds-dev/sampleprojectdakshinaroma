import React from 'react';
import { HeartHandshake, ArrowUpRight } from 'lucide-react';

const DonationCausesList = () => {
  const causes = [
    {
      id: 1,
      title: "Housing For Cause For Veterans",
      description: "Join us in our commitment to create a secure community —a welcoming home where connections flourish and comfort abounds. Your generous donation directly fuels our mission to combat veteran homelessness across America. Together, let's make a lasting difference.",
      link: "https://www.gofundme.com/f/cooking-for-cause?utm_campaign=p_lico+share-sheet&utm_medium=chat&utm_source=whatsapp-visit"
    },
    {
      id: 2,
      title: "Cooking for Cause",
      description: "At Cooking for Cause, we're dedicated to uplifting communities facing challenges in health, education, water, and food access. From ensuring food security to providing shelter, we empower and connect individuals globally through the remarkable medium of food.",
      link: "https://www.gofundme.com/f/cooking-for-cause?utm_campaign=p_lico+share-sheet&utm_medium=chat&utm_source=whatsapp-visit"
    }
  ];

  return (
    <div className="w-full bg-white py-20 px-4 sm:px-6 font-sans">
      <div className="max-w-5xl mx-auto space-y-12">
        
        {causes.map((cause) => (
          <div 
            key={cause.id} 
            className="relative bg-white border border-gray-200 rounded-3xl p-8 md:p-10 shadow-sm hover:shadow-xl hover:border-orange-200 transition-all duration-300 group"
          >
            {/* Decorative Background Icon */}
            <div className="absolute top-6 right-6 opacity-5 group-hover:opacity-10 transition-opacity">
              <HeartHandshake size={120} className="text-orange-500" />
            </div>

            <div className="relative z-10 flex flex-col md:flex-row gap-8 items-start md:items-center">
              
              {/* Left: Text Content */}
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-4">
                  <span className="h-px w-8 bg-orange-400"></span>
                  <h3 className="text-2xl md:text-3xl font-extrabold text-gray-900">
                    {cause.title}
                  </h3>
                </div>
                <p className="text-gray-600 leading-relaxed text-lg">
                  {cause.description}
                </p>
              </div>

              {/* Right: Button Area */}
              <div className="w-full md:w-auto flex-shrink-0">
                <a 
                  href={cause.link}
                  className="group/btn flex items-center justify-center gap-3 bg-gray-900 hover:bg-[#ea9a3e] text-white px-8 py-5 rounded-full font-bold transition-all duration-300 min-w-[180px]"
                >
                  DONATE
                  <ArrowUpRight className="w-5 h-5 group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1 transition-transform" />
                </a>
              </div>
            </div>
          </div>
        ))}

      </div>
    </div>
  );
};

export default DonationCausesList;