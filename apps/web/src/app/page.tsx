import { Navbar } from '@/components/navbar';
import { PostCard } from '@/components/post-card';
import { UserBadge } from '@/components/user-badge';

export default function HomePage() {
  // Mock data for demo
  const mockPosts = [
    {
      id: '1',
      title: 'Getting Started with TypeScript',
      summary:
        'Learn the fundamentals of TypeScript and how it can improve your JavaScript development workflow.',
      coverImage: null,
      author: {
        id: '1',
        name: 'Alice Johnson',
        username: 'alice',
        avatarUrl: null,
      },
      publishedAt: new Date(Date.now() - 2 * 60 * 1000),
      likes: 128,
      comments: 12,
      readTime: 6,
    },
    {
      id: '2',
      title: 'Modern React Patterns',
      summary:
        'Explore the latest patterns and best practices for building scalable React applications in 2025.',
      coverImage: null,
      author: {
        id: '2',
        name: 'Bob Smith',
        username: 'bob',
        avatarUrl: null,
      },
      publishedAt: new Date(Date.now() - 30 * 60 * 1000),
      likes: 256,
      comments: 34,
      readTime: 8,
    },
  ];

  const mockSuggestions = [
    { id: '1', name: 'Alice Johnson', username: 'alice', avatarUrl: null },
    { id: '2', name: 'Bob Smith', username: 'bob', avatarUrl: null },
    { id: '3', name: 'Carol White', username: 'carol', avatarUrl: null },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="container mx-auto px-4 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Main Content */}
          <main className="lg:col-span-8">
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h1 className="text-2xl font-bold">Latest Posts</h1>
              </div>

              <div className="space-y-4">
                {mockPosts.map((post) => (
                  <PostCard key={post.id} post={post} />
                ))}
              </div>
            </div>
          </main>

          {/* Sidebar */}
          <aside className="hidden lg:block lg:col-span-4">
            <div className="sticky top-20 space-y-6">
              {/* Who to Follow */}
              <div className="rounded-2xl border border-border bg-card p-6">
                <h2 className="text-lg font-semibold mb-4">Who to Follow</h2>
                <div className="space-y-4">
                  {mockSuggestions.map((user) => (
                    <UserBadge key={user.id} user={user} />
                  ))}
                </div>
              </div>

              {/* Trending Topics */}
              <div className="rounded-2xl border border-border bg-card p-6">
                <h2 className="text-lg font-semibold mb-4">Trending Topics</h2>
                <div className="space-y-3">
                  {['TypeScript', 'React', 'Next.js', 'GraphQL', 'Prisma'].map((topic) => (
                    <button
                      key={topic}
                      className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                    >
                      #{topic}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
