import curriculum2026 from "../../../../../frontend/src/features/projects/domain/courses-2026.json";

export type Course = { code: string; name: string; semester: number; alsoSemesters?: number[]; category?: string; credits?: number };

export const courses: Course[] = curriculum2026;

export const projectIntents = [
  { value: "SHOWCASE", label: "Showcase" },
  { value: "FEEDBACK", label: "Looking for feedback" },
  { value: "CONTRIBUTORS", label: "Open for contributors" },
] as const;
