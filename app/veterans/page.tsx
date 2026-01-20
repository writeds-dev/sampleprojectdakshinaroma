
import ServiceSection from "@/src/Components/veterans/About/page";
import OurServices from "@/src/Components/veterans/Services/page";
import VeteransHousingPage from "@/src/Components/veterans/Information/page";
import DonateSectionSimple from "@/src/Components/About/Donate/page";
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Housing For Cause - Veterans Support | Cooking for Cause',
  description: 'Supporting our heroes with housing assistance and community resources. Cooking for Cause provides dedicated support for veterans in Central Florida through housing programs and essential services.',
  keywords: 'veterans housing, veterans support, housing for veterans, Central Florida veterans, veteran assistance, cooking for cause veterans, homeless veterans help',
  openGraph: {
    title: 'Housing For Cause - Supporting Our Veterans',
    description: 'Providing housing assistance and essential services to veterans in Central Florida. Join us in supporting our heroes.',
    type: 'website',
    images: [
      {
        url: '/Home/12.webp',
        width: 1200,
        height: 630,
        alt: 'Veterans Housing Support - Cooking for Cause',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Housing For Cause - Supporting Our Veterans',
    description: 'Providing housing assistance and essential services to veterans in Central Florida.',
  },
  alternates: {
    canonical: 'https://cookingforcause.org/veterans',
  },
};

const HeroBanner = () => {
  return (
    <div className="w-full bg-white py-20 font-sans">
      <section className="relative h-[450px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="/Home/12.webp" 
            alt="Veterans receiving housing support and community services" 
            className="w-full h-full object-cover"
            loading="eager"
            fetchPriority="high"
          />
          <div className="absolute inset-0 bg-gray-900/80"></div>
        </div>
        <div className="relative z-10 container mx-auto px-4 text-center">

          <span className="inline-block py-1 px-3 mb-6 rounded-full bg-orange-500/20 border border-orange-500 text-orange-400 text-xs font-bold uppercase tracking-widest backdrop-blur-sm">
            Supporting Our Heroes
          </span>

          <h1 className="mb-6 text-3xl md:text-6xl font-thin text-white tracking-tight leading-tight">
            Housing For Cause <br/>
            <span className="text-orange-500">For Veterans</span>
          </h1>
          
          <nav 
            className="inline-flex justify-center items-center py-3 px-6 rounded-full bg-white/10 backdrop-blur-md border border-white/10 text-sm font-medium text-gray-300"
            aria-label="Breadcrumb navigation"
          >
            <a 
              href="/" 
              className="cursor-pointer hover:text-white transition-colors duration-200"
              aria-label="Go to home page"
            >
              Home
            </a>
            <span className="mx-3 text-gray-500" aria-hidden="true">/</span>
            <span className="text-orange-400 font-semibold" aria-current="page">
              Veterans
            </span>
          </nav>

        </div>
      </section>
      
      <div className="flex flex-col w-full">
        <div className="bg-white">
           <ServiceSection />
        </div>
        <div className="bg-gray-50 border-y border-gray-100">
           <OurServices />
        </div>
        <div className="bg-white">
           <VeteransHousingPage />
        </div>
        <div className="bg-gray-50 border-y border-gray-100">
           <DonateSectionSimple />
        </div>
      </div>

    </div>
  );
};

export default HeroBanner;