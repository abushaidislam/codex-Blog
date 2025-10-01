'use client';

import { Bell, LogOut, Menu, Pencil, Search } from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';

import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { gqlRequest } from '@/lib/api';

type NavbarUser = { username: string; name: string; role: string };

function canWrite(role: string) {
  return role === 'AUTHOR' || role === 'ADMIN';
}

export function Navbar() {
  const router = useRouter();
  const [user, setUser] = useState<NavbarUser | null>(() => {
    if (typeof window === 'undefined') return null;
    try {
      const token = localStorage.getItem('token');
      const raw = localStorage.getItem('user');
      if (token && raw) {
        const parsed = JSON.parse(raw);
        if (parsed?.username && parsed?.name && parsed?.role) {
          return parsed as NavbarUser;
        }
      }
    } catch {
      // ignore JSON parse/storage errors
    }
    return null;
  });

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      setUser(null);
      return;
    }

    (async () => {
      const { data, errors } = await gqlRequest<{
        me: { id: string; username: string; name: string; role: string };
      }>(`query NavbarMe { me { id username name role } }`, undefined, { auth: true });

      if (errors || !data?.me) {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        setUser(null);
      } else {
        localStorage.setItem('user', JSON.stringify(data.me));
        setUser({ username: data.me.username, name: data.me.name, role: data.me.role });
      }
    })();
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
    router.push('/');
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          <div className="flex items-center gap-6">
            <Link href="/" className="flex items-center space-x-2">
              <span className="text-2xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                readoft.blog
              </span>
            </Link>
          </div>

          <div className="hidden md:flex flex-1 max-w-md mx-8">
            <div className="relative w-full">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search posts, authors..."
                className="w-full h-10 pl-10 pr-4 rounded-lg border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-ring"
              />
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Button variant="ghost" size="icon" className="md:hidden">
              <Search className="h-5 w-5" />
            </Button>

            {user ? (
              <>
                {canWrite(user.role) && (
                  <Link href="/write">
                    <Button variant="ghost" size="md" className="hidden md:flex gap-2">
                      <Pencil className="h-4 w-4" />
                      Write
                    </Button>
                  </Link>
                )}

                <Button variant="ghost" size="icon">
                  <Bell className="h-5 w-5" />
                </Button>

                <div className="hidden md:flex items-center gap-2">
                  <Link href={`/@${user.username}`}>
                    <Avatar className="h-8 w-8 cursor-pointer">
                      <AvatarImage src="" />
                      <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
                    </Avatar>
                  </Link>
                  <Button variant="ghost" size="icon" onClick={handleLogout} title="Logout">
                    <LogOut className="h-5 w-5" />
                  </Button>
                </div>
              </>
            ) : (
              <div className="hidden md:flex items-center gap-2">
                <Button variant="outline" size="md" onClick={() => router.push('/login')}>
                  Login
                </Button>
                <Button variant="primary" size="md" onClick={() => router.push('/signup')}>
                  Sign Up
                </Button>
              </div>
            )}

            <Button variant="ghost" size="icon" className="md:hidden">
              <Menu className="h-5 w-5" />
            </Button>
          </div>
        </div>
      </div>

      <nav className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-background border-t border-border">
        <div className="flex items-center justify-around h-16">
          <Button variant="ghost" size="icon">
            <Search className="h-5 w-5" />
          </Button>
          {user ? (
            <>
              <Button variant="ghost" size="icon">
                <Bell className="h-5 w-5" />
              </Button>
              {canWrite(user.role) && (
                <Link href="/write">
                  <Button variant="primary" size="icon" className="rounded-full">
                    <Pencil className="h-5 w-5" />
                  </Button>
                </Link>
              )}
              <Link href={`/@${user.username}`}>
                <Avatar className="h-8 w-8">
                  <AvatarImage src="" />
                  <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
                </Avatar>
              </Link>
            </>
          ) : (
            <>
              <Button variant="outline" size="sm" onClick={() => router.push('/login')}>
                Login
              </Button>
              <Button variant="primary" size="sm" onClick={() => router.push('/signup')}>
                Sign Up
              </Button>
            </>
          )}
        </div>
      </nav>
    </header>
  );
}
