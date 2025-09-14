
'use client';

import { ArrowRight, Calendar, Download } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { analytics } from '@/lib/analytics';

interface HeroProps {
  headline: string;
  subheadline: string;
  primaryCTA: string;
  secondaryCTA: string;
  trustBar: string[];
  backgroundImage?: string;
}

export function Hero({ 
  headline, 
  subheadline, 
  primaryCTA, 
  secondaryCTA, 
  trustBar,
  backgroundImage 
}: HeroProps) {
  const handleBookConsultation = () => {
    analytics.trackBookConsultation('hero');
    window.open('https://calendly.com/socialpulsemedia/consultation', '_blank');
  };

  const handleLeadMagnet = () => {
    analytics.trackLeadMagnetSubmit('', 'hero');
    // This would open the lead magnet modal or redirect
    window.location.href = '#lead-magnet';
  };

  return (
    <section className="relative min-h-[70vh] flex items-center justify-center bg-gradient-to-br from-blue-50 to-white overflow-hidden">
      {/* Background Pattern */}
      <div 
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: backgroundImage ? `url(${backgroundImage})` : 'none',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      />
      
      {/* Content */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center relative z-10">
        <div className="space-y-8">
          {/* Headlines */}
          <div className="space-y-6">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
              {headline}
            </h1>
            <p className="text-xl md:text-2xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
              {subheadline}
            </p>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button 
              size="lg"
              onClick={handleBookConsultation}
              className="bg-blue-600 hover:bg-blue-700 text-lg px-8 py-4 h-auto"
            >
              <Calendar className="w-5 h-5 mr-2" />
              {primaryCTA}
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
            <Button 
              variant="outline" 
              size="lg"
              onClick={handleLeadMagnet}
              className="text-lg px-8 py-4 h-auto border-2 border-blue-600 text-blue-600 hover:bg-blue-50"
            >
              <Download className="w-5 h-5 mr-2" />
              {secondaryCTA}
            </Button>
          </div>

          {/* Trust Bar */}
          <div className="pt-12">
            <p className="text-sm text-gray-500 mb-6 uppercase tracking-wide">
              Trusted by Growing Businesses
            </p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto">
              {trustBar?.map((item, index) => (
                <div key={index} className="text-center">
                  <div className="bg-white rounded-lg shadow-sm p-4 border border-gray-200">
                    <p className="text-sm font-medium text-gray-700">{item}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Wave */}
      <div className="absolute bottom-0 left-0 w-full">
        <svg
          className="relative block w-full h-20 text-white"
          viewBox="0 0 1200 120"
          preserveAspectRatio="none"
        >
          <path
            d="M0,0V46.29c47.79,22.2,103.59,32.17,158,28,70.36-5.37,136.33-33.31,206.8-37.5C438.64,32.43,512.34,53.67,583,72.05c69.27,18,138.3,24.88,209.4,13.08,36.15-6,69.85-17.84,104.45-29.34C989.49,25,1113-14.29,1200,52.47V0Z"
            fill="currentColor"
          ></path>
        </svg>
      </div>
    </section>
  );
}
