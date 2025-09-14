

import { generateSEO } from '@/lib/seo';

export const metadata = generateSEO({
  title: 'Contact Social Pulse Media - Ajax Social Media Agency',
  description: 'Get in touch with Social Pulse Media in Ajax, Ontario. Book a free consultation or send us a message about your social media marketing needs.',
  keywords: [
    'contact social media agency Ajax',
    'social media consultation Ajax',
    'Social Pulse Media contact',
    'Ajax marketing agency contact',
    'social media help GTA'
  ]
});

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
