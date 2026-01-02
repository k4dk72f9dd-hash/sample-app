// Load environment variables from .env file
import "dotenv/config";

// Local development server (optional)
import { ApolloServer } from "@apollo/server";
import { startStandaloneServer } from "@apollo/server/standalone";
import { createApolloServer } from "./server";
import { createContext } from "./context";

async function startServer() {
  const server = createApolloServer();
  const { url } = await startStandaloneServer(server, {
    context: async () => createContext(),
    listen: { port: 4000 },
  });

  console.log(`🚀 Server ready at: ${url}`);
}

startServer().catch((error) => {
  console.error("Error starting server:", error);
  process.exit(1);
});
