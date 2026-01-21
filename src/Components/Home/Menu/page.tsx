import { Search, MapPin, UserCheck } from 'lucide-react';

const steps = [
  { id: 1, title: "Choose a Category", desc: "Select from our Chettinad, Malabar, or Andhra specialty menus.", icon: <Search className="text-red-800" /> },
  { id: 2, title: "Find Your Table", desc: "Visit our heritage-inspired dining halls in Dhaka or Chittagong.", icon: <MapPin className="text-red-800" /> },
  { id: 3, title: "Consult Our Chef", desc: "Talk to our spice masters to customize your meal's heat level.", icon: <UserCheck className="text-red-800" /> },
];

export default function ProcessSection() {
  return (
    <section className="bg-stone-50 py-24 px-6 text-center">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-5xl font-serif text-stone-900 mb-4">Quick and Easy Feast</h2>
        <p className="text-stone-500 max-w-2xl mx-auto mb-20 font-light">Experience South Indian hospitality in three simple steps.</p>
        
        <div className="grid md:grid-cols-3 gap-16 relative">
          {steps.map((step) => (
            <div key={step.id} className="relative z-10 flex flex-col items-center group">
              <div className="w-40 h-40 rounded-full bg-white border-2 border-dashed border-red-800/20 flex items-center justify-center mb-8 transition-all group-hover:border-red-800 group-hover:shadow-xl">
                <div className="w-32 h-32 rounded-full border-4 border-red-800 flex items-center justify-center bg-white">
                  {step.icon}
                </div>
              </div>
              <h3 className="text-2xl font-serif text-stone-900 mb-4">{step.title}</h3>
              <p className="text-stone-500 font-light leading-relaxed px-6">{step.desc}</p>
              <span className="absolute -top-10 text-[10rem] font-black text-stone-100 -z-10 group-hover:text-red-50 transition-colors">{step.id}</span>
            </div>
          ))}
          {/* Decorative Connecting Lines */}
          <div className="hidden md:block absolute top-20 left-[20%] right-[20%] h-[2px] border-t-2 border-dashed border-stone-200 -z-0"></div>
        </div>
      </div>
    </section>
  );
}