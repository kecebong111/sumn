import { ProjectBoard } from "@/features/projects/presentation/project-board";
import type { Project } from "@/features/projects/domain/project";
import { headers } from "next/headers";

export default async function Home({ searchParams }: PageProps<"/">) {
  const params = await searchParams;
  const search = new URLSearchParams();
  const query = Array.isArray(params.q) ? params.q[0] : params.q;
  const language = Array.isArray(params.language) ? params.language[0] : params.language;
  const courseCode = Array.isArray(params.courseCode) ? params.courseCode[0] : params.courseCode;
  const intent = Array.isArray(params.intent) ? params.intent[0] : params.intent;
  const submitted = params.submitted === "1";
  if (query) search.set("q", query);
  if (language) search.set("language", language);
  if (courseCode) search.set("courseCode", courseCode);
  if (intent) search.set("intent", intent);
  let projects: Project[] = [];
  let loadFailed = false;
  try {
    const host = (await headers()).get("host");
    const baseUrl = process.env.API_URL ?? (host?.includes("localhost") ? "http://localhost:4000" : "http://127.0.0.1:4000");
    const response = await fetch(`${baseUrl}/api/projects?${search.toString()}`, { cache: "no-store" });
    if (!response.ok) {
      const detail = await response.text();
      console.error("Project directory API returned an error", response.status, detail);
      throw new Error(`Project API returned ${response.status}`);
    }
    const result = await response.json() as { data: Project[] };
    projects = result.data;
  } catch {
    loadFailed = true;
  }

  return <ProjectBoard projects={projects} error={loadFailed} submitted={submitted} query={query ?? ""} selectedLanguage={language ?? ""} selectedCourse={courseCode ?? ""} selectedIntent={intent ?? ""} />;
}
