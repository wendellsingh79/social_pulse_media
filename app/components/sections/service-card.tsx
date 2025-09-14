
'use client';

import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, CheckCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { analytics } from '@/lib/analytics';

interface ServiceCardProps {
  id: string;
  name: string;
  shortDescription: string;
  image: string;
  outcomes: string[];
  featured?: boolean;
}

export function ServiceCard({ 
  id, 
  name, 
  shortDescription, 
  image, 
  outcomes, 
  featured = false 
}: ServiceCardProps) {
  const handleViewService = () => {
    analytics.trackServiceView(name);
  };

  return (
    <Card className={`group hover:shadow-xl transition-all duration-300 ${featured ? 'ring-2 ring-blue-500 scale-105' : 'hover:scale-105'}`}>
      <CardHeader className="p-0">
        <div className="relative aspect-[4/3] overflow-hidden rounded-t-lg bg-gray-100">
          <Image
            src={image}
            alt={`${name} service illustration`}
            fill
            className="object-cover group-hover:scale-110 transition-transform duration-500"
          />
          {featured && (
            <div className="absolute top-4 right-4 bg-blue-600 text-white px-3 py-1 rounded-full text-sm font-medium">
              Most Popular
            </div>
          )}
        </div>
      </CardHeader>
      
      <CardContent className="p-6">
        <CardTitle className="text-xl mb-3 group-hover:text-blue-600 transition-colors">
          {name}
        </CardTitle>
        <CardDescription className="text-gray-600 mb-4 leading-relaxed">
          {shortDescription}
        </CardDescription>
        
        <div className="space-y-2">
          <h4 className="font-medium text-gray-900 mb-3">Key Outcomes:</h4>
          <ul className="space-y-2">
            {outcomes?.slice(0, 3)?.map((outcome, index) => (
              <li key={index} className="flex items-start space-x-2">
                <CheckCircle className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                <span className="text-sm text-gray-600">{outcome}</span>
              </li>
            ))}
          </ul>
        </div>
      </CardContent>
      
      <CardFooter className="p-6 pt-0">
        <Button 
          asChild
          className="w-full group-hover:bg-blue-700 transition-colors"
          onClick={handleViewService}
        >
          <Link href={`/services/${id}`}>
            Learn More
            <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
          </Link>
        </Button>
      </CardFooter>
    </Card>
  );
}
