import { createSchema } from 'graphql-yoga';

import { generateToken, hashPassword, verifyPassword } from './auth';
import type { Context } from './context';

// Local TypeScript types matching GraphQL inputs/enums
type PostStatus = 'DRAFT' | 'PUBLISHED' | 'ARCHIVED';
type SignupInput = { username: string; email: string; name: string; password: string; dob: string };
type LoginInput = { usernameOrEmail: string; password: string };
type CreatePostInput = {
  title: string;
  summary: string;
  content: string;
  coverImage?: string | null;
  status?: PostStatus;
};
type UpdatePostInput = Partial<Omit<CreatePostInput, 'status'>> & { status?: PostStatus };

const typeDefs = /* GraphQL */ `
  type Query {
    hello: String!
    me: User
    user(username: String!): User
    posts(limit: Int = 10, offset: Int = 0, status: PostStatus): [Post!]!
    postsByUsername(
      username: String!
      limit: Int = 10
      offset: Int = 0
      status: PostStatus
    ): [Post!]!
    post(id: ID!): Post
  }

  type Mutation {
    signup(input: SignupInput!): AuthPayload!
    login(input: LoginInput!): AuthPayload!
    createPost(input: CreatePostInput!): Post!
    updatePost(id: ID!, input: UpdatePostInput!): Post!
    likePost(postId: ID!): Boolean!
    unlikePost(postId: ID!): Boolean!
    followUser(userId: ID!): Boolean!
    unfollowUser(userId: ID!): Boolean!
  }

  type User {
    id: ID!
    username: String!
    name: String!
    bio: String
    avatarUrl: String
    coverUrl: String
    role: UserRole!
    verified: Boolean!
    createdAt: String!
    followersCount: Int!
    followingCount: Int!
    postsCount: Int!
  }

  type Post {
    id: ID!
    title: String!
    slug: String!
    summary: String!
    content: String!
    coverImage: String
    status: PostStatus!
    publishedAt: String
    readTime: Int!
    viewCount: Int!
    author: User!
    likesCount: Int!
    commentsCount: Int!
    createdAt: String!
    updatedAt: String!
  }

  type AuthPayload {
    token: String!
    user: User!
  }

  input SignupInput {
    username: String!
    email: String!
    name: String!
    password: String!
    dob: String!
  }

  input LoginInput {
    usernameOrEmail: String!
    password: String!
  }

  input CreatePostInput {
    title: String!
    summary: String!
    content: String!
    coverImage: String
    status: PostStatus = DRAFT
  }

  input UpdatePostInput {
    title: String
    summary: String
    content: String
    coverImage: String
    status: PostStatus
  }

  enum UserRole {
    USER
    AUTHOR
    ADMIN
  }

  enum PostStatus {
    DRAFT
    PUBLISHED
    ARCHIVED
  }
`;

