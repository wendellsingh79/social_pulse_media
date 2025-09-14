

import { CheckCircle, ArrowRight, Calendar, Download } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import Link from 'next/link';
import { generateSEO } from '@/lib/seo';

export const metadata = generateSEO({
  title: 'Thank You - Social Pulse Media',
  description: 'Thank you for contacting Social Pulse Media. We will be in touch soon to discuss your social media marketing needs.'
});

export default function ThankYouPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 flex items-center justify-center">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
        <Card className="border-0 shadow-2xl text-center">
          <CardHeader className="pt-12 pb-8">
            <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle className="w-12 h-12 text-green-600" />
            </div>
            <CardTitle className="text-3xl font-bold text-gray-900 mb-4">
              Thank You!
            </CardTitle>
            <CardDescription className="text-lg text-gray-600 max-w-md mx-auto">
              We've received your message and will get back to you within 24 hours to discuss how we can help grow your business.
            </CardDescription>
          </CardHeader>
          
          <CardContent className="pb-12 space-y-8">
            {/* What's Next */}
            <div className="bg-blue-50 rounded-lg p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                What happens next?
              </h3>
              <div className="space-y-3 text-left">
                <div className="flex items-start space-x-3">
                  <div className="w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-bold mt-0.5">
                    1
                  </div>
                  <p className="text-gray-700">
                    We'll review your information and prepare a preliminary strategy overview
                  </p>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-bold mt-0.5">
                    2
                  </div>
                  <p className="text-gray-700">
                    Our team will contact you within 24 hours to schedule a consultation
                  </p>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-bold mt-0.5">
                    3
                  </div>
                  <p className="text-gray-700">
                    We'll discuss your goals and create a custom growth plan for your business
                  </p>
                </div>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-gray-900">
                While you wait...
              </h3>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Button asChild variant="outline" className="h-auto py-4">
                  <Link href="/case-studies">
                    <div className="text-center">
                      <ArrowRight className="w-5 h-5 mx-auto mb-2" />
                      <div className="font-medium">View Case Studies</div>
                      <div className="text-xs text-gray-500">See our results</div>
                    </div>
                  </Link>
                </Button>
                
                <Button asChild variant="outline" className="h-auto py-4">
                  <Link href="#lead-magnet">
                    <div className="text-center">
                      <Download className="w-5 h-5 mx-auto mb-2" />
                      <div className="font-medium">Free Guide</div>
                      <div className="text-xs text-gray-500">7 Post Ideas</div>
                    </div>
                  </Link>
                </Button>
              </div>
            </div>

            {/* Main CTA */}
            <div className="pt-6 border-t border-gray-200">
              <Button asChild size="lg" className="bg-blue-600 hover:bg-blue-700">
                <Link href="https://calendly.com/socialpulsemedia/consultation" target="_blank">
                  <Calendar className="w-5 h-5 mr-2" />
                  Book a Call Directly
                </Link>
              </Button>
              <p className="text-sm text-gray-500 mt-2">
                Skip the wait and book a free 30-minute consultation now
              </p>
            </div>

            {/* Additional Resources */}
            <div className="pt-6 border-t border-gray-200">
              <h4 className="font-medium text-gray-900 mb-3">
                Explore More Resources
              </h4>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <Link 
                  href="/blog" 
                  className="text-blue-600 hover:text-blue-800 hover:underline"
                >
                  Marketing Blog
                </Link>
                <Link 
                  href="/services" 
                  className="text-blue-600 hover:text-blue-800 hover:underline"
                >
                  Our Services
                </Link>
                <Link 
                  href="/pricing" 
                  className="text-blue-600 hover:text-blue-800 hover:underline"
                >
                  Pricing Plans
                </Link>
                <Link 
                  href="/about" 
                  className="text-blue-600 hover:text-blue-800 hover:underline"
                >
                  About Our Team
                </Link>
              </div>
            </div>

            {/* Contact Info */}
            <div className="pt-6 border-t border-gray-200 text-sm text-gray-500">
              <p className="mb-2">Have an urgent question?</p>
              <p>
                <a 
                  href="mailto:hello@socialpulsemedia.ca" 
                  className="text-blue-600 hover:text-blue-800"
                >
                  Email us directly
                </a>
                {' '}or{' '}
                <a 
                  href="tel:+19055550123" 
                  className="text-blue-600 hover:text-blue-800"
                >
                  call (905) 555-0123
                </a>
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
