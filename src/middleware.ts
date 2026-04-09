import { withAuth } from "next-auth/middleware";
import { NextResponse } from "next/server";

export default withAuth(
  function middleware(req) {
    const { pathname } = req.nextUrl;
    const token = req.nextauth.token;

    // Protect admin routes — only users with role "admin" can access
    if (pathname.startsWith("/dashboard/admin") && token?.role !== "admin") {
      return NextResponse.redirect(new URL("/dashboard", req.url));
    }

    return NextResponse.next();
  },
  {
    callbacks: {
      // Return true if the user is authenticated (has a token)
      authorized: ({ token }) => !!token,
    },
  }
);

// Apply middleware to these routes
export const config = {
  matcher: ["/dashboard/:path*"],
};
