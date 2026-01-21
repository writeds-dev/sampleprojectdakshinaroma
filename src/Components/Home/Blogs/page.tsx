"use client";
import React from 'react';
import { Calendar, MessageCircle, Clock, ArrowRight } from 'lucide-react';

const blogs = [
  {
    id: 1,
    category: "Culinary Heritage",
    title: "The Art of Stone-Grinding: Why We Still Use Traditional Mortars",
    date: "22 January 2026",
    comments: 12,
    readTime: "6 min read",
    image: "https://images.pexels.com/photos/28915086/pexels-photo-28915086.jpeg",
    excerpt: "Discover how the slow friction of granite stones preserves the volatile oils of Guntur chilies..."
  },
  {
    id: 2,
    category: "Coastal Secrets",
    title: "From Coast to Table: Sourcing the Perfect Coconut for Malabar Stew",
    date: "18 January 2026",
    comments: 8,
    readTime: "5 min read",
    image: "https://images.pexels.com/photos/35267280/pexels-photo-35267280.jpeg",
    excerpt: "Explore the journey of our coconuts, from the sun-drenched groves of Kerala to our kitchen..."
  },
  {
    id: 3,
    category: "Spice Route",
    title: "Exploring Culture and the way of Dakshin Spices: A Foodie Journey",
    date: "12 January 2026",
    comments: 15,
    readTime: "8 min read",
    image: "https://images.pexels.com/photos/35351659/pexels-photo-35351659.jpeg",
    excerpt: "A deep dive into the 21-spice masala that defines the bold soul of Chettinad cuisine..."
  }
];

const DakshinBlogSection = () => {
  return (
    <section className="bg-white py-24 px-6 lg:px-12 font-sans overflow-hidden">
      <div className="max-w-[1400px] mx-auto">
        
        {/* --- HEADER --- */}
        <div className="text-center space-y-4 mb-20 max-w-2xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-serif text-neutral-900 leading-tight">
            Read Latest <span className="text-red-800  font-light">News & Stories</span>
          </h2>
          <p className="text-neutral-500 text-sm font-light uppercase tracking-[0.2em]">
            Over <span className="text-red-800 font-bold">12,000+</span> Spice Enthusiasts following our journey
          </p>
        </div>

        {/* --- BLOG GRID --- */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {blogs.map((post) => (
            <div 
              key={post.id}
              className="group flex flex-col bg-neutral-50/50 rounded-[2.5rem] overflow-hidden border border-neutral-100 transition-all duration-500 hover:shadow-2xl hover:shadow-red-900/5 hover:-translate-y-2"
            >
              {/* Image Container */}
              <div className="relative h-64 w-full overflow-hidden">
                <img 
                  src={post.image} 
                  alt={post.title}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute top-6 left-6">
                  <span className="bg-white/90 backdrop-blur-md px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest text-red-800 border border-red-100 shadow-sm">
                    {post.category}
                  </span>
                </div>
              </div>

              {/* Content Area */}
              <div className="p-10 flex flex-col flex-1">
                {/* Meta Information */}
                <div className="flex items-center gap-6 text-[11px] text-neutral-400 font-bold uppercase tracking-widest mb-6">
                  <div className="flex items-center gap-2">
                    <Calendar size={14} className="text-red-800/40" />
                    <span>{post.date}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <MessageCircle size={14} className="text-red-800/40" />
                    <span>{post.comments}</span>
                  </div>
                </div>

                <h3 className="text-2xl font-serif text-neutral-900 leading-snug mb-4 transition-colors group-hover:text-red-800">
                  {post.title}
                </h3>
                
                <p className="text-neutral-500 font-light leading-relaxed mb-8 line-clamp-2">
                  {post.excerpt}
                </p>

                {/* Read More Button */}
                <div className="mt-auto pt-6 border-t border-neutral-100 flex items-center justify-between">
                  <button className="flex items-center gap-3 text-[10px] font-black uppercase tracking-[0.3em] text-neutral-900 group/btn">
                    Read Story
                    <div className="w-8 h-[1px] bg-neutral-300 transition-all duration-300 group-hover/btn:w-12 group-hover/btn:bg-red-800" />
                    <ArrowRight size={14} className="transition-transform group-hover/btn:translate-x-1" />
                  </button>
                  <div className="flex items-center gap-1.5 text-[10px] font-bold text-neutral-300 uppercase">
                    <Clock size={12} />
                    <span>{post.readTime}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* --- BOTTOM CTA --- */}
        <div className="mt-20 text-center">
          <button className="px-12 py-5 bg-neutral-900 text-white rounded-full font-black text-[11px] uppercase tracking-[0.4em] transition-all hover:bg-red-800 hover:shadow-xl active:scale-95">
            Explore All Stories
          </button>
        </div>
      </div>
    </section>
  );
};

export default DakshinBlogSection;