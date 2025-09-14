
import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/db';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { eventType, eventData, page, userAgent } = body;

    // Basic validation
    if (!eventType) {
      return NextResponse.json(
        { error: 'Event type is required' },
        { status: 400 }
      );
    }

    // Get client IP (considering proxy headers)
    const forwarded = request.headers.get('x-forwarded-for');
    const ip = forwarded ? forwarded.split(',')[0] : request.headers.get('x-real-ip') || 'unknown';

    // Save analytics event
    const analyticsEvent = await prisma.analytics.create({
      data: {
        eventType,
        eventData: eventData || null,
        page: page || null,
        userAgent: userAgent || null,
        ip: ip?.substring(0, 45) || null // Truncate IP if too long
      },
    });

    return NextResponse.json(
      { 
        success: true,
        id: analyticsEvent.id
      },
      { status: 200 }
    );

  } catch (error) {
    console.error('Analytics tracking error:', error);
    return NextResponse.json(
      { error: 'Failed to track event' },
      { status: 500 }
    );
  }
}

export async function GET() {
  // Could return analytics dashboard data for admin
  return NextResponse.json({ message: 'Analytics API endpoint' });
}
