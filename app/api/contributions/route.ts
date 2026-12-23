import { NextRequest, NextResponse } from 'next/server';
import { getSession } from '@/lib/auth';
import { getContributionData } from '@/lib/github';

export async function GET(request: NextRequest) {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: 'Not authenticated' }, { status: 401 });

  try {
    const yearParam = request.nextUrl.searchParams.get('year');
    const year = yearParam ? parseInt(yearParam, 10) : undefined;

    const contributions = await getContributionData(session.user.username, session.token, year);
    return NextResponse.json({ contributions, year: year || new Date().getFullYear() });
  } catch (error) {
    console.error('Failed to fetch contributions:', error);
    return NextResponse.json({ error: 'Failed to fetch contributions' }, { status: 500 });
  }
}
