import dotenv from "dotenv";
import path from "node:path";
import { defineConfig } from "prisma/config";
import { fileURLToPath } from "node:url";

const configDirectory = path.dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: path.resolve(configDirectory, "../../.env") });

export default defineConfig({
  schema: path.join(configDirectory, "prisma/schema.prisma"),
  migrations: {
    path: path.join(configDirectory, "prisma/migrations"),
    seed: "tsx prisma/seed.ts",
  },
  datasource: {
    url: process.env.DIRECT_URL ?? process.env.DATABASE_URL ?? "postgresql://placeholder:placeholder@localhost:5432/placeholder",
  },
});
