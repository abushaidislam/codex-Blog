# Contributing Guidelines

Thank you for considering contributing to readoft.blog! 🎉

## Getting Started

1. **Fork the repository**
2. **Clone your fork**:
   ```bash
   git clone https://github.com/yourusername/readoft-blog.git
   cd readoft-blog
   ```
3. **Set up development environment**: Follow [Local Development Guide](local-dev.md)
4. **Create a feature branch**:
   ```bash
   git checkout -b feat/your-feature-name
   ```

## Development Workflow

### 1. Make Your Changes

- Follow the coding style defined in `promt.md`
- Keep functions under 50 lines
- Use TypeScript strict mode (no `any`)
- Write meaningful variable and function names

### 2. Write Tests

- Add tests for new features
- Maintain ≥85% branch coverage
- Place tests in `tests/` mirroring `src/` structure

### 3. Run Quality Checks

Before committing, ensure all checks pass:

```bash
# Linting
pnpm lint

# Formatting
pnpm format:fix

# Type checking
pnpm typecheck

# Tests
pnpm test

# Coverage
pnpm test:coverage
```

### 4. Commit Your Changes

Follow [Conventional Commits](https://www.conventionalcommits.org/):

```bash
git commit -m "feat(web): add user profile page"
git commit -m "fix(api): resolve authentication bug"
git commit -m "docs: update API documentation"
```

**Types**:

- `feat`: New feature
- `fix`: Bug fix
- `docs`: Documentation only
- `style`: Code style (formatting, no logic change)
- `refactor`: Code refactoring
- `test`: Adding or updating tests
- `chore`: Maintenance tasks

**Scope** (optional):

- `web`: Next.js frontend
- `api`: GraphQL backend
- `config`: Configuration files
- `db`: Database/Prisma

### 5. Push and Create Pull Request

```bash
git push origin feat/your-feature-name
```

Then open a Pull Request on GitHub.

## Pull Request Guidelines

### PR Description Template

```markdown
## Problem

Brief description of the issue or feature request.

## Approach

Explain your solution and technical decisions.

## Validation

- [ ] Tests added/updated and passing
- [ ] Manually tested (describe steps)
- [ ] Screenshots attached (for UI changes)
- [ ] Database migrations tested

## Risk/Rollout

Any potential breaking changes or migration requirements?

Fixes #123
```

### PR Checklist

- [ ] Branch is up to date with `main`
- [ ] All tests pass (`pnpm test`)
- [ ] Coverage ≥85% (`pnpm test:coverage`)
- [ ] Linting passes (`pnpm lint`)
- [ ] Formatting correct (`pnpm format`)
- [ ] Type checking passes (`pnpm typecheck`)
- [ ] Commit messages follow conventions
- [ ] PR description is complete
- [ ] Related issues linked

### Review Process

1. **CI must be green** before requesting review
2. **Request review** from maintainers
3. **Address feedback** promptly
4. **Squash commits** if requested
5. **Maintainer merges** when approved

## Code Style

### TypeScript

```typescript
// ✅ Good
export function calculateReadTime(content: string): number {
  const wordsPerMinute = 200;
  const wordCount = content.split(/\s+/).length;
  return Math.ceil(wordCount / wordsPerMinute);
}

// ❌ Bad
export function calc(c: any) {
  return Math.ceil(c.split(/\s+/).length / 200);
}
```

### Naming Conventions

- **Files**: `kebab-case.ts`
- **Classes**: `PascalCase`
- **Functions/Variables**: `camelCase`
- **Constants**: `UPPER_SNAKE_CASE`
- **Components**: `PascalCase.tsx`

### Imports

Always alphabetically sorted with blank lines between groups:

```typescript
import { PrismaClient } from '@prisma/client';
import { createYoga } from 'graphql-yoga';

import { createContext } from '@/core/context';
import { schema } from '@/core/schema';

import { formatDate } from '@/lib/utils';
```

## Testing Guidelines

### Test File Structure

```typescript
import { describe, it, expect, beforeEach } from 'vitest';

describe('UserService', () => {
  beforeEach(() => {
    // Setup
  });

  describe('createUser', () => {
    it('should_create_user_with_valid_data', async () => {
      // Arrange
      const userData = {
        /* ... */
      };

      // Act
      const user = await createUser(userData);

      // Assert
      expect(user).toBeDefined();
      expect(user.username).toBe(userData.username);
    });

    it('should_reject_duplicate_username', async () => {
      // Test error case
    });
  });
});
```

### Test Naming

Use `snake_case` for test names describing the behavior:

- `should_return_user_when_valid_token`
- `should_throw_error_when_post_not_found`
- `should_increment_like_count_on_like`

## Database Changes

### Schema Modifications

1. Edit `apps/api/prisma/schema.prisma`
2. Create migration: `pnpm prisma:migrate`
3. Update seed data if needed
4. Test migration on fresh database
5. Document changes in PR

### Migration Best Practices

- Keep migrations small and focused
- Test both up and down migrations
- Consider backward compatibility
- Document breaking changes

## Documentation

Update relevant docs when:

- Adding new features
- Changing APIs
- Modifying database schema
- Updating dependencies

## Getting Help

- **Questions**: Open a [Discussion](https://github.com/yourusername/readoft-blog/discussions)
- **Bugs**: Open an [Issue](https://github.com/yourusername/readoft-blog/issues)
- **PRs**: Tag maintainers for review

## License

By contributing, you agree that your contributions will be licensed under the MIT License.

## Recognition

Contributors are recognized in our [CONTRIBUTORS.md](../CONTRIBUTORS.md) file.

Thank you for contributing! 🙏
