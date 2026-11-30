import { NextRequest, NextResponse } from "next/server";
import { authService } from "@/lib/auth";

export const dynamic = "force-dynamic";

export async function POST(request: NextRequest) {
  const expectedOrigin = process.env.FRONTEND_ORIGIN ?? "http://localhost:3000";
  if (request.headers.get("origin") !== expectedOrigin) {
    return NextResponse.json({ error: "Request origin is not allowed." }, { status: 403 });
  }
  const token = request.cookies.get("sumn_session")?.value;
  if (token && authService) await authService.logout(token);
  const response = NextResponse.json({ ok: true });
  response.cookies.set("sumn_session", "", { httpOnly: true, sameSite: "lax", path: "/", maxAge: 0 });
  return response;
}
