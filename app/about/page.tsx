import Link from 'next/link';
import { ChevronRight } from 'lucide-react';
import AboutUsSection from '@/src/Components/About/About/page';
import VisionMissionSection from '@/src/Components/About/WeDo/page';
import WhatWeDoSection from '@/src/Components/About/Work/page';
import DonateSection from '@/src/Components/About/Donate/page';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'About Us - Who We Are | Cooking for Cause',
  description: 'More than just a kitchen. We are a community dedicated to serving hope, one plate at a time. Learn about our mission, vision, and commitment to Central Florida communities.',
  keywords: 'about cooking for cause, who we are, charity mission, community kitchen, Central Florida nonprofit, food charity organization, our story',
  openGraph: {
    title: 'About Us - Who We Are | Cooking for Cause',
    description: 'More than just a kitchen. We are a community dedicated to serving hope, one plate at a time.',
    type: 'website',
    images: [
      {
        url: '/about/3.png',
        width: 1200,
        height: 630,
        alt: 'Cooking for Cause - About Us',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'About Us - Cooking for Cause',
    description: 'A community dedicated to serving hope, one plate at a time.',
  },
  alternates: {
    canonical: 'https://cookingforcause.org/about',
  },
};

const AboutBanner = () => {
  return (
    <main className="w-full bg-white py-10 font-sans">
      <section className="relative w-full h-[45vh] min-h-[400px] flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 w-full h-full bg-cover bg-center bg-no-repeat z-0 transform scale-105"
          style={{
            backgroundImage: "url('/about/3.png')"
          }}
          role="img"
          aria-label="Community members serving food and helping others"
        >
          <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/50 to-black/80"></div>
        </div>

        <div className="relative z-10 container mx-auto px-6 text-center">
          <nav 
            className="flex justify-center items-center gap-2 text-sm text-orange-200 mb-4 uppercase tracking-wider font-semibold"
            aria-label="Breadcrumb navigation"
          >
            <Link 
              href="/" 
              className="hover:text-white transition-colors"
              aria-label="Go to home page"
            >
              Home
            </Link>
            <ChevronRight className="w-4 h-4" aria-hidden="true" />
            <span className="text-white" aria-current="page">About Us</span>
          </nav>

          <h1 className="text-5xl md:text-7xl font-serif font-thin text-white mb-6 tracking-tight drop-shadow-xl">
            Who We Are
          </h1>

          <p className="text-gray-200 text-lg md:text-xl font-light max-w-2xl mx-auto leading-relaxed">
            More than just a kitchen. We are a community dedicated to serving hope, one plate at a time.
          </p>

          <div className="w-24 h-1 bg-orange-500 mx-auto mt-8 rounded-full" aria-hidden="true"></div>
        </div>
      </section>

      {/* --- SECTIONS */}
      <AboutUsSection />
      <VisionMissionSection />
      <WhatWeDoSection />
      <DonateSection />
    </main>
  );
};

export default AboutBanner;
