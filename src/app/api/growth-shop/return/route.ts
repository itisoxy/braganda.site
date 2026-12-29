import { baseUrl, isSessionId, SESSION_COOKIE } from "@/lib/growth-shop/config";
import { NextResponse } from "next/server";

// Moves the order key out of the address bar and into an HTTP-only cookie, so it never reaches analytics.
export async function GET(request: Request) {
  const id = new URL(request.url).searchParams.get("session_id");
  const res = NextResponse.redirect(`${baseUrl}/growth-shop/welcome`, 303);
  res.headers.set("Referrer-Policy", "no-referrer");
  res.headers.set("Cache-Control", "no-store");
  if (isSessionId(id)) res.cookies.set(SESSION_COOKIE, id, { httpOnly: true, sameSite: "lax", secure: baseUrl.startsWith("https"), path: "/", maxAge: 60 * 60 * 24 * 7 });
  return res;
}
