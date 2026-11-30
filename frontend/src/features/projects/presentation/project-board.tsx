import Link from "next/link";
import type { Project } from "../domain/project";
import { cookies, headers } from "next/headers";
import { LogoutButton } from "@/features/auth/presentation/logout-button";
import Image from "next/image";
import { AnimatedLandscape } from "./animated-landscape";
import { courses, projectIntents } from "../domain/courses";

// The original landscape is a product-specific UGM foothill motif; restrained motion on
// clouds, sun and river gives the hero a living atmosphere without competing with search.

const languages = ["All languages", "TypeScript", "Python", "Rust", "Go"];

export async function ProjectBoard({ projects, error = false, submitted = false, query = "", selectedLanguage = "", selectedCourse = "", selectedCourseSemester = "", selectedIntent = "" }: { projects: Project[]; error?: boolean; submitted?: boolean; query?: string; selectedLanguage?: string; selectedCourse?: string; selectedCourseSemester?: string; selectedIntent?: string }) {
  const session = await getCurrentUser();
  const projectCount = projects.length;
  return (
    <div className="min-h-screen bg-[#eaf3e9] text-[#173b32]">
        <header className="absolute inset-x-0 top-0 z-20 px-4 pt-4 sm:px-8 sm:pt-6">
        <nav aria-label="Main navigation" className="mx-auto flex min-h-[68px] max-w-[1320px] flex-wrap items-center justify-between gap-x-6 gap-y-2 rounded-2xl border border-[#d9c995]/70 bg-[#fff8e4]/95 px-4 py-3 shadow-[0_12px_36px_rgba(31,72,61,0.12)] sm:px-7">
          <Link href="/" className="font-serif text-[25px] font-bold tracking-[-0.055em] text-[#17463e]">sumn<span className="text-[#bd742c]">.</span></Link>
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm font-medium text-[#244d43] sm:gap-x-7">
            <a className="min-h-11 content-center transition-colors hover:text-[#a34f2e]" href="#projects">Projects</a>
            <a className="min-h-11 content-center transition-colors hover:text-[#a34f2e]" href="https://github.com" target="_blank" rel="noreferrer">GitHub</a>
            {session ? <><span className="max-w-32 truncate" title={session.username}>{session.username}</span><LogoutButton /></> : <>
              <Link className="min-h-11 content-center transition-colors hover:text-[#a34f2e]" href="/login">Log in</Link>
              <Link className="min-h-11 content-center rounded-lg bg-[#225b50] px-4 text-[#fff9e9] transition-colors hover:bg-[#17463e]" href="/register">Join sumn</Link>
            </>}
          </div>
        </nav>
      </header>

      <main>
        <section className="relative isolate flex min-h-[720px] items-center overflow-hidden bg-[#b8e1df] px-5 pb-16 pt-36 sm:min-h-[820px] sm:px-10 sm:pt-40">
          <AnimatedLandscape />
          <div className="mx-auto w-full max-w-[1240px] pb-20 text-center">
            <p className="mx-auto w-fit bg-[#f7f0d9]/95 px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#244d43]">A living directory · UGM computer science</p>
            <h1 className="mx-auto mt-6 max-w-[1000px] font-serif text-[clamp(3.6rem,9.3vw,8.2rem)] font-semibold leading-[0.94] tracking-[-0.055em] text-[#17463e]">Ideas take root<br className="hidden sm:block" /> around here.</h1>
            <p className="mx-auto mt-7 max-w-[620px] bg-[#f7f0d9]/95 px-4 py-3 text-base leading-7 text-[#173b32] sm:text-lg sm:leading-8">A shared home for the open-source work growing in our community. Find a project, learn from it, or help it flourish.</p>
            <Link href={session ? "/projects/new" : "/login?next=%2Fprojects%2Fnew"} className="mt-8 inline-flex min-h-12 items-center justify-center rounded-xl border border-[#17463e] bg-[#225b50] px-6 text-sm font-semibold text-[#fff9e9] shadow-[0_6px_0_#17463e] transition hover:-translate-y-0.5 hover:bg-[#17463e] active:translate-y-0 active:shadow-none">Share a project</Link>
          </div>
          <span className="absolute bottom-7 left-5 bg-[#f7f0d9]/90 px-2 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-[#244d43] sm:left-10">Built in the UGM CS community</span>
          <span className="absolute bottom-7 right-5 bg-[#f7f0d9]/90 px-2 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-[#244d43] sm:right-10">Open source, grown together</span>
        </section>

        <section className="relative overflow-hidden bg-[#f7f0d9] px-5 py-16 sm:px-10 sm:py-24">
          <div className="mx-auto grid max-w-[1240px] items-center gap-12 lg:grid-cols-[minmax(0,0.9fr)_minmax(300px,1.1fr)] lg:gap-20">
            <div className="relative border-y border-[#c8a85a] bg-[#fff9e9] px-6 py-9 shadow-[0_16px_50px_rgba(83,99,67,0.09)] sm:px-10 sm:py-12">
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#a34f2e]">A small place for big ideas</p>
              <h2 className="mt-4 font-serif text-4xl leading-tight tracking-[-0.04em] text-[#17463e] sm:text-5xl">Made by students,<br />shared with everyone.</h2>
              <p className="mt-5 max-w-xl text-base leading-7 text-[#31564b]">Sumn brings UGM computer science projects into one easy-to-browse directory. Discover what classmates are building and find a place to contribute.</p>
              <a href="#projects" className="mt-7 inline-flex min-h-11 items-center font-semibold text-[#8d482e] underline decoration-[#c68b43] underline-offset-4 hover:text-[#633821]">Browse the directory</a>
            </div>
            <Image src="/sumn-landscape.svg" alt="A Joglo pavilion set among green foothills and rice terraces" width={1800} height={1000} className="h-auto w-full rounded-[2rem_0.5rem_2rem_0.5rem] border border-[#bca45f]" />
          </div>
        </section>

        <section id="projects" className="bg-[#e8f1e8] px-5 py-16 sm:px-10 sm:py-24">
          <div className="mx-auto max-w-[1240px]">
            {submitted ? <p className="mb-5 border border-[#527b62] bg-[#f6f4dc] px-4 py-3 text-sm text-[#244d43]" role="status">Project submitted to the directory.</p> : null}
            <div className="grid gap-7 border-b border-[#9db6a2] pb-7 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#8d482e]">The community shelf · {projectCount} {projectCount === 1 ? "result" : "results"}</p>
                <h2 className="mt-3 font-serif text-4xl tracking-[-0.04em] text-[#17463e] sm:text-5xl">Browse the projects</h2>
              </div>
              <form action="/" className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-[minmax(200px,1fr)_190px_220px_190px_auto]">
                <label className="sr-only" htmlFor="project-search">Search projects</label>
                <input id="project-search" name="q" placeholder="Search projects or languages" defaultValue={query} className="h-12 min-w-0 rounded-lg border border-[#637e69] bg-[#fff9e9] px-3.5 text-sm text-[#173b32] placeholder:text-[#536b5d] hover:border-[#315e50] focus:border-[#17463e] focus:outline-none focus:ring-2 focus:ring-[#4b8067]" />
                <label className="sr-only" htmlFor="language-filter">Filter by language</label>
                <select id="language-filter" name="language" defaultValue={selectedLanguage} className="h-12 rounded-lg border border-[#637e69] bg-[#fff9e9] px-3.5 text-sm text-[#173b32] hover:border-[#315e50] focus:border-[#17463e] focus:outline-none focus:ring-2 focus:ring-[#4b8067]">
                  {languages.map((language) => <option key={language} value={language === "All languages" ? "" : language}>{language}</option>)}
                </select>
                <label className="sr-only" htmlFor="course-filter">Filter by course</label>
                <select id="course-filter" name="courseCode" defaultValue={selectedCourse} className="h-12 min-w-0 rounded-lg border border-[#637e69] bg-[#fff9e9] px-3.5 text-sm text-[#173b32] hover:border-[#315e50] focus:border-[#17463e] focus:outline-none focus:ring-2 focus:ring-[#4b8067]">
                  <option value="">All courses</option>
                  {courses.map((course) => <option key={course.code} value={course.code}>{course.name} ({course.code})</option>)}
                </select>
                <label className="sr-only" htmlFor="intent-filter">Filter by project intent</label>
                <select id="intent-filter" name="intent" defaultValue={selectedIntent} className="h-12 min-w-0 rounded-lg border border-[#637e69] bg-[#fff9e9] px-3.5 text-sm text-[#173b32] hover:border-[#315e50] focus:border-[#17463e] focus:outline-none focus:ring-2 focus:ring-[#4b8067]">
                  <option value="">All project modes</option>
                  {projectIntents.map((intent) => <option key={intent.value} value={intent.value}>{intent.label}</option>)}
                </select>
                <button type="submit" className="h-12 rounded-lg bg-[#225b50] px-5 text-sm font-semibold text-[#fff9e9] transition-colors hover:bg-[#17463e] active:bg-[#123a33]">Search</button>
              </form>
            </div>

            {error ? (
              <div className="mt-7 border border-[#aa7051] bg-[#fff3df] px-6 py-10" role="alert">
                <h3 className="font-serif text-xl text-[#703e2c]">Could not load projects</h3>
                <p className="mt-2 max-w-lg text-sm leading-6 text-[#594c3f]">The project directory could not connect right now. Refresh the page in a moment.</p>
              </div>
            ) : projects.length === 0 ? (
              <div className="mt-7 flex flex-col gap-7 border border-[#a1b7a3] bg-[#fff9e9] px-6 py-8 sm:flex-row sm:items-center sm:justify-between sm:px-8 sm:py-9">
                <div>
                  <h3 className="font-serif text-2xl text-[#17463e]">{query || selectedLanguage || selectedCourse || selectedCourseSemester || selectedIntent ? "No projects match those filters." : "The first seed is yours."}</h3>
                  <p className="mt-2 max-w-xl text-sm leading-6 text-[#456255]">{query || selectedLanguage || selectedCourse || selectedCourseSemester || selectedIntent ? "Try another search or clear a filter to see more projects." : "Add a project your classmates can use, learn from, or contribute to."}</p>
                </div>
                {query || selectedLanguage || selectedCourse || selectedIntent ? <Link href="/" className="inline-flex min-h-11 w-fit items-center justify-center rounded-lg border border-[#315e50] px-4 text-sm font-semibold text-[#225b50] transition-colors hover:bg-[#e8f1e8]">Clear filters</Link> : <Link href={session ? "/projects/new" : "/login?next=%2Fprojects%2Fnew"} className="inline-flex min-h-11 w-fit items-center justify-center rounded-lg border border-[#315e50] px-4 text-sm font-semibold text-[#225b50] transition-colors hover:bg-[#e8f1e8]">{session ? "Add a project" : "Log in to add a project"}</Link>}
              </div>
            ) : (
              <ul className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
                {projects.map((project, index) => (
                  <li key={project.id} className={`min-w-0 border border-[#b6c4aa] bg-[#fff9e9] p-5 sm:p-6 ${index % 3 === 1 ? "rounded-[2.2rem_0.5rem_2.2rem_0.5rem]" : "rounded-[0.5rem_2.2rem_0.5rem_2.2rem]"}`}>
                    <div className="flex h-full min-h-[210px] flex-col">
                      <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#8d482e]">{project.language}</span>
                      {project.courseName ? <p className="mt-2 text-xs font-medium text-[#536b5d]">{project.courseCode} · {project.courseName}</p> : null}
                      <p className="mt-2 text-xs font-semibold text-[#315e50]">{projectIntents.find((intent) => intent.value === project.intent)?.label ?? "Showcase"}</p>
                      <h3 className="mt-3 break-words font-serif text-2xl leading-tight tracking-[-0.025em] text-[#17463e]">{project.name}</h3>
                      <p className="mt-3 line-clamp-3 text-sm leading-6 text-[#456255]">{project.description}</p>
                      <div className="mt-auto flex flex-wrap items-end justify-between gap-3 pt-5">
                        <span className="max-w-[55%] break-words text-xs text-[#536b5d]">grown by <strong className="font-semibold text-[#244d43]">{project.submittedBy}</strong></span>
                        <a href={project.githubUrl} target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center font-semibold text-[#8d482e] underline decoration-[#c68b43] underline-offset-4 transition-colors hover:text-[#633821]">View repository</a>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </section>
      </main>

      <footer className="border-t border-[#c8b97f] bg-[#f7f0d9]">
        <div className="mx-auto flex max-w-[1240px] flex-col gap-2 px-5 py-7 text-sm text-[#456255] sm:flex-row sm:items-center sm:justify-between sm:px-10">
          <span className="font-serif text-lg font-bold tracking-[-0.04em] text-[#17463e]">sumn<span className="text-[#bd742c]">.</span></span>
          <span>UGM computer science projects, grown in the open.</span>
        </div>
      </footer>
    </div>
  );
}

async function getCurrentUser() {
  const [cookieStore, requestHeaders] = await Promise.all([cookies(), headers()]);
  const host = requestHeaders.get("host");
  const apiUrl = process.env.API_URL ?? (host?.includes("localhost") ? "http://localhost:4000" : "http://127.0.0.1:4000");
  try {
    const response = await fetch(`${apiUrl}/api/auth/me`, {
      headers: { cookie: cookieStore.toString() },
      cache: "no-store",
    });
    if (!response.ok) return null;
    const result = await response.json() as { user: { id: string; username: string } | null };
    return result.user;
  } catch {
    return null;
  }
}
