import { NextRequest, NextResponse } from "next/server";
import { authService } from "@/lib/auth";

export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  const token = request.cookies.get("sumn_session")?.value;
  if (!token || !authService) return NextResponse.json({ user: null });
  return NextResponse.json({ user: await authService.getSession(token) });
}
