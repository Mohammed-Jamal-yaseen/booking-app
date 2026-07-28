import { NextResponse, type NextRequest } from "next/server";

const publicPaths = ["/login", "/register", "/forgot-password", "/reset-password", "/verify-email"];

export default async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const isPublic = publicPaths.some((p) => pathname.startsWith(p));
  const isAuthPage = pathname.startsWith("/login") || pathname.startsWith("/register");
  const isDashboard = pathname.startsWith("/dashboard");

  if (!isAuthPage && !isDashboard) return NextResponse.next();

  const sessionToken = request.cookies.get("better-auth.session_token")?.value;
  const session = !!sessionToken;

  if (isAuthPage && session) {
    return NextResponse.redirect(new URL("/", request.url));
  }

  if (isDashboard && !session) {
    const loginUrl = new URL("/login", request.url);
    loginUrl.searchParams.set("redirect", pathname);
    return NextResponse.redirect(loginUrl);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next|api/auth|images|favicon.ico|assist).*)"],
};
