'use client';

import { Lock, Mail } from 'lucide-react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { useState } from 'react';

import { Button } from '@/components/ui/button';
import { gqlRequest } from '@/lib/api';

export default function LoginPage() {
  const router = useRouter();
  const search = useSearchParams();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [formData, setFormData] = useState({
    usernameOrEmail: '',
    password: '',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const { data, errors } = await gqlRequest<{
        login: { token: string; user: { id: string; username: string; name: string } };
      }>(
        `
          mutation Login($input: LoginInput!) {
            login(input: $input) {
              token
              user {
                id
                username
                name
              }
            }
          }
        `,
        { input: formData }
      );

      if (errors || !data) {
        const raw = errors?.[0]?.message || 'Login failed';
        const friendly = raw === 'Unexpected error.' ? 'Username or password is incorrect.' : raw;
        setError(friendly);
        return;
      }

      // Save token
      localStorage.setItem('token', data.login.token);
      localStorage.setItem('user', JSON.stringify(data.login.user));

      // Redirect
      const next = search?.get('next');
      if (next) {
        try {
          const d = decodeURIComponent(next);
          router.push(d.startsWith('/') ? d : '/');
        } catch {
          router.push('/');
        }
      } else {
        router.push('/');
      }
    } catch (err) {
      setError('Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center px-4">
      <div className="w-full max-w-md space-y-8">
        {/* Logo */}
        <div className="text-center">
          <Link href="/" className="inline-block">
            <h1 className="text-4xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              readoft.blog
            </h1>
          </Link>
          <p className="mt-2 text-muted-foreground">Welcome back! Please login to your account</p>
        </div>

        {/* Form */}
        <div className="rounded-2xl border border-border bg-card p-8 shadow-lg">
          <form onSubmit={handleSubmit} className="space-y-6">
            {error && (
              <div className="p-3 rounded-lg bg-red-50 dark:bg-red-950 text-red-600 dark:text-red-400 text-sm">
                {error}
              </div>
            )}

            <div className="space-y-2">
              <label htmlFor="usernameOrEmail" className="block text-sm font-medium">
                Username or Email
              </label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <input
                  id="usernameOrEmail"
                  type="text"
                  required
                  value={formData.usernameOrEmail}
                  onChange={(e) => setFormData({ ...formData, usernameOrEmail: e.target.value })}
                  className="w-full h-12 pl-11 pr-4 rounded-lg border border-border bg-background focus:outline-none focus:ring-2 focus:ring-ring"
                  placeholder="john or john@example.com"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label htmlFor="password" className="block text-sm font-medium">
                Password
              </label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <input
                  id="password"
                  type="password"
                  required
                  value={formData.password}
                  onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                  className="w-full h-12 pl-11 pr-4 rounded-lg border border-border bg-background focus:outline-none focus:ring-2 focus:ring-ring"
                  placeholder="••••••••"
                />
              </div>
            </div>

            <Button type="submit" variant="primary" className="w-full" disabled={loading}>
              {loading ? 'Logging in...' : 'Login'}
            </Button>
          </form>

          <div className="mt-6 text-center text-sm">
            <span className="text-muted-foreground">Don&apos;t have an account? </span>
            <Link href="/signup" className="text-primary hover:underline font-medium">
              Sign up
            </Link>
          </div>
        </div>

        {/* Test Credentials */}
        <div className="text-center text-sm text-muted-foreground bg-muted/50 rounded-lg p-4">
          <p className="font-medium mb-2">Test Accounts:</p>
          <p>
            Username: <strong>alice</strong> | Password: <strong>test123</strong>
          </p>
          <p>
            Username: <strong>bob</strong> | Password: <strong>test123</strong>
          </p>
        </div>
      </div>
    </div>
  );
}
