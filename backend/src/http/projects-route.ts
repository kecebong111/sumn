import type { IncomingMessage, ServerResponse } from "node:http";
import type { ReturnTypeListProjects } from "../types.js";

export async function projectsRoute(
  request: IncomingMessage,
  response: ServerResponse,
  listProjects: ReturnTypeListProjects,
) {
  const url = new URL(request.url ?? "/", "http://localhost");
  try {
    const projects = await listProjects({
      query: url.searchParams.get("q") ?? undefined,
      language: url.searchParams.get("language") ?? undefined,
    });
    response.writeHead(200, { "content-type": "application/json; charset=utf-8" });
    response.end(JSON.stringify({ data: projects }));
  } catch {
    response.writeHead(500, { "content-type": "application/json; charset=utf-8" });
    response.end(JSON.stringify({ error: "Unable to load projects." }));
  }
}
