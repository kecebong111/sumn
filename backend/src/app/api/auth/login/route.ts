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
    const { email, password } = body as Record<string, unknown>;
    if (typeof email !== "string" || email.length > 320 || typeof password !== "string" || password.length > 128) {
      return NextResponse.json({ error: "Email and password are required." }, { status: 400 });
    }
    const result = await authService.login(email, password);
    const response = NextResponse.json({ user: result.user });
    response.cookies.set("sumn_session", result.session.token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      expires: result.session.expiresAt,
    });
    return response;
  } catch {
    return NextResponse.json({ error: "Email or password is incorrect." }, { status: 401 });
  }
}
