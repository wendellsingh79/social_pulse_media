
'use client';

import { useState } from 'react';
import { Download, CheckCircle, AlertCircle, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { analytics } from '@/lib/analytics';

interface LeadMagnetFormProps {
  title: string;
  subtitle: string;
  description: string;
  features: string[];
  image: string;
  onClose?: () => void;
  isModal?: boolean;
}

export function LeadMagnetForm({ 
  title, 
  subtitle, 
  description, 
  features, 
  image,
  onClose,
  isModal = false
}: LeadMagnetFormProps) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    business: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      // Submit to newsletter/lead magnet endpoint
      const response = await fetch('/api/newsletter', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ...formData,
          source: 'leadmagnet',
          formType: 'leadmagnet'
        }),
      });

      if (response?.ok) {
        analytics.trackLeadMagnetSubmit(formData?.email || '', 'form');
        // Redirect to thank-you page with embedded calendar booking
        window.location.href = '/thank-you';
      } else {
        setSubmitStatus('error');
      }
    } catch (error) {
      console.error('Lead magnet form submission error:', error);
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Card className={`w-full ${isModal ? 'max-w-4xl' : 'max-w-6xl'} mx-auto bg-gradient-to-br from-blue-50 to-indigo-100 border-blue-200`}>
      {isModal && onClose && (
        <Button
          variant="ghost"
          size="icon"
          onClick={onClose}
          className="absolute top-4 right-4 z-10"
        >
          <X className="w-5 h-5" />
        </Button>
      )}
      
      <div className={`grid grid-cols-1 ${isModal ? 'lg:grid-cols-2' : 'lg:grid-cols-3'} gap-8`}>
        {/* Content Section */}
        <div className={`${isModal ? 'lg:col-span-1' : 'lg:col-span-2'} p-8`}>
          <CardHeader className="p-0 mb-6">
            <CardTitle className="text-3xl font-bold text-gray-900 mb-2">
              {title}
            </CardTitle>
            <CardDescription className="text-xl text-blue-700 font-medium mb-4">
              {subtitle}
            </CardDescription>
            <p className="text-gray-600 leading-relaxed">
              {description}
            </p>
          </CardHeader>

          <CardContent className="p-0">
            {submitStatus === 'success' ? (
              <div className="text-center py-8">
                <CheckCircle className="w-12 h-12 text-green-500 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  Check Your Email!
                </h3>
                <p className="text-gray-600">
                  We've sent your free guide to <strong>{formData?.email}</strong>. 
                  Check your inbox (and spam folder) for the download link.
                </p>
              </div>
            ) : (
              <>
                {/* Features List */}
                <div className="mb-8">
                  <h3 className="font-semibold text-gray-900 mb-4">What's Included:</h3>
                  <ul className="space-y-2">
                    {features?.map((feature, index) => (
                      <li key={index} className="flex items-start space-x-2">
                        <CheckCircle className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                        <span className="text-gray-700">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Form */}
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <Input
                      name="name"
                      type="text"
                      required
                      value={formData?.name || ''}
                      onChange={handleInputChange}
                      placeholder="Your Full Name"
                      className="w-full"
                    />
                  </div>
                  <div>
                    <Input
                      name="email"
                      type="email"
                      required
                      value={formData?.email || ''}
                      onChange={handleInputChange}
                      placeholder="Your Email Address"
                      className="w-full"
                    />
                  </div>
                  <div>
                    <Input
                      name="business"
                      type="text"
                      value={formData?.business || ''}
                      onChange={handleInputChange}
                      placeholder="Your Business Name (Optional)"
                      className="w-full"
                    />
                  </div>

                  {submitStatus === 'error' && (
                    <div className="flex items-center space-x-2 text-red-600 bg-red-50 p-3 rounded-md">
                      <AlertCircle className="w-5 h-5" />
                      <span className="text-sm">
                        There was an error. Please try again.
                      </span>
                    </div>
                  )}

                  <Button 
                    type="submit" 
                    disabled={isSubmitting}
                    className="w-full bg-blue-600 hover:bg-blue-700 text-lg py-6 h-auto"
                  >
                    {isSubmitting ? (
                      <>
                        <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                        Sending...
                      </>
                    ) : (
                      <>
                        <Download className="w-5 h-5 mr-2" />
                        Get Free Guide Now
                      </>
                    )}
                  </Button>

                  <p className="text-xs text-gray-500 text-center mb-2">
                    We'll email the PDF and a 1-page strategy checklist.
                  </p>
                  <p className="text-xs text-gray-500 text-center">
                    100% free. No spam. Unsubscribe anytime.
                  </p>
                </form>
              </>
            )}
          </CardContent>
        </div>

        {/* Image Section */}
        <div className="relative bg-white rounded-r-lg overflow-hidden">
          <div 
            className="h-full bg-cover bg-center flex items-center justify-center"
            style={{ 
              backgroundImage: `url(${image})`,
              minHeight: isModal ? '400px' : '500px'
            }}
          >
            <div className="bg-white/90 rounded-lg p-8 m-8 text-center shadow-lg">
              <Download className="w-12 h-12 text-blue-600 mx-auto mb-4" />
              <h3 className="font-bold text-lg text-gray-900 mb-2">
                Instant Download
              </h3>
              <p className="text-sm text-gray-600">
                PDF guide sent directly to your email
              </p>
            </div>
          </div>
        </div>
      </div>
    </Card>
  );
}
