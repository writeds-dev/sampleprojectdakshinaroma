"use client";
import  { useState, useEffect } from 'react';
import { ArrowRight, ArrowLeft, ArrowDown, MoveUpRight, PlayCircle } from 'lucide-react';
const sliderImages = [
  "/Home/1.webp",
  "/Home/2.webp"
];

export default function HeroSection() {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      nextSlide();
    }, 5000);
    return () => clearInterval(interval);
  }, [currentSlide]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev === sliderImages.length - 1 ? 0 : prev + 1));
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev === 0 ? sliderImages.length - 1 : prev - 1));
  };

  return (
    <div className="relative min-h-screen w-full flex flex-col lg:flex-row font-sans selection:bg-[#B6F045] selection:text-black">
      
      {/* --- LEFT COLUMN: SLIDER --- */}
      <div className="relative w-full lg:w-1/2 bg-gray-900 min-h-[50vh] lg:min-h-screen overflow-hidden group">
        {sliderImages.map((img, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-all duration-1000 ease-in-out ${
              index === currentSlide ? "opacity-100 scale-100 z-10" : "opacity-0 scale-110 z-0"
            }`}
          >
            <div className="absolute inset-0 bg-black/20 mix-blend-multiply"></div>
            
            <img 
              src={img} 
              alt={`Slide ${index + 1}`} 
              className="w-full h-full object-cover"
            />
          </div>
        ))}

        {/* Slide Indicators */}
        <div className="absolute bottom-8 right-8 z-20 flex gap-2">
          {sliderImages.map((_, idx) => (
            <div 
              key={idx}
              className={`h-1 rounded-full transition-all duration-300 shadow-sm ${
                idx === currentSlide ? "w-8 bg-[#B6F045]" : "w-4 bg-white/50"
              }`}
            />
          ))}
        </div>
        
        {/* Navigation Buttons */}
        <div className="absolute bottom-0 left-0 flex z-30">
          <button 
            onClick={prevSlide}
            className="w-20 h-20 flex items-center justify-center bg-[#B6F045] hover:bg-[#a3d93d] transition-colors border-t border-r border-black/10 cursor-pointer active:scale-95 duration-200"
          >
            <ArrowLeft className="w-6 h-6 text-black" />
          </button>
          <button 
            onClick={nextSlide}
            className="w-20 h-20 flex items-center justify-center bg-white hover:bg-gray-50 transition-colors border-t border-r border-black/10 cursor-pointer active:scale-95 duration-200"
          >
            <ArrowRight className="w-6 h-6 text-black" />
          </button>
        </div>
      </div>

      {/* --- RIGHT COLUMN: CONTENT --- */}
      <div className="w-full lg:w-1/2 bg-[#F7F7F7] flex flex-col justify-center px-8 sm:px-12 lg:px-24 py-16 lg:py-0 relative">
        
        {/* Tagline */}
        <span className="text-gray-500 text-xs font-bold uppercase tracking-[0.2em] mb-6 flex items-center gap-2">
           <span className="w-2 h-2 rounded-full bg-[#B6F045]"></span>
           Spread the Word
        </span>

        {/* Headline */}
        <h1 className="text-2xl lg:text-5xl font-black text-black leading-[1.05] mb-8 tracking-tight">
          Welcome To 
          Cooking For Cause
        </h1>

        {/* Sub-headline */}
        <p className="text-gray-600 text-lg max-w-md mb-10 leading-relaxed font-medium">
          Cooking For Cause is a heartfelt initiative dedicated to turning compassion into action. We believe that no one should go hungry.
        </p>

        {/* Buttons Container */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6">
          
          {/* Get Started Button */}
          <button className="bg-[#B6F045] text-black border border-black px-8 py-4 rounded-full font-bold uppercase text-xs tracking-widest hover:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] transition-all active:translate-y-0.5 active:shadow-none">
            Get Started
          </button>

          {/* === HOW IT WORKS (Converted to Anchor Tag) === */}
          <a 
            href="/our-work" 
            className="group flex items-center justify-between gap-4 bg-white border border-black pl-6 pr-1 py-1 rounded-full hover:shadow-lg transition-all cursor-pointer no-underline"
          >
            <span className="font-bold text-xs uppercase tracking-widest text-black group-hover:text-gray-600 transition-colors">
              How it works
            </span>
            <span className="w-10 h-10 bg-black rounded-full flex items-center justify-center group-hover:bg-[#B6F045] transition-colors duration-300">
              <MoveUpRight className="w-5 h-5 text-white group-hover:text-black transition-colors" />
            </span>
          </a>

        </div>
      </div>

      {/* FLOATING CIRCLE BADGE */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 lg:translate-y-[-20%] z-40 hidden md:block">
        <div className="relative w-32 h-32 flex items-center justify-center">
          <div className="absolute inset-0 bg-black rounded-full shadow-2xl ring-4 ring-white"></div>
          
          <div className="absolute inset-0 w-full h-full animate-[spin_10s_linear_infinite]">
             <svg className="w-full h-full" viewBox="0 0 100 100">
              <path
                id="textPath"
                d="M 50, 50 m -37, 0 a 37,37 0 1,1 74,0 a 37,37 0 1,1 -74,0"
                fill="none"
              />
              <text className="text-[11px] font-bold uppercase tracking-[0.15em]" fill="white">
                <textPath xlinkHref="#textPath" startOffset="0%">
                  Cooking For Cause • Serving Communities •
                </textPath>
              </text>
            </svg>
          </div>

          <ArrowDown className="relative w-8 h-8 text-[#B6F045]" />
        </div>
      </div>

    </div>
  );
}