

'use client';

import { useState } from 'react';
import { ArrowRight, Calendar, Clock, User, Search } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import Link from 'next/link';
import Image from 'next/image';

export default function BlogPage() {
  const [email, setEmail] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  const handleNewsletterSubmit = async () => {
    if (!email) return;
    
    setIsSubmitting(true);
    try {
      await fetch('/api/newsletter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, source: 'blog' }),
      });
      setEmail('');
      alert('Successfully subscribed!');
    } catch (error) {
      alert('Error subscribing. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };
  // Sample blog posts - in a real application, these would come from a CMS or database
  const blogPosts = [
    {
      id: 'social-media-trends-2024',
      title: '10 Social Media Trends Every Ajax Business Should Know in 2024',
      excerpt: 'Stay ahead of the curve with these essential social media trends that will shape your marketing strategy this year.',
      author: 'Sarah Johnson',
      publishDate: '2024-01-15',
      readTime: '8 min read',
      category: 'Trends',
      image: 'https://cdn.abacus.ai/images/31715d63-00e6-4701-b587-9d4a2811802a.png',
      featured: true
    },
    {
      id: 'instagram-reels-guide',
      title: 'The Complete Guide to Instagram Reels for Small Businesses',
      excerpt: 'Learn how to create engaging Instagram Reels that drive real business results and increase your reach.',
      author: 'Mike Chen',
      publishDate: '2024-01-10', 
      readTime: '12 min read',
      category: 'Strategy',
      image: 'https://cdn.abacus.ai/images/56f950ae-184c-4655-94bb-34654fab93c7.png',
      featured: false
    },
    {
      id: 'content-calendar-template',
      title: 'Free Social Media Content Calendar Template for Canadian Businesses',
      excerpt: 'Download our proven content calendar template and never run out of post ideas again.',
      author: 'Lisa Thompson',
      publishDate: '2024-01-05',
      readTime: '5 min read',
      category: 'Resources',
      image: 'https://cdn.abacus.ai/images/8783debf-1be6-48b3-abcf-7cbf11d9a855.png',
      featured: false
    },
    {
      id: 'local-seo-social-media',
      title: 'How Social Media Boosts Local SEO for GTA Businesses',
      excerpt: 'Discover the connection between social media activity and local search rankings.',
      author: 'Sarah Johnson',
      publishDate: '2023-12-28',
      readTime: '10 min read',
      category: 'SEO',
      image: 'https://cdn.abacus.ai/images/ce710e85-02cb-4450-a72d-cbd8a4efc1d0.png',
      featured: false
    },
    {
      id: 'measuring-roi-social-media',
      title: 'How to Measure ROI from Your Social Media Marketing Efforts',
      excerpt: 'Learn the key metrics and tools to track the real business impact of your social media investment.',
      author: 'Lisa Thompson',
      publishDate: '2023-12-20',
      readTime: '15 min read',
      category: 'Analytics',
      image: 'https://cdn.abacus.ai/images/0fbfd3e9-bc8a-4749-a764-568ca1e34bc6.png',
      featured: false
    },
    {
      id: 'social-media-mistakes',
      title: '7 Common Social Media Mistakes That Are Costing You Customers',
      excerpt: 'Avoid these critical social media pitfalls that could be driving potential customers away from your business.',
      author: 'Mike Chen',
      publishDate: '2023-12-15',
      readTime: '7 min read',
      category: 'Strategy',
      image: 'https://cdn.abacus.ai/images/2846752b-4d0e-4fe5-9088-da456e6d4237.png',
      featured: false
    }
  ];

  const categories = ['All', 'Strategy', 'Trends', 'Resources', 'SEO', 'Analytics'];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-blue-50 to-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Social Media Marketing Insights
            </h1>
            <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
              Expert tips, strategies, and insights to help Ajax and GTA businesses succeed with social media marketing.
            </p>
            
            {/* Search Bar */}
            <div className="max-w-md mx-auto relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <Input
                type="text"
                placeholder="Search articles..."
                className="pl-10 pr-4 py-3 text-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Categories Filter */}
      <section className="py-8 bg-white border-b border-gray-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center gap-2">
            {categories?.map((category) => (
              <Badge 
                key={category}
                variant={category === 'All' ? 'default' : 'outline'}
                className="cursor-pointer hover:bg-blue-100 px-4 py-2"
              >
                {category}
              </Badge>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Article */}
      {blogPosts?.filter(post => post.featured)?.[0] && (
        <section className="py-20 bg-gray-50">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-8">
              <Badge className="bg-blue-600 text-white mb-4">Featured Article</Badge>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                Latest Insights
              </h2>
            </div>
            
            {(() => {
              const featuredPost = blogPosts.filter(post => post.featured)[0];
              return (
                <Card className="overflow-hidden hover:shadow-xl transition-shadow duration-300">
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-0">
                    <div className="relative aspect-[16/10] lg:aspect-auto">
                      <Image
                        src={featuredPost.image}
                        alt={featuredPost.title}
                        fill
                        className="object-cover"
                      />
                      <div className="absolute top-4 left-4">
                        <Badge variant="secondary">{featuredPost.category}</Badge>
                      </div>
                    </div>
                    
                    <div className="p-8 lg:p-12 flex flex-col justify-center">
                      <CardHeader className="p-0 mb-6">
                        <CardTitle className="text-2xl lg:text-3xl font-bold leading-tight">
                          {featuredPost.title}
                        </CardTitle>
                        <CardDescription className="text-lg text-gray-600 mt-4">
                          {featuredPost.excerpt}
                        </CardDescription>
                      </CardHeader>
                      
                      <CardContent className="p-0">
                        <div className="flex items-center space-x-4 text-sm text-gray-500 mb-6">
                          <div className="flex items-center space-x-1">
                            <User className="w-4 h-4" />
                            <span>{featuredPost.author}</span>
                          </div>
                          <div className="flex items-center space-x-1">
                            <Calendar className="w-4 h-4" />
                            <span>{new Date(featuredPost.publishDate).toLocaleDateString()}</span>
                          </div>
                          <div className="flex items-center space-x-1">
                            <Clock className="w-4 h-4" />
                            <span>{featuredPost.readTime}</span>
                          </div>
                        </div>
                        
                        <Button asChild className="bg-blue-600 hover:bg-blue-700">
                          <Link href={`/blog/${featuredPost.id}`}>
                            Read Full Article
                            <ArrowRight className="w-4 h-4 ml-2" />
                          </Link>
                        </Button>
                      </CardContent>
                    </div>
                  </div>
                </Card>
              );
            })()}
          </div>
        </section>
      )}

      {/* Blog Posts Grid */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Recent Articles
            </h2>
            <p className="text-lg text-gray-600">
              Stay updated with the latest social media marketing strategies and tips
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogPosts?.filter(post => !post.featured)?.map((post) => (
              <Card key={post.id} className="overflow-hidden hover:shadow-lg transition-shadow duration-300">
                <div className="relative aspect-[16/10] bg-gray-200">
                  <Image
                    src={post.image}
                    alt={post.title}
                    fill
                    className="object-cover"
                  />
                  <div className="absolute top-4 left-4">
                    <Badge variant="secondary" className="bg-white/90 text-gray-700">
                      {post.category}
                    </Badge>
                  </div>
                </div>
                
                <CardHeader>
                  <CardTitle className="text-xl leading-tight hover:text-blue-600 transition-colors">
                    <Link href={`/blog/${post.id}`}>
                      {post.title}
                    </Link>
                  </CardTitle>
                  <CardDescription className="leading-relaxed">
                    {post.excerpt}
                  </CardDescription>
                </CardHeader>
                
                <CardContent>
                  <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                    <div className="flex items-center space-x-4">
                      <div className="flex items-center space-x-1">
                        <User className="w-4 h-4" />
                        <span>{post.author}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Clock className="w-4 h-4" />
                        <span>{post.readTime}</span>
                      </div>
                    </div>
                    <span>{new Date(post.publishDate).toLocaleDateString()}</span>
                  </div>
                  
                  <Button asChild variant="outline" className="w-full">
                    <Link href={`/blog/${post.id}`}>
                      Read More
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter Signup */}
      <section className="py-20 bg-blue-600 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Stay Updated
          </h2>
          <p className="text-xl text-blue-100 mb-8">
            Get the latest social media marketing tips and strategies delivered to your inbox weekly.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-md mx-auto">
            <Input
              type="email"
              placeholder="Your email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="flex-1 bg-white text-gray-900"
            />
            <Button 
              variant="secondary" 
              size="lg"
              onClick={handleNewsletterSubmit}
              disabled={isSubmitting || !email}
            >
              {isSubmitting ? 'Subscribing...' : 'Subscribe'}
            </Button>
          </div>
          <p className="text-sm text-blue-200 mt-4">
            No spam, unsubscribe anytime. Join 500+ Ajax business owners getting our insights.
          </p>
        </div>
      </section>
    </div>
  );
}
