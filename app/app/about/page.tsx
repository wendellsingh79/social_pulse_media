
import { CheckCircle, Award, Users, TrendingUp, MapPin } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import Image from 'next/image';
import content from '@/data/content.json';
import { generateSEO } from '@/lib/seo';

export const metadata = generateSEO({
  title: 'About Social Pulse Media - Ajax Social Media Agency',
  description: 'Learn about Social Pulse Media Inc., Ajax\'s premier social media marketing agency. Our mission, values, and commitment to helping GTA businesses grow online.',
  keywords: [
    'social media agency Ajax',
    'about Social Pulse Media',
    'Ajax marketing team',
    'social media experts GTA',
    'Durham region marketing'
  ]
});

export default function AboutPage() {
  const { aboutUs, siteConfig } = content;

  const teamMembers = [
    {
      name: 'Sarah Johnson',
      role: 'Founder & CEO',
      image: 'https://cdn.abacus.ai/images/09c81ee7-8357-4184-b4d9-bb147b1b77e8.png',
      bio: 'Former marketing director with 8+ years experience helping small businesses grow through social media.'
    },
    {
      name: 'Mike Chen', 
      role: 'Creative Director',
      image: 'https://cdn.abacus.ai/images/e76c3d3d-df6c-4e0c-b2ab-dbe5873b8239.png',
      bio: 'Visual storyteller with expertise in creating engaging content that converts viewers into customers.'
    },
    {
      name: 'Lisa Thompson',
      role: 'Strategy Manager',
      image: 'https://cdn.abacus.ai/images/dcdaaa2e-d20d-4816-bb0d-254e127f88ba.png',
      bio: 'Data-driven strategist focused on ROI and measurable business outcomes for our clients.'
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-blue-50 to-white relative overflow-hidden">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
                Your Local Social Media Growth Partners
              </h1>
              <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                Based in Ajax, we're passionate about helping small businesses across the GTA and Durham region build authentic connections with their audience through strategic social media marketing.
              </p>
              <div className="flex items-center space-x-4 mb-6">
                <MapPin className="w-5 h-5 text-blue-600" />
                <span className="text-gray-700">Proudly serving {siteConfig.serviceAreas.join(' • ')}</span>
              </div>
              <Button asChild size="lg" className="bg-blue-600 hover:bg-blue-700">
                <Link href="/contact">Get to Know Our Team</Link>
              </Button>
            </div>
            <div className="relative">
              <div className="aspect-[4/3] rounded-lg overflow-hidden bg-gray-100">
                <Image
                  src="https://cdn.abacus.ai/images/0fbfd3e9-bc8a-4749-a764-568ca1e34bc6.png"
                  alt="Modern office workspace showing Social Pulse Media team environment"
                  fill
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Values */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Our Mission & Values
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              {aboutUs.mission}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {aboutUs.values?.map((value, index) => (
              <Card key={index} className="text-center hover:shadow-lg transition-shadow duration-300">
                <CardHeader>
                  <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    {index === 0 && <TrendingUp className="w-8 h-8 text-blue-600" />}
                    {index === 1 && <MapPin className="w-8 h-8 text-blue-600" />}
                    {index === 2 && <Users className="w-8 h-8 text-blue-600" />}
                  </div>
                  <CardTitle className="text-xl">{value.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-gray-600 leading-relaxed">
                    {value.description}
                  </CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Our Track Record
            </h2>
            <p className="text-lg text-gray-600">
              Numbers that reflect our commitment to client success
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {aboutUs.stats?.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-4xl md:text-5xl font-bold text-blue-600 mb-2">
                  {stat.number}
                </div>
                <p className="text-gray-600 font-medium">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Meet Our Team
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Experienced professionals passionate about helping businesses succeed in the digital landscape.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {teamMembers?.map((member, index) => (
              <Card key={index} className="text-center hover:shadow-lg transition-shadow duration-300">
                <CardHeader>
                  <div className="relative w-32 h-32 mx-auto mb-4">
                    <div className="w-full h-full rounded-full overflow-hidden bg-gray-200">
                      <Image
                        src={member.image}
                        alt={`${member.name} - ${member.role}`}
                        fill
                        className="object-cover"
                      />
                    </div>
                  </div>
                  <CardTitle className="text-xl">{member.name}</CardTitle>
                  <CardDescription className="text-blue-600 font-medium">
                    {member.role}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600 text-sm leading-relaxed">{member.bio}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Why Choose Social Pulse Media?
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              What sets us apart from other social media agencies
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: MapPin,
                title: 'Local Market Expertise',
                description: 'Deep understanding of the Ajax, Durham, and GTA markets, including local trends and customer preferences.'
              },
              {
                icon: Award,
                title: 'Proven Results',
                description: 'Track record of delivering measurable results with average 45% follower growth and 300-750% ROI improvements.'
              },
              {
                icon: Users,
                title: 'Personalized Service',
                description: 'Dedicated account managers who understand your business goals and work as an extension of your team.'
              },
              {
                icon: TrendingUp,
                title: 'Data-Driven Approach',
                description: 'Every strategy is backed by analytics and continuous optimization based on performance metrics.'
              },
              {
                icon: CheckCircle,
                title: 'Transparent Reporting',
                description: 'Monthly performance reports with clear metrics and actionable insights for continuous improvement.'
              },
              {
                icon: Users,
                title: 'Full-Service Support',
                description: 'From strategy to execution to optimization - we handle every aspect of your social media presence.'
              }
            ].map((feature, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <feature.icon className="w-8 h-8 text-blue-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">{feature.title}</h3>
                <p className="text-gray-600 leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-blue-600 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Ready to Work Together?
          </h2>
          <p className="text-xl text-blue-100 mb-8">
            Let's discuss how we can help grow your business through strategic social media marketing.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg" variant="secondary">
              <Link href="/contact">
                Start a Conversation
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="border-white text-white hover:bg-white hover:text-blue-600">
              <Link href="/case-studies">
                See Our Work
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
