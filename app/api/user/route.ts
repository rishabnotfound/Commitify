import { NextResponse } from 'next/server';
import { getSession } from '@/lib/auth';
import type { SafeUser } from '@/models/user';

export async function GET() {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: 'Not authenticated' }, { status: 401 });

  const { user } = session;
  const safe: SafeUser = {
    githubId: user.githubId,
    username: user.username,
    avatarUrl: user.avatarUrl,
    githubJoinDate: user.githubJoinDate,
    platformJoinDate: user.platformJoinDate,
    email: user.email,
    repoName: `Commitify-${user.username}`,
    lastCommitDate: null,
    termsAccepted: false, // client reads localStorage; kept for type compatibility
  };

  return NextResponse.json({ user: safe });
}
