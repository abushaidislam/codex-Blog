# Database Schema

## Overview

**Database**: PostgreSQL 16+  
**ORM**: Prisma  
**Migrations**: Located in `apps/api/prisma/migrations/`

## Entity Relationship Diagram

```
User
├─ Posts (1:many)
├─ Likes (1:many)
├─ Comments (1:many)
├─ Followers (many:many via Follow)
├─ Following (many:many via Follow)
├─ AuthorRequests (1:many)
└─ Notifications (1:many)

Post
├─ Author (User)
├─ Likes (1:many)
├─ Comments (1:many)
└─ Tags (many:many via PostTag)
```

## Tables

### users

| Column    | Type     | Constraints       |
| --------- | -------- | ----------------- |
| id        | String   | PK, CUID          |
| username  | String   | UNIQUE, NOT NULL  |
| email     | String   | UNIQUE, NOT NULL  |
| name      | String   | NOT NULL          |
| bio       | String   | NULL              |
| avatarUrl | String   | NULL              |
| coverUrl  | String   | NULL              |
| password  | String   | NOT NULL (hashed) |
| role      | Enum     | DEFAULT 'USER'    |
| status    | Enum     | DEFAULT 'ACTIVE'  |
| dob       | DateTime | NOT NULL          |
| verified  | Boolean  | DEFAULT false     |
| createdAt | DateTime | DEFAULT now()     |
| updatedAt | DateTime | Auto-update       |

**Indexes**: `username`, `email`

### posts

| Column      | Type     | Constraints     |
| ----------- | -------- | --------------- |
| id          | String   | PK, CUID        |
| title       | String   | NOT NULL        |
| slug        | String   | NOT NULL        |
| summary     | String   | NOT NULL        |
| content     | String   | NOT NULL        |
| coverImage  | String   | NULL            |
| status      | Enum     | DEFAULT 'DRAFT' |
| publishedAt | DateTime | NULL            |
| readTime    | Int      | DEFAULT 0       |
| viewCount   | Int      | DEFAULT 0       |
| authorId    | String   | FK -> users.id  |
| createdAt   | DateTime | DEFAULT now()   |
| updatedAt   | DateTime | Auto-update     |

**Unique**: `(authorId, slug)`  
**Indexes**: `authorId`, `status`, `publishedAt`

### likes

| Column    | Type     | Constraints    |
| --------- | -------- | -------------- |
| id        | String   | PK, CUID       |
| userId    | String   | FK -> users.id |
| postId    | String   | FK -> posts.id |
| createdAt | DateTime | DEFAULT now()  |

**Unique**: `(userId, postId)`  
**Indexes**: `userId`, `postId`

### comments

| Column    | Type     | Constraints              |
| --------- | -------- | ------------------------ |
| id        | String   | PK, CUID                 |
| content   | String   | NOT NULL                 |
| userId    | String   | FK -> users.id           |
| postId    | String   | FK -> posts.id           |
| parentId  | String   | FK -> comments.id (self) |
| createdAt | DateTime | DEFAULT now()            |
| updatedAt | DateTime | Auto-update              |

**Indexes**: `userId`, `postId`, `parentId`

### follows

| Column      | Type     | Constraints    |
| ----------- | -------- | -------------- |
| id          | String   | PK, CUID       |
| followerId  | String   | FK -> users.id |
| followingId | String   | FK -> users.id |
| createdAt   | DateTime | DEFAULT now()  |

**Unique**: `(followerId, followingId)`  
**Indexes**: `followerId`, `followingId`

### tags

| Column    | Type     | Constraints      |
| --------- | -------- | ---------------- |
| id        | String   | PK, CUID         |
| name      | String   | UNIQUE, NOT NULL |
| slug      | String   | UNIQUE, NOT NULL |
| createdAt | DateTime | DEFAULT now()    |

**Indexes**: `slug`

### post_tags

| Column | Type   | Constraints    |
| ------ | ------ | -------------- |
| postId | String | FK -> posts.id |
| tagId  | String | FK -> tags.id  |

**Primary Key**: `(postId, tagId)`  
**Indexes**: `postId`, `tagId`

### author_requests

| Column     | Type     | Constraints       |
| ---------- | -------- | ----------------- |
| id         | String   | PK, CUID          |
| userId     | String   | FK -> users.id    |
| reason     | String   | NOT NULL          |
| status     | Enum     | DEFAULT 'PENDING' |
| reviewedBy | String   | NULL              |
| reviewedAt | DateTime | NULL              |
| createdAt  | DateTime | DEFAULT now()     |
| updatedAt  | DateTime | Auto-update       |

**Indexes**: `userId`, `status`

### notifications

| Column    | Type     | Constraints    |
| --------- | -------- | -------------- |
| id        | String   | PK, CUID       |
| userId    | String   | FK -> users.id |
| type      | String   | NOT NULL       |
| title     | String   | NOT NULL       |
| message   | String   | NOT NULL       |
| data      | String   | NULL (JSON)    |
| read      | Boolean  | DEFAULT false  |
| createdAt | DateTime | DEFAULT now()  |

**Indexes**: `userId`, `read`

### sessions

| Column    | Type     | Constraints      |
| --------- | -------- | ---------------- |
| id        | String   | PK, CUID         |
| userId    | String   | FK -> users.id   |
| token     | String   | UNIQUE, NOT NULL |
| expiresAt | DateTime | NOT NULL         |
| createdAt | DateTime | DEFAULT now()    |

**Indexes**: `userId`, `token`

## Enums

### UserRole

- `USER` - Regular user (can read, like, comment)
- `AUTHOR` - Can publish posts
- `ADMIN` - Full access

### UserStatus

- `ACTIVE` - Account is active
- `SUSPENDED` - Temporarily suspended
- `DELETED` - Soft deleted

### PostStatus

- `DRAFT` - Not published
- `PUBLISHED` - Live and visible
- `ARCHIVED` - Hidden from public

### AuthorRequestStatus

- `PENDING` - Awaiting review
- `APPROVED` - User upgraded to AUTHOR
- `REJECTED` - Request denied

## Migrations

### Creating a Migration

```bash
pnpm prisma:migrate
```

This will:

1. Detect schema changes
2. Generate SQL migration
3. Apply to database
4. Update Prisma Client

### Viewing Migration History

```bash
pnpm --filter @app/api prisma migrate status
```

### Resetting Database (Dev Only)

```bash
pnpm --filter @app/api prisma migrate reset
pnpm db:seed
```

## Seeding

Seed file: `apps/api/prisma/seed.ts`

```bash
pnpm db:seed
```

Seeds:

- 2 test users (alice, bob)
- 2 test posts

## Best Practices

1. **Never modify migrations** after they're committed
2. **Use transactions** for multi-table operations
3. **Soft delete** sensitive data (use `status` field)
4. **Index foreign keys** and commonly queried fields
5. **Validate at application layer** before DB operations
