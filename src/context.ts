import { PrismaClient } from "@prisma/client";
import { Pool } from "pg";
import { PrismaPg } from "@prisma/adapter-pg";

export interface Context {
  prisma: PrismaClient;
}

// Prisma 7: Create a single instance to be reused
let prisma: PrismaClient | null = null;

export const createContext = async (): Promise<Context> => {
  // Ensure DATABASE_URL is set
  const databaseUrl = process.env.DATABASE_URL;
  if (!databaseUrl) {
    throw new Error(
      "DATABASE_URL environment variable is not set. Please check your .env file."
    );
  }

  // Reuse existing PrismaClient instance or create a new one
  // Prisma 7: Requires adapter for PostgreSQL connection
  if (!prisma) {
    const pool = new Pool({ connectionString: databaseUrl });
    const adapter = new PrismaPg(pool);
    prisma = new PrismaClient({ adapter });
    try {
      await prisma.$connect();
    } catch (err) {
      // Surface a clearer message for connection failures
      throw new Error(
        `Failed to connect PrismaClient to the database: ${String(err)}`
      );
    }
  }

  return { prisma };
};
