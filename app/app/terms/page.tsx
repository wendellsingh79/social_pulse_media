

import { FileText, Mail, Phone, MapPin } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import content from '@/data/content.json';
import { generateSEO } from '@/lib/seo';

export const metadata = generateSEO({
  title: 'Terms of Service - Social Pulse Media',
  description: 'Terms of service for Social Pulse Media Inc. Learn about our service terms, conditions, and policies.',
  keywords: ['terms of service', 'service agreement', 'Social Pulse Media terms']
});

export default function TermsPage() {
  const { siteConfig } = content;

  return (
    <div className="min-h-screen">
      {/* Header */}
      <section className="py-20 bg-gradient-to-br from-blue-50 to-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <FileText className="w-8 h-8 text-blue-600" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Terms of Service
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            These terms govern your use of Social Pulse Media services and website.
          </p>
          <p className="text-sm text-gray-500 mt-4">
            Last updated: January 1, 2024
          </p>
        </div>
      </section>

      {/* Terms Content */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-12">
            
            {/* Agreement */}
            <Card>
              <CardHeader>
                <CardTitle className="text-2xl">Agreement to Terms</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-gray-600 leading-relaxed">
                  By accessing and using the Social Pulse Media Inc. website and services, you accept and agree to be bound by the terms and provision of this agreement. If you do not agree to abide by the above, please do not use this service.
                </p>
                <p className="text-gray-600 leading-relaxed">
                  Social Pulse Media Inc. is a corporation incorporated under the laws of Ontario, Canada, with its principal place of business in {siteConfig.location}.
                </p>
              </CardContent>
            </Card>

            {/* Services */}
            <Card>
              <CardHeader>
                <CardTitle className="text-2xl">Services</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-gray-600 leading-relaxed">
                  Social Pulse Media provides social media marketing services including but not limited to:
                </p>
                <ul className="list-disc list-inside space-y-2 text-gray-600 ml-4">
                  <li>Social media management and content creation</li>
                  <li>Social media strategy development and consulting</li>
                  <li>Content creation and production services</li>
                  <li>Social media advertising management</li>
                  <li>Analytics and reporting services</li>
                </ul>
                <p className="text-gray-600 leading-relaxed">
                  Specific services will be outlined in individual service agreements or proposals provided to clients.
                </p>
              </CardContent>
            </Card>

            {/* Client Responsibilities */}
            <Card>
              <CardHeader>
                <CardTitle className="text-2xl">Client Responsibilities</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 mb-4">As a client, you agree to:</p>
                <ul className="list-disc list-inside space-y-2 text-gray-600 ml-4">
                  <li>Provide accurate and complete information required for service delivery</li>
                  <li>Grant necessary access to social media accounts and platforms</li>
                  <li>Respond to requests for feedback and approvals in a timely manner</li>
                  <li>Ensure all content and materials provided comply with applicable laws</li>
                  <li>Make payments according to agreed terms and schedules</li>
                  <li>Not hold Social Pulse Media responsible for results beyond our direct control</li>
                </ul>
              </CardContent>
            </Card>

            {/* Payment Terms */}
            <Card>
              <CardHeader>
                <CardTitle className="text-2xl">Payment Terms</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-gray-600 leading-relaxed">
                  Payment terms will be specified in individual service agreements. Generally:
                </p>
                <ul className="list-disc list-inside space-y-2 text-gray-600 ml-4">
                  <li>Services are billed monthly in advance unless otherwise agreed</li>
                  <li>Invoices are due within 30 days of receipt</li>
                  <li>Late payments may incur interest charges of 1.5% per month</li>
                  <li>Services may be suspended for non-payment after 30 days</li>
                  <li>All prices are in Canadian dollars unless otherwise specified</li>
                </ul>
              </CardContent>
            </Card>

            {/* Intellectual Property */}
            <Card>
              <CardHeader>
                <CardTitle className="text-2xl">Intellectual Property</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-gray-600 leading-relaxed">
                  Upon full payment for services, clients retain ownership of custom content created specifically for their brand, including:
                </p>
                <ul className="list-disc list-inside space-y-2 text-gray-600 ml-4">
                  <li>Custom graphics and visual content</li>
                  <li>Written content and captions</li>
                  <li>Photography and videography (when specifically commissioned)</li>
                </ul>
                <p className="text-gray-600 leading-relaxed">
                  Social Pulse Media retains ownership of methodologies, processes, templates, and general business practices. We reserve the right to use work completed for portfolio and marketing purposes.
                </p>
              </CardContent>
            </Card>

            {/* Confidentiality */}
            <Card>
              <CardHeader>
                <CardTitle className="text-2xl">Confidentiality</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 leading-relaxed">
                  We respect the confidential nature of our client relationships and agree to maintain confidentiality of all proprietary information shared with us. This includes business strategies, financial information, customer data, and other sensitive business information. Clients agree to keep confidential our methodologies, pricing structures, and business processes.
                </p>
              </CardContent>
            </Card>

            {/* Limitation of Liability */}
            <Card>
              <CardHeader>
                <CardTitle className="text-2xl">Limitation of Liability</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-gray-600 leading-relaxed">
                  Social Pulse Media's liability for any claim arising from services provided shall not exceed the amount paid by the client for such services in the preceding 12 months.
                </p>
                <p className="text-gray-600 leading-relaxed">
                  We are not liable for indirect, special, incidental, or consequential damages including but not limited to loss of profits, business interruption, or loss of data.
                </p>
                <p className="text-gray-600 leading-relaxed">
                  Social media platforms are third-party services beyond our control. We are not responsible for changes to platform policies, outages, or other platform-related issues that may affect campaign performance.
                </p>
              </CardContent>
            </Card>

            {/* Termination */}
            <Card>
              <CardHeader>
                <CardTitle className="text-2xl">Termination</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-gray-600 leading-relaxed">
                  Either party may terminate services with 30 days written notice. Upon termination:
                </p>
                <ul className="list-disc list-inside space-y-2 text-gray-600 ml-4">
                  <li>All outstanding invoices become immediately due</li>
                  <li>Access to client accounts will be transferred back to client</li>
                  <li>Work-in-progress will be delivered in its current state</li>
                  <li>Confidentiality obligations continue indefinitely</li>
                </ul>
                <p className="text-gray-600 leading-relaxed">
                  We reserve the right to terminate services immediately for non-payment, breach of contract, or unethical client behavior.
                </p>
              </CardContent>
            </Card>

            {/* Governing Law */}
            <Card>
              <CardHeader>
                <CardTitle className="text-2xl">Governing Law</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 leading-relaxed">
                  These terms are governed by the laws of the Province of Ontario and the federal laws of Canada. Any disputes arising from these terms or our services shall be resolved in the courts of Ontario, Canada.
                </p>
              </CardContent>
            </Card>

            {/* Changes to Terms */}
            <Card>
              <CardHeader>
                <CardTitle className="text-2xl">Changes to Terms</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 leading-relaxed">
                  We reserve the right to modify these terms at any time. Material changes will be communicated to existing clients via email. Continued use of our services after changes constitutes acceptance of the modified terms.
                </p>
              </CardContent>
            </Card>

            {/* Contact Information */}
            <Card>
              <CardHeader>
                <CardTitle className="text-2xl">Contact Information</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 mb-6">
                  For questions about these terms, please contact us:
                </p>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="flex items-center space-x-3">
                    <Mail className="w-5 h-5 text-blue-600" />
                    <div>
                      <p className="font-medium text-gray-900">Email</p>
                      <a href={`mailto:${siteConfig.email}`} className="text-blue-600 hover:text-blue-800">
                        {siteConfig.email}
                      </a>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Phone className="w-5 h-5 text-blue-600" />
                    <div>
                      <p className="font-medium text-gray-900">Phone</p>
                      <a href={`tel:${siteConfig.phone}`} className="text-blue-600 hover:text-blue-800">
                        {siteConfig.phone}
                      </a>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <MapPin className="w-5 h-5 text-blue-600" />
                    <div>
                      <p className="font-medium text-gray-900">Location</p>
                      <p className="text-gray-600 text-sm">
                        {siteConfig.location}
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* CTA */}
          <div className="mt-16 text-center">
            <p className="text-gray-600 mb-6">
              Questions about our terms of service?
            </p>
            <Button asChild>
              <Link href="/contact">
                Contact Us
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
