import { NextResponse } from 'next/server';
import { getVisitorStats, clearVisitorLogsFromStore } from '@/lib/visitorStore';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export async function GET() {
  try {
    const stats = await getVisitorStats();
    return NextResponse.json({
      success: true,
      stats,
    });
  } catch (error) {
    console.error('[API/ADMIN/VISITORS] GET Error:', error);
    return NextResponse.json(
      { success: false, message: 'Failed to retrieve visitor traffic stats' },
      { status: 500 }
    );
  }
}

export async function DELETE() {
  try {
    await clearVisitorLogsFromStore();
    return NextResponse.json({
      success: true,
      message: 'Visitor traffic logs cleared successfully',
    });
  } catch (error) {
    console.error('[API/ADMIN/VISITORS] DELETE Error:', error);
    return NextResponse.json(
      { success: false, message: 'Failed to clear visitor logs' },
      { status: 500 }
    );
  }
}
