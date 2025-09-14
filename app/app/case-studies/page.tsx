

import { ArrowRight, Calendar, TrendingUp, Users, DollarSign } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import Link from 'next/link';
import Image from 'next/image';
import content from '@/data/content.json';
import { generateSEO } from '@/lib/seo';

export const metadata = generateSEO({
  title: 'Case Studies - Social Media Success Stories | Social Pulse Media',
  description: 'See how Social Pulse Media helped Ajax and GTA businesses grow through strategic social media marketing. Real results, measurable outcomes.',
  keywords: [
    'social media case studies Ajax',
    'social media success stories GTA',
    'Social Pulse Media results',
    'social media ROI examples',
    'Ajax business growth social media'
  ]
});

export default function CaseStudiesPage() {
  const { caseStudies } = content;

  const allMetrics = [
    { label: "Average ROI Increase", value: "300-750%", icon: DollarSign },
    { label: "Average Follower Growth", value: "15-45%", icon: Users },
    { label: "Client Satisfaction Rate", value: "98%", icon: TrendingUp },
    { label: "Businesses Served", value: "15+", icon: Users }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-blue-50 to-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Real Results for Real Businesses
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
            Discover how we've helped Ajax and GTA businesses transform their social media presence into lead-generating machines that drive measurable growth.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg" className="bg-blue-600 hover:bg-blue-700">
              <Link href="/contact">
                <Calendar className="w-5 h-5 mr-2" />
                Discuss Your Project
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link href="/services">
                View Our Services
                <ArrowRight className="w-5 h-5 ml-2" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Metrics Overview */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Our Track Record
            </h2>
            <p className="text-lg text-gray-600">
              Consistent results across all client partnerships
            </p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {allMetrics?.map((metric, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <metric.icon className="w-8 h-8 text-blue-600" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">{metric.value}</h3>
                <p className="text-gray-600 font-medium">{metric.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Case Studies Grid */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Success Stories
            </h2>
            <p className="text-lg text-gray-600">
              In-depth case studies showing our strategic approach and measurable results
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
            {caseStudies?.map((study, index) => (
              <Card key={study.id} className="overflow-hidden hover:shadow-xl transition-shadow duration-300">
                <div className="relative aspect-[16/10] bg-gray-200">
                  <Image
                    src={study.image}
                    alt={`${study.client} case study - ${study.title}`}
                    fill
                    className="object-cover"
                  />
                  <div className="absolute top-4 left-4">
                    <Badge variant="secondary" className="bg-white/90 text-gray-700">
                      {study.industry}
                    </Badge>
                  </div>
                </div>
                
                <CardHeader>
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <CardDescription className="text-sm text-blue-600 font-medium">
                        {study.client} • {study.location}
                      </CardDescription>
                      <CardTitle className="text-xl leading-tight mt-1">
                        {study.title}
                      </CardTitle>
                    </div>
                    <Badge variant="outline" className="text-xs">
                      {study.duration}
                    </Badge>
                  </div>
                </CardHeader>
                
                <CardContent>
                  <div className="space-y-4">
                    {/* Challenge Preview */}
                    <div>
                      <h4 className="font-medium text-gray-900 mb-2">The Challenge:</h4>
                      <p className="text-gray-600 text-sm leading-relaxed line-clamp-2">
                        {study.challenge}
                      </p>
                    </div>

                    {/* Key Results */}
                    <div>
                      <h4 className="font-medium text-gray-900 mb-2">Key Results:</h4>
                      <ul className="space-y-1">
                        {study.results?.slice(0, 2)?.map((result, resultIndex) => (
                          <li key={resultIndex} className="flex items-start space-x-2">
                            <TrendingUp className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                            <span className="text-sm text-gray-700">{result}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Metrics Cards */}
                    {study.metrics && (
                      <div className="grid grid-cols-3 gap-2 pt-4 border-t border-gray-200">
                        <div className="text-center">
                          <p className="text-sm font-semibold text-blue-600">
                            {study.metrics.followers?.after || study.metrics.members?.after || 'N/A'}
                          </p>
                          <p className="text-xs text-gray-500">
                            {study.metrics.followers ? 'Followers' : 'Members'}
                          </p>
                        </div>
                        <div className="text-center">
                          <p className="text-sm font-semibold text-green-600">
                            {study.metrics.engagement?.after || study.metrics.classCapacity?.after || 'N/A'}%
                          </p>
                          <p className="text-xs text-gray-500">
                            {study.metrics.engagement ? 'Engagement' : 'Capacity'}
                          </p>
                        </div>
                        <div className="text-center">
                          <p className="text-sm font-semibold text-purple-600">
                            {study.metrics.leads?.after || study.metrics.socialTraffic?.after || 'N/A'}
                          </p>
                          <p className="text-xs text-gray-500">
                            {study.metrics.leads ? 'Leads/Mo' : 'Traffic'}
                          </p>
                        </div>
                      </div>
                    )}
                  </div>
                  
                  <div className="mt-6">
                    <Button asChild className="w-full bg-blue-600 hover:bg-blue-700">
                      <Link href={`/case-studies/${study.id}`}>
                        Read Full Case Study
                        <ArrowRight className="w-4 h-4 ml-2" />
                      </Link>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* More Case Studies Coming Soon */}
          <Card className="text-center p-8 bg-gradient-to-br from-gray-50 to-gray-100 border-2 border-dashed border-gray-300">
            <CardContent className="pt-6">
              <TrendingUp className="w-12 h-12 text-gray-400 mx-auto mb-4" />
              <CardTitle className="text-xl text-gray-700 mb-2">
                More Success Stories Coming Soon
              </CardTitle>
              <CardDescription className="mb-6">
                We're documenting more client success stories. In the meantime, let's create your success story.
              </CardDescription>
              <Button asChild className="bg-blue-600 hover:bg-blue-700">
                <Link href="/contact">
                  <Calendar className="w-4 h-4 mr-2" />
                  Start Your Success Story
                </Link>
              </Button>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Process Preview */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Our Results-Driven Process
            </h2>
            <p className="text-lg text-gray-600">
              The strategic framework behind every success story
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                step: "1",
                title: "Deep-Dive Analysis",
                description: "Comprehensive audit of your current presence, competitors, and opportunities"
              },
              {
                step: "2", 
                title: "Strategic Planning",
                description: "Custom strategy development aligned with your business goals and target audience"
              },
              {
                step: "3",
                title: "Content & Execution",
                description: "High-quality content creation and strategic community management"
              },
              {
                step: "4",
                title: "Optimize & Scale", 
                description: "Continuous optimization based on performance data to maximize ROI"
              }
            ].map((step, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 bg-blue-600 text-white rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-bold">
                  {step.step}
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">{step.title}</h3>
                <p className="text-gray-600 leading-relaxed">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-blue-600 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Ready to Be Our Next Success Story?
          </h2>
          <p className="text-xl text-blue-100 mb-8">
            Let's discuss your goals and create a strategy that delivers the same measurable results our clients experience.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg" variant="secondary">
              <Link href="/contact">
                <Calendar className="w-5 h-5 mr-2" />
                Book Free Strategy Call
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="border-white text-white hover:bg-white hover:text-blue-600">
              <Link href="/pricing">
                View Our Packages
                <ArrowRight className="w-5 h-5 ml-2" />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
