import { Metadata } from 'next';
import BlogsClient from './[slug]/page';

export const metadata: Metadata = {
  title: 'Our Blog - Stories of Impact | Cooking for Cause',
  description: 'Read inspiring stories of impact, community support, and how Cooking for Cause is making a difference in Central Florida through food and compassion.',
  keywords: 'cooking for cause blog, charity stories, community impact stories, food donation stories, Central Florida charity blog',
  openGraph: {
    title: 'Our Blog - Stories of Impact | Cooking for Cause',
    description: 'Stories of impact, community, and cooking for a cause',
    type: 'website',
    images: [
      {
        url: '/Home/12.webp',
        width: 1200,
        height: 630,
        alt: 'Cooking for Cause Blog',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Our Blog - Cooking for Cause',
    description: 'Read inspiring stories of impact and community support',
  },
  alternates: {
    canonical: 'https://cookingforcause.org/blogs',
  },
};

export default function BlogsPage() {
  return <BlogsClient />;
}