# API Documentation

## GraphQL Endpoint

**Development**: http://localhost:4000/graphql

## Authentication

All authenticated requests require a JWT token in the `Authorization` header:

```
Authorization: Bearer <token>
```

## Schema Overview

### Types

#### User

```graphql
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
```

#### Post

```graphql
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
```

## Queries

### hello

Simple health check query.

```graphql
query {
  hello
}
```

### me

Get current authenticated user.

```graphql
query {
  me {
    id
    username
    name
    email
  }
}
```

### user

Get user by username.

```graphql
query GetUser($username: String!) {
  user(username: $username) {
    id
    username
    name
    bio
    followersCount
    followingCount
  }
}
```

### posts

List posts with pagination.

```graphql
query GetPosts($limit: Int, $offset: Int, $status: PostStatus) {
  posts(limit: $limit, offset: $offset, status: $status) {
    id
    title
    summary
    coverImage
    author {
      name
      username
    }
    likesCount
    commentsCount
  }
}
```

### post

Get single post by ID.

```graphql
query GetPost($id: ID!) {
  post(id: $id) {
    id
    title
    content
    author {
      name
      username
    }
  }
}
```

## Mutations

### signup

Register a new user.

```graphql
mutation Signup($input: SignupInput!) {
  signup(input: $input) {
    token
    user {
      id
      username
      name
    }
  }
}
```

Variables:

```json
{
  "input": {
    "username": "john",
    "email": "john@example.com",
    "name": "John Doe",
    "password": "securepassword",
    "dob": "1995-01-01"
  }
}
```

### login

Authenticate user and get token.

```graphql
mutation Login($input: LoginInput!) {
  login(input: $input) {
    token
    user {
      id
      username
    }
  }
}
```

Variables:

```json
{
  "input": {
    "usernameOrEmail": "john",
    "password": "securepassword"
  }
}
```

### createPost

Create a new blog post (requires authentication).

```graphql
mutation CreatePost($input: CreatePostInput!) {
  createPost(input: $input) {
    id
    title
    slug
    status
  }
}
```

Variables:

```json
{
  "input": {
    "title": "My First Post",
    "summary": "This is a summary of my post",
    "content": "Full post content here...",
    "coverImage": "https://example.com/image.jpg",
    "status": "PUBLISHED"
  }
}
```

### updatePost

Update an existing post (requires authentication).

```graphql
mutation UpdatePost($id: ID!, $input: UpdatePostInput!) {
  updatePost(id: $id, input: $input) {
    id
    title
    updatedAt
  }
}
```

### likePost / unlikePost

Like or unlike a post (requires authentication).

```graphql
mutation LikePost($postId: ID!) {
  likePost(postId: $postId)
}

mutation UnlikePost($postId: ID!) {
  unlikePost(postId: $postId)
}
```

### followUser / unfollowUser

Follow or unfollow a user (requires authentication).

```graphql
mutation FollowUser($userId: ID!) {
  followUser(userId: $userId)
}

mutation UnfollowUser($userId: ID!) {
  unfollowUser(userId: $userId)
}
```

## Error Handling

Errors follow the GraphQL spec format:

```json
{
  "errors": [
    {
      "message": "Unauthorized",
      "locations": [{ "line": 2, "column": 3 }],
      "path": ["createPost"]
    }
  ]
}
```

Common error messages:

- `Unauthorized` - No valid JWT token provided
- `Not found` - Resource doesn't exist
- `Validation error` - Input validation failed
- `Forbidden` - Insufficient permissions

## Rate Limiting

- Anonymous: 100 requests/hour
- Authenticated: 1000 requests/hour

## Pagination

Use `limit` and `offset` for pagination:

```graphql
query {
  posts(limit: 10, offset: 0) {
    id
    title
  }
}
```

## Best Practices

1. **Use fragments** for reusable fields
2. **Request only needed fields** to minimize payload
3. **Batch queries** when fetching multiple resources
4. **Handle errors gracefully** in your client
5. **Cache responses** where appropriate
