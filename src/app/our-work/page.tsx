import OurWork from '@/src/Components/our-work/Method/page';
import DonateSectionSimple from '@/src/Components/About/Donate/page';
import { Metadata } from 'next';
export const metadata: Metadata = {
  title: 'Our Work - Serving Vulnerable Communities | Cooking for Cause',
  description: 'Serving the most vulnerable people via purposeful relief and development. Learn about our community programs, food distribution, and impact across Central Florida.',
  keywords: 'our work, community service, food relief, vulnerable communities, Central Florida charity, cooking for cause programs, community development',
  openGraph: {
    title: 'Our Work - Serving Vulnerable Communities | Cooking for Cause',
    description: 'Serving the most vulnerable people via purposeful relief and development in Central Florida.',
    type: 'website',
    images: [
      {
        url: '/Home/12.webp',
        width: 1200,
        height: 630,
        alt: 'Cooking for Cause - Our Work in Community Service',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Our Work - Cooking for Cause',
    description: 'Serving the most vulnerable people via purposeful relief and development.',
  },
  alternates: {
    canonical: 'https://cookingforcause.org/our-work', 
  },
};

const SimpleOurWorkBanner = () => {
  return (
    <div className="w-full bg-white">
    
      <div className="relative w-full py-24 md:py-32 text-center px-4 overflow-hidden bg-gray-900">
        <div className="absolute inset-0 z-0">
          <img 
            src="/Home/12.webp" 
            alt="Community service and food relief programs for vulnerable populations" 
            className="w-full h-full object-cover"
            loading="eager"
            fetchPriority="high"
          />
          <div className="absolute inset-0 bg-black/70"></div>
        </div>
        
        <div className="relative z-10 max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-6xl font-thin text-white mb-6 uppercase tracking-tight">
            Our <span className="text-orange-500">Work</span>
          </h1>
          <p className="text-lg md:text-xl text-gray-200 font-light max-w-2xl mx-auto leading-relaxed">
            Serving the most vulnerable people via purposeful relief and development.
          </p>
          <div className="w-24 h-1 bg-orange-500 mx-auto mt-8 rounded-full"></div>
        </div>
      </div>

      <OurWork />
      <DonateSectionSimple />

    </div>
  );
};

export default SimpleOurWorkBanner;
