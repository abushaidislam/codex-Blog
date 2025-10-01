import { Heart, MessageCircle, Share2 } from 'lucide-react';
import Link from 'next/link';

import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { formatNumber, formatRelativeTime } from '@/lib/utils';

interface PostCardProps {
  post: {
    id: string;
    title: string;
    summary: string;
    coverImage: string | null;
    author: {
      id: string;
      name: string;
      username: string;
      avatarUrl: string | null;
    };
    publishedAt: Date;
    likes: number;
    comments: number;
    readTime: number;
  };
}

export function PostCard({ post }: PostCardProps) {
  const { title, summary, coverImage, author, publishedAt, likes, comments, readTime } = post;

  return (
    <article className="rounded-2xl border border-border bg-card shadow hover:shadow-md transition-shadow p-6">
      {/* Author Info */}
      <div className="flex items-center gap-3 mb-4">
        <Link href={`/@${author.username}`}>
          <Avatar className="h-10 w-10">
            <AvatarImage src={author.avatarUrl || undefined} />
            <AvatarFallback>{author.name.charAt(0)}</AvatarFallback>
          </Avatar>
        </Link>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <Link
              href={`/@${author.username}`}
              className="font-semibold text-sm hover:underline truncate"
            >
              {author.name}
            </Link>
            <span className="text-muted-foreground text-sm">@{author.username}</span>
          </div>
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <time>{formatRelativeTime(publishedAt)}</time>
            <span>·</span>
            <span>{readTime} min read</span>
          </div>
        </div>
      </div>

      {/* Content */}
      <Link href={`/@${author.username}/${post.id}`} className="block space-y-3">
        {coverImage && (
          <div className="aspect-video rounded-xl overflow-hidden bg-muted">
            <img src={coverImage} alt={title} className="w-full h-full object-cover" />
          </div>
        )}

        <h2 className="text-xl font-bold line-clamp-2 hover:text-primary transition-colors">
          {title}
        </h2>

        <p className="text-muted-foreground line-clamp-2">{summary}</p>
      </Link>

      {/* Actions */}
      <div className="flex items-center gap-6 mt-4 pt-4 border-t border-border">
        <Button variant="ghost" size="sm" className="gap-2 text-muted-foreground">
          <Heart className="h-4 w-4" />
          <span className="text-sm">{formatNumber(likes)}</span>
        </Button>

        <Button variant="ghost" size="sm" className="gap-2 text-muted-foreground">
          <MessageCircle className="h-4 w-4" />
          <span className="text-sm">{formatNumber(comments)}</span>
        </Button>

        <Button variant="ghost" size="sm" className="gap-2 text-muted-foreground ml-auto">
          <Share2 className="h-4 w-4" />
        </Button>
      </div>
    </article>
  );
}
