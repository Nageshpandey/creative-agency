import { NextResponse } from 'next/server';
import { addInquiryToStore } from '@/lib/inquiryStore';
import { recordVisitorLog, resolveIpGeolocation } from '@/lib/visitorStore';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, email, company, phone, websiteUrl, projectType, budget, timeline, message } = body;

    // Extract client IP address from x-forwarded-for, cf-connecting-ip, or x-real-ip
    const forwardedFor = request.headers.get('x-forwarded-for');
    const cfIp = request.headers.get('cf-connecting-ip');
    const realIp = request.headers.get('x-real-ip');
    let clientIp = (forwardedFor ? forwardedFor.split(',')[0].trim() : '') || cfIp || realIp || '127.0.0.1';
    if (clientIp === '::1' || clientIp === '::ffff:127.0.0.1') {
      clientIp = '127.0.0.1';
    }

    const userAgent = request.headers.get('user-agent') || '';
    const referrer = request.headers.get('referer') || 'Contact Us Form';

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

    // Resolve IP geolocation for inquiry metadata
    let locationStr = 'Unknown';
    try {
      const geo = await resolveIpGeolocation(clientIp, request.headers);
      const parts = [geo.city, geo.region, geo.country].filter((p) => p && p !== 'Unknown');
      locationStr = parts.length > 0 ? parts.join(', ') : geo.country || 'Unknown';
    } catch {
      locationStr = 'Unknown';
    }

    // Input sanitization with IP & Location
    const sanitizedData = {
      name: String(name).trim(),
      email: String(email).trim().toLowerCase(),
      company: company ? String(company).trim() : '',
      phone: phone ? String(phone).trim() : '',
      websiteUrl: websiteUrl ? String(websiteUrl).trim() : '',
      projectType: formattedProjectType,
      budget: budget ? String(budget).trim() : 'To be discussed',
      timeline: timeline ? String(timeline).trim() : 'Immediate',
      message: String(message).trim(),
      ip: clientIp,
      location: locationStr,
    };

    // 1. Save inquiry to store (MongoDB + Local JSON fallback)
    const savedItem = await addInquiryToStore(sanitizedData);

    // 2. Guaranteed server-side visitor log recording (even if client ad-blocker blocked /api/track)
    try {
      await recordVisitorLog({
        ip: clientIp,
        path: '/contact',
        referrer,
        userAgent,
        headers: request.headers,
      });
    } catch (err) {
      console.warn('[API/CONTACT] Server visitor log error:', err);
    }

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

