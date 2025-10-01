'use client';

import { Calendar, Lock, Mail, User } from 'lucide-react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { useMemo, useState } from 'react';

import { Button } from '@/components/ui/button';
import { gqlRequest } from '@/lib/api';

type SignupForm = {
  username: string;
  email: string;
  name: string;
  password: string;
  dob: string; // YYYY-MM-DD
};

export default function SignupPage() {
  const router = useRouter();
  const search = useSearchParams();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [formData, setFormData] = useState<SignupForm>({
    username: '',
    email: '',
    name: '',
    password: '',
    dob: '',
  });

  const [fieldErrors, setFieldErrors] = useState<Partial<Record<keyof SignupForm, string>>>({});

  const nextPath = useMemo(() => {
    const n = search?.get('next');
    if (!n) return '/';
    try {
      const d = decodeURIComponent(n);
      return d.startsWith('/') ? d : '/';
    } catch {
      return '/';
    }
  }, [search]);

  const validate = (data: SignupForm) => {
    const errs: Partial<Record<keyof SignupForm, string>> = {};
    const username = data.username.trim().toLowerCase();
    const email = data.email.trim();
    const name = data.name.trim();

    if (!/^[a-z0-9_]{3,20}$/.test(username)) {
      errs.username = 'Username must be 3-20 chars: a-z, 0-9, _';
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/i;
    if (!emailRegex.test(email)) {
      errs.email = 'Enter a valid email address';
    }

    if (name.length < 2) {
      errs.name = 'Name must be at least 2 characters';
    }

    if ((data.password || '').length < 8) {
      errs.password = 'Password must be at least 8 characters';
    }

    if (!data.dob) {
      errs.dob = 'Date of birth is required';
    } else {
      const dobDate = new Date(data.dob);
      if (isNaN(dobDate.getTime())) {
        errs.dob = 'Enter a valid date';
      } else {
        const today = new Date();
        let age = today.getFullYear() - dobDate.getFullYear();
        const m = today.getMonth() - dobDate.getMonth();
        if (m < 0 || (m === 0 && today.getDate() < dobDate.getDate())) age--;
        if (age < 13) errs.dob = 'You must be at least 13 years old';
      }
    }

    return errs;
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const errs = validate(formData);
      setFieldErrors(errs);
      if (Object.keys(errs).length) {
        setError('Please fix the highlighted fields');
        return;
      }

      const { data, errors } = await gqlRequest<{
        signup: { token: string; user: { id: string; username: string; name: string } };
      }>(
        `
          mutation Signup($input: SignupInput!) {
            signup(input: $input) {
              token
              user { id username name }
            }
          }
        `,
        { input: formData }
      );

      if (errors || !data) {
        const raw = errors?.[0]?.message || 'Signup failed';
        const friendly =
          raw === 'Username or email already exists'
            ? 'That username or email is already taken'
            : raw;
        setError(friendly);
        return;
      }

      // Save token + user and redirect
      localStorage.setItem('token', data.signup.token);
      localStorage.setItem('user', JSON.stringify(data.signup.user));
      router.push(nextPath);
    } catch (_err) {
      setError('Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center px-4">
      <div className="w-full max-w-md space-y-8">
        <div className="text-center">
          <Link href="/" className="inline-block">
            <h1 className="text-4xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              readoft.blog
            </h1>
          </Link>
          <p className="mt-2 text-muted-foreground">Create your account</p>
        </div>

        <div className="rounded-2xl border border-border bg-card p-8 shadow-lg">
          <form onSubmit={handleSubmit} className="space-y-6">
            {error && (
              <div className="p-3 rounded-lg bg-red-50 dark:bg-red-950 text-red-600 dark:text-red-400 text-sm">
                {error}
              </div>
            )}

            <div className="space-y-2">
              <label htmlFor="username" className="block text-sm font-medium">
                Username
              </label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <input
                  id="username"
                  type="text"
                  required
                  value={formData.username}
                  onChange={(e) => setFormData({ ...formData, username: e.target.value })}
                  className="w-full h-12 pl-11 pr-4 rounded-lg border border-border bg-background focus:outline-none focus:ring-2 focus:ring-ring"
                  placeholder="johndoe"
                />
              </div>
              {fieldErrors.username && (
                <p className="text-xs text-red-500">{fieldErrors.username}</p>
              )}
            </div>

            <div className="space-y-2">
              <label htmlFor="email" className="block text-sm font-medium">
                Email
              </label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <input
                  id="email"
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full h-12 pl-11 pr-4 rounded-lg border border-border bg-background focus:outline-none focus:ring-2 focus:ring-ring"
                  placeholder="john@example.com"
                />
              </div>
              {fieldErrors.email && <p className="text-xs text-red-500">{fieldErrors.email}</p>}
            </div>

            <div className="space-y-2">
              <label htmlFor="name" className="block text-sm font-medium">
                Full name
              </label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <input
                  id="name"
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full h-12 pl-11 pr-4 rounded-lg border border-border bg-background focus:outline-none focus:ring-2 focus:ring-ring"
                  placeholder="John Doe"
                />
              </div>
              {fieldErrors.name && <p className="text-xs text-red-500">{fieldErrors.name}</p>}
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
                  placeholder="Strong password"
                />
              </div>
              {fieldErrors.password && (
                <p className="text-xs text-red-500">{fieldErrors.password}</p>
              )}
            </div>

            <div className="space-y-2">
              <label htmlFor="dob" className="block text-sm font-medium">
                Date of birth
              </label>
              <div className="relative">
                <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <input
                  id="dob"
                  type="date"
                  required
                  value={formData.dob}
                  onChange={(e) => setFormData({ ...formData, dob: e.target.value })}
                  className="w-full h-12 pl-11 pr-4 rounded-lg border border-border bg-background focus:outline-none focus:ring-2 focus:ring-ring"
                />
              </div>
              {fieldErrors.dob && <p className="text-xs text-red-500">{fieldErrors.dob}</p>}
            </div>

            <Button type="submit" variant="primary" className="w-full" disabled={loading}>
              {loading ? 'Creating account…' : 'Create account'}
            </Button>
          </form>

          <div className="mt-6 text-center text-sm">
            <span className="text-muted-foreground">Already have an account? </span>
            <Link href="/login" className="text-primary hover:underline font-medium">
              Log in
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
