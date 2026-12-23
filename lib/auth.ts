import { cookies } from 'next/headers';
import { decrypt, encrypt } from './encryption';

const TOKEN_COOKIE = 'gh_token';
const USER_COOKIE = 'gh_user';
const MAX_AGE = 60 * 60 * 24 * 30; // 30 days

export interface SessionUser {
  githubId: string;
  username: string;
  avatarUrl: string;
  email: string | null;
  githubJoinDate: string;
  platformJoinDate: string;
}

export interface Session {
  user: SessionUser;
  token: string;
}

export async function getSession(): Promise<Session | null> {
  const cookieStore = await cookies();
  const encToken = cookieStore.get(TOKEN_COOKIE)?.value;
  const userRaw = cookieStore.get(USER_COOKIE)?.value;
  if (!encToken || !userRaw) return null;

  try {
    const user = JSON.parse(userRaw) as SessionUser;
    const token = decrypt(encToken);
    return { user, token };
  } catch {
    return null;
  }
}

export async function createSession(token: string, user: SessionUser): Promise<void> {
  const cookieStore = await cookies();
  const secure = process.env.NODE_ENV === 'production';

  cookieStore.set(TOKEN_COOKIE, encrypt(token), {
    httpOnly: true,
    secure,
    sameSite: 'lax',
    path: '/',
    maxAge: MAX_AGE,
  });

  cookieStore.set(USER_COOKIE, JSON.stringify(user), {
    httpOnly: false,
    secure,
    sameSite: 'lax',
    path: '/',
    maxAge: MAX_AGE,
  });
}

export async function destroySession(): Promise<void> {
  const cookieStore = await cookies();
  cookieStore.delete(TOKEN_COOKIE);
  cookieStore.delete(USER_COOKIE);
}
