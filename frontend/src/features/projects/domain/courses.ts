export type Course = { code: string; name: string; semester: number; alsoSemesters?: number[]; category?: string; credits?: number };

import curriculum2026 from "./courses-2026.json";

export const courses: Course[] = curriculum2026;

// Catalogue sourced from the public CS UGM curriculum site, retrieved Dec 2026.
// Reference: https://csugm.omahti.com/?kurikulum=%222026%22
export const projectIntents = [
  { value: "SHOWCASE", label: "Showcase" },
  { value: "FEEDBACK", label: "Looking for feedback" },
  { value: "CONTRIBUTORS", label: "Open for contributors" },
] as const;
