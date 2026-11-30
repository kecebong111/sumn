import Link from "next/link";
import type { Project } from "../domain/project";
import { cookies, headers } from "next/headers";
import { LogoutButton } from "@/features/auth/presentation/logout-button";

const languages = ["All languages", "TypeScript", "Python", "Rust", "Go"];

export async function ProjectBoard({ projects, error = false, submitted = false }: { projects: Project[]; error?: boolean; submitted?: boolean }) {
  const session = await getCurrentUser();
  return (
    <div className="min-h-screen bg-[#10110f] text-[#f0f0e9]">
      <header className="border-b border-[#30352d]">
        <nav aria-label="Main navigation" className="mx-auto flex h-[68px] max-w-[1180px] items-center justify-between px-5 sm:px-8">
          <Link href="/" className="text-[17px] font-bold tracking-[-0.06em] text-[#f0f0e9]">sumn<span className="text-[#c6ed72]">.</span></Link>
          <div className="flex items-center gap-7 text-[13px] font-medium text-[#a4a79e]">
            <a className="min-h-11 content-center transition-colors hover:text-white" href="#projects">Projects</a>
            <a className="min-h-11 content-center transition-colors hover:text-white" href="https://github.com" target="_blank" rel="noreferrer">GitHub</a>
            {session ? <><span className="max-w-40 truncate text-[#a4a79e]" title={session.email}>{session.email}</span><LogoutButton /></> : <>
              <Link className="min-h-11 content-center transition-colors hover:text-white" href="/login">Log in</Link>
              <Link className="min-h-11 content-center transition-colors hover:text-white" href="/register">Join</Link>
            </>}
          </div>
        </nav>
      </header>

      <main>
        <section className="mx-auto max-w-[1180px] px-5 pb-[68px] pt-[72px] sm:px-8 sm:pt-[96px] sm:pb-[82px]">
          <div className="grid gap-10 md:grid-cols-[minmax(0,1fr)_auto] md:items-end">
            <div>
              <p className="mb-6 font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-[#c6ed72]">UGM · Computer Science</p>
              <h1 className="max-w-[760px] text-[42px] font-semibold leading-[1.04] tracking-[-0.055em] sm:text-[64px]">
                Open source,<br className="hidden sm:block" /> made around here.
              </h1>
              <p className="mt-6 max-w-[560px] text-[15px] leading-7 text-[#a4a79e] sm:text-base">
                A shared index of projects from the UGM computer science community. Find something useful, see how it works, or lend a hand.
              </p>
            </div>
            <Link href={session ? "/projects/new" : "/login?next=%2Fprojects%2Fnew"} className="inline-flex min-h-12 w-fit items-center justify-center rounded-md bg-[#c6ed72] px-5 text-sm font-semibold text-[#17200b] transition-colors hover:bg-[#d7f69a] active:bg-[#b6df5d]">
              Submit a project
            </Link>
          </div>
          <div className="mt-12 h-px w-full bg-[#30352d]" />
          <div className="mt-5 flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] text-[#777c72]">
            <span>COMMUNITY PROJECT INDEX</span>
            <span>Built by students, shared with students</span>
          </div>
        </section>

        <section id="projects" className="mx-auto max-w-[1180px] px-5 pb-24 sm:px-8">
          {submitted ? <p className="mb-5 border border-[#465431] bg-[#192012] px-4 py-3 text-sm text-[#d5e7ae]" role="status">Project submitted to the directory.</p> : null}
          <div className="flex flex-col gap-6 border-b border-[#30352d] pb-5 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#777c72]">Browse the directory</p>
              <h2 className="mt-2 text-2xl font-semibold tracking-[-0.04em]">Projects</h2>
            </div>
            <form action="#projects" className="grid grid-cols-1 gap-3 sm:grid-cols-[minmax(210px,1fr)_180px_auto]">
              <label className="sr-only" htmlFor="project-search">Search projects</label>
              <input id="project-search" name="q" placeholder="Search by project or language" className="h-11 min-w-0 rounded-md border border-[#3a4036] bg-[#171916] px-3.5 text-sm text-[#f0f0e9] placeholder:text-[#777c72] transition-colors hover:border-[#59614f] focus:border-[#c6ed72] focus:outline-none focus:ring-1 focus:ring-[#c6ed72]" />
              <label className="sr-only" htmlFor="language-filter">Filter by language</label>
              <select id="language-filter" name="language" className="h-11 rounded-md border border-[#3a4036] bg-[#171916] px-3.5 text-sm text-[#e1e3db] transition-colors hover:border-[#59614f] focus:border-[#c6ed72] focus:outline-none focus:ring-1 focus:ring-[#c6ed72]">
                {languages.map((language) => <option key={language}>{language}</option>)}
              </select>
              <button type="submit" className="h-11 rounded-md border border-[#3a4036] px-5 text-sm font-medium text-[#e1e3db] transition-colors hover:border-[#c6ed72] hover:text-[#c6ed72] active:bg-[#1d201c]">Search</button>
            </form>
          </div>

          {error ? (
            <div className="mt-7 border border-[#55463a] bg-[#201b16] px-6 py-10" role="alert">
              <h3 className="text-base font-semibold">Could not load projects</h3>
              <p className="mt-2 max-w-lg text-sm leading-6 text-[#b8aa98]">The project API is not responding. Refresh the page in a moment.</p>
            </div>
          ) : projects.length === 0 ? (
            <div className="mt-7 flex flex-col gap-7 border border-[#30352d] bg-[#141613] px-6 py-8 sm:flex-row sm:items-center sm:justify-between sm:px-8 sm:py-9">
              <div>
                <h3 className="text-lg font-semibold tracking-[-0.025em]">No projects here yet.</h3>
                <p className="mt-2 max-w-xl text-sm leading-6 text-[#a4a79e]">Add a project your classmates can use, learn from, or contribute to.</p>
              </div>
              <Link href={session ? "/projects/new" : "/login?next=%2Fprojects%2Fnew"} className="inline-flex min-h-11 w-fit items-center justify-center rounded-md border border-[#59614f] px-4 text-sm font-medium text-[#d5e7ae] transition-colors hover:border-[#c6ed72] hover:bg-[#1d201c]">{session ? "Add a project" : "Log in to add a project"}</Link>
            </div>
          ) : (
            <ul className="mt-2 divide-y divide-[#30352d]">
              {projects.map((project) => (
                <li key={project.id} className="grid gap-4 py-6 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-center">
                  <div className="min-w-0">
                    <h3 className="break-words text-[17px] font-semibold tracking-[-0.02em]">{project.name}</h3>
                    <p className="mt-2 max-w-3xl text-sm leading-6 text-[#a4a79e]">{project.description}</p>
                    <p className="mt-3 text-xs text-[#858a80]">{project.language}<span className="px-2 text-[#59614f]">/</span>submitted by {project.submittedBy}</p>
                  </div>
                  <a href={project.githubUrl} target="_blank" rel="noreferrer" className="inline-flex min-h-11 w-fit items-center text-sm font-medium text-[#c6ed72] underline-offset-4 transition-colors hover:text-[#d7f69a] hover:underline">View repository</a>
                </li>
              ))}
            </ul>
          )}
        </section>
      </main>

      <footer className="border-t border-[#30352d]">
        <div className="mx-auto flex max-w-[1180px] flex-col gap-2 px-5 py-6 text-xs text-[#858a80] sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <span className="font-semibold tracking-[-0.04em] text-[#c7cbc0]">sumn<span className="text-[#c6ed72]">.</span></span>
          <span>UGM computer science open-source directory</span>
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
    const result = await response.json() as { user: { id: string; email: string } | null };
    return result.user;
  } catch {
    return null;
  }
}
