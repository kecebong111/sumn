import { NextRequest, NextResponse } from "next/server";
import { authService } from "@/lib/auth";

export const dynamic = "force-dynamic";

export async function POST(request: NextRequest) {
  const expectedOrigin = process.env.FRONTEND_ORIGIN ?? "http://localhost:3000";
  if (request.headers.get("origin") !== expectedOrigin) {
    return NextResponse.json({ error: "Request origin is not allowed." }, { status: 403 });
  }
  if (!authService) return NextResponse.json({ error: "Authentication is unavailable." }, { status: 503 });
  try {
    const body: unknown = await request.json();
    if (!body || typeof body !== "object") return NextResponse.json({ error: "Invalid request." }, { status: 400 });
    const { username, email, password } = body as Record<string, unknown>;
    if (typeof username !== "string" || username.length > 100 || typeof email !== "string" || email.length > 320 || typeof password !== "string" || password.length > 128) {
      return NextResponse.json({ error: "Username, email, and password are required." }, { status: 400 });
    }
    const result = await authService.register(username, email, password);
    const response = NextResponse.json({ user: result.user }, { status: 201 });
    response.cookies.set("sumn_session", result.session.token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      expires: result.session.expiresAt,
    });
    return response;
  } catch (error) {
    if (error && typeof error === "object" && "code" in error && error.code === "P2002") {
      return NextResponse.json({ error: "That email or username is already taken." }, { status: 409 });
    }
    const message = error instanceof Error ? error.message : "Unable to create account.";
    const conflict = message.includes("already exists") || message.includes("already taken");
    return NextResponse.json({ error: message }, { status: conflict ? 409 : 400 });
  }
}
