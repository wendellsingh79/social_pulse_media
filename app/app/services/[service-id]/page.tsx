

import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight, Calendar, CheckCircle, Users, TrendingUp, Target } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ContactForm } from '@/components/forms/contact-form';
import Link from 'next/link';
import Image from 'next/image';
import content from '@/data/content.json';
import researchContent from '../../../research_content.json';
import { generateSEO } from '@/lib/seo';

interface ServicePageProps {
  params: {
    'service-id': string;
  };
}

export async function generateStaticParams() {
  const { services } = content;
  
  return services?.map((service) => ({
    'service-id': service.id,
  })) || [];
}

export async function generateMetadata({ params }: ServicePageProps) {
  const { services } = content;
  const service = services?.find(s => s.id === params['service-id']);
  
  if (!service) {
    return generateSEO({});
  }

  return generateSEO({
    title: `${service.name} - Social Pulse Media Ajax`,
    description: service.shortDescription,
    keywords: [
      `${service.name} Ajax`,
      `${service.name} GTA`,
      `${service.name} Durham`,
      'social media services Ajax',
      'Social Pulse Media services'
    ]
  });
}

export default function ServicePage({ params }: ServicePageProps) {
  const { services, faq } = content;
  const service = services?.find(s => s.id === params['service-id']);
  
  // Get detailed service info from research content
  const researchService = researchContent?.services?.[service?.id?.replace('-', '') as keyof typeof researchContent.services];

  if (!service) {
    notFound();
  }

  return (
    <div className="min-h-screen">
      {/* Header */}
      <section className="py-12 bg-gradient-to-br from-blue-50 to-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <Button asChild variant="ghost" className="mb-4">
              <Link href="/services">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Services
              </Link>
            </Button>
            
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              {service.name}
            </h1>
            <p className="text-xl text-gray-600 max-w-4xl">
              {researchService?.description || service.shortDescription}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4">
            <Button asChild size="lg" className="bg-blue-600 hover:bg-blue-700">
              <Link href="/contact">
                <Calendar className="w-5 h-5 mr-2" />
                Get Started Today
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link href="/case-studies">
                View Case Studies
                <ArrowRight className="w-5 h-5 ml-2" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Hero Image & Overview */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="relative aspect-[4/3] rounded-lg overflow-hidden bg-gray-100">
              <Image
                src={service.image}
                alt={`${service.name} service overview`}
                fill
                className="object-cover"
              />
            </div>
            
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">
                What You'll Achieve
              </h2>
              <ul className="space-y-4 mb-8">
                {service.outcomes?.map((outcome, index) => (
                  <li key={index} className="flex items-start space-x-3">
                    <CheckCircle className="w-6 h-6 text-green-500 mt-0.5 flex-shrink-0" />
                    <span className="text-lg text-gray-700">{outcome}</span>
                  </li>
                ))}
              </ul>
              
              <div className="bg-blue-50 p-6 rounded-lg">
                <h3 className="font-semibold text-gray-900 mb-2">Perfect for:</h3>
                <ul className="space-y-2">
                  {researchService?.idealFor?.map((ideal: string, index: number) => (
                    <li key={index} className="flex items-start space-x-2">
                      <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 flex-shrink-0"></div>
                      <span className="text-gray-700">{ideal}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Key Features */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              What's Included
            </h2>
            <p className="text-lg text-gray-600">
              Comprehensive service features designed for maximum impact
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {researchService?.keyFeatures?.map((feature: string, index: number) => (
              <Card key={index} className="hover:shadow-lg transition-shadow duration-300">
                <CardHeader>
                  <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                    <CheckCircle className="w-6 h-6 text-blue-600" />
                  </div>
                  <CardTitle className="text-lg">{feature}</CardTitle>
                </CardHeader>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Deliverables */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Monthly Deliverables
            </h2>
            <p className="text-lg text-gray-600">
              Specific, measurable outputs you'll receive every month
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <Card>
              <CardHeader>
                <CardTitle className="text-2xl flex items-center">
                  <Target className="w-6 h-6 text-blue-600 mr-2" />
                  Core Deliverables
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-4">
                  {service.deliverables?.map((deliverable, index) => (
                    <li key={index} className="flex items-start space-x-3">
                      <CheckCircle className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-700">{deliverable}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-2xl flex items-center">
                  <TrendingUp className="w-6 h-6 text-blue-600 mr-2" />
                  Additional Outputs
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-4">
                  {researchService?.deliverables?.map((deliverable: string, index: number) => (
                    <li key={index} className="flex items-start space-x-3">
                      <CheckCircle className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-700">{deliverable}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Our Process
            </h2>
            <p className="text-lg text-gray-600">
              Step-by-step approach to achieving your goals
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {service.process?.map((step, index) => (
              <Card key={index} className="text-center hover:shadow-lg transition-shadow duration-300">
                <CardHeader>
                  <div className="w-16 h-16 bg-blue-600 text-white rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-bold">
                    {index + 1}
                  </div>
                  <CardTitle className="text-lg">{step}</CardTitle>
                </CardHeader>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Service-specific FAQ */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Frequently Asked Questions
            </h2>
            <p className="text-lg text-gray-600">
              Common questions about {service.name.toLowerCase()}
            </p>
          </div>

          <div className="space-y-8">
            {faq?.slice(0, 4)?.map((item, index) => (
              <Card key={index}>
                <CardHeader>
                  <CardTitle className="text-left">{item.question}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600 leading-relaxed">{item.answer}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Ready to Get Started?
            </h2>
            <p className="text-lg text-gray-600">
              Let's discuss how {service.name.toLowerCase()} can help your business grow
            </p>
          </div>
          
          <ContactForm 
            title={`Start Your ${service.name} Journey`}
            description="Tell us about your goals and we'll create a custom strategy tailored to your business needs."
            formType={`service_${service.id}`}
          />
        </div>
      </section>

      {/* Related Services CTA */}
      <section className="py-20 bg-blue-600 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Maximize Your Results
          </h2>
          <p className="text-xl text-blue-100 mb-8">
            Combine multiple services for maximum impact and accelerated growth.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg" variant="secondary">
              <Link href="/pricing">
                <Users className="w-5 h-5 mr-2" />
                View All Packages
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="border-white text-white hover:bg-white hover:text-blue-600">
              <Link href="/services">
                View All Services
                <ArrowRight className="w-5 h-5 ml-2" />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
