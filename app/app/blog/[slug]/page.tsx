

import { notFound } from 'next/navigation';
import { ArrowLeft, Calendar, Clock, User, Share2, Facebook, Twitter, Linkedin } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ContactForm } from '@/components/forms/contact-form';
import Link from 'next/link';
import Image from 'next/image';
import { generateSEO } from '@/lib/seo';

interface BlogPostPageProps {
  params: {
    slug: string;
  };
}

// Sample blog post data - in a real app, this would come from a CMS
const getBlogPost = (slug: string) => {
  const posts: { [key: string]: any } = {
    'social-media-trends-2024': {
      title: '10 Social Media Trends Every Ajax Business Should Know in 2024',
      excerpt: 'Stay ahead of the curve with these essential social media trends that will shape your marketing strategy this year.',
      content: `
        <p>The social media landscape is constantly evolving, and 2024 brings exciting new opportunities for businesses in Ajax and the Greater Toronto Area. As a local business owner, staying informed about these trends isn't just beneficial—it's essential for maintaining a competitive edge in your market.</p>
        
        <h2>1. AI-Powered Content Creation</h2>
        <p>Artificial intelligence is revolutionizing how we create and optimize social media content. From automated caption generation to predictive analytics that determine the best posting times, AI tools are making social media management more efficient and effective.</p>
        
        <h2>2. Short-Form Video Dominance</h2>
        <p>Platforms like TikTok, Instagram Reels, and YouTube Shorts continue to dominate engagement metrics. For Ajax businesses, this means adapting your content strategy to include quick, engaging video content that showcases your products or services.</p>
        
        <h2>3. Authentic Community Building</h2>
        <p>Gone are the days of broadcasting to your audience. 2024 is about building genuine communities around your brand. This means engaging in meaningful conversations, responding promptly to comments, and creating content that resonates with your local Ajax community.</p>
        
        <h2>4. Social Commerce Integration</h2>
        <p>Shopping directly through social media platforms is becoming the norm. Instagram Shopping, Facebook Marketplace, and TikTok Shopping offer Ajax businesses new ways to sell directly to their audience without leaving the platform.</p>
        
        <h2>5. Micro-Influencer Partnerships</h2>
        <p>Rather than partnering with mega-influencers, businesses are finding better ROI with micro-influencers who have smaller but more engaged local audiences. This is particularly effective for Ajax businesses looking to build local brand awareness.</p>
        
        <h2>Implementing These Trends</h2>
        <p>Successfully implementing these trends requires a strategic approach tailored to your specific business goals and audience. Consider starting with one or two trends that align most closely with your current marketing objectives.</p>
        
        <p>Ready to leverage these trends for your business? Our team at Social Pulse Media specializes in helping Ajax and GTA businesses navigate the ever-changing social media landscape.</p>
      `,
      author: 'Sarah Johnson',
      publishDate: '2024-01-15',
      readTime: '8 min read',
      category: 'Trends',
      image: 'https://cdn.abacus.ai/images/31715d63-00e6-4701-b587-9d4a2811802a.png',
      tags: ['social media trends', 'Ajax business', '2024 marketing', 'digital marketing']
    },
    'instagram-reels-guide': {
      title: 'The Complete Guide to Instagram Reels for Small Businesses',
      excerpt: 'Learn how to create engaging Instagram Reels that drive real business results and increase your reach.',
      content: `
        <p>Instagram Reels have become one of the most powerful tools for small businesses to reach new audiences and engage with their customers. This comprehensive guide will show you everything you need to know to create effective Reels that drive real business results.</p>
        
        <h2>What Are Instagram Reels?</h2>
        <p>Instagram Reels are short-form videos up to 90 seconds long that appear in the Reels tab, your feed, and the Explore page. They offer incredible reach potential and are prioritized by Instagram's algorithm.</p>
        
        <h2>Getting Started with Reels</h2>
        <p>The key to successful Reels is understanding your audience and creating content that resonates with them while showcasing your business authentically.</p>
        
        <p>Ready to start creating Reels that convert? Our team can help you develop a comprehensive Reels strategy.</p>
      `,
      author: 'Mike Chen',
      publishDate: '2024-01-10',
      readTime: '12 min read',
      category: 'Strategy',
      image: 'https://cdn.abacus.ai/images/56f950ae-184c-4655-94bb-34654fab93c7.png',
      tags: ['Instagram Reels', 'video marketing', 'social media strategy']
    },
    'content-calendar-template': {
      title: 'Free Social Media Content Calendar Template for Canadian Businesses',
      excerpt: 'Download our proven content calendar template and never run out of post ideas again.',
      content: `
        <p>One of the biggest challenges for Canadian businesses is maintaining a consistent social media presence. Our free content calendar template takes the guesswork out of planning your social media strategy.</p>
        
        <h2>Why You Need a Content Calendar</h2>
        <p>A well-planned content calendar helps you stay organized, ensures consistency, and allows you to align your social media efforts with your business goals and seasonal trends.</p>
        
        <h2>What's Included</h2>
        <p>Our template includes pre-planned Canadian holidays, seasonal themes, and content prompts specifically designed for businesses in the GTA and surrounding areas.</p>
        
        <p>Contact us to get your free template and learn how to customize it for your business needs.</p>
      `,
      author: 'Lisa Thompson',
      publishDate: '2024-01-05',
      readTime: '5 min read',
      category: 'Resources',
      image: 'https://cdn.abacus.ai/images/8783debf-1be6-48b3-abcf-7cbf11d9a855.png',
      tags: ['content planning', 'social media calendar', 'Canadian businesses']
    },
    'local-seo-social-media': {
      title: 'How Social Media Boosts Local SEO for GTA Businesses',
      excerpt: 'Discover the connection between social media activity and local search rankings.',
      content: `
        <p>Many GTA business owners don't realize the powerful connection between their social media activity and their local search rankings. This guide explains how to leverage social media to improve your local SEO performance.</p>
        
        <h2>The Social Media-SEO Connection</h2>
        <p>While social media signals aren't direct ranking factors, they influence many elements that Google considers when ranking local businesses.</p>
        
        <h2>Optimizing Your Social Profiles</h2>
        <p>Start by ensuring your social media profiles are fully optimized with consistent NAP (Name, Address, Phone) information across all platforms.</p>
        
        <p>Let us help you create a social media strategy that boosts your local search visibility.</p>
      `,
      author: 'Sarah Johnson',
      publishDate: '2023-12-28',
      readTime: '10 min read',
      category: 'SEO',
      image: 'https://cdn.abacus.ai/images/ce710e85-02cb-4450-a72d-cbd8a4efc1d0.png',
      tags: ['local SEO', 'social media', 'GTA businesses']
    },
    'measuring-roi-social-media': {
      title: 'How to Measure ROI from Your Social Media Marketing Efforts',
      excerpt: 'Learn the key metrics and tools to track the real business impact of your social media investment.',
      content: `
        <p>Understanding the return on investment from your social media marketing is crucial for making informed business decisions and proving the value of your efforts.</p>
        
        <h2>Key Metrics That Matter</h2>
        <p>Focus on metrics that directly tie to business outcomes: lead generation, customer acquisition cost, lifetime value, and conversion rates.</p>
        
        <h2>Tools for Tracking ROI</h2>
        <p>Use a combination of platform analytics, Google Analytics, and CRM data to get a complete picture of your social media performance.</p>
        
        <p>Need help setting up proper ROI tracking for your social media efforts? We can help you implement the right systems.</p>
      `,
      author: 'Lisa Thompson',
      publishDate: '2023-12-20',
      readTime: '15 min read',
      category: 'Analytics',
      image: 'https://cdn.abacus.ai/images/0fbfd3e9-bc8a-4749-a764-568ca1e34bc6.png',
      tags: ['ROI measurement', 'social media analytics', 'business metrics']
    },
    'social-media-mistakes': {
      title: '7 Common Social Media Mistakes That Are Costing You Customers',
      excerpt: 'Avoid these critical social media pitfalls that could be driving potential customers away from your business.',
      content: `
        <p>Even with the best intentions, many businesses make critical mistakes on social media that can damage their reputation and drive away potential customers.</p>
        
        <h2>Mistake #1: Inconsistent Posting</h2>
        <p>Sporadic posting confuses your audience and signals that your business may not be reliable or professional.</p>
        
        <h2>Mistake #2: Ignoring Customer Comments</h2>
        <p>Failing to respond to comments and messages makes customers feel ignored and unvalued.</p>
        
        <p>Avoid these costly mistakes by working with professionals who understand social media best practices.</p>
      `,
      author: 'Mike Chen',
      publishDate: '2023-12-15',
      readTime: '7 min read',
      category: 'Strategy',
      image: 'https://cdn.abacus.ai/images/2846752b-4d0e-4fe5-9088-da456e6d4237.png',
      tags: ['social media mistakes', 'best practices', 'business strategy']
    }
  };
  
  return posts[slug] || null;
};

