
import { Hero } from '@/components/sections/hero';
import { ServiceCard } from '@/components/sections/service-card';
import { TestimonialSlider } from '@/components/sections/testimonial-slider';
import { PricingTable } from '@/components/sections/pricing-table';
import { WebsiteAddon } from '@/components/sections/website-addon';
import { LeadMagnetForm } from '@/components/forms/lead-magnet-form';
import { CheckCircle, ArrowRight, Users, TrendingUp, Star, Calendar } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import Link from 'next/link';
import Image from 'next/image';
import content from '@/data/content.json';

export default function HomePage() {
  const { hero, services, process, pricing, testimonials, leadMagnet, websiteAddon } = content;

  return (
    <>
      {/* Hero Section */}
      <Hero
        headline={hero.headline}
        subheadline={hero.subheadline}
        primaryCTA={hero.primaryCTA}
        secondaryCTA={hero.secondaryCTA}
        trustBar={hero.trustBar}
        backgroundImage={hero.backgroundImage}
      />

      {/* Outcomes Grid Section */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Real Results for Growing Businesses
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              We don't just create content - we deliver measurable business outcomes that matter to your bottom line.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">15-45%</h3>
              <p className="text-gray-600">Average Follower Growth</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <TrendingUp className="w-8 h-8 text-green-600" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">300-750%</h3>
              <p className="text-gray-600">Average ROI Increase</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Star className="w-8 h-8 text-purple-600" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">20-60</h3>
              <p className="text-gray-600">Qualified Leads/Month</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle className="w-8 h-8 text-orange-600" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">98%</h3>
              <p className="text-gray-600">Client Satisfaction</p>
            </div>
          </div>
        </div>
      </section>

      {/* Services Preview Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Our Services
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Three core pillars of social media success, designed to grow your business consistently and sustainably.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            {services?.slice(0, 3)?.map((service, index) => (
              <ServiceCard
                key={service.id}
                id={service.id}
                name={service.name}
                shortDescription={service.shortDescription}
                image={service.image}
                outcomes={service.outcomes}
                featured={index === 1}
              />
            ))}
          </div>
          
          <div className="text-center space-y-4">
            <Button asChild size="lg" className="bg-blue-600 hover:bg-blue-700">
              <Link href="/services">
                View All Services
                <ArrowRight className="w-5 h-5 ml-2" />
              </Link>
            </Button>
            <div>
              <Button asChild variant="outline" size="lg">
                <Link href="/about#process">
                  See Our Full Process
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* 4-Step Process Section */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Our Proven Process
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              A systematic approach to social media growth that delivers consistent, measurable results.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {process?.map((step, index) => (
              <div key={step.step} className="text-center">
                <div className="relative mb-6">
                  <div className="w-20 h-20 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-white text-2xl font-bold">{step.step}</span>
                  </div>
                  {index < process.length - 1 && (
                    <div className="hidden lg:block absolute top-10 left-1/2 w-full h-0.5 bg-blue-200 transform translate-x-1/2"></div>
                  )}
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">{step.title}</h3>
                <p className="text-gray-600 mb-2">{step.description}</p>
                <p className="text-sm text-blue-600 font-medium">{step.duration}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Lead Magnet Section */}
      <section id="lead-magnet" className="py-20 bg-gradient-to-br from-blue-50 to-indigo-100">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <LeadMagnetForm
            title={leadMagnet.title}
            subtitle={leadMagnet.subtitle}
            description={leadMagnet.description}
            features={leadMagnet.features}
            image={leadMagnet.image}
          />
        </div>
      </section>

      {/* Testimonials */}
      <TestimonialSlider testimonials={testimonials} />

      {/* Website Add-on Section */}
      <WebsiteAddon 
        title={websiteAddon.title}
        setupPrice={websiteAddon.setupPrice}
        monthlyPrice={websiteAddon.monthlyPrice}
        description={websiteAddon.description}
        features={websiteAddon.features}
        badge={websiteAddon.badge}
        optionalAddon={websiteAddon.optionalAddon}
      />

      {/* Pricing Teaser */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Ready to Get Started?
          </h2>
          <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
            Choose from our flexible pricing plans, designed to grow with your business.
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto mb-12">
            {pricing?.slice(0, 3)?.map((plan, index) => (
              <Card key={index} className={`text-left ${plan.popular ? 'ring-2 ring-blue-500' : ''}`}>
                <CardHeader>
                  <div className="flex justify-between items-start">
                    <div>
                      <CardTitle className="text-xl">{plan.name}</CardTitle>
                      <CardDescription className="mt-2">{plan.description}</CardDescription>
                    </div>
                    {plan.popular && (
                      <span className="bg-blue-600 text-white px-2 py-1 rounded text-xs">Popular</span>
                    )}
                  </div>
                  <div className="mt-4">
                    <span className="text-3xl font-bold">${plan.price}</span>
                    <span className="text-gray-600 ml-2">CAD/month</span>
                  </div>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {plan.features?.slice(0, 4)?.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-start space-x-2">
                        <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                        <span className="text-sm text-gray-700">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
          
          <div className="space-y-4">
            <Button asChild size="lg" className="bg-blue-600 hover:bg-blue-700">
              <Link href="/pricing">
                View All Pricing Plans
                <ArrowRight className="w-5 h-5 ml-2" />
              </Link>
            </Button>
            <div>
              <Button asChild variant="outline" size="lg">
                <Link href="/contact">
                  <Calendar className="w-5 h-5 mr-2" />
                  Book Free Consultation
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
