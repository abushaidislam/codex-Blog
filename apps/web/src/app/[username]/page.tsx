import { MapPin, Calendar, Link as LinkIcon } from 'lucide-react';

import { Navbar } from '@/components/navbar';
import { PostCard } from '@/components/post-card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';

interface ProfilePageProps {
  params: {
    username: string;
  };
}

export default function ProfilePage({ params }: ProfilePageProps) {
  const username = params.username.replace('@', '');

  // Mock user data
  const user = {
    id: '1',
    name: 'Alice Johnson',
    username: username,
    bio: 'Full-stack developer and tech writer. Passionate about TypeScript, React, and building great user experiences.',
    avatarUrl: null,
    coverUrl: null,
    location: 'San Francisco, CA',
    website: 'https://alice.dev',
    joinedDate: new Date('2024-01-15'),
    followersCount: 1234,
    followingCount: 567,
    postsCount: 42,
  };

  const mockPosts = [
    {
      id: '1',
      title: 'Getting Started with TypeScript',
      summary:
        'Learn the fundamentals of TypeScript and how it can improve your JavaScript development workflow.',
      coverImage: null,
      author: user,
      publishedAt: new Date(Date.now() - 2 * 60 * 1000),
      likes: 128,
      comments: 12,
      readTime: 6,
    },
  ];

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
                <AvatarImage src={user.avatarUrl || undefined} />
                <AvatarFallback className="text-3xl">{user.name.charAt(0)}</AvatarFallback>
              </Avatar>

              <div className="flex-1 md:mb-4">
                <h1 className="text-3xl font-bold">{user.name}</h1>
                <p className="text-muted-foreground">@{user.username}</p>
              </div>

              <Button variant="primary" className="md:mb-4">
                Follow
              </Button>
            </div>

            {/* Bio */}
            <div className="mt-4 space-y-3">
              <p className="text-foreground">{user.bio}</p>

              <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
                {user.location && (
                  <span className="flex items-center gap-1">
                    <MapPin className="h-4 w-4" />
                    {user.location}
                  </span>
                )}
                {user.website && (
                  <a
                    href={user.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1 hover:text-primary"
                  >
                    <LinkIcon className="h-4 w-4" />
                    {user.website.replace('https://', '')}
                  </a>
                )}
                <span className="flex items-center gap-1">
                  <Calendar className="h-4 w-4" />
                  Joined{' '}
                  {user.joinedDate.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
                </span>
              </div>

              <div className="flex items-center gap-4 text-sm">
                <button className="hover:underline">
                  <strong>{user.followingCount}</strong>{' '}
                  <span className="text-muted-foreground">Following</span>
                </button>
                <button className="hover:underline">
                  <strong>{user.followersCount}</strong>{' '}
                  <span className="text-muted-foreground">Followers</span>
                </button>
              </div>
            </div>
          </div>

          {/* Tabs */}
          <div className="border-b border-border">
            <nav className="flex gap-8">
              <button className="py-4 border-b-2 border-primary font-semibold">
                Posts ({user.postsCount})
              </button>
              <button className="py-4 border-b-2 border-transparent text-muted-foreground hover:text-foreground">
                About
              </button>
            </nav>
          </div>

          {/* Posts */}
          <div className="space-y-4">
            {mockPosts.map((post) => (
              <PostCard key={post.id} post={post} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
