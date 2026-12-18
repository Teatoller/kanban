import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(request: NextRequest) {
  // For now, we use a hardcoded cookie to simulate auth
  const session = request.cookies.get("session");

  if (!session) {
    // Redirect to a "login" page if no session
    return NextResponse.redirect(new URL("/login", request.url));
  }

  return NextResponse.next();
}

// Only run middleware on these paths
export const config = {
  matcher: ["/board/:path*"],
};