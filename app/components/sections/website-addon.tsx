
'use client';

import { ArrowRight, Check, Globe } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { analytics } from '@/lib/analytics';

interface WebsiteAddonProps {
  title: string;
  setupPrice: number;
  monthlyPrice: number;
  description: string;
  features: string[];
  badge?: string;
  optionalAddon?: {
    title: string;
    price: number;
    description: string;
  };
}

export function WebsiteAddon({ 
  title, 
  setupPrice, 
  monthlyPrice, 
  description, 
  features, 
  badge,
  optionalAddon 
}: WebsiteAddonProps) {
  const handleSelectWebsite = () => {
    analytics.trackBookConsultation('website-addon');
    window.open('https://calendly.com/socialpulsemedia/consultation', '_blank');
  };

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Need a Website Too?
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Get a professional, conversion-focused website that works perfectly with your social media strategy.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Website Launchpad */}
          <Card className="relative transition-all duration-300 hover:shadow-xl">
            <CardHeader className="text-center p-6">
              <div className="flex justify-center mb-4">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center">
                  <Globe className="w-8 h-8 text-blue-600" />
                </div>
              </div>
              <CardTitle className="text-2xl font-bold text-gray-900">
                {title}
              </CardTitle>
              <div className="mt-4">
                <span className="text-3xl font-bold text-gray-900">
                  ${setupPrice}
                </span>
                <span className="text-gray-600 ml-2">setup +</span>
                <span className="text-2xl font-bold text-gray-900 ml-2">
                  ${monthlyPrice}
                </span>
                <span className="text-gray-600">/mo</span>
              </div>
              <CardDescription className="mt-4 text-gray-600">
                {description}
              </CardDescription>
            </CardHeader>

            <CardContent className="p-6 pt-0">
              <ul className="space-y-3">
                {features?.map((feature, index) => (
                  <li key={index} className="flex items-start space-x-3">
                    <Check className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-700">{feature}</span>
                  </li>
                ))}
              </ul>
            </CardContent>

            <CardFooter className="p-6">
              <Button
                onClick={handleSelectWebsite}
                className="w-full bg-blue-600 hover:bg-blue-700"
              >
                Get Started
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </CardFooter>
          </Card>

          {/* Optional Add-on */}
          {optionalAddon && (
            <Card className="relative transition-all duration-300 hover:shadow-xl border-dashed border-2 border-gray-300">
              <CardHeader className="text-center p-6">
                <CardTitle className="text-xl font-bold text-gray-900">
                  {optionalAddon.title}
                </CardTitle>
                <div className="mt-4">
                  <span className="text-2xl font-bold text-gray-900">
                    ${optionalAddon.price}
                  </span>
                  <span className="text-gray-600 ml-2">one-time</span>
                </div>
                <CardDescription className="mt-4 text-gray-600">
                  {optionalAddon.description}
                </CardDescription>
              </CardHeader>

              <CardFooter className="p-6">
                <Button
                  variant="outline"
                  onClick={handleSelectWebsite}
                  className="w-full border-gray-400 text-gray-700 hover:bg-gray-50"
                >
                  Add to Package
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </CardFooter>
            </Card>
          )}
        </div>

        {/* Special Offer Badge */}
        {badge && (
          <div className="text-center mt-8">
            <div className="inline-block bg-green-100 border border-green-200 rounded-lg px-6 py-3">
              <p className="text-green-800 font-medium text-sm">
                💰 {badge}
              </p>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
