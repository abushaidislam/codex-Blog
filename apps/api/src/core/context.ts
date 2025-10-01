import { PrismaClient } from '@prisma/client';

import { extractTokenFromHeader, verifyToken } from './auth';

const prisma = new PrismaClient({
  log: process.env.NODE_ENV === 'development' ? ['query', 'error', 'warn'] : ['error'],
});

export interface Context {
  prisma: PrismaClient;
  currentUser?: {
    id: string;
    username: string;
    role: string;
  };
}

export async function createContext(req?: { request?: Request }): Promise<Context> {
  let currentUser;

  if (req?.request) {
    const authorization = req.request.headers.get('authorization');
    const token = extractTokenFromHeader(authorization || undefined);

    if (token) {
      const payload = verifyToken(token);
      if (payload) {
        currentUser = {
          id: payload.userId,
          username: payload.username,
          role: payload.role,
        };
      }
    }
  }

  return {
    prisma,
    currentUser,
  };
}

export { prisma };
