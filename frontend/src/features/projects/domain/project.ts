export type Project = {
  id: string;
  name: string;
  description: string;
  githubUrl: string;
  language: string;
  submittedBy: string;
  submittedById: string | null;
  intent: string;
  courseCode: string | null;
  courseName: string | null;
};
