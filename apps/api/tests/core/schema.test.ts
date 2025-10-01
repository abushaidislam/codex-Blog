import { describe, expect, it, beforeEach, afterEach } from 'vitest';

import { prisma } from '@/core/context';

describe('GraphQL Schema', () => {
  beforeEach(async () => {
    // Clean up test data before each test
    await prisma.like.deleteMany();
    await prisma.comment.deleteMany();
    await prisma.post.deleteMany();
    await prisma.user.deleteMany();
  });

  afterEach(async () => {
    // Clean up after tests
    await prisma.like.deleteMany();
    await prisma.comment.deleteMany();
    await prisma.post.deleteMany();
    await prisma.user.deleteMany();
  });

  describe('User', () => {
    it('should_create_user_with_valid_data', async () => {
      const user = await prisma.user.create({
        data: {
          username: 'testuser',
          email: 'test@example.com',
          name: 'Test User',
          password: 'hashedpassword',
          dob: new Date('1995-01-01'),
        },
      });

      expect(user.id).toBeDefined();
      expect(user.username).toBe('testuser');
      expect(user.email).toBe('test@example.com');
      expect(user.role).toBe('USER');
      expect(user.verified).toBe(false);
    });

    it('should_reject_duplicate_username', async () => {
      await prisma.user.create({
        data: {
          username: 'duplicate',
          email: 'user1@example.com',
          name: 'User 1',
          password: 'pass',
          dob: new Date('1995-01-01'),
        },
      });

      await expect(
        prisma.user.create({
          data: {
            username: 'duplicate',
            email: 'user2@example.com',
            name: 'User 2',
            password: 'pass',
            dob: new Date('1995-01-01'),
          },
        })
      ).rejects.toThrow();
    });
  });

  describe('Post', () => {
    it('should_create_post_with_author', async () => {
      const author = await prisma.user.create({
        data: {
          username: 'author',
          email: 'author@example.com',
          name: 'Author',
          password: 'pass',
          dob: new Date('1995-01-01'),
        },
      });

      const post = await prisma.post.create({
        data: {
          title: 'Test Post',
          slug: 'test-post',
          summary: 'A test post',
          content: 'Post content here',
          authorId: author.id,
          status: 'DRAFT',
        },
      });

      expect(post.id).toBeDefined();
      expect(post.title).toBe('Test Post');
      expect(post.authorId).toBe(author.id);
      expect(post.status).toBe('DRAFT');
    });

    it('should_enforce_unique_slug_per_author', async () => {
      const author = await prisma.user.create({
        data: {
          username: 'author',
          email: 'author@example.com',
          name: 'Author',
          password: 'pass',
          dob: new Date('1995-01-01'),
        },
      });

      await prisma.post.create({
        data: {
          title: 'Post 1',
          slug: 'same-slug',
          summary: 'Summary',
          content: 'Content',
          authorId: author.id,
        },
      });

      await expect(
        prisma.post.create({
          data: {
            title: 'Post 2',
            slug: 'same-slug',
            summary: 'Summary',
            content: 'Content',
            authorId: author.id,
          },
        })
      ).rejects.toThrow();
    });
  });

  describe('Like', () => {
    it('should_allow_user_to_like_post', async () => {
      const user = await prisma.user.create({
        data: {
          username: 'user',
          email: 'user@example.com',
          name: 'User',
          password: 'pass',
          dob: new Date('1995-01-01'),
        },
      });

      const post = await prisma.post.create({
        data: {
          title: 'Post',
          slug: 'post',
          summary: 'Summary',
          content: 'Content',
          authorId: user.id,
        },
      });

      const like = await prisma.like.create({
        data: {
          userId: user.id,
          postId: post.id,
        },
      });

      expect(like.id).toBeDefined();
      expect(like.userId).toBe(user.id);
      expect(like.postId).toBe(post.id);
    });

    it('should_prevent_duplicate_likes', async () => {
      const user = await prisma.user.create({
        data: {
          username: 'user',
          email: 'user@example.com',
          name: 'User',
          password: 'pass',
          dob: new Date('1995-01-01'),
        },
      });

      const post = await prisma.post.create({
        data: {
          title: 'Post',
          slug: 'post',
          summary: 'Summary',
          content: 'Content',
          authorId: user.id,
        },
      });

      await prisma.like.create({
        data: {
          userId: user.id,
          postId: post.id,
        },
      });

      await expect(
        prisma.like.create({
          data: {
            userId: user.id,
            postId: post.id,
          },
        })
      ).rejects.toThrow();
    });
  });
});
