// Load environment variables from .env file (for local testing)
// In AWS Lambda, environment variables are set via Lambda configuration
import "dotenv/config";

import {
  startServerAndCreateLambdaHandler,
  handlers,
} from "@as-integrations/aws-lambda";
import { createApolloServer } from "./server";
import { createContext } from "./context";

const server = createApolloServer();

export const graphqlHandler = startServerAndCreateLambdaHandler(
  server,
  handlers.createAPIGatewayProxyEventV2RequestHandler(),
  {
    context: async () => createContext(),
  }
);
