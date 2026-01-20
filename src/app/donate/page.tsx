import { Heart } from 'lucide-react';
import DonationCauses from '@/src/Components/Donate/Donate-Section/page';
import HelpEveryoneBanner from '@/src/Components/Donate/Banner/page';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Donate - Help Us Feed Dreams & Save Lives | Your Organization Name',
  description: 'Your contribution provides essential food, clean water, and education to those in need. Join our community of changemakers and make a difference today.',
  keywords: 'donate, charity, food donation, help those in need, community support, changemakers',
  openGraph: {
    title: 'Donate - Help Us Feed Dreams & Save Lives',
    description: 'Join our community of changemakers. Your contribution provides essential food, clean water, and education to those in need.',
    type: 'website',
    images: [
      {
        url: '/Home/12.webp',
        width: 1200,
        height: 630,
        alt: 'Charity Donation Banner',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Donate - Help Us Feed Dreams & Save Lives',
    description: 'Join our community of changemakers and make a difference today.',
    images: ['/Home/12.webp'],
  },
};

const SimpleDonateBanner = () => {
  return (
    <div className="flex flex-col py-10 w-full"> 
      <div className="relative w-full h-[500px] md:h-[600px] flex items-center justify-center overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0">
          <img 
            src="/Home/12.webp" 
            alt="Charity Background - People helping community" 
            className="w-full h-full object-cover"
            loading="eager"
            fetchPriority="high"
          />
          <div className="absolute inset-0 bg-black/60"></div>
        </div>

        {/* Banner Content */}
        <div className="relative z-10 text-center py-20 px-4 max-w-5xl mx-auto">
          <span className="inline-block py-1 px-3 rounded-full bg-[#8dc63f]/20 text-[#8dc63f] border border-[#8dc63f]/50 text-sm font-bold tracking-wider uppercase mb-6 backdrop-blur-sm">
            Small Actions, Big Impact
          </span>

          <h1 className="text-xl md:text-6xl font-extrabold text-white tracking-tight leading-tight mb-6">
            Help us feed dreams and <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#f09d4c] to-orange-500">
              save lives today.
            </span>
          </h1>

          <p className="text-lg md:text-xl text-gray-200 mb-10 max-w-2xl mx-auto leading-relaxed font-light">
            Your contribution provides essential food, clean water, and education to those in need. Join our community of changemakers.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a 
              href="https://www.gofundme.com/f/cooking-for-cause?utm_campaign=p_lico+share-sheet&utm_medium=chat&utm_source=whatsapp-visit" 
              className="group min-w-[180px] bg-[#f09d4c] hover:bg-orange-600 text-white text-lg font-bold py-4 px-8 rounded-full shadow-lg hover:shadow-orange-500/30 transition-all transform hover:-translate-y-1 flex items-center justify-center gap-2"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Donate now via GoFundMe"
            >
              <Heart className="w-5 h-5 fill-white" />
              Donate Now
            </a>
          </div>
        </div>
      </div>

      <div className="w-full bg-white">
        <DonationCauses />
        <HelpEveryoneBanner />
      </div>
    </div>
  );
};

export default SimpleDonateBanner;