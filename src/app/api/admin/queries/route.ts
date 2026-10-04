import { NextResponse } from 'next/server';
import {
  getInquiriesFromStore,
  updateInquiryStatusInStore,
  deleteInquiryFromStore,
  InquiryItem,
} from '@/lib/inquiryStore';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const search = searchParams.get('search') || undefined;
    const projectType = searchParams.get('projectType') || undefined;
    const status = searchParams.get('status') || undefined;

    const allInquiries = await getInquiriesFromStore();

    // Filter inquiries if filters provided
    let inquiries = allInquiries;
    if (search) {
      const s = search.toLowerCase();
      inquiries = inquiries.filter(
        (item) =>
          item.name.toLowerCase().includes(s) ||
          item.email.toLowerCase().includes(s) ||
          (item.company && item.company.toLowerCase().includes(s)) ||
          item.message.toLowerCase().includes(s)
      );
    }
    if (projectType && projectType !== 'All') {
      inquiries = inquiries.filter((item) => item.projectType === projectType);
    }
    if (status && status !== 'All') {
      inquiries = inquiries.filter((item) => item.status === status);
    }

    // Calculate summary statistics from allInquiries in memory
    const stats = {
      total: allInquiries.length,
      newCount: allInquiries.filter((i) => i.status === 'New').length,
      inProgressCount: allInquiries.filter((i) => i.status === 'In Progress').length,
      contactedCount: allInquiries.filter((i) => i.status === 'Contacted').length,
      closedCount: allInquiries.filter((i) => i.status === 'Closed').length,
    };

    return NextResponse.json({
      success: true,
      queries: inquiries,
      stats,
    });
  } catch (error) {
    console.error('[API/ADMIN/QUERIES] GET Error:', error);
    return NextResponse.json(
      { success: false, message: 'Failed to fetch inquiries' },
      { status: 500 }
    );
  }
}

export async function PATCH(request: Request) {
  try {
    const body = await request.json();
    const { id, status, notes } = body;

    if (!id) {
      return NextResponse.json({ success: false, message: 'Inquiry ID is required' }, { status: 400 });
    }

    const updated = await updateInquiryStatusInStore(id, {
      status: status as InquiryItem['status'],
      notes,
    });

    if (updated) {
      return NextResponse.json({ success: true, message: 'Inquiry updated successfully' });
    } else {
      return NextResponse.json({ success: false, message: 'Inquiry not found' }, { status: 404 });
    }
  } catch (error) {
    console.error('[API/ADMIN/QUERIES] PATCH Error:', error);
    return NextResponse.json(
      { success: false, message: 'Failed to update inquiry' },
      { status: 500 }
    );
  }
}

export async function DELETE(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');

    if (!id) {
      return NextResponse.json({ success: false, message: 'Inquiry ID is required' }, { status: 400 });
    }

    const deleted = await deleteInquiryFromStore(id);

    if (deleted) {
      return NextResponse.json({ success: true, message: 'Inquiry deleted successfully' });
    } else {
      return NextResponse.json({ success: false, message: 'Inquiry not found' }, { status: 404 });
    }
  } catch (error) {
    console.error('[API/ADMIN/QUERIES] DELETE Error:', error);
    return NextResponse.json(
      { success: false, message: 'Failed to delete inquiry' },
      { status: 500 }
    );
  }
}
