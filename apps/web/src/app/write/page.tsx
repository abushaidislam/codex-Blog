'use client';

import { ArrowLeft, Loader2, Save } from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useMemo, useState } from 'react';

import { Navbar } from '@/components/navbar';
import { Button } from '@/components/ui/button';
import { gqlRequest } from '@/lib/api';

type MeForWriteResponse = {
  me: {
    id: string;
    username: string;
    role: string;
  };
};

type CreatePostResponse = {
  createPost: {
    id: string;
    slug: string;
    status: string;
    author: { username: string };
  };
};

type FormDataState = {
  title: string;
  summary: string;
  content: string;
  coverImage: string;
};

function canWrite(role: string) {
  return role === 'AUTHOR' || role === 'ADMIN';
}

export default function WritePage() {
  const router = useRouter();
  const [authState, setAuthState] = useState<'checking' | 'authorized' | 'forbidden'>('checking');
  const [formData, setFormData] = useState<FormDataState>({
    title: '',
    summary: '',
    content: '',
    coverImage: '',
  });
  const [fieldErrors, setFieldErrors] = useState<Partial<Record<keyof FormDataState, string>>>({});
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loadingAction, setLoadingAction] = useState<'draft' | 'publish' | null>(null);

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      router.replace('/login?next=/write');
      return;
    }

    (async () => {
      const { data, errors } = await gqlRequest<MeForWriteResponse>(
        `query MeForWrite {
          me {
            id
            username
            role
          }
        }`,
        undefined,
        { auth: true }
      );

      if (errors || !data?.me) {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        router.replace('/login?next=/write');
        return;
      }

      if (!canWrite(data.me.role)) {
        setAuthState('forbidden');
        return;
      }

      setAuthState('authorized');
    })();
  }, [router]);

  const validate = useMemo(
    () => (data: FormDataState) => {
      const errs: Partial<Record<keyof FormDataState, string>> = {};
      if (data.title.trim().length < 5) {
        errs.title = 'Title must be at least 5 characters';
      }
      if (data.summary.trim().length < 20) {
        errs.summary = 'Summary must be at least 20 characters';
      }
      if (data.content.trim().length < 50) {
        errs.content = 'Content must be at least 50 characters';
      }
      if (data.coverImage && !/^https?:\/\//i.test(data.coverImage.trim())) {
        errs.coverImage = 'Cover image must be a valid URL (or leave blank)';
      }
      return errs;
    },
    []
  );

  const handleSubmit = async (status: 'DRAFT' | 'PUBLISHED') => {
    if (authState !== 'authorized') return;

    setError('');
    setSuccess('');
    const errs = validate(formData);
    setFieldErrors(errs);
    if (Object.keys(errs).length > 0) {
      setError('Please fix the highlighted fields.');
      return;
    }

    setLoadingAction(status === 'PUBLISHED' ? 'publish' : 'draft');
    try {
      const { data, errors } = await gqlRequest<CreatePostResponse>(
        `
          mutation CreatePost($input: CreatePostInput!) {
            createPost(input: $input) {
              id
              slug
              status
              author { username }
            }
          }
        `,
        {
          input: {
            title: formData.title.trim(),
            summary: formData.summary.trim(),
            content: formData.content.trim(),
            coverImage: formData.coverImage.trim() || null,
            status,
          },
        },
        { auth: true }
      );

      if (errors || !data) {
        const message = errors?.[0]?.message || 'Unable to create post';
        setError(message);
        return;
      }

      const target = `/@${data.createPost.author.username}/${data.createPost.slug}`;
      setSuccess(
        status === 'PUBLISHED' ? 'Post published! Redirecting�' : 'Draft saved! Redirecting�'
      );
      setTimeout(() => router.push(target), 800);
    } catch {
      setError('Something went wrong while creating the post. Please try again.');
    } finally {
      setLoadingAction(null);
    }
  };

  if (authState === 'checking') {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="container mx-auto px-4 py-10">
          <div className="text-sm text-muted-foreground">Checking author access�</div>
        </div>
      </div>
    );
  }

  if (authState === 'forbidden') {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="container mx-auto max-w-xl px-4 py-20 text-center space-y-6">
          <h2 className="text-3xl font-semibold">You need author access</h2>
          <p className="text-muted-foreground">
            The write studio is available only to approved authors. Please contact the admin team or
            request an upgrade before publishing posts.
          </p>
          <div className="flex items-center justify-center gap-3">
            <Button variant="outline" onClick={() => router.push('/')}>
              Go home
            </Button>
            <Button variant="primary" onClick={() => router.push('/apply')}>
              Request access
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="container mx-auto px-4 py-6 max-w-4xl">
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <Link href="/">
              <Button variant="ghost" size="sm" className="gap-2">
                <ArrowLeft className="h-4 w-4" />
                Back
              </Button>
            </Link>

            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm" className="gap-2" type="button" disabled>
                Preview
              </Button>
              <Button
                type="button"
                variant="outline"
                size="sm"
                className="gap-2"
                onClick={() => handleSubmit('DRAFT')}
                disabled={loadingAction !== null}
              >
                {loadingAction === 'draft' ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" /> Saving�
                  </>
                ) : (
                  <>
                    <Save className="h-4 w-4" /> Save Draft
                  </>
                )}
              </Button>
              <Button
                type="button"
                variant="primary"
                size="sm"
                className="gap-2"
                onClick={() => handleSubmit('PUBLISHED')}
                disabled={loadingAction !== null}
              >
                {loadingAction === 'publish' ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" /> Publishing�
                  </>
                ) : (
                  <>
                    <Save className="h-4 w-4" /> Publish
                  </>
                )}
              </Button>
            </div>
          </div>

          <div className="rounded-2xl border border-border bg-card p-8 space-y-6">
            {error && (
              <div className="rounded-lg border border-red-500/40 bg-red-500/10 px-4 py-3 text-sm text-red-600">
                {error}
              </div>
            )}
            {success && (
              <div className="rounded-lg border border-emerald-500/40 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-600">
                {success}
              </div>
            )}

            <input
              type="text"
              placeholder="Post title..."
              className="w-full text-4xl font-bold font-serif bg-transparent border-none outline-none placeholder:text-muted-foreground"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
            />
            {fieldErrors.title && <p className="text-xs text-red-500">{fieldErrors.title}</p>}

            <div className="space-y-2">
              <label htmlFor="coverImage" className="text-sm font-medium">
                Cover image URL (optional)
              </label>
              <input
                id="coverImage"
                type="url"
                placeholder="https://example.com/cover.jpg"
                className="w-full rounded-lg border border-border bg-background px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                value={formData.coverImage}
                onChange={(e) => setFormData({ ...formData, coverImage: e.target.value })}
              />
              {fieldErrors.coverImage && (
                <p className="text-xs text-red-500">{fieldErrors.coverImage}</p>
              )}
            </div>

            <textarea
              placeholder="Write a brief summary..."
              className="w-full text-lg bg-transparent border border-border rounded-lg p-4 outline-none focus:ring-2 focus:ring-ring placeholder:text-muted-foreground resize-none"
              rows={3}
              value={formData.summary}
              onChange={(e) => setFormData({ ...formData, summary: e.target.value })}
            />
            {fieldErrors.summary && <p className="text-xs text-red-500">{fieldErrors.summary}</p>}

            <div className="space-y-4">
              <div className="flex items-center gap-2 pb-3 border-b border-border">
                <Button variant="ghost" size="sm" title="Bold">
                  <strong>B</strong>
                </Button>
                <Button variant="ghost" size="sm" title="Italic">
                  <em>I</em>
                </Button>
                <Button variant="ghost" size="sm">
                  H1
                </Button>
                <Button variant="ghost" size="sm">
                  H2
                </Button>
                <Button variant="ghost" size="sm">
                  List
                </Button>
                <Button variant="ghost" size="sm">
                  Quote
                </Button>
                <Button variant="ghost" size="sm">
                  Code
                </Button>
                <Button variant="ghost" size="sm">
                  Link
                </Button>
                <Button variant="ghost" size="sm">
                  Image
                </Button>
              </div>

              <textarea
                placeholder="Start writing your story..."
                className="w-full min-h-[500px] text-lg font-serif leading-relaxed bg-transparent border-none outline-none placeholder:text-muted-foreground resize-none"
                value={formData.content}
                onChange={(e) => setFormData({ ...formData, content: e.target.value })}
              />
              {fieldErrors.content && <p className="text-xs text-red-500">{fieldErrors.content}</p>}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
