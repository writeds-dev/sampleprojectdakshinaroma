import React from 'react';
import {ArrowRight, Bell } from 'lucide-react';
import DonateSectionRedesign from '@/src/Components/About/Donate/page';
import LatestUpdates from '@/src/Components/latest-updates/Profile/page';
import { Metadata } from 'next';
export const metadata: Metadata = {
  title: 'Latest Updates & News - Cooking for Cause | Community Impact Stories',
  description: 'Stay informed about how Cooking for Cause is savoring hope and creating a lasting impact across Central Florida communities. Read our latest news, announcements, and success stories.',
  keywords: 'cooking for cause updates, charity news, community impact, Central Florida, food donation news, cooking for cause announcements, success stories',
  openGraph: {
    title: 'Latest Updates & News - Cooking for Cause',
    description: 'Stay informed about how we are savoring hope and creating a lasting impact across Central Florida communities.',
    type: 'website',
    images: [
      {
        url: '/Home/12.webp', 
        width: 1200,
        height: 630,
        alt: 'Cooking for Cause - Latest Updates',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Latest Updates & News - Cooking for Cause',
    description: 'Stay informed about our community impact across Central Florida.',
  },
  alternates: {
    canonical: 'https://cookingforcause.com/latest-update/', 
  },
};

const BannerPattern = () => {
  return (
    <div className="min-h-screen bg-gray-50 py-20 font-sans">
      <div className="relative bg-white border-b border-gray-200 overflow-hidden">
        <div className="absolute inset-0 opacity-[0.03]" 
             style={{ backgroundImage: 'radial-gradient(#000 1px, transparent 1px)', backgroundSize: '24px 24px' }}>
        </div>
        <div className="absolute top-0 right-0 -mt-20 -mr-20 w-96 h-96 bg-[#8dc63f] rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-blob"></div>
        <div className="absolute bottom-0 left-0 -mb-20 -ml-20 w-96 h-96 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-blob animation-delay-2000"></div>

        <div className="relative max-w-7xl mx-auto py-20 px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto">
            
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-green-50 border border-green-100 text-[#8dc63f] text-xs font-bold uppercase tracking-wider mb-6">
              <Bell size={14} />
              <span>News & Announcements</span>
            </div>

            {/* Main Title */}
            <h1 className="text-5xl md:text-6xl font-extrabold text-gray-900 tracking-tight mb-6">
              Latest <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#8dc63f] to-green-700">Updates</span>
            </h1>

            {/* Subtitle */}
            <p className="text-xl text-gray-500 leading-relaxed mb-10">
              Stay informed about how we are savoring hope and creating a lasting impact across Central Florida communities.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
              <a 
                href="/donate" 
                className="group w-full sm:w-auto inline-flex items-center justify-center px-8 py-3.5 border border-transparent text-base font-bold rounded-lg text-white bg-[#8dc63f] hover:bg-green-700 transition-all shadow-lg hover:shadow-green-500/30"
                aria-label="Donate now to support Cooking for Cause"
              >
                Donate Now
                <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>
              <a 
                href="#stories" 
                className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-3.5 border border-gray-200 text-base font-bold rounded-lg text-gray-700 bg-white hover:bg-gray-50 hover:border-gray-300 transition-all"
                aria-label="View success stories from Cooking for Cause"
              >
                View Stories
              </a>
            </div>

          </div>
        </div>
      </div>

      {/* --- SECTION 2: Content --- */}
      <div className="w-full" id="stories">
         <LatestUpdates />
         <DonateSectionRedesign />
      </div>

    </div>
  );
};

export default BannerPattern;