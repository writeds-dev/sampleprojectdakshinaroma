import React from 'react';
import { Plus } from 'lucide-react';

export default function AboutSection() {
    return (
        <section className="bg-white py-16 lg:py-24 px-4 sm:px-6 lg:px-8 overflow-hidden font-sans">
            <div className="max-w-7xl mx-auto">
                <div className="flex flex-col lg:flex-row gap-12 lg:gap-20 items-center mb-24">
                    <div className="w-full lg:w-1/2 flex flex-col items-start">
                        <span className="text-[#FF6B50] font-semibold text-sm tracking-wider uppercase mb-4">
                            About Us
                        </span>
                        <h2 className="text-4xl lg:text-6xl font-bold text-black leading-[1.1] mb-6">
                            Cooking For Cause.
                        </h2>
                        <p className="text-gray-600 text-lg mb-6 leading-relaxed">
                            Cooking For Cause was founded in 2019 by Shivi Jain with a simple yet powerful mission—using food as a way to give back. The initiative began as a fundraiser for The Thirst Project, with the goal of building a freshwater well in Uganda.
                        </p>
                        <p className="text-gray-500 text-base mb-8">
                            With the support of Shivi and Sahil Jain, and the generous donation of time by Tabla’s expert chefs, monthly cooking classes were organized to teach participants how to prepare authentic dishes. Each class was priced at $25 for two people, and within just five months, Cooking For Cause successfully raised over $5,000.
                        </p>

                        <button className="bg-[#B6F045] hover:bg-[#a3d93d] text-black font-bold py-3 px-8 rounded-full shadow-md transition-transform active:scale-95 text-sm tracking-wide uppercase border border-black/10">
                            About Us
                        </button>
                    </div>
                    <div className="w-full lg:w-1/2 relative mt-12 lg:mt-0">
                        <div className="relative w-full aspect-square bg-gray-200 rounded-3xl overflow-hidden">
                            <img
                                src="/Home/4.webp"
                                alt="Team working"
                                className="w-full h-full object-cover"
                            />
                        </div>
                        <div className="absolute -top-6 -right-4 lg:-right-8 bg-[#B6F045] p-6 rounded-2xl shadow-xl w-32 md:w-40 text-center z-10">
                            <span className="block text-3xl font-bold text-black mb-1">500+</span>
                            <span className="block text-xs font-semibold text-black leading-tight">
                                Lives Positively Impacted
                            </span>
                        </div>

                        <div className="absolute top-1/2 -left-4 lg:-left-12 bg-white p-4 rounded-2xl shadow-2xl flex flex-col gap-3 max-w-[200px] z-10 transform translate-y-12 lg:translate-y-24">
                            <span className="text-xs font-bold text-gray-800">1200+ Lives Positively Impacted</span>
                            <div className="flex items-center -space-x-2">
                                {[1, 2, 3].map((i) => (
                                    <div key={i} className="w-8 h-8 rounded-full bg-gray-300 border-2 border-white overflow-hidden">
                                        <img src={`https://i.pravatar.cc/100?img=${i + 10}`} alt="avatar" className="w-full h-full object-cover" />
                                    </div>
                                ))}
                                <div className="w-8 h-8 rounded-full bg-[#B6F045] border-2 border-white flex items-center justify-center">
                                    <Plus className="w-4 h-4 text-black" />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="flex flex-col lg:flex-row justify-between items-end mb-16 gap-8">
                    <h3 className="text-4xl lg:text-5xl font-bold text-black max-w-sm leading-tight">
                        Statistics show Reliability.
                    </h3>
                    <p className="text-gray-500 max-w-md text-sm lg:text-base leading-relaxed text-right lg:text-left">
                        Inspired by her mother’s introduction to The Faine House, Shivi took on another meaningful cause. The Faine House is a transitional living program that supports young adults aging out of foster care and group homes as they move toward independence.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-gray-200 border border-gray-100 rounded-3xl p-8 bg-white shadow-sm">
                  
                    <div className="flex flex-col items-center justify-center p-6 text-center">
                        <span className="text-2xl lg:text-3xl font-bold text-black mb-2">2019</span>
                        <span className="text-gray-500 text-sm font-medium">Founded in</span>
                    </div>

                   
                    <div className="flex flex-col items-center justify-center p-6 text-center">
                        <span className="text-2xl lg:text-3xl font-bold text-black mb-2">$5,000+</span>
                        <span className="text-gray-500 text-sm font-medium">Total Funds Raised</span>
                    </div>

                    
                    <div className="flex flex-col items-center justify-center p-6 text-center">
                        <span className="text-2xl lg:text-3xl font-bold text-black mb-2">2 (India & Uganda)</span>
                        <span className="text-gray-500 text-sm font-medium">Countries Impacted</span>
                    </div>
                </div>

            </div>
        </section>
    );
}