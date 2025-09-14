

import { generateSEO } from '@/lib/seo';

export const metadata = generateSEO({
  title: 'Social Media Marketing Blog - Tips & Strategies | Social Pulse Media',
  description: 'Expert social media marketing insights, tips, and strategies for Ajax and GTA businesses. Learn how to grow your online presence effectively.',
  keywords: [
    'social media marketing blog',
    'social media tips Ajax',
    'Instagram marketing strategies',
    'Facebook marketing GTA',
    'social media content ideas'
  ]
});

export default function BlogLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
