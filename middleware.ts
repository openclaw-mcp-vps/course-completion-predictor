import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";

export function middleware(request: NextRequest): NextResponse {
  const hasAccess = request.cookies.get("ccp_access")?.value === "granted";

  if (!hasAccess && request.nextUrl.pathname.startsWith("/dashboard")) {
    const unlockUrl = new URL("/unlock", request.url);
    unlockUrl.searchParams.set("next", request.nextUrl.pathname);
    return NextResponse.redirect(unlockUrl);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/dashboard/:path*"]
};