export async function generateMetadata({ params }: BlogPostPageProps) {
  const post = getBlogPost(params.slug);
  
  if (!post) {
    return generateSEO({});
  }

  return generateSEO({
    title: `${post.title} | Social Pulse Media Blog`,
    description: post.excerpt,
    keywords: post.tags || []
  });
}

export default function BlogPostPage({ params }: BlogPostPageProps) {
  const post = getBlogPost(params.slug);

  if (!post) {
    notFound();
  }

  const shareUrl = typeof window !== 'undefined' ? window.location.href : '';
  const shareText = `Check out this article: ${post.title}`;

  return (
    <div className="min-h-screen">
      {/* Header */}
      <section className="py-12 bg-gradient-to-br from-blue-50 to-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Button asChild variant="ghost" className="mb-6">
            <Link href="/blog">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Blog
            </Link>
          </Button>
          
          <div className="mb-6">
            <Badge className="mb-4">{post.category}</Badge>
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 leading-tight">
              {post.title}
            </h1>
            
            <div className="flex flex-wrap items-center gap-6 text-gray-600">
              <div className="flex items-center space-x-2">
                <User className="w-5 h-5" />
                <span>{post.author}</span>
              </div>
              <div className="flex items-center space-x-2">
                <Calendar className="w-5 h-5" />
                <span>{new Date(post.publishDate).toLocaleDateString('en-US', { 
                  year: 'numeric', 
                  month: 'long', 
                  day: 'numeric' 
                })}</span>
              </div>
              <div className="flex items-center space-x-2">
                <Clock className="w-5 h-5" />
                <span>{post.readTime}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Image */}
      <section className="py-12 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative aspect-[16/9] bg-gray-200 rounded-lg overflow-hidden shadow-xl">
            <Image
              src={post.image}
              alt={post.title}
              fill
              className="object-cover"
            />
          </div>
        </div>
      </section>

      {/* Article Content */}
      <article className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-12">
            {/* Main Content */}
            <div className="lg:col-span-3">
              <div 
                className="prose prose-lg max-w-none prose-headings:text-gray-900 prose-p:text-gray-600 prose-p:leading-relaxed"
                dangerouslySetInnerHTML={{ __html: post.content }}
              />
              
              {/* Tags */}
              {post.tags && (
                <div className="mt-12 pt-8 border-t border-gray-200">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Tags:</h3>
                  <div className="flex flex-wrap gap-2">
                    {post.tags.map((tag: string, index: number) => (
                      <Badge key={index} variant="outline" className="hover:bg-blue-50">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </div>
              )}

              {/* Share Buttons */}
              <div className="mt-12 pt-8 border-t border-gray-200">
                <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                  <Share2 className="w-5 h-5 mr-2" />
                  Share this article:
                </h3>
                <div className="flex space-x-4">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => window.open(`https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}&url=${encodeURIComponent(shareUrl)}`, '_blank')}
                  >
                    <Twitter className="w-4 h-4 mr-2" />
                    Twitter
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`, '_blank')}
                  >
                    <Facebook className="w-4 h-4 mr-2" />
                    Facebook
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => window.open(`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareUrl)}`, '_blank')}
                  >
                    <Linkedin className="w-4 h-4 mr-2" />
                    LinkedIn
                  </Button>
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-1">
              <div className="sticky top-8 space-y-8">
                {/* Table of Contents */}
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Table of Contents</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <nav className="space-y-2">
                      <a href="#" className="block text-sm text-blue-600 hover:text-blue-800">
                        AI-Powered Content Creation
                      </a>
                      <a href="#" className="block text-sm text-blue-600 hover:text-blue-800">
                        Short-Form Video Dominance
                      </a>
                      <a href="#" className="block text-sm text-blue-600 hover:text-blue-800">
                        Authentic Community Building
                      </a>
                      <a href="#" className="block text-sm text-blue-600 hover:text-blue-800">
                        Social Commerce Integration
                      </a>
                      <a href="#" className="block text-sm text-blue-600 hover:text-blue-800">
                        Micro-Influencer Partnerships
                      </a>
                    </nav>
                  </CardContent>
                </Card>

                {/* Related Articles */}
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Related Articles</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {[
                        {
                          title: 'Instagram Reels Guide for Small Businesses',
                          href: '/blog/instagram-reels-guide'
                        },
                        {
                          title: 'Content Calendar Template',
                          href: '/blog/content-calendar-template'
                        },
                        {
                          title: 'Measuring Social Media ROI',
                          href: '/blog/measuring-roi-social-media'
                        }
                      ].map((article, index) => (
                        <Link 
                          key={index} 
                          href={article.href}
                          className="block text-sm text-gray-700 hover:text-blue-600 leading-relaxed"
                        >
                          {article.title}
                        </Link>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                {/* CTA */}
                <Card className="bg-blue-50 border-blue-200">
                  <CardHeader>
                    <CardTitle className="text-lg text-blue-900">Need Help?</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-blue-800 mb-4">
                      Ready to implement these strategies for your business?
                    </p>
                    <Button asChild className="w-full bg-blue-600 hover:bg-blue-700">
                      <Link href="/contact">
                        Get Expert Help
                      </Link>
                    </Button>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </article>

      {/* Author Bio */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Card>
            <CardContent className="p-8">
              <div className="flex flex-col md:flex-row items-start space-y-4 md:space-y-0 md:space-x-6">
                <div className="w-24 h-24 bg-gray-200 rounded-full flex-shrink-0 flex items-center justify-center">
                  <User className="w-12 h-12 text-gray-400" />
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">
                    About {post.author}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {post.author} is the founder and CEO of Social Pulse Media, with over 8 years of experience helping small businesses grow through strategic social media marketing. Based in Ajax, she's passionate about helping local businesses succeed in the digital landscape.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Ready to Implement These Strategies?
            </h2>
            <p className="text-lg text-gray-600">
              Let's discuss how we can help you leverage these trends for your business growth.
            </p>
          </div>
          
          <ContactForm 
            title="Get Expert Social Media Help"
            description="Tell us about your business goals and we'll create a custom strategy that incorporates the latest trends and best practices."
            formType={`blog_${params.slug}`}
          />
        </div>
      </section>
    </div>
  );
}
