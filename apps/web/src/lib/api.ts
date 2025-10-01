export const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/graphql';

type GraphQLError = { message: string };

export async function gqlRequest<T = unknown>(
  query: string,
  variables?: Record<string, unknown>,
  options?: { auth?: boolean }
): Promise<{ data?: T; errors?: GraphQLError[] }> {
  const headers: Record<string, string> = { 'Content-Type': 'application/json' };

  if (options?.auth) {
    try {
      const token = typeof window !== 'undefined' ? localStorage.getItem('token') : null;
      if (token) headers.Authorization = `Bearer ${token}`;
    } catch {
      // ignore storage access errors
    }
  }

  const resp = await fetch(API_URL, {
    method: 'POST',
    headers,
    body: JSON.stringify({ query, variables }),
  });

  return resp.json();
}
