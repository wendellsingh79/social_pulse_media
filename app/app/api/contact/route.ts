
import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/db';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, email, business, phone, goals, message, formType = 'contact', source } = body;

    // Basic validation
    if (!name?.trim() || !email?.trim()) {
      return NextResponse.json(
        { error: 'Name and email are required' },
        { status: 400 }
      );
    }

    // Save to database
    const submission = await prisma.contactSubmission.create({
      data: {
        name: name?.trim(),
        email: email?.trim(),
        business: business?.trim() || null,
        phone: phone?.trim() || null,
        goals: goals?.trim() || null,
        message: message?.trim() || null,
        formType,
        source: source || null,
        status: 'new'
      },
    });

    // Here you could add email notification logic
    // await sendNotificationEmail(submission);

    return NextResponse.json(
      { 
        success: true, 
        message: 'Thank you for your message! We\'ll be in touch soon.',
        id: submission.id
      },
      { status: 200 }
    );

  } catch (error) {
    console.error('Contact form error:', error);
    return NextResponse.json(
      { error: 'Failed to submit form. Please try again.' },
      { status: 500 }
    );
  }
}

export async function GET() {
  return NextResponse.json({ message: 'Contact API endpoint' });
}
