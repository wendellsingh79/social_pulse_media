
'use client';

import { Check, X, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { analytics } from '@/lib/analytics';

interface PricingPlan {
  name: string;
  price: number;
  popular: boolean;
  description: string;
  features: string[];
  notIncluded?: string[];
  badge?: string;
}

interface PricingTableProps {
  plans: PricingPlan[];
  showAnnualToggle?: boolean;
}

export function PricingTable({ plans, showAnnualToggle = false }: PricingTableProps) {
  const handleSelectPlan = (planName: string, price: number) => {
    analytics.trackPricingSelect(planName, price);
    analytics.trackBookConsultation(`pricing-${planName.toLowerCase()}`);
    window.open('https://calendly.com/socialpulsemedia/consultation', '_blank');
  };

  return (
    <section className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Simple, Transparent Pricing
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Choose the plan that fits your business needs. All plans include our 30-day money-back guarantee.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {plans?.map((plan, index) => (
            <Card 
              key={index}
              className={`relative transition-all duration-300 hover:shadow-xl ${
                plan?.popular 
                  ? 'ring-2 ring-blue-500 scale-105 bg-blue-50' 
                  : 'hover:scale-105'
              }`}
            >
              {plan?.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <span className="bg-blue-600 text-white px-4 py-2 rounded-full text-sm font-medium">
                    Most Popular
                  </span>
                </div>
              )}
              
              {plan?.badge && !plan?.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <span className="bg-green-600 text-white px-3 py-1 rounded-full text-xs font-medium max-w-xs text-center">
                    {plan.badge}
                  </span>
                </div>
              )}

              <CardHeader className="text-center p-6">
                <CardTitle className="text-2xl font-bold text-gray-900">
                  {plan?.name}
                </CardTitle>
                <div className="mt-4">
                  <span className="text-4xl font-bold text-gray-900">
                    ${plan?.price}
                  </span>
                  <span className="text-gray-600 ml-2">CAD/month</span>
                </div>
                <CardDescription className="mt-4 text-gray-600">
                  {plan?.description}
                </CardDescription>
              </CardHeader>

              <CardContent className="p-6 pt-0">
                <ul className="space-y-3">
                  {plan?.features?.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-start space-x-3">
                      <Check className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-700">{feature}</span>
                    </li>
                  ))}
                  {plan?.notIncluded?.map((feature, featureIndex) => (
                    <li key={`not-${featureIndex}`} className="flex items-start space-x-3 opacity-50">
                      <X className="w-5 h-5 text-gray-400 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-500">{feature}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>

              <CardFooter className="p-6">
                <Button
                  onClick={() => handleSelectPlan(plan?.name || '', plan?.price || 0)}
                  className={`w-full ${
                    plan?.popular
                      ? 'bg-blue-600 hover:bg-blue-700'
                      : 'bg-gray-900 hover:bg-gray-800'
                  }`}
                >
                  Get Started
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>

        {/* Money Back Guarantee */}
        <div className="text-center mt-12">
          <p className="text-gray-600 mb-4">
            30-Day Happiness Guarantee: Cancel within 30 days for a refund of that month.
          </p>
          <Button 
            variant="outline" 
            className="text-blue-600 border-blue-600 hover:bg-blue-50"
          >
            Compare Features
          </Button>
        </div>
      </div>
    </section>
  );
}
