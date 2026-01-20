import React from 'react';
import { Search, ArrowUpRight, Clock, ChevronRight } from 'lucide-react';
const blogPosts = [
  {
    id: 1,
    image: '/Latest/13.webp',
    category: 'Success Story',
    readTime: '5 min read',
    title: 'From Streets to Stability: Maria’s Journey',
    excerpt: 'Read the incredible story of how our housing initiative helped Maria find a safe home and secure a job.',
    date: { day: '12', month: 'OCT' },
  },
  {
    id: 2,
    image: '/Latest/16.webp',
    category: 'Events',
    readTime: '3 min read',
    title: 'Annual Charity Gala Raises Record $500k',
    excerpt: 'A night of hope, music, and generosity. See the highlights from our biggest fundraising event.',
    date: { day: '28', month: 'SEP' },
  },
  {
    id: 3,
    image: '/Latest/15.webp',
    category: 'Volunteer',
    readTime: '4 min read',
    title: 'Meet the Teens Teaching Seniors Technology',
    excerpt: 'Our intergenerational program is bridging the digital divide with patience and skill.',
    date: { day: '15', month: 'SEP' },
  },
  {
    id: 4,
    image: '/Latest/17.webp',
    category: 'Impact',
    readTime: '6 min read',
    title: 'Clean Water Initiative: 6 Months Later',
    excerpt: 'Revisiting the village of Kumi to see how the new well has transformed daily life.',
    date: { day: '02', month: 'AUG' },
  },
  {
    id: 5,
    image: '/Latest/18.png',
    category: 'Education',
    readTime: '4 min read',
    title: 'Back to School: Providing Kits for 1000 Kids',
    excerpt: 'Education is the key to the future. See how your donations packed backpacks this fall.',
    date: { day: '18', month: 'JUL' },
  },
  {
    id: 6,
    image: '/Latest/19.png',
    category: 'Community',
    readTime: '3 min read',
    title: 'Cooking for Cause: The Cookbook Release',
    excerpt: 'Our communitys favorite recipes compiled into one beautiful book supporting food banks.',
    date: { day: '10', month: 'JUN' },
  },
];

const BlogSection = () => {
  return (
    <div className="min-h-screen bg-white text-gray-900 font-sans selection:bg-orange-100 selection:text-orange-900">
      
      {/* --- HEADER --- */}
      <div className="max-w-7xl mx-auto pt-24 pb-16 px-4 sm:px-6 lg:px-8 border-b border-gray-100">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
          
          {/* Title Area */}
          <div className="max-w-2xl">
            <span className="text-orange-600 font-bold tracking-widest uppercase text-xs mb-3 block">
              Our Journal
            </span>
            <h1 className="text-5xl md:text-6xl font-bold tracking-tight text-gray-900 mb-6">
              Voices of the <br /> Community
            </h1>
            <p className="text-xl text-gray-500 leading-relaxed font-light">
              News, updates, and heartwarming stories from the people making a difference every single day.
            </p>
          </div>

          {/* Search Bar - Minimalist */}
          <div className="w-full md:w-auto">
            <div className="relative group w-full md:w-80">
              <input
                type="text"
                placeholder="Search stories..."
                className="w-full bg-gray-50 hover:bg-gray-100 focus:bg-white border-0 rounded-lg px-4 py-3 pl-11 text-gray-900 placeholder-gray-400 focus:ring-2 focus:ring-orange-500 transition-all duration-200"
              />
              <Search className="absolute left-3.5 top-3.5 h-5 w-5 text-gray-400 group-hover:text-gray-600 transition-colors" />
            </div>
          </div>

        </div>

        {/* Categories / Tags */}
        <div className="flex flex-wrap gap-2 mt-12">
            {['Latest', 'Success Stories', 'Events', 'Education', 'Volunteers'].map((tab, idx) => (
              <button 
                key={tab} 
                className={`px-5 py-2 rounded-full text-sm font-medium transition-all ${
                  idx === 0 
                    ? 'bg-gray-900 text-white' 
                    : 'bg-white border border-gray-200 text-gray-600 hover:border-gray-400 hover:text-gray-900'
                }`}
              >
                {tab}
              </button>
            ))}
        </div>
      </div>

      {/* --- BLOG GRID --- */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
          {blogPosts.map((post) => (
            <article key={post.id} className="group flex flex-col h-full bg-white">
              
              {/* Image Container */}
              <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-gray-100 mb-6">
                <img 
                  src={post.image} 
                  alt={post.title} 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" 
                />
                
                {/* Minimalist Date Badge */}
                <div className="absolute top-4 left-4 bg-white px-3 py-2 rounded-lg shadow-sm border border-gray-100 text-center min-w-[3.5rem]">
                  <span className="block text-xs font-bold text-gray-400 uppercase">{post.date.month}</span>
                  <span className="block text-xl font-bold text-gray-900 leading-none mt-0.5">{post.date.day}</span>
                </div>
              </div>

              {/* Content */}
              <div className="flex-1 flex flex-col">
                <div className="flex items-center justify-between mb-3">
                    <span className="text-orange-600 font-semibold text-xs uppercase tracking-wider">
                      {post.category}
                    </span>
                    <div className="flex items-center text-xs text-gray-400 font-medium">
                      <Clock className="w-3 h-3 mr-1" />
                      {post.readTime}
                    </div>
                </div>

                <h3 className="text-2xl font-bold text-gray-900 mb-3 leading-snug group-hover:text-orange-600 transition-colors cursor-pointer">
                    {post.title}
                </h3>

                <p className="text-gray-500 mb-6 line-clamp-3 leading-relaxed">
                  {post.excerpt}
                </p>

                <div className="mt-auto pt-4 border-t border-gray-100 flex items-center group/btn cursor-pointer">
                   <span className="text-sm font-bold text-gray-900 mr-2 group-hover/btn:mr-4 transition-all">Read Story</span>
                   <div className="w-6 h-6 rounded-full bg-gray-100 flex items-center justify-center group-hover/btn:bg-orange-500 transition-colors">
                      <ArrowUpRight className="w-3 h-3 text-gray-600 group-hover/btn:text-white" />
                   </div>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Load More Button */}
        <div className="mt-20 flex justify-center">
            <button className="group inline-flex items-center px-8 py-4 bg-white border border-gray-200 rounded-full text-gray-900 font-bold text-sm hover:border-gray-900 hover:bg-gray-900 hover:text-white transition-all duration-300">
                View All Stories
                <ChevronRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
            </button>
        </div>

      </main>
    </div>
  );
};

export default BlogSection;