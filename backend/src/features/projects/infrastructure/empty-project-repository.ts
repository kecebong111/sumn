import type { ProjectRepository } from "../domain/project-repository.js";

export class EmptyProjectRepository implements ProjectRepository {
  async list() {
    return [];
  }

  async create(): Promise<never> {
    throw new Error("Database is not configured.");
  }
}
