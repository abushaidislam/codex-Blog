import { Calendar } from 'lucide-react';

import { Navbar } from '@/components/navbar';
import { PostCard } from '@/components/post-card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { gqlRequest } from '@/lib/api';

interface ProfilePageProps {
  params: {
    username: string;
  };
}

export default async function ProfilePage({ params }: ProfilePageProps) {
  const routeParam = String(params.username || '');
  const decoded = decodeURIComponent(routeParam);
  const cleaned = decoded.startsWith('@') ? decoded.slice(1) : decoded;
  const username = cleaned.trim().toLowerCase();

  const { data } = await gqlRequest<{
    user: {
      id: string;
      username: string;
      name: string;
      bio?: string | null;
      avatarUrl?: string | null;
      coverUrl?: string | null;
      verified: boolean;
      role: string;
      createdAt: string;
      followersCount: number;
      followingCount: number;
      postsCount: number;
    } | null;
  }>(
    `
      query UserProfile($username: String!) {
        user(username: $username) {
          id
          username
          name
          bio
          avatarUrl
          coverUrl
          verified
          role
          createdAt
          followersCount
          followingCount
          postsCount
        }
      }
    `,
    { username }
  );

  const user = data?.user;

  const postsRes = await gqlRequest<{
    postsByUsername: Array<{
      id: string;
      title: string;
      summary: string;
      coverImage: string | null;
      readTime: number;
      publishedAt: string | null;
      likesCount: number;
      commentsCount: number;
      author: { id: string; name: string; username: string; avatarUrl: string | null };
    }>;
  }>(
    `
      query PostsByUser($username: String!, $limit: Int, $offset: Int, $status: PostStatus) {
        postsByUsername(username: $username, limit: $limit, offset: $offset, status: $status) {
          id
          title
          summary
          coverImage
          readTime
          publishedAt
          likesCount
          commentsCount
          author { id name username avatarUrl }
        }
      }
    `,
    { username, limit: 10, offset: 0, status: 'PUBLISHED' }
  );

  const posts = postsRes.data?.postsByUsername ?? [];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="container mx-auto px-4 py-6 max-w-4xl">
        <div className="space-y-6">
          {/* Cover Image */}
          <div className="w-full h-48 bg-gradient-to-r from-primary to-accent rounded-2xl" />

          {/* Profile Header */}
          <div className="relative">
            <div className="flex flex-col md:flex-row md:items-end gap-4 -mt-20 md:-mt-16">
              <Avatar className="h-32 w-32 border-4 border-background">
                <AvatarImage src={(user?.avatarUrl as string | undefined) || undefined} />
                <AvatarFallback className="text-3xl">{user?.name?.charAt(0) || '?'}</AvatarFallback>
              </Avatar>

              <div className="flex-1 md:mb-4">
                <h1 className="text-3xl font-bold">{user?.name ?? username}</h1>
                <p className="text-muted-foreground">@{user?.username ?? username}</p>
              </div>

              <Button variant="primary" className="md:mb-4">
                Follow
              </Button>
            </div>

            {/* Bio */}
            <div className="mt-4 space-y-3">
              {user?.bio && <p className="text-foreground">{user.bio}</p>}

              <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
                <span className="flex items-center gap-1">
                  <Calendar className="h-4 w-4" />
                  Joined{' '}
                  {user?.createdAt
                    ? new Date(user.createdAt).toLocaleDateString('en-US', {
                        month: 'long',
                        year: 'numeric',
                      })
                    : '—'}
                </span>
              </div>

              <div className="flex items-center gap-4 text-sm">
                <button className="hover:underline">
                  <strong>{user?.followingCount ?? 0}</strong>{' '}
                  <span className="text-muted-foreground">Following</span>
                </button>
                <button className="hover:underline">
                  <strong>{user?.followersCount ?? 0}</strong>{' '}
                  <span className="text-muted-foreground">Followers</span>
                </button>
              </div>
            </div>
          </div>

          {/* Tabs */}
          <div className="border-b border-border">
            <nav className="flex gap-8">
              <button className="py-4 border-b-2 border-primary font-semibold">
                Posts ({user?.postsCount ?? 0})
              </button>
              <button className="py-4 border-b-2 border-transparent text-muted-foreground hover:text-foreground">
                About
              </button>
            </nav>
          </div>

          {/* Posts */}
          <div className="space-y-4">
            {posts.length === 0 ? (
              <div className="text-sm text-muted-foreground">No posts yet.</div>
            ) : (
              posts.map((p) => (
                <PostCard
                  key={p.id}
                  post={{
                    id: p.id,
                    title: p.title,
                    summary: p.summary,
                    coverImage: p.coverImage,
                    author: {
                      id: p.author.id,
                      name: p.author.name,
                      username: p.author.username,
                      avatarUrl: p.author.avatarUrl,
                    },
                    publishedAt: p.publishedAt ? new Date(p.publishedAt) : new Date(),
                    likes: p.likesCount,
                    comments: p.commentsCount,
                    readTime: p.readTime,
                  }}
                />
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
