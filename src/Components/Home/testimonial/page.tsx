import { Search, MapPin, UserCheck } from 'lucide-react';

const steps = [
  { 
    id: 1, 
    title: "Choose a Category", 
    desc: "Select from our Chettinad, Malabar, or Andhra specialty menus. Each dish is prepared with authentic stone-ground spices.", 
    icon: <Search size={32} className="text-red-800" /> 
  },
  { 
    id: 2, 
    title: "Find Your Table", 
    desc: "Visit our heritage-inspired dining halls in Dhaka or Chittagong. Experience an atmosphere where tradition meets modern comfort.", 
    icon: <MapPin size={32} className="text-red-800" /> 
  },
  { 
    id: 3, 
    title: "Consult Our Chef", 
    desc: "Talk to our spice masters to customize your meal's heat level. We ensure your dining experience is perfectly tailored to your palate.", 
    icon: <UserCheck size={32} className="text-red-800" /> 
  },
];

export default function ZigZagProcess() {
  return (
    <section className="bg-stone-50 py-24 px-6 relative overflow-hidden">
      {/* Subtle Background Texture */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none" 
           style={{ backgroundImage: `url("https://www.transparenttextures.com/patterns/cubes.png")` }}>
      </div>

      <div className="max-w-5xl mx-auto relative">
        <header className="text-center mb-24">
          <h2 className="text-5xl font-serif text-stone-900 mb-6">Quick and Easy Feast</h2>
          <div className="w-24 h-1 bg-red-800 mx-auto mb-6"></div>
          <p className="text-stone-500 max-w-xl mx-auto font-light text-lg italic">
            Experience South Indian hospitality in three simple steps.
          </p>
        </header>

        <div className="space-y-32">
          {steps.map((step, index) => (
            <div 
              key={step.id} 
              className={`flex flex-col md:flex-row items-center gap-12 md:gap-24 ${
                index % 2 !== 0 ? 'md:flex-row-reverse' : ''
              }`}
            >
              {/* Image/Icon Side */}
              <div className="w-full md:w-1/2 flex justify-center">
                <div className="relative">
                  {/* Decorative Background Shape */}
                  <div className="absolute -inset-4 bg-stone-200/50 rounded-2xl rotate-3"></div>
                  
                  <div className="relative w-64 h-64 md:w-80 md:h-80 bg-white shadow-2xl rounded-2xl flex items-center justify-center border border-stone-100 group overflow-hidden">
                    <div className="absolute top-0 right-0 p-4 text-6xl font-black text-stone-500 group-hover:text-red-50 transition-colors">
                      0{step.id}
                    </div>
                    <div className="p-8 bg-red-50 rounded-full transition-transform duration-500 group-hover:scale-110">
                      {step.icon}
                    </div>
                  </div>
                </div>
              </div>

              {/* Text Side */}
              <div className={`w-full md:w-1/2 text-center ${index % 2 !== 0 ? 'md:text-right' : 'md:text-left'}`}>
                <span className="text-red-800 font-bold tracking-widest uppercase text-md mb-4 block">
                  Step {step.id}
                </span>
                <h3 className="text-3xl md:text-4xl font-serif text-stone-900 mb-6">
                  {step.title}
                </h3>
                <p className="text-stone-600 text-lg font-light leading-relaxed">
                  {step.desc}
                </p>
                <div className={`mt-8 flex ${index % 2 !== 0 ? 'justify-center md:justify-end' : 'justify-center md:justify-start'}`}>
                  <div className="h-[1px] w-20 bg-stone-300"></div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}