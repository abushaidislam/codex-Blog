import { PrismaClient } from '@prisma/client';
import { hash } from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Seeding database...');

  // Hash test password
  const testPassword = await hash('test123', 10);

  // Create test users
  const alice = await prisma.user.upsert({
    where: { username: 'alice' },
    update: {},
    create: {
      username: 'alice',
      email: 'alice@example.com',
      name: 'Alice Johnson',
      bio: 'Full-stack developer and tech writer',
      password: testPassword,
      dob: new Date('1995-05-15'),
      role: 'AUTHOR',
      verified: true,
    },
  });

  const bob = await prisma.user.upsert({
    where: { username: 'bob' },
    update: {},
    create: {
      username: 'bob',
      email: 'bob@example.com',
      name: 'Bob Smith',
      bio: 'React enthusiast and open source contributor',
      password: testPassword,
      dob: new Date('1992-08-20'),
      role: 'AUTHOR',
      verified: true,
    },
  });

  // Create test posts
  await prisma.post.create({
    data: {
      title: 'Getting Started with TypeScript',
      slug: 'getting-started-with-typescript',
      summary:
        'Learn the fundamentals of TypeScript and how it can improve your JavaScript development workflow.',
      content: `# Introduction

TypeScript is a typed superset of JavaScript that compiles to plain JavaScript. It adds optional types, classes, and modules to JavaScript.

## Why TypeScript?

1. **Type Safety**: Catch errors at compile time
2. **Better IDE Support**: Enhanced autocomplete and refactoring
3. **Improved Documentation**: Types serve as inline documentation

## Getting Started

\`\`\`bash
npm install -g typescript
tsc --init
\`\`\`

Start writing your first TypeScript file!`,
      status: 'PUBLISHED',
      publishedAt: new Date(Date.now() - 2 * 60 * 60 * 1000),
      readTime: 6,
      authorId: alice.id,
    },
  });

  await prisma.post.create({
    data: {
      title: 'Modern React Patterns',
      slug: 'modern-react-patterns',
      summary:
        'Explore the latest patterns and best practices for building scalable React applications in 2025.',
      content: `# Modern React Patterns

React has evolved significantly. Let's explore modern patterns that make your code cleaner and more maintainable.

## Server Components

Server Components are the future of React. They allow you to render components on the server, reducing bundle size.

## Hooks Best Practices

- Use custom hooks for reusable logic
- Keep hooks simple and focused
- Follow the rules of hooks

Stay tuned for more!`,
      status: 'PUBLISHED',
      publishedAt: new Date(Date.now() - 30 * 60 * 1000),
      readTime: 8,
      authorId: bob.id,
    },
  });

  console.log('✅ Database seeded successfully!');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
