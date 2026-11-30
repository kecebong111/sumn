import type { PrismaClient } from "@repo/database/client";
import type { ProjectRepository } from "../domain/project-repository.js";

export class PrismaProjectRepository implements ProjectRepository {
  constructor(private readonly prisma: PrismaClient) {}

  async list(filters: { query?: string; language?: string; courseCode?: string; intent?: string }) {
    const query = filters.query?.trim();
    const language = filters.language?.trim();
    const projects = await this.prisma.project.findMany({
      where: {
        ...(query ? { OR: [
          { name: { contains: query, mode: "insensitive" } },
          { description: { contains: query, mode: "insensitive" } },
          { language: { contains: query, mode: "insensitive" } },
        ] } : {}),
        ...(language && language !== "All languages" ? { language: { equals: language, mode: "insensitive" } } : {}),
        ...(filters.courseCode ? { courseCode: filters.courseCode } : {}),
        ...(filters.intent ? { intent: filters.intent } : {}),
      },
      orderBy: { createdAt: "desc" },
    });

    return projects.map(({ id, name, description, githubUrl, language, submittedBy, submittedById, intent, courseCode, courseName }) => ({
      id, name, description, githubUrl, language, submittedBy, submittedById, intent, courseCode, courseName,
    }));
  }

  async create(project: Omit<import("../domain/project.js").Project, "id">) {
    return this.prisma.project.create({ data: project });
  }
}
