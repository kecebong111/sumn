"use server";

import { redirect } from "next/navigation";
import { cookies } from "next/headers";
import { headers } from "next/headers";

export async function submitProject(formData: FormData) {
  const fields = ["name", "description", "githubUrl", "language", "intent", "courseCode", "courseSemester"] as const;
  const project = Object.fromEntries(fields.map((field) => [field, String(formData.get(field) ?? "")]));

  try {
    const apiUrl = process.env.API_URL ?? "http://localhost:4000";
    const cookieHeader = (await cookies()).toString();
    const incomingHeaders = await headers();
    const response = await fetch(`${apiUrl}/api/projects`, {
      method: "POST",
      headers: {
        "content-type": "application/json",
        cookie: cookieHeader,
        origin: process.env.FRONTEND_ORIGIN ?? `${incomingHeaders.get("x-forwarded-proto") ?? "http"}://${incomingHeaders.get("host") ?? "localhost:3000"}`,
      },
      body: JSON.stringify(project),
      cache: "no-store",
    });
    if (!response.ok) {
      const result = await response.json() as { error?: string };
      if (response.status === 401) redirect("/login?next=%2Fprojects%2Fnew");
      redirect(`/projects/new?error=${encodeURIComponent(result.error ?? "Could not submit the project.")}`);
    }
  } catch (error) {
    if (error && typeof error === "object" && "digest" in error) throw error;
    redirect("/projects/new?error=The%20API%20could%20not%20be%20reached.");
  }

  redirect("/?submitted=1");
}
