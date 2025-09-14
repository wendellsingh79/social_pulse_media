

'use client';

import { ContactForm } from '@/components/forms/contact-form';
import { MapPin, Phone, Mail, Calendar, Clock } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import Link from 'next/link';
import content from '@/data/content.json';



export default function ContactPage() {
  const { siteConfig } = content;

  const handleCalendlyClick = () => {
    window.open(siteConfig.calendlyUrl, '_blank');
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-blue-50 to-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Let's Start Growing Your Business
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
              Ready to transform your social media presence? We're here to help. Get in touch to discuss your goals and discover how we can accelerate your growth.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                size="lg" 
                onClick={handleCalendlyClick}
                className="bg-blue-600 hover:bg-blue-700"
              >
                <Calendar className="w-5 h-5 mr-2" />
                Book Free 30-Minute Consultation
              </Button>
              <Button asChild variant="outline" size="lg">
                <Link href="#contact-form">
                  Send Us a Message
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Methods */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            <Card className="text-center hover:shadow-lg transition-shadow duration-300">
              <CardHeader>
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Phone className="w-8 h-8 text-blue-600" />
                </div>
                <CardTitle>Call Us</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  <a href={`tel:${siteConfig.phone}`} className="text-lg font-medium text-gray-900 hover:text-blue-600">
                    {siteConfig.phone}
                  </a>
                </CardDescription>
                <p className="text-sm text-gray-600 mt-2">
                  Monday - Friday, 9AM - 6PM EST
                </p>
              </CardContent>
            </Card>

            <Card className="text-center hover:shadow-lg transition-shadow duration-300">
              <CardHeader>
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Mail className="w-8 h-8 text-green-600" />
                </div>
                <CardTitle>Email Us</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  <a href={`mailto:${siteConfig.email}`} className="text-lg font-medium text-gray-900 hover:text-green-600">
                    {siteConfig.email}
                  </a>
                </CardDescription>
                <p className="text-sm text-gray-600 mt-2">
                  We respond within 24 hours
                </p>
              </CardContent>
            </Card>

            <Card className="text-center hover:shadow-lg transition-shadow duration-300">
              <CardHeader>
                <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <MapPin className="w-8 h-8 text-orange-600" />
                </div>
                <CardTitle>Visit Us</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  <p className="text-lg font-medium text-gray-900">
                    Ajax, Ontario
                  </p>
                </CardDescription>
                <p className="text-sm text-gray-600 mt-2">
                  Serving {siteConfig.serviceAreas.join(' • ')}
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Contact Form */}
      <section id="contact-form" className="py-20 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Send Us a Message
            </h2>
            <p className="text-lg text-gray-600">
              Tell us about your business and goals, and we'll create a custom strategy for your success.
            </p>
          </div>
          
          <ContactForm 
            title="Let's Discuss Your Social Media Goals"
            description="Fill out the form below and we'll get back to you within 24 hours with a custom strategy overview."
            formType="contact_page"
          />
        </div>
      </section>

      {/* Map Section */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Our Location
            </h2>
            <p className="text-lg text-gray-600">
              Located in the heart of Ajax, serving businesses across the GTA and Durham region
            </p>
          </div>

          <div className="bg-gray-100 rounded-lg overflow-hidden shadow-lg">
            <div className="aspect-[16/9] bg-gray-200 flex items-center justify-center">
              <div className="text-center">
                <MapPin className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-600 font-medium">Interactive map placeholder</p>
                <p className="text-sm text-gray-500 mt-2">
                  {siteConfig.location}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Common Questions
            </h2>
            <p className="text-lg text-gray-600">
              Quick answers to help you get started
            </p>
          </div>

          <div className="space-y-8">
            {[
              {
                question: "How quickly can we get started?",
                answer: "We can typically begin your social media strategy within 1-2 weeks of our initial consultation, depending on your needs and current setup."
              },
              {
                question: "Do you work with businesses outside of Ajax?",
                answer: "Yes! While we're based in Ajax, we work with businesses across the GTA, Durham region, and select clients throughout Ontario."
              },
              {
                question: "What's included in the free consultation?",
                answer: "Our 30-minute consultation includes a review of your current social media presence, goal-setting discussion, and a preliminary strategy overview tailored to your business."
              },
              {
                question: "How do you measure success?",
                answer: "We track meaningful metrics like follower growth, engagement rates, website traffic, lead generation, and ultimately, ROI and business growth attributed to social media efforts."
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
            Ready to Transform Your Social Media?
          </h2>
          <p className="text-xl text-blue-100 mb-8">
            Let's schedule a free consultation to discuss your goals and create a custom growth strategy.
          </p>
          <Button 
            size="lg" 
            onClick={handleCalendlyClick}
            variant="secondary"
          >
            <Calendar className="w-5 h-5 mr-2" />
            Book Your Free Consultation Now
          </Button>
        </div>
      </section>
    </div>
  );
}
