import dotenv from "dotenv";
import path from "node:path";
import { NextRequest, NextResponse } from "next/server";
import { createListProjects, createProject } from "@/features/projects/application/list-projects";
import { PrismaProjectRepository } from "@/features/projects/infrastructure/prisma-project-repository";
import { EmptyProjectRepository } from "@/features/projects/infrastructure/empty-project-repository";
import { prisma } from "@/lib/prisma";
import { authService } from "@/lib/auth";
import { courses, projectIntents } from "@/features/projects/domain/courses";

export const dynamic = "force-dynamic";

dotenv.config({ path: path.resolve(process.cwd(), "../.env") });

export async function GET(request: NextRequest) {
  const repository = prisma
    ? new PrismaProjectRepository(prisma)
    : new EmptyProjectRepository();

  try {
    const listProjects = createListProjects(repository);
    const data = await listProjects({
      query: request.nextUrl.searchParams.get("q") ?? undefined,
      language: request.nextUrl.searchParams.get("language") ?? undefined,
      courseCode: request.nextUrl.searchParams.get("courseCode") ?? undefined,
      intent: request.nextUrl.searchParams.get("intent") ?? undefined,
    });
    return NextResponse.json({ data });
  } catch (error) {
    if (error instanceof Error && error.message.startsWith("Choose ")) {
      return NextResponse.json({ error: error.message }, { status: 400 });
    }
    return NextResponse.json({ error: "Unable to load projects." }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  const expectedOrigin = process.env.FRONTEND_ORIGIN ?? "http://localhost:3000";
  if (request.headers.get("origin") !== expectedOrigin) {
    return NextResponse.json({ error: "Request origin is not allowed." }, { status: 403 });
  }
  if (!prisma) {
    return NextResponse.json({ error: "Database is not configured." }, { status: 503 });
  }

  const token = request.cookies.get("sumn_session")?.value;
  const user = token && authService ? await authService.getSession(token) : null;
  if (!user) return NextResponse.json({ error: "Log in to submit a project." }, { status: 401 });

  try {
    const body: unknown = await request.json();
    if (!body || typeof body !== "object" || Array.isArray(body)) {
      return NextResponse.json({ error: "Invalid project data." }, { status: 400 });
    }
    const input = body as Record<string, unknown>;
    const fields = ["name", "description", "githubUrl", "language", "intent"] as const;
    if (!fields.every((field) => typeof input[field] === "string")) {
      return NextResponse.json({ error: "All fields are required." }, { status: 400 });
    }
    if (input.courseCode !== undefined && typeof input.courseCode !== "string") {
      return NextResponse.json({ error: "Invalid course selection." }, { status: 400 });
    }
    if (input.courseSemester !== undefined && (typeof input.courseSemester !== "string" || !/^[1-7]$/.test(input.courseSemester))) {
      return NextResponse.json({ error: "Choose a valid semester." }, { status: 400 });
    }
    const intent = projectIntents.find((option) => option.value === input.intent);
    const course = typeof input.courseCode === "string" ? courses.find((option) => option.code === input.courseCode) : undefined;
    if (input.courseCode && !course) return NextResponse.json({ error: "Choose a course from the curriculum list." }, { status: 400 });
    const availableSemesters = course ? [course.semester, ...(course.alsoSemesters ?? [])] : [];
    if (course && !availableSemesters.includes(Number(input.courseSemester))) return NextResponse.json({ error: "Choose a course from the selected semester." }, { status: 400 });
    const repository = new PrismaProjectRepository(prisma);
    const project = await createProject(repository)({
      name: input.name as string,
      description: input.description as string,
      githubUrl: input.githubUrl as string,
      language: input.language as string,
      submittedBy: user.username,
      submittedById: user.id,
      intent: intent?.value ?? "",
      courseCode: course?.code ?? null,
      courseName: course ? `S${course.semester} · ${course.name}` : null,
    });
    return NextResponse.json({ data: project }, { status: 201 });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unable to save project.";
    const status = message.startsWith("Unable to") ? 500 : 400;
    return NextResponse.json({ error: message }, { status });
  }
}
