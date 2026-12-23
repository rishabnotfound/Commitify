import { NextRequest, NextResponse } from 'next/server';
import { getSession } from '@/lib/auth';
import { ensureRepository, generateCommitsForDate } from '@/lib/github';

interface CommitRequest {
  date: string;
  count: number;
}

interface CommitsPayload {
  commits: CommitRequest[];
  customMessage?: string | null;
}

export async function POST(request: NextRequest) {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: 'Not authenticated' }, { status: 401 });

  try {
    const body: CommitsPayload = await request.json();
    const { commits, customMessage } = body;

    if (!commits || !Array.isArray(commits) || commits.length === 0) {
      return NextResponse.json({ error: 'Invalid commits data' }, { status: 400 });
    }

    const repo = await ensureRepository(session.user.username, session.token);

    const results: { date: string; success: boolean; error?: string }[] = [];
    for (const commit of commits) {
      try {
        await generateCommitsForDate(
          session.user.username,
          repo.name,
          commit.date,
          commit.count,
          session.token,
          customMessage
        );
        results.push({ date: commit.date, success: true });
      } catch (error) {
        results.push({
          date: commit.date,
          success: false,
          error: error instanceof Error ? error.message : 'Unknown error',
        });
      }
    }

    const successCount = results.filter((r) => r.success).length;
    const failCount = results.filter((r) => !r.success).length;

    return NextResponse.json({
      success: true,
      message: `Generated commits for ${successCount} dates. ${failCount > 0 ? `Failed for ${failCount} dates.` : ''}`,
      results,
      repoUrl: repo.html_url,
    });
  } catch (error) {
    console.error('Failed to generate commits:', error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Failed to generate commits' },
      { status: 500 }
    );
  }
}
