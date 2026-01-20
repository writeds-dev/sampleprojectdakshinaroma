import React from 'react';
import { Eye, Target } from 'lucide-react'; 

const VisionMissionCards = () => {
  return (
    <section className="bg-orange-50/50 py-20 font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
          <div className="group bg-white rounded-3xl p-8 md:p-12 shadow-sm hover:shadow-xl transition-all duration-300 border border-orange-100/50">
            <div className="flex items-center gap-4 mb-6">
              <div className="p-4 bg-orange-100 text-orange-600 rounded-2xl group-hover:scale-110 transition-transform duration-300">
                <Eye size={32} strokeWidth={1.5} />
              </div>
              <h2 className="text-3xl font-bold text-gray-900 tracking-tight">
                Our Vision
              </h2>
            </div>
            <p className="text-gray-600 leading-relaxed text-lg">
              We are committed to providing resources, support, and assistance to vulnerable communities through our charity work. We are dedicated to creating positive change by providing access to education, healthcare, food, and other essential services. Our vision is to bring about a change and help the vulnerable community through charity.
            </p>
          </div>
          <div className="group bg-white rounded-3xl p-8 md:p-12 shadow-sm hover:shadow-xl transition-all duration-300 border border-blue-100/50">
            <div className="flex items-center gap-4 mb-6">
              <div className="p-4 bg-blue-100 text-blue-600 rounded-2xl group-hover:scale-110 transition-transform duration-300">
                <Target size={32} strokeWidth={1.5} />
              </div>
              <h2 className="text-3xl font-bold text-gray-900 tracking-tight">
                Our Mission
              </h2>
            </div>
            <p className="text-gray-600 leading-relaxed text-lg">
              Our mission at Cooking for Cause is to serve those in need through the power of food. We strive to bring communities together and provide support. Join us in our mission to end hunger and make a difference in the lives of those in need. Together, we can create a better and more fulfilling world.
            </p>
          </div>

        </div>
      </div>
    </section>
  );
};

export default VisionMissionCards;