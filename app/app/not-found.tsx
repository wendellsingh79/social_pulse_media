

import { AlertTriangle, Home, ArrowLeft, Search } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-white flex items-center justify-center">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <Card className="border-0 shadow-2xl">
          <CardHeader className="pt-12 pb-8">
            <div className="w-24 h-24 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <AlertTriangle className="w-12 h-12 text-blue-600" />
            </div>
            <div className="space-y-4">
              <div className="text-6xl font-bold text-gray-900">404</div>
              <CardTitle className="text-3xl font-bold text-gray-900">
                Page Not Found
              </CardTitle>
              <CardDescription className="text-lg text-gray-600 max-w-md mx-auto">
                Sorry, we couldn't find the page you're looking for. It might have been moved, deleted, or the URL might be incorrect.
              </CardDescription>
            </div>
          </CardHeader>
          
          <CardContent className="pb-12 space-y-8">
            {/* Search Bar */}
            <div className="max-w-md mx-auto">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <Input
                  type="text"
                  placeholder="Search our site..."
                  className="pl-10 pr-4 py-3"
                />
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" className="bg-blue-600 hover:bg-blue-700">
                <Link href="/">
                  <Home className="w-5 h-5 mr-2" />
                  Go Home
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg">
                <Link href="/contact">
                  Get Help
                </Link>
              </Button>
            </div>

            {/* Quick Links */}
            <div className="pt-8 border-t border-gray-200">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                Quick Links
              </h3>
              <div className="grid grid-cols-2 gap-4">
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
                  About Us
                </Link>
                <Link 
                  href="/case-studies" 
                  className="text-blue-600 hover:text-blue-800 hover:underline"
                >
                  Case Studies
                </Link>
                <Link 
                  href="/blog" 
                  className="text-blue-600 hover:text-blue-800 hover:underline"
                >
                  Blog
                </Link>
                <Link 
                  href="/contact" 
                  className="text-blue-600 hover:text-blue-800 hover:underline"
                >
                  Contact
                </Link>
              </div>
            </div>

            {/* Contact Info */}
            <div className="pt-6 border-t border-gray-200 text-sm text-gray-500">
              <p className="mb-2">Still can't find what you're looking for?</p>
              <p>
                <a 
                  href="mailto:hello@socialpulsemedia.ca" 
                  className="text-blue-600 hover:text-blue-800"
                >
                  Email us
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
