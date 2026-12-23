import { NextRequest, NextResponse } from 'next/server';
import { getSession } from '@/lib/auth';
import { checkRepoExists, ensureRepository, recreateRepository } from '@/lib/github';

export async function GET() {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: 'Not authenticated' }, { status: 401 });

  try {
    const repoName = `Commitify-${session.user.username}`;
    const repo = await checkRepoExists(session.user.username, repoName, session.token);

    return NextResponse.json({
      exists: !!repo,
      repo: repo
        ? {
            name: repo.name,
            fullName: repo.full_name,
            url: repo.html_url,
            defaultBranch: repo.default_branch,
          }
        : null,
    });
  } catch (error) {
    console.error('Failed to check repo:', error);
    return NextResponse.json({ error: 'Failed to check repository status' }, { status: 500 });
  }
}

export async function POST() {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: 'Not authenticated' }, { status: 401 });

  try {
    const repo = await ensureRepository(session.user.username, session.token);
    return NextResponse.json({
      success: true,
      repo: {
        name: repo.name,
        fullName: repo.full_name,
        url: repo.html_url,
        defaultBranch: repo.default_branch,
      },
    });
  } catch (error) {
    console.error('Failed to create/ensure repo:', error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Failed to create repository' },
      { status: 500 }
    );
  }
}

export async function PUT(request: NextRequest) {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: 'Not authenticated' }, { status: 401 });

  try {
    const body = await request.json().catch(() => ({}));
    if (!body.confirm) return NextResponse.json({ error: 'Confirmation required' }, { status: 400 });

    const repo = await recreateRepository(session.user.username, session.token);
    return NextResponse.json({
      success: true,
      message: 'Repository recreated successfully',
      repo: {
        name: repo.name,
        fullName: repo.full_name,
        url: repo.html_url,
        defaultBranch: repo.default_branch,
      },
    });
  } catch (error) {
    console.error('Failed to recreate repo:', error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Failed to recreate repository' },
      { status: 500 }
    );
  }
}
