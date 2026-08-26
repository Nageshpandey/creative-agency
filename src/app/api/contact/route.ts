import { NextResponse } from 'next/server';
import { addInquiryToStore } from '@/lib/inquiryStore';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, email, company, phone, projectType, budget, message } = body;

    // Format projectType if array or string
    let formattedProjectType = '';
    if (Array.isArray(projectType)) {
      formattedProjectType = projectType.filter(Boolean).join(', ');
    } else if (typeof projectType === 'string') {
      formattedProjectType = projectType.trim();
    }

    // Server-side validation
    if (!name || !email || !formattedProjectType || !message) {
      return NextResponse.json(
        { success: false, message: 'Please fill out all required fields.' },
        { status: 400 }
      );
    }

    // Basic email format check
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { success: false, message: 'Please provide a valid email address.' },
        { status: 400 }
      );
    }

    // Input sanitization
    const sanitizedData = {
      name: String(name).trim(),
      email: String(email).trim().toLowerCase(),
      company: company ? String(company).trim() : '',
      phone: phone ? String(phone).trim() : '',
      projectType: formattedProjectType,
      budget: budget ? String(budget).trim() : 'To be discussed',
      message: String(message).trim(),
    };

    // Save to store (MongoDB + Local JSON fallback)
    const savedItem = await addInquiryToStore(sanitizedData);

    return NextResponse.json({
      success: true,
      message: 'Your project inquiry has been submitted successfully. Code Minerals team will get back to you shortly.',
      inquiryId: savedItem.id,
    });
  } catch (error) {
    console.error('[API/CONTACT] Submission Error:', error);
    return NextResponse.json(
      { success: false, message: 'Server error processing your inquiry. Please try again.' },
      { status: 500 }
    );
  }
}

