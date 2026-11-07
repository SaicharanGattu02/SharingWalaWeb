import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, email, subject, message } = body;

    // Server-side validation
    if (!name || typeof name !== 'string' || name.trim().length < 2) {
      return NextResponse.json(
        { error: 'Please provide a valid full name (minimum 2 characters).' },
        { status: 400 }
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email || !emailRegex.test(email)) {
      return NextResponse.json(
        { error: 'Please provide a valid email address.' },
        { status: 400 }
      );
    }

    if (!subject || typeof subject !== 'string' || subject.trim().length < 3) {
      return NextResponse.json(
        { error: 'Please provide a descriptive subject line.' },
        { status: 400 }
      );
    }

    if (!message || typeof message !== 'string' || message.trim().length < 10) {
      return NextResponse.json(
        { error: 'Please enter your message (minimum 10 characters).' },
        { status: 400 }
      );
    }

    // In production, forward to SMTP, SendGrid, or the existing backend support API
    // e.g. await fetch('https://api.sharingwala.com/api/v1/support/contact', { ... })
    console.log('[Contact API] Received verified inquiry:', {
      name,
      email,
      subject,
      receivedAt: new Date().toISOString(),
    });

    return NextResponse.json({
      success: true,
      message:
        'Thank you! Your message has been received by the SharingWala Support Team. We will reply within 24 hours.',
    });
  } catch (err: any) {
    return NextResponse.json(
      { error: 'Internal server error while processing message.' },
      { status: 500 }
    );
  }
}

