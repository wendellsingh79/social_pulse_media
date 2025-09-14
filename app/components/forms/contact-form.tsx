
'use client';

import { useState } from 'react';
import { Send, CheckCircle, AlertCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { analytics } from '@/lib/analytics';

interface ContactFormProps {
  title?: string;
  description?: string;
  formType?: string;
}

export function ContactForm({ 
  title = "Let's Grow Your Business Together",
  description = "Tell us about your goals and we'll create a custom strategy for your business.",
  formType = "contact"
}: ContactFormProps) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    business: '',
    phone: '',
    goals: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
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
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ...formData,
          formType,
          source: typeof window !== 'undefined' ? window.location.pathname : undefined
        }),
      });

      if (response?.ok) {
        setSubmitStatus('success');
        analytics.trackContactSubmit(formType);
        setFormData({
          name: '',
          email: '',
          business: '',
          phone: '',
          goals: '',
          message: ''
        });
      } else {
        setSubmitStatus('error');
      }
    } catch (error) {
      console.error('Form submission error:', error);
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Card className="w-full max-w-2xl mx-auto">
      <CardHeader>
        <CardTitle className="text-2xl font-bold text-center">{title}</CardTitle>
        <CardDescription className="text-center">
          {description}
        </CardDescription>
      </CardHeader>
      <CardContent>
        {submitStatus === 'success' ? (
          <div className="text-center py-8">
            <CheckCircle className="w-12 h-12 text-green-500 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-900 mb-2">
              Thank you for your message!
            </h3>
            <p className="text-gray-600">
              We'll get back to you within 24 hours to discuss your social media strategy.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
                  Full Name *
                </label>
                <Input
                  id="name"
                  name="name"
                  type="text"
                  required
                  value={formData?.name || ''}
                  onChange={handleInputChange}
                  placeholder="Your full name"
                  className="w-full"
                />
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
                  Email Address *
                </label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  required
                  value={formData?.email || ''}
                  onChange={handleInputChange}
                  placeholder="your@email.com"
                  className="w-full"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label htmlFor="business" className="block text-sm font-medium text-gray-700 mb-1">
                  Business Name
                </label>
                <Input
                  id="business"
                  name="business"
                  type="text"
                  value={formData?.business || ''}
                  onChange={handleInputChange}
                  placeholder="Your business name"
                  className="w-full"
                />
              </div>
              <div>
                <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-1">
                  Phone Number
                </label>
                <Input
                  id="phone"
                  name="phone"
                  type="tel"
                  value={formData?.phone || ''}
                  onChange={handleInputChange}
                  placeholder="(905) 555-0123"
                  className="w-full"
                />
              </div>
            </div>

            <div>
              <label htmlFor="goals" className="block text-sm font-medium text-gray-700 mb-1">
                Primary Goals
              </label>
              <Input
                id="goals"
                name="goals"
                type="text"
                value={formData?.goals || ''}
                onChange={handleInputChange}
                placeholder="Increase brand awareness, generate leads, etc."
                className="w-full"
              />
            </div>

            <div>
              <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1">
                Message
              </label>
              <Textarea
                id="message"
                name="message"
                value={formData?.message || ''}
                onChange={handleInputChange}
                placeholder="Tell us more about your business and social media challenges..."
                rows={4}
                className="w-full"
              />
            </div>

            {submitStatus === 'error' && (
              <div className="flex items-center space-x-2 text-red-600 bg-red-50 p-3 rounded-md">
                <AlertCircle className="w-5 h-5" />
                <span className="text-sm">
                  There was an error submitting your form. Please try again.
                </span>
              </div>
            )}

            <Button 
              type="submit" 
              disabled={isSubmitting}
              className="w-full bg-blue-600 hover:bg-blue-700"
            >
              {isSubmitting ? (
                <>
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                  Sending...
                </>
              ) : (
                <>
                  <Send className="w-4 h-4 mr-2" />
                  Send Message
                </>
              )}
            </Button>

            <p className="text-xs text-gray-500 text-center">
              By submitting this form, you agree to our privacy policy. We'll only use your information to contact you about your inquiry.
            </p>
          </form>
        )}
      </CardContent>
    </Card>
  );
}
