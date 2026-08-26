import { NextResponse } from 'next/server';
import { getInquiriesFromStore } from '@/lib/inquiryStore';

export async function GET() {
  try {
    const inquiries = await getInquiriesFromStore();

    // Group by project type
    const projectTypeCounts: Record<string, number> = {};
    inquiries.forEach((item) => {
      const pt = item.projectType || 'Unspecified';
      projectTypeCounts[pt] = (projectTypeCounts[pt] || 0) + 1;
    });

    const stats = {
      totalQueries: inquiries.length,
      newQueries: inquiries.filter((i) => i.status === 'New').length,
      inProgressQueries: inquiries.filter((i) => i.status === 'In Progress').length,
      contactedQueries: inquiries.filter((i) => i.status === 'Contacted').length,
      closedQueries: inquiries.filter((i) => i.status === 'Closed').length,
      byProjectType: projectTypeCounts,
      recentActivity: inquiries.slice(0, 5),
    };

    return NextResponse.json({ success: true, stats });
  } catch (error) {
    console.error('[API/ADMIN/STATS] Error:', error);
    return NextResponse.json(
      { success: false, message: 'Failed to fetch admin stats' },
      { status: 500 }
    );
  }
}
