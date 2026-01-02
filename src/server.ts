import { ApolloServer } from "@apollo/server";
import { readFileSync } from "fs";
import { join } from "path";
import { resolvers } from "./schema/parking/resolvers";
import { Context } from "./context";

// Read GraphQL schema file
// In CommonJS, __dirname is available at runtime
declare const __dirname: string;
const typeDefs = readFileSync(join(__dirname, "schema", "parking", "schema.graphql"), "utf-8");

export const createApolloServer = () => {
  return new ApolloServer<Context>({
    typeDefs,
    resolvers,
    introspection: true,
  });
};