const resolvers = {
  Query: {
    hello: () => 'Hello from readoft.blog GraphQL API! 🚀',

    me: async (_parent: unknown, _args: unknown, context: Context) => {
      if (!context.currentUser) return null;
      return context.prisma.user.findUnique({
        where: { id: context.currentUser.id },
      });
    },

    user: async (_parent: unknown, args: { username: string }, context: Context) => {
      return context.prisma.user.findUnique({
        where: { username: args.username },
      });
    },

    posts: async (
      _parent: unknown,
      args: { limit: number; offset: number; status?: string },
      context: Context
    ) => {
      return context.prisma.post.findMany({
        where: args.status ? { status: args.status as PostStatus } : undefined,
        take: args.limit,
        skip: args.offset,
        orderBy: { publishedAt: 'desc' },
        include: { author: true },
      });
    },

    postsByUsername: async (
      _parent: unknown,
      args: { username: string; limit: number; offset: number; status?: string },
      context: Context
    ) => {
      const username = args.username.trim();
      return context.prisma.post.findMany({
        where: {
          ...(args.status ? { status: args.status as PostStatus } : {}),
          author: { username: { equals: username, mode: 'insensitive' } },
        },
        take: args.limit,
        skip: args.offset,
        orderBy: { publishedAt: 'desc' },
        include: { author: true },
      });
    },

    post: async (_parent: unknown, args: { id: string }, context: Context) => {
      return context.prisma.post.findUnique({
        where: { id: args.id },
        include: { author: true },
      });
    },
  },

  Mutation: {
    signup: async (_parent: unknown, args: { input: SignupInput }, context: Context) => {
      let { username, email, name } = args.input;
      const { password, dob } = args.input;

      username = username.trim().toLowerCase();
      email = email.trim().toLowerCase();
      name = name.trim();

      // Check if user already exists
      const existing = await context.prisma.user.findFirst({
        where: {
          OR: [
            { username: { equals: username, mode: 'insensitive' } },
            { email: { equals: email, mode: 'insensitive' } },
          ],
        },
      });

      if (existing) {
        throw new Error('Username or email already exists');
      }

      // Hash password
      const hashedPassword = await hashPassword(password);

      // Create user
      const user = await context.prisma.user.create({
        data: {
          username,
          email,
          name,
          password: hashedPassword,
          dob: new Date(dob),
        },
      });

      // Generate token
      const token = generateToken({
        userId: user.id,
        username: user.username,
        role: user.role,
      });

      return { token, user };
    },

    login: async (_parent: unknown, args: { input: LoginInput }, context: Context) => {
      const { usernameOrEmail, password } = args.input;

      const identifier = usernameOrEmail.trim();

      // Find user
      const user = await context.prisma.user.findFirst({
        where: {
          OR: [
            { username: { equals: identifier, mode: 'insensitive' } },
            { email: { equals: identifier, mode: 'insensitive' } },
          ],
        },
      });

      if (!user) {
        throw new Error('Invalid credentials');
      }

      // Verify password
      const isValid = await verifyPassword(password, user.password);
      if (!isValid) {
        throw new Error('Invalid credentials');
      }

      // Generate token
      const token = generateToken({
        userId: user.id,
        username: user.username,
        role: user.role,
      });

      return { token, user };
    },

    createPost: async (_parent: unknown, args: { input: CreatePostInput }, context: Context) => {
      if (!context.currentUser) throw new Error('Unauthorized');

      const author = await context.prisma.user.findUnique({
        where: { id: context.currentUser.id },
        select: { role: true },
      });

      if (!author || (author.role !== 'AUTHOR' && author.role !== 'ADMIN')) {
        throw new Error('You must be an author to create posts');
      }

      const slug = args.input.title
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/(^-|-$)/g, '');

      return context.prisma.post.create({
        data: {
          ...args.input,
          slug,
          authorId: context.currentUser.id,
          readTime: Math.ceil(args.input.content.split(' ').length / 200),
        },
        include: { author: true },
      });
    },

    updatePost: async (
      _parent: unknown,
      args: { id: string; input: UpdatePostInput },
      context: Context
    ) => {
      if (!context.currentUser) throw new Error('Unauthorized');

      return context.prisma.post.update({
        where: { id: args.id },
        data: args.input,
        include: { author: true },
      });
    },

    likePost: async (_parent: unknown, args: { postId: string }, context: Context) => {
      if (!context.currentUser) throw new Error('Unauthorized');

      await context.prisma.like.create({
        data: {
          userId: context.currentUser.id,
          postId: args.postId,
        },
      });

      return true;
    },

    unlikePost: async (_parent: unknown, args: { postId: string }, context: Context) => {
      if (!context.currentUser) throw new Error('Unauthorized');

      await context.prisma.like.delete({
        where: {
          userId_postId: {
            userId: context.currentUser.id,
            postId: args.postId,
          },
        },
      });

      return true;
    },

    followUser: async (_parent: unknown, args: { userId: string }, context: Context) => {
      if (!context.currentUser) throw new Error('Unauthorized');

      await context.prisma.follow.create({
        data: {
          followerId: context.currentUser.id,
          followingId: args.userId,
        },
      });

      return true;
    },

    unfollowUser: async (_parent: unknown, args: { userId: string }, context: Context) => {
      if (!context.currentUser) throw new Error('Unauthorized');

      await context.prisma.follow.delete({
        where: {
          followerId_followingId: {
            followerId: context.currentUser.id,
            followingId: args.userId,
          },
        },
      });

      return true;
    },
  },

  User: {
    followersCount: async (parent: { id: string }, _args: unknown, context: Context) => {
      return context.prisma.follow.count({
        where: { followingId: parent.id },
      });
    },

    followingCount: async (parent: { id: string }, _args: unknown, context: Context) => {
      return context.prisma.follow.count({
        where: { followerId: parent.id },
      });
    },

    postsCount: async (parent: { id: string }, _args: unknown, context: Context) => {
      return context.prisma.post.count({
        where: { authorId: parent.id, status: 'PUBLISHED' },
      });
    },
  },

  Post: {
    likesCount: async (parent: { id: string }, _args: unknown, context: Context) => {
      return context.prisma.like.count({
        where: { postId: parent.id },
      });
    },

    commentsCount: async (parent: { id: string }, _args: unknown, context: Context) => {
      return context.prisma.comment.count({
        where: { postId: parent.id },
      });
    },
  },
};

export const schema = createSchema({ typeDefs, resolvers });
