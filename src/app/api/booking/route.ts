import { NextResponse } from 'next/server';
import { addInquiryToStore } from '@/lib/inquiryStore';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, email, company, selectedSlot, topic, notes } = body;

    // Server-side validation
    if (!name || !name.trim()) {
      return NextResponse.json(
        { success: false, message: 'Please enter your full name.' },
        { status: 400 }
      );
    }

    if (!email || !email.trim()) {
      return NextResponse.json(
        { success: false, message: 'Please enter a valid work email address.' },
        { status: 400 }
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.trim())) {
      return NextResponse.json(
        { success: false, message: 'Please enter a valid email format.' },
        { status: 400 }
      );
    }

    const slotText = selectedSlot || 'Flexible Time';
    const topicText = topic || 'General Architecture Scoping';
    const companyText = company ? company.trim() : 'N/A';
    const notesText = notes ? notes.trim() : 'No additional notes provided.';

    // Construct formatted message detailing the requested call slot
    const fullMessage = `[15-MIN SCOPING CALL REQUEST]
Requested Time Slot: ${slotText}
Primary Topic: ${topicText}
Company: ${companyText}

Additional Notes:
${notesText}`;

    // Store in InquiryStore (MongoDB + inquiries.json)
    const savedBooking = await addInquiryToStore({
      name: String(name).trim(),
      email: String(email).trim().toLowerCase(),
      company: companyText,
      phone: '',
      projectType: `15-Min Call: ${topicText}`,
      budget: 'Consultation',
      message: fullMessage,
    });

    return NextResponse.json({
      success: true,
      message: `Your 15-minute scoping call for ${slotText} has been booked! Our technical team will reach out via email.`,
      bookingId: savedBooking.id,
    });
  } catch (error) {
    console.error('[API/BOOKING] Error processing call booking:', error);
    return NextResponse.json(
      { success: false, message: 'Server error processing your booking request. Please try again.' },
      { status: 500 }
    );
  }
}
