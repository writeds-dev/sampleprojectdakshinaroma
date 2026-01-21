import HomeBanner from '@/src/Components/Home/HomeBanner/page'
import AboutSection from '@/src/Components/Home/Aboutus/page'
import Works from '@/src/Components/Home/Works/page'
import CollaborationBanner from '@/src/Components/Home/banner/page'
import FooterContact from '@/src/Components/Home/banner/FooterContact/page'
import TestimonialSection from '@/src/Components/Home/testimonial/page'
import DakshinMenu from '@/src/Components/Home/Menu/page'
import DakshinDestinations from '@/src/Components/Home/List/page'
import DakshinBlogSection from '@/src/Components/Home/Blogs/page'
import { Metadata } from 'next'
export const metadata: Metadata = {
  title: 'Cooking For Cause - Turning Compassion into Action | Central Florida',
  description: 'Cooking For Cause is a heartfelt initiative dedicated to turning compassion into action. We believe that no one should go hungry. Join us in serving communities across Central Florida through food donation and community support.',
  keywords: 'cooking for cause, food charity, Central Florida nonprofit, community service, fight hunger, food donation, compassion into action, homeless support, food relief',
  openGraph: {
    title: 'Cooking For Cause - Turning Compassion into Action',
    description: 'We believe that no one should go hungry. Join us in serving communities across Central Florida.',
    type: 'website',
    url: 'https://cookingforcause.com/',
    siteName: 'Cooking For Cause',
    images: [
      {
        url: '/Home/1.webp',
        width: 1200,
        height: 630,
        alt: 'Cooking For Cause - Serving Communities with Food and Hope',
      },
    ],
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Cooking For Cause - Turning Compassion into Action',
    description: 'We believe that no one should go hungry. Join us in serving communities.',
    images: ['/Home/1.webp'],
  },
  alternates: {
    canonical: 'https://cookingforcause.com/',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
}

const page = () => {
  return (
    <div>
      <HomeBanner />
      <DakshinDestinations />
      <DakshinMenu />
      <AboutSection />
      <FooterContact />
       <CollaborationBanner />
      <Works />
      <TestimonialSection />
      <DakshinBlogSection />
    </div>
  )
}

export default page