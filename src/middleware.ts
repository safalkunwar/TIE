import { NextResponse, type NextRequest } from "next/server";
import { validSession } from "./lib/session";

export async function middleware(request: NextRequest) {
  const signedIn = await validSession(request.cookies.get("admin_token")?.value);
  const isLogin = request.nextUrl.pathname === "/admin";
  if (signedIn && isLogin) return NextResponse.redirect(new URL("/admin/dashboard", request.url));
  if (!signedIn && !isLogin) return NextResponse.redirect(new URL("/admin", request.url));
  return NextResponse.next();
}

export const config = { matcher: ["/admin/:path*"] };
