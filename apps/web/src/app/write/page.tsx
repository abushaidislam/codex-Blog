'use client';

import { ArrowLeft, Eye, Image, Save } from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';

import { Navbar } from '@/components/navbar';
import { Button } from '@/components/ui/button';

export default function WritePage() {
  const router = useRouter();
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const token = localStorage.getItem('token');
      if (!token) {
        router.replace('/login?next=/write');
        return;
      }
    } catch {
      router.replace('/login?next=/write');
      return;
    }
    setReady(true);
  }, [router]);

  if (!ready) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="container mx-auto px-4 py-10">
          <div className="text-sm text-muted-foreground">Checking authentication…</div>
        </div>
      </div>
    );
  }
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="container mx-auto px-4 py-6 max-w-4xl">
        <div className="space-y-6">
          {/* Header */}
          <div className="flex items-center justify-between">
            <Link href="/">
              <Button variant="ghost" size="sm" className="gap-2">
                <ArrowLeft className="h-4 w-4" />
                Back
              </Button>
            </Link>

            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm" className="gap-2">
                <Eye className="h-4 w-4" />
                Preview
              </Button>
              <Button variant="outline" size="sm" className="gap-2">
                <Save className="h-4 w-4" />
                Save Draft
              </Button>
              <Button variant="primary" size="sm">
                Publish
              </Button>
            </div>
          </div>

          {/* Editor */}
          <div className="rounded-2xl border border-border bg-card p-8 space-y-6">
            {/* Title */}
            <input
              type="text"
              placeholder="Post title..."
              className="w-full text-4xl font-bold font-serif bg-transparent border-none outline-none placeholder:text-muted-foreground"
            />

            {/* Cover Image */}
            <div className="border-2 border-dashed border-border rounded-xl p-8 text-center hover:border-primary transition-colors cursor-pointer">
              <Image className="h-12 w-12 mx-auto text-muted-foreground mb-3" />
              <p className="text-sm text-muted-foreground">
                Click to upload cover image (1200×630 recommended, max 10MB)
              </p>
            </div>

            {/* Summary */}
            <textarea
              placeholder="Write a brief summary..."
              className="w-full text-lg bg-transparent border border-border rounded-lg p-4 outline-none focus:ring-2 focus:ring-ring placeholder:text-muted-foreground resize-none"
              rows={3}
            />

            {/* Content Editor */}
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
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
