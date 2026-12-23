'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';

interface NavUser {
  username: string;
  avatarUrl: string;
}

function readUserCookie(): NavUser | null {
  if (typeof document === 'undefined') return null;
  const match = document.cookie.match(/(?:^|;\s*)gh_user=([^;]+)/);
  if (!match) return null;
  try {
    const parsed = JSON.parse(decodeURIComponent(match[1]));
    return { username: parsed.username, avatarUrl: parsed.avatarUrl };
  } catch {
    return null;
  }
}

export default function AuthenticatedLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const [user, setUser] = useState<NavUser | null>(null);
  const [checked, setChecked] = useState(false);

  useEffect(() => {
    const u = readUserCookie();
    if (!u) {
      router.replace('/');
      return;
    }
    setUser(u);
    setChecked(true);
  }, [router]);

  if (!checked || !user) return null;

  return (
    <div className="min-h-screen flex flex-col relative">
      <Navbar user={user} />
      <main className="flex-1 pt-16 sm:pt-20 pb-8 px-3 sm:px-6 max-w-5xl mx-auto w-full relative z-10">
        {children}
      </main>
      <Footer />
    </div>
  );
}
