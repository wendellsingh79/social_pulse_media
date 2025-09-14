

import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight, Calendar, TrendingUp, Users, DollarSign, CheckCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import Link from 'next/link';
import Image from 'next/image';
import content from '@/data/content.json';
import { generateSEO } from '@/lib/seo';

interface CaseStudyPageProps {
  params: {
    slug: string;
  };
}

export async function generateStaticParams() {
  const { caseStudies } = content;
  
  return caseStudies?.map((study) => ({
    slug: study.id,
  })) || [];
}

export async function generateMetadata({ params }: CaseStudyPageProps) {
  const { caseStudies } = content;
  const study = caseStudies?.find(s => s.id === params.slug);
  
  if (!study) {
    return generateSEO({});
  }

  return generateSEO({
    title: `${study.title} | Case Study - Social Pulse Media`,
    description: `${study.challenge.substring(0, 150)}...`,
    keywords: [
      `${study.client} social media case study`,
      `${study.industry} social media success`,
      `${study.location} social media marketing`,
      'social media ROI case study',
      'Social Pulse Media results'
    ]
  });
}

export default function CaseStudyPage({ params }: CaseStudyPageProps) {
  const { caseStudies } = content;
  const study = caseStudies?.find(s => s.id === params.slug);

  if (!study) {
    notFound();
  }

  const beforeAfterMetrics = [
    {
      label: study.metrics?.followers ? "Followers" : study.metrics?.members ? "Members" : "Users",
      before: study.metrics?.followers?.before || study.metrics?.members?.before || 0,
      after: study.metrics?.followers?.after || study.metrics?.members?.after || 0,
      icon: Users
    },
    {
      label: study.metrics?.engagement ? "Engagement Rate" : study.metrics?.classCapacity ? "Class Capacity" : "Performance",
      before: study.metrics?.engagement?.before || study.metrics?.classCapacity?.before || 0,
      after: study.metrics?.engagement?.after || study.metrics?.classCapacity?.after || 0,
      icon: TrendingUp,
      suffix: "%"
    },
    {
      label: study.metrics?.leads ? "Monthly Leads" : study.metrics?.socialTraffic ? "Social Traffic" : "Impact",
      before: study.metrics?.leads?.before || study.metrics?.socialTraffic?.before || 0,
      after: study.metrics?.leads?.after || study.metrics?.socialTraffic?.after || 0,
      icon: DollarSign
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Header */}
      <section className="py-12 bg-gradient-to-br from-blue-50 to-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <Button asChild variant="ghost" className="mb-4">
              <Link href="/case-studies">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Case Studies
              </Link>
            </Button>
            
            <div className="flex flex-wrap gap-2 mb-4">
              <Badge variant="secondary">{study.industry}</Badge>
              <Badge variant="outline">{study.location}</Badge>
              <Badge variant="outline">{study.duration}</Badge>
            </div>
            
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              {study.title}
            </h1>
            <p className="text-xl text-gray-600 max-w-4xl">
              How {study.client} transformed their social media presence and achieved remarkable business growth
            </p>
          </div>
        </div>
      </section>

      {/* Hero Image */}
      <section className="py-12 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative aspect-[16/9] bg-gray-200 rounded-lg overflow-hidden shadow-xl">
            <Image
              src={study.image}
              alt={`${study.client} case study hero image`}
              fill
              className="object-cover"
            />
          </div>
        </div>
      </section>

      {/* Client Overview */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            <Card className="lg:col-span-2">
              <CardHeader>
                <CardTitle className="text-2xl">The Challenge</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 text-lg leading-relaxed mb-6">
                  {study.challenge}
                </p>
                <div className="bg-blue-50 p-6 rounded-lg">
                  <h4 className="font-semibold text-gray-900 mb-3">Key Pain Points:</h4>
                  <ul className="space-y-2">
                    {[
                      "Inconsistent social media presence",
                      "Low engagement and follower growth", 
                      "Difficulty converting social traffic to customers",
                      "Lack of strategic content planning"
                    ].map((point, index) => (
                      <li key={index} className="flex items-start space-x-2">
                        <div className="w-2 h-2 bg-blue-600 rounded-full mt-3 flex-shrink-0"></div>
                        <span className="text-gray-700">{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-xl">Client Profile</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <h4 className="font-medium text-gray-900">Business:</h4>
                  <p className="text-gray-600">{study.client}</p>
                </div>
                <div>
                  <h4 className="font-medium text-gray-900">Industry:</h4>
                  <p className="text-gray-600">{study.industry}</p>
                </div>
                <div>
                  <h4 className="font-medium text-gray-900">Location:</h4>
                  <p className="text-gray-600">{study.location}</p>
                </div>
                <div>
                  <h4 className="font-medium text-gray-900">Project Duration:</h4>
                  <p className="text-gray-600">{study.duration}</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Our Strategy */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Our Strategic Approach
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              The methodology and tactics we implemented to achieve these results
            </p>
          </div>

          <Card className="mb-12">
            <CardHeader>
              <CardTitle className="text-2xl">Solution Strategy</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600 text-lg leading-relaxed mb-8">
                {study.solution}
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <h4 className="font-semibold text-gray-900 mb-4 flex items-center">
                    <TrendingUp className="w-5 h-5 text-blue-600 mr-2" />
                    Strategic Focus Areas
                  </h4>
                  <ul className="space-y-3">
                    {[
                      "Brand positioning and messaging",
                      "Content strategy and planning",
                      "Community building and engagement",
                      "Performance tracking and optimization"
                    ].map((area, index) => (
                      <li key={index} className="flex items-start space-x-3">
                        <CheckCircle className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                        <span className="text-gray-700">{area}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                
                <div>
                  <h4 className="font-semibold text-gray-900 mb-4 flex items-center">
                    <Users className="w-5 h-5 text-blue-600 mr-2" />
                    Implementation Tactics
                  </h4>
                  <ul className="space-y-3">
                    {[
                      "Daily content creation and posting",
                      "Real-time community management", 
                      "Targeted hashtag strategies",
                      "Cross-platform content optimization"
                    ].map((tactic, index) => (
                      <li key={index} className="flex items-start space-x-3">
                        <CheckCircle className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                        <span className="text-gray-700">{tactic}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Results Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Measurable Results
            </h2>
            <p className="text-lg text-gray-600">
              The data-driven outcomes that matter to business growth
            </p>
          </div>

          {/* Before/After Metrics */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            {beforeAfterMetrics?.map((metric, index) => (
              <Card key={index} className="text-center hover:shadow-lg transition-shadow duration-300">
                <CardHeader>
                  <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <metric.icon className="w-8 h-8 text-blue-600" />
                  </div>
                  <CardTitle className="text-lg">{metric.label}</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    <div className="flex justify-between items-center text-sm text-gray-600">
                      <span>Before:</span>
                      <span>{metric.before}{metric.suffix || ''}</span>
                    </div>
                    <div className="flex justify-between items-center text-lg font-semibold">
                      <span>After:</span>
                      <span className="text-green-600">{metric.after}{metric.suffix || ''}</span>
                    </div>
                    <div className="text-sm text-blue-600 font-medium">
                      {metric.before > 0 ? Math.round(((metric.after - metric.before) / metric.before) * 100) : metric.after}% increase
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Results List */}
          <Card>
            <CardHeader>
              <CardTitle className="text-2xl">Key Achievements</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {study.results?.map((result, index) => (
                  <div key={index} className="flex items-start space-x-3">
                    <CheckCircle className="w-5 h-5 text-green-500 mt-1 flex-shrink-0" />
                    <span className="text-gray-700 leading-relaxed">{result}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Client Testimonial */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="bg-blue-50 rounded-2xl p-8 md:p-12">
            <div className="text-4xl text-blue-600 mb-6">"</div>
            <blockquote className="text-xl md:text-2xl text-gray-900 font-medium mb-8 leading-relaxed">
              Social Pulse Media transformed our entire approach to social media. The results speak for themselves - we've seen incredible growth in both our online presence and actual business revenue.
            </blockquote>
            <div>
              <p className="font-semibold text-gray-900">{study.client}</p>
              <p className="text-gray-600">{study.location}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Next Steps CTA */}
      <section className="py-20 bg-blue-600 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Ready for Similar Results?
          </h2>
          <p className="text-xl text-blue-100 mb-8">
            Let's discuss how we can create a custom strategy that delivers the same measurable growth for your business.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg" variant="secondary">
              <Link href="/contact">
                <Calendar className="w-5 h-5 mr-2" />
                Book Free Strategy Call
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="border-white text-white hover:bg-white hover:text-blue-600">
              <Link href="/case-studies">
                <ArrowLeft className="w-5 h-5 mr-2" />
                View More Case Studies
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
