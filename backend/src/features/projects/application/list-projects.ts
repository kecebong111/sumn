import type { ProjectRepository } from "../domain/project-repository.js";
import { projectIntents } from "../domain/courses";

export function createListProjects(repository: ProjectRepository) {
  return (filters: { query?: string; language?: string; courseCode?: string; intent?: string }) => {
    if (filters.intent && !projectIntents.some((intent) => intent.value === filters.intent)) throw new Error("Choose a valid project mode.");
    if (filters.courseCode && !/^[A-Za-z0-9_-]{1,30}$/.test(filters.courseCode)) throw new Error("Choose a valid course code.");
    return repository.list(filters);
  };
}

export function createProject(repository: ProjectRepository) {
  return (input: { name: string; description: string; githubUrl: string; language: string; submittedBy: string; submittedById: string; intent: string; courseCode: string | null; courseName: string | null }) => {
    const project = {
      name: input.name.trim(),
      description: input.description.trim(),
      githubUrl: input.githubUrl.trim(),
      language: input.language.trim(),
      submittedBy: input.submittedBy.trim(),
      submittedById: input.submittedById,
      intent: input.intent,
      courseCode: input.courseCode,
      courseName: input.courseName,
    };

    if (project.name.length < 2 || project.name.length > 100) throw new Error("Project name must be between 2 and 100 characters.");
    if (project.description.length < 10 || project.description.length > 5000) throw new Error("Description must be between 10 and 5000 characters.");
    if (project.language.length < 2 || project.language.length > 50) throw new Error("Language must be between 2 and 50 characters.");
    if (project.submittedBy.length < 2 || project.submittedBy.length > 100) throw new Error("Your name must be between 2 and 100 characters.");
    if (!project.submittedById) throw new Error("A submitting user is required.");
    if (!/^https:\/\/github\.com\/[\w.-]+\/[\w.-]+\/?$/.test(project.githubUrl)) throw new Error("Enter a valid GitHub repository URL.");
    if (!["SHOWCASE", "FEEDBACK", "CONTRIBUTORS"].includes(project.intent)) throw new Error("Choose a valid project intent.");

    return repository.create(project);
  };
}
