import type { Project } from "./project.js";

export interface ProjectRepository {
  list(filters: { query?: string; language?: string; courseCode?: string; intent?: string }): Promise<Project[]>;
  create(project: Omit<Project, "id">): Promise<Project>;
}
