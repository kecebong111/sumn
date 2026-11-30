import { PrismaNeon } from "@prisma/adapter-neon";
import { PrismaClient } from "@repo/database/client";

const globalForPrisma = globalThis as typeof globalThis & {
  sumnPrisma?: PrismaClient;
};

function createClient() {
  const connectionString = process.env.DATABASE_URL;
  if (!connectionString) return null;
  return new PrismaClient({ adapter: new PrismaNeon({ connectionString }) });
}

export const prisma = globalForPrisma.sumnPrisma ?? createClient();

if (process.env.NODE_ENV !== "production" && prisma) {
  globalForPrisma.sumnPrisma = prisma;
}
