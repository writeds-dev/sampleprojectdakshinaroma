import React from 'react';
import { ArrowUpRight, Heart, Quote } from 'lucide-react'; // Make sure to install lucide-react

const CharityGridSimple = () => {
  const cards = [
    {
      id: 1,
      type: 'image',
      image: '/Latest/13.webp',
      category: 'Event',
      title: 'Cooking for a Cause: Savoring Hope',
      description: 'Collaborative effort with the American Cancer Society at the Orlando Cattle Baron\'s Ball.',
      link: 'https://www.gofundme.com/f/cooking-for-cause?utm_campaign=p_lico+share-sheet&utm_medium=chat&utm_source=whatsapp-visit',
    },
    {
      id: 2,
      type: 'quote',
      text: 'Make a Donation: "A Small Charity has a Big Impact."',
      author: 'Join Us',
      bgColor: 'bg-orange-50',
      textColor: 'text-orange-600',
      link: 'https://www.gofundme.com/f/cooking-for-cause?utm_campaign=p_lico+share-sheet&utm_medium=chat&utm_source=whatsapp-visit',
    },
    {
      id: 3,
      type: 'image',
      image: '/Latest/18.png',
      category: 'Community',
      title: 'Founder\'s Vision for 2024',
      description: 'See how we are planning to expand our reach and help more communities.',
      link: '#founder',
    },
    {
      id: 4,
      type: 'image',
      image: '/Latest/17.webp',
      category: 'Fundraiser',
      title: 'Taste of Central Florida',
      description: 'Fighting childhood hunger through unity, cuisine, and philanthropy.',
      link: 'https://my.thirstproject.org/fundraiser/2396528',
    },
    {
      id: 5,
      type: 'image',
      image: '/Latest/19.png',
      category: 'Workshop',
      title: 'Culinary Masterclass',
      description: 'Learn from the best while contributing to a noble cause.',
      link: '#class',
    },
    {
      id: 6,
      type: 'image',
      image: '/Latest/15.webp',
      category: 'Celebration',
      title: 'Celebrate Diwali, Support a Cause',
      description: 'Spreading joy through a charity affair at Tabla Oviedo.',
      link: 'https://my.thirstproject.org/fundraiser/2396528',
    },
    {
      id: 7,
      type: 'quote',
      text: 'Charity for Humanity. Get Involved! You will Save Lives.',
      author: 'Volunteer Now',
      bgColor: 'bg-green-50',
      textColor: 'text-green-700',
      link: '#volunteer',
    },
    {
      id: 8,
      type: 'image',
      image: '/Latest/16.webp',
      category: 'Impact',
      title: 'Clean Water for Uganda',
      description: 'Collected $5000+ to build a clean water well.',
      link: '#thirstproject',
    }
  ];

  return (
    <section id='stories' className="bg-white py-20 px-4">
      <div className="max-w-7xl mx-auto">
        
        {/* Header (Optional) */}
        <div className="mb-12 text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Latest Impacts & Stories</h2>
          <p className="text-gray-500 max-w-2xl mx-auto">
            Discover how we are making a difference in our community through events, fundraisers, and volunteer work.
          </p>
        </div>

        {/* Clean Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          
          {cards.map((card) => (
            <a 
              key={card.id} 
              href={card.link}
              className="group block h-full"
            >
              <div className="h-full flex flex-col rounded-xl overflow-hidden transition-all duration-300 hover:shadow-lg border border-gray-100 bg-white">
                
                {/* --- TYPE: IMAGE CARD --- */}
                {card.type === 'image' && (
                  <>
                    {/* Image Container */}
                    <div className="relative h-48 overflow-hidden bg-gray-100">
                      <img 
                        src={card.image} 
                        alt={card.title} 
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
                      />
                      {/* Hover Overlay Icon */}
                      <div className="absolute top-3 right-3 bg-white/90 p-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        <ArrowUpRight size={16} className="text-gray-900" />
                      </div>
                    </div>

                    {/* Content */}
                    <div className="p-5 flex flex-col flex-grow">
                      <span className="text-xs font-bold uppercase tracking-wider text-blue-600 mb-2">
                        {card.category}
                      </span>
                      <h3 className="text-lg font-bold text-gray-900 mb-2 leading-tight group-hover:text-blue-600 transition-colors">
                        {card.title}
                      </h3>
                      {card.description && (
                        <p className="text-sm text-gray-500 line-clamp-2">
                          {card.description}
                        </p>
                      )}
                    </div>
                  </>
                )}

                {/* --- TYPE: QUOTE/ACTION CARD --- */}
                {card.type === 'quote' && (
                  <div className={`h-full p-8 flex flex-col justify-center items-center text-center ${card.bgColor}`}>
                    <Quote className={`w-8 h-8 mb-4 opacity-50 ${card.textColor}`} />
                    <h3 className={`text-xl font-bold leading-snug mb-6 ${card.textColor}`}>
                      {card.text}
                    </h3>
                    <span className="inline-flex items-center gap-2 text-sm font-bold uppercase tracking-wide text-gray-900 border-b-2 border-gray-900 pb-1 group-hover:text-blue-600 group-hover:border-blue-600 transition-colors">
                      {card.author} <ArrowUpRight size={14} />
                    </span>
                  </div>
                )}

              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CharityGridSimple;