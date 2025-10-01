import { Calendar, Heart, MessageCircle, Share2, Clock } from 'lucide-react';
import Link from 'next/link';

import { Navbar } from '@/components/navbar';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';

interface PostPageProps {
  params: {
    username: string;
    slug: string;
  };
}

export default function PostPage({ params }: PostPageProps) {
  const routeParam = String(params.username || '');
  const decoded = decodeURIComponent(routeParam);
  const username = (decoded.startsWith('@') ? decoded.slice(1) : decoded).trim().toLowerCase();

  // Mock post data
  const post = {
    id: '1',
    title: 'Getting Started with TypeScript',
    summary:
      'Learn the fundamentals of TypeScript and how it can improve your JavaScript development workflow.',
    content: `# Introduction

TypeScript is a typed superset of JavaScript that compiles to plain JavaScript. It adds optional types, classes, and modules to JavaScript, making it easier to write and maintain large-scale applications.

## Why TypeScript?

TypeScript offers several benefits over plain JavaScript:

1. **Type Safety**: Catch errors at compile time rather than runtime
2. **Better IDE Support**: Enhanced autocomplete, refactoring, and navigation
3. **Improved Documentation**: Types serve as inline documentation
4. **Easier Refactoring**: Confidently refactor code with type checking
5. **Better Team Collaboration**: Types make code more self-documenting

## Getting Started

First, install TypeScript globally:

\`\`\`bash
npm install -g typescript
\`\`\`

Then initialize a new TypeScript project:

\`\`\`bash
tsc --init
\`\`\`

This creates a \`tsconfig.json\` file with default settings.

## Basic Types

TypeScript includes all JavaScript types plus some additional ones:

\`\`\`typescript
// Primitives
let name: string = "Alice";
let age: number = 30;
let isActive: boolean = true;

// Arrays
let numbers: number[] = [1, 2, 3];
let strings: Array<string> = ["a", "b", "c"];

// Objects
interface User {
  id: number;
  name: string;
  email: string;
}

const user: User = {
  id: 1,
  name: "Alice",
  email: "alice@example.com"
};
\`\`\`

## Conclusion

TypeScript is a powerful tool that can significantly improve your JavaScript development experience. Start small and gradually adopt more features as you become comfortable with the basics.`,
    coverImage: null,
    author: {
      id: '1',
      name: 'Alice Johnson',
      username: username,
      avatarUrl: null,
    },
    publishedAt: new Date('2024-10-01'),
    likes: 256,
    comments: 34,
    readTime: 6,
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <article className="container mx-auto px-4 py-8 max-w-3xl">
        {/* Header */}
        <div className="space-y-6 mb-8">
          <h1 className="text-4xl md:text-5xl font-bold font-serif">{post.title}</h1>

          <p className="text-xl text-muted-foreground">{post.summary}</p>

          {/* Author Info */}
          <div className="flex items-center justify-between py-6 border-y border-border">
            <div className="flex items-center gap-3">
              <Link href={`/@${post.author.username}`}>
                <Avatar className="h-12 w-12">
                  <AvatarImage src={post.author.avatarUrl || undefined} />
                  <AvatarFallback>{post.author.name.charAt(0)}</AvatarFallback>
                </Avatar>
              </Link>

              <div>
                <Link href={`/@${post.author.username}`} className="font-semibold hover:underline">
                  {post.author.name}
                </Link>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Calendar className="h-3 w-3" />
                  <time>
                    {post.publishedAt.toLocaleDateString('en-US', {
                      month: 'long',
                      day: 'numeric',
                      year: 'numeric',
                    })}
                  </time>
                  <span>·</span>
                  <Clock className="h-3 w-3" />
                  <span>{post.readTime} min read</span>
                </div>
              </div>
            </div>

            <Button variant="primary" size="sm">
              Follow
            </Button>
          </div>

          {/* Cover Image */}
          {post.coverImage && (
            <div className="aspect-video rounded-xl overflow-hidden bg-muted">
              <img src={post.coverImage} alt={post.title} className="w-full h-full object-cover" />
            </div>
          )}
        </div>

        {/* Content */}
        <div className="prose prose-slate dark:prose-invert max-w-none font-serif text-lg leading-relaxed">
          {post.content.split('\n').map((paragraph, i) => {
            if (paragraph.startsWith('# ')) {
              return (
                <h1 key={i} className="text-3xl font-bold mt-8 mb-4">
                  {paragraph.replace('# ', '')}
                </h1>
              );
            }
            if (paragraph.startsWith('## ')) {
              return (
                <h2 key={i} className="text-2xl font-bold mt-6 mb-3">
                  {paragraph.replace('## ', '')}
                </h2>
              );
            }
            if (paragraph.startsWith('```')) {
              return null; // Handle code blocks separately
            }
            if (paragraph.match(/^\d+\./)) {
              return (
                <li key={i} className="ml-6">
                  {paragraph.replace(/^\d+\.\s*/, '')}
                </li>
              );
            }
            if (paragraph.trim()) {
              return (
                <p key={i} className="mb-4">
                  {paragraph}
                </p>
              );
            }
            return null;
          })}
        </div>

        {/* Actions */}
        <div className="flex items-center gap-6 py-8 border-t border-border mt-12">
          <Button variant="ghost" className="gap-2">
            <Heart className="h-5 w-5" />
            <span>{post.likes} Likes</span>
          </Button>

          <Button variant="ghost" className="gap-2">
            <MessageCircle className="h-5 w-5" />
            <span>{post.comments} Comments</span>
          </Button>

          <Button variant="ghost" className="gap-2 ml-auto">
            <Share2 className="h-5 w-5" />
            Share
          </Button>
        </div>

        {/* Comments Section */}
        <div className="space-y-6 mt-8">
          <h2 className="text-2xl font-bold">Comments ({post.comments})</h2>

          <div className="rounded-xl border border-border p-4">
            <textarea
              placeholder="What are your thoughts?"
              className="w-full bg-transparent outline-none resize-none"
              rows={3}
            />
            <div className="flex justify-end mt-3">
              <Button variant="primary" size="sm">
                Comment
              </Button>
            </div>
          </div>

          {/* Mock comments */}
          <div className="space-y-4">
            <div className="rounded-xl border border-border p-4">
              <div className="flex items-start gap-3">
                <Avatar className="h-8 w-8">
                  <AvatarFallback>U</AvatarFallback>
                </Avatar>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-semibold text-sm">User Name</span>
                    <span className="text-xs text-muted-foreground">2 hours ago</span>
                  </div>
                  <p className="text-sm">Great article! Very helpful for beginners.</p>
                  <div className="flex items-center gap-4 mt-2">
                    <Button variant="ghost" size="sm" className="h-auto p-0 text-xs">
                      <Heart className="h-3 w-3 mr-1" />
                      12
                    </Button>
                    <Button variant="ghost" size="sm" className="h-auto p-0 text-xs">
                      Reply
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </article>
    </div>
  );
}
