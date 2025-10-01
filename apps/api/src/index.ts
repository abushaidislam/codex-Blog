import 'dotenv/config';
import { createServer } from 'node:http';

import { createYoga } from 'graphql-yoga';

import { createContext } from '@/core/context';
import { schema } from '@/core/schema';

const yoga = createYoga({
  schema,
  context: createContext,
  graphqlEndpoint: '/graphql',
  landingPage: true,
  maskedErrors: process.env.NODE_ENV === 'production',
});

const server = createServer(yoga);
const port = process.env.PORT || 4000;

server.listen(port, () => {
  console.log(`🚀 GraphQL API ready at http://localhost:${port}/graphql`);
});
