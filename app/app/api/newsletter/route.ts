
import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/db';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, email, business, source = 'newsletter', formType = 'newsletter' } = body;

    // Basic validation
    if (!email?.trim()) {
      return NextResponse.json(
        { error: 'Email is required' },
        { status: 400 }
      );
    }

    // Check if email already exists
    const existingSubscription = await prisma.newsletterSubscription.findUnique({
      where: { email: email?.trim()?.toLowerCase() }
    });

    if (existingSubscription) {
      return NextResponse.json(
        { 
          success: true, 
          message: 'You\'re already subscribed! Check your email for the guide.',
          existing: true
        },
        { status: 200 }
      );
    }

    // Save subscription
    const subscription = await prisma.newsletterSubscription.create({
      data: {
        email: email?.trim()?.toLowerCase(),
        name: name?.trim() || null,
        source,
        status: 'active'
      },
    });

    // Also save to contacts if it's a lead magnet
    if (formType === 'leadmagnet') {
      await prisma.contactSubmission.create({
        data: {
          name: name?.trim() || 'Lead Magnet Subscriber',
          email: email?.trim()?.toLowerCase(),
          business: business?.trim() || null,
          formType: 'leadmagnet',
          source,
          status: 'new',
          message: 'Downloaded lead magnet: 7 Post Ideas That Convert'
        },
      });
    }

    // Here you could add email delivery logic for the lead magnet
    // await sendLeadMagnetEmail(subscription.email);

    return NextResponse.json(
      { 
        success: true, 
        message: 'Success! Check your email for the free guide.',
        id: subscription.id
      },
      { status: 200 }
    );

  } catch (error) {
    console.error('Newsletter signup error:', error);
    return NextResponse.json(
      { error: 'Failed to subscribe. Please try again.' },
      { status: 500 }
    );
  }
}

export async function GET() {
  return NextResponse.json({ message: 'Newsletter API endpoint' });
}
