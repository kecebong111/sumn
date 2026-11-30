import "dotenv/config";
import { createServer } from "node:http";
import { PrismaNeon } from "@prisma/adapter-neon";
import { PrismaClient } from "@repo/database/client";
import { createListProjects } from "./features/projects/application/list-projects.js";
import { PrismaProjectRepository } from "./features/projects/infrastructure/prisma-project-repository.js";
import { EmptyProjectRepository } from "./features/projects/infrastructure/empty-project-repository.js";
import { projectsRoute } from "./http/projects-route.js";

const port = Number(process.env.API_PORT ?? 4000);
const connectionString = process.env.DATABASE_URL;
const prisma = connectionString
  ? new PrismaClient({ adapter: new PrismaNeon({ connectionString }) })
  : null;
const listProjects = createListProjects(
  prisma ? new PrismaProjectRepository(prisma) : new EmptyProjectRepository(),
);

const server = createServer(async (request, response) => {
  if (request.method === "GET" && request.url?.split("?")[0] === "/api/projects") {
    await projectsRoute(request, response, listProjects);
    return;
  }
  response.writeHead(404, { "content-type": "application/json; charset=utf-8" });
  response.end(JSON.stringify({ error: "Not found." }));
});

server.listen(port, () => console.log(`API listening on http://localhost:${port}`));

for (const signal of ["SIGINT", "SIGTERM"] as const) {
  process.on(signal, () => {
    server.close(async () => {
      await prisma?.$disconnect();
      process.exit(0);
    });
  });
}
