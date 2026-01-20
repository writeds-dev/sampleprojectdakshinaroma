
import Image from 'next/image';
import { PieChart, Landmark} from 'lucide-react';

const VeteransHousingClean = () => {
  return (
    <div className="bg-gray-50 min-h-screen font-sans text-gray-800 pb-24">
      <div className="bg-white pb-20 pt-16 lg:pt-24 shadow-sm">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="flex flex-col lg:flex-row gap-12 items-center">
            <div className="lg:w-1/2">
              <h2 className="text-4xl font-extrabold text-gray-900 mb-6 leading-tight">
                Housing Programs & <br />
                <span className="text-blue-600">Strategic Initiatives</span>
              </h2>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                To address the housing needs of veterans, Housing for Cause offers various programs. We are committed to tangible solutions that provide a comprehensive support framework.
              </p>
              
              <div className="grid sm:grid-cols-2 gap-6">
                 <div className="bg-gray-50 p-6 rounded-xl border border-gray-100">
                    <PieChart className="text-blue-600 mb-3 h-8 w-8" />
                    <h4 className="font-bold text-gray-900">Transitional Housing</h4>
                    <p className="text-sm text-gray-500 mt-2">Short-term shelter and support while seeking permanent residency.</p>
                 </div>
                 <div className="bg-gray-50 p-6 rounded-xl border border-gray-100">
                    <Landmark className="text-orange-500 mb-3 h-8 w-8" />
                    <h4 className="font-bold text-gray-900">Homeownership</h4>
                    <p className="text-sm text-gray-500 mt-2">Partnering with lenders to provide affordable buying options.</p>
                 </div>
              </div>
            </div>
            <div className="lg:w-1/2 relative h-[450px] w-full">
              <div className="absolute inset-0 bg-blue-600 rounded-3xl rotate-3 transform opacity-10"></div>
              <div className="relative h-full w-full rounded-3xl overflow-hidden shadow-xl border-4 border-white">
                <Image
                  src="/about/12.webp"
                  alt="Veterans housing"
                  fill
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="container mx-auto px-6 lg:px-12 -mt-10 lg:mt-20">
        <div className="mb-12 text-center max-w-2xl mx-auto">
           <h3 className="text-3xl font-bold text-gray-900">The Struggle for Housing</h3>
           <p className="text-gray-600 mt-4">Why is it so difficult for our heroes to find homes? The challenges are systemic and personal.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {[
            {
              title: "Mental Health",
              text: "PTSD and Traumatic Brain Injuries (TBI) can make maintaining steady employment and stable housing incredibly difficult without specialized support.",
              color: "border-l-4 border-orange-500"
            },
            {
              title: "Lost Support Systems",
              text: "Transitioning to civilian life often means losing the built-in brotherhood of the military. This isolation makes navigating the housing market alone a daunting task.",
              color: "border-l-4 border-blue-600"
            },
            {
              title: "Immediate Homelessness",
              text: "The statistics are alarming: nearly 50% of homeless veterans find themselves on the street within three years of leaving the service.",
              color: "border-l-4 border-gray-800"
            }
          ].map((item, index) => (
            <div key={index} className={`bg-white p-8 shadow-md rounded-r-xl ${item.color}`}>
              <h4 className="text-xl font-bold text-gray-900 mb-3">{item.title}</h4>
              <p className="text-gray-600 leading-relaxed text-sm">{item.text}</p>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
};

export default VeteransHousingClean;