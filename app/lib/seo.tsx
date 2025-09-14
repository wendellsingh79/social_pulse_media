
import { Metadata } from 'next';
import { SITE_CONFIG } from './constants';

interface SEOProps {
  title?: string;
  description?: string;
  image?: string;
  url?: string;
  type?: 'website' | 'article';
  keywords?: string[];
  noindex?: boolean;
}

export function generateSEO({
  title,
  description,
  image,
  url,
  type = 'website',
  keywords,
  noindex = false
}: SEOProps): Metadata {
  const seoTitle = title ? `${title} | ${SITE_CONFIG.name}` : SITE_CONFIG.name;
  const seoDescription = description || SITE_CONFIG.description;
  const seoImage = image || SITE_CONFIG.ogImage;
  const seoUrl = url || SITE_CONFIG.url;

  return {
    title: seoTitle,
    description: seoDescription,
    keywords: keywords?.join(', ') || SITE_CONFIG.keywords.join(', '),
    authors: [{ name: SITE_CONFIG.name }],
    creator: SITE_CONFIG.name,
    publisher: SITE_CONFIG.name,
    robots: noindex ? 'noindex,nofollow' : 'index,follow',
    openGraph: {
      title: seoTitle,
      description: seoDescription,
      url: seoUrl,
      siteName: SITE_CONFIG.name,
      images: [
        {
          url: seoImage,
          width: 1200,
          height: 630,
          alt: title || SITE_CONFIG.name
        }
      ],
      locale: 'en_CA',
      type: type
    },
    twitter: {
      card: 'summary_large_image',
      title: seoTitle,
      description: seoDescription,
      images: [seoImage],
      creator: SITE_CONFIG.twitter
    },
    alternates: {
      canonical: seoUrl
    }
  };
}

export function generateLocalBusinessSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: 'Social Pulse Media Inc.',
    description: 'Professional social media marketing agency in Ajax, Ontario serving the GTA & Durham region.',
    url: 'https://socialpulsemedia.ca',
    telephone: '(905) 622-7399',
    email: 'info@socialpulsemedia.ca',
    areaServed: [
      {
        '@type': 'City',
        name: 'Ajax',
        addressRegion: 'Ontario',
        addressCountry: 'CA'
      },
      {
        '@type': 'City', 
        name: 'Whitby',
        addressRegion: 'Ontario',
        addressCountry: 'CA'
      },
      {
        '@type': 'City',
        name: 'Oshawa', 
        addressRegion: 'Ontario',
        addressCountry: 'CA'
      },
      {
        '@type': 'City',
        name: 'Pickering',
        addressRegion: 'Ontario', 
        addressCountry: 'CA'
      }
    ],
    serviceType: [
      'Social Media Marketing',
      'Content Creation',
      'Social Media Management',
      'Digital Marketing Strategy'
    ],
    priceRange: '$497-$2995',
    openingHours: 'Mo-Fr 09:00-17:00',
    sameAs: [
      'https://facebook.com/socialpulsemedia',
      'https://instagram.com/socialpulsemedia',
      'https://linkedin.com/company/socialpulsemedia',
      'https://twitter.com/socialpulsemedia'
    ]
  };
}

export function generateServiceSchema(service: any) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: service?.name,
    description: service?.shortDescription,
    provider: {
      '@type': 'LocalBusiness',
      name: 'Social Pulse Media Inc.',
      url: 'https://socialpulsemedia.ca'
    },
    areaServed: {
      '@type': 'State',
      name: 'Ontario',
      addressCountry: 'CA'
    },
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: service?.name,
      itemListElement: service?.deliverables?.map((deliverable: string, index: number) => ({
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: deliverable
        }
      }))
    }
  };
}
