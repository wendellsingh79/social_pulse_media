
import { PricingTable } from '@/components/sections/pricing-table';
import { ContactForm } from '@/components/forms/contact-form';
import { Check, X, Calendar, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import Link from 'next/link';
import content from '@/data/content.json';
import { generateSEO } from '@/lib/seo';

export const metadata = generateSEO({
  title: 'Social Media Marketing Pricing - Ajax & GTA Plans',
  description: 'Transparent pricing for social media marketing services in Ajax and the GTA. Plans starting at $795/month with no setup fees and 30-day guarantee.',
  keywords: [
    'social media marketing pricing Ajax',
    'social media management cost GTA',
    'affordable social media services Ontario',
    'social media agency rates Durham'
  ]
});

export default function PricingPage() {
  const { pricing, faq } = content;

  const additionalServices = [
    {
      name: 'Paid Advertising Management',
      description: 'Facebook, Instagram, and Google Ads management',
      price: 'From $500/month + ad spend'
    },
    {
      name: 'Influencer Partnership',
      description: 'Connect with local influencers and manage collaborations',
      price: 'From $300/campaign'
    },
    {
      name: 'Website Integration',
      description: 'Social media integration with your existing website',
      price: 'From $200 one-time'
    },
    {
      name: 'Photography & Videography',
      description: 'Professional on-location content creation',
      price: 'From $400/session'
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-blue-50 to-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Simple, Transparent Pricing
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
            No hidden fees, no setup costs, no long-term contracts. Choose the plan that fits your business needs and budget.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg" className="bg-blue-600 hover:bg-blue-700">
              <Link href="#pricing-plans">
                View Our Plans
                <ArrowRight className="w-5 h-5 ml-2" />
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link href="/contact">
                <Calendar className="w-5 h-5 mr-2" />
                Book Free Consultation
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Main Pricing Table */}
      <section id="pricing-plans">
        <PricingTable plans={pricing} />
      </section>

      {/* Feature Comparison Table */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Complete Feature Comparison
            </h2>
            <p className="text-lg text-gray-600">
              See exactly what's included in each plan
            </p>
          </div>

          <div className="bg-white rounded-lg shadow-lg overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-4 text-left text-sm font-medium text-gray-900">Features</th>
                    {pricing?.map((plan) => (
                      <th key={plan.name} className={`px-6 py-4 text-center text-sm font-medium ${plan.popular ? 'text-blue-600' : 'text-gray-900'}`}>
                        {plan.name}
                        {plan.popular && (
                          <div className="text-xs bg-blue-100 text-blue-600 px-2 py-1 rounded-full mt-1 inline-block">
                            Most Popular
                          </div>
                        )}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {/* Monthly Price */}
                  <tr>
                    <td className="px-6 py-4 text-sm font-medium text-gray-900">Monthly Price (CAD)</td>
                    {pricing?.map((plan) => (
                      <td key={plan.name} className="px-6 py-4 text-center">
                        <span className="text-2xl font-bold text-gray-900">${plan.price}</span>
                      </td>
                    ))}
                  </tr>

                  {/* Social Platforms */}
                  <tr className="bg-gray-50">
                    <td className="px-6 py-4 text-sm font-medium text-gray-900">Social Media Platforms</td>
                    <td className="px-6 py-4 text-center text-sm text-gray-600">2 platforms</td>
                    <td className="px-6 py-4 text-center text-sm text-gray-600">4 platforms</td>
                    <td className="px-6 py-4 text-center text-sm text-gray-600">6+ platforms</td>
                  </tr>

                  {/* Monthly Posts */}
                  <tr>
                    <td className="px-6 py-4 text-sm font-medium text-gray-900">Monthly Posts</td>
                    <td className="px-6 py-4 text-center text-sm text-gray-600">15 posts</td>
                    <td className="px-6 py-4 text-center text-sm text-gray-600">30 posts</td>
                    <td className="px-6 py-4 text-center text-sm text-gray-600">60+ posts</td>
                  </tr>

                  {/* Custom Graphics */}
                  <tr className="bg-gray-50">
                    <td className="px-6 py-4 text-sm font-medium text-gray-900">Custom Graphics</td>
                    <td className="px-6 py-4 text-center">
                      <X className="w-5 h-5 text-gray-400 mx-auto" />
                    </td>
                    <td className="px-6 py-4 text-center text-sm text-gray-600">10 graphics</td>
                    <td className="px-6 py-4 text-center text-sm text-gray-600">30+ graphics</td>
                  </tr>

                  {/* Video Content */}
                  <tr>
                    <td className="px-6 py-4 text-sm font-medium text-gray-900">Short-form Videos</td>
                    <td className="px-6 py-4 text-center">
                      <X className="w-5 h-5 text-gray-400 mx-auto" />
                    </td>
                    <td className="px-6 py-4 text-center text-sm text-gray-600">5 videos</td>
                    <td className="px-6 py-4 text-center text-sm text-gray-600">15+ videos</td>
                  </tr>

                  {/* Community Management */}
                  <tr className="bg-gray-50">
                    <td className="px-6 py-4 text-sm font-medium text-gray-900">Community Management</td>
                    <td className="px-6 py-4 text-center text-sm text-gray-600">Basic</td>
                    <td className="px-6 py-4 text-center text-sm text-gray-600">Active</td>
                    <td className="px-6 py-4 text-center text-sm text-gray-600">24/7</td>
                  </tr>

                  {/* Strategy Calls */}
                  <tr>
                    <td className="px-6 py-4 text-sm font-medium text-gray-900">Strategy Calls</td>
                    <td className="px-6 py-4 text-center">
                      <X className="w-5 h-5 text-gray-400 mx-auto" />
                    </td>
                    <td className="px-6 py-4 text-center text-sm text-gray-600">Bi-weekly</td>
                    <td className="px-6 py-4 text-center text-sm text-gray-600">Weekly</td>
                  </tr>

                  {/* Account Manager */}
                  <tr className="bg-gray-50">
                    <td className="px-6 py-4 text-sm font-medium text-gray-900">Dedicated Account Manager</td>
                    <td className="px-6 py-4 text-center">
                      <X className="w-5 h-5 text-gray-400 mx-auto" />
                    </td>
                    <td className="px-6 py-4 text-center">
                      <X className="w-5 h-5 text-gray-400 mx-auto" />
                    </td>
                    <td className="px-6 py-4 text-center">
                      <Check className="w-5 h-5 text-green-500 mx-auto" />
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* Additional Services */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Additional Services
            </h2>
            <p className="text-lg text-gray-600">
              Expand your social media strategy with these add-on services
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {additionalServices?.map((service, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow duration-300">
                <CardHeader>
                  <CardTitle className="text-xl">{service.name}</CardTitle>
                  <CardDescription>{service.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex justify-between items-center">
                    <span className="text-lg font-semibold text-blue-600">{service.price}</span>
                    <Button asChild variant="outline" size="sm">
                      <Link href="/contact">
                        Learn More
                      </Link>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Pricing FAQ
            </h2>
            <p className="text-lg text-gray-600">
              Common questions about our pricing and plans
            </p>
          </div>

          <div className="space-y-8">
            {[
              {
                question: "Are there any setup fees or hidden costs?",
                answer: "No, there are absolutely no setup fees, hidden costs, or additional charges. The price you see is exactly what you pay each month."
              },
              {
                question: "Can I change plans or cancel anytime?",
                answer: "Yes, you can upgrade or downgrade your plan at any time. We also offer month-to-month contracts with no long-term commitment required."
              },
              {
                question: "What's included in your 30-day money-back guarantee?",
                answer: "If you're not satisfied with our service within the first 30 days, we'll provide a full refund, no questions asked."
              },
              {
                question: "Do you require long-term contracts?",
                answer: "No, all our plans are month-to-month. We believe in earning your business every month through results, not contracts."
              },
              {
                question: "Can I add additional platforms later?",
                answer: "Absolutely! You can add more social media platforms as your business grows. We'll work with you to find the right plan for your needs."
              }
            ].map((item, index) => (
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

      {/* CTA Section */}
      <section className="py-20 bg-blue-600 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Ready to Choose Your Plan?
          </h2>
          <p className="text-xl text-blue-100 mb-8">
            Start with a free consultation to determine the best plan for your business goals and budget.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg" variant="secondary">
              <Link href="/contact">
                <Calendar className="w-5 h-5 mr-2" />
                Book Free Consultation
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="border-white text-white hover:bg-white hover:text-blue-600">
              <Link href="/services">
                Learn About Our Services
                <ArrowRight className="w-5 h-5 ml-2" />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
