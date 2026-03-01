import { withAuth } from "next-auth/middleware";
import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export default withAuth(
  function middleware(req: NextRequest & { nextauth: { token: any } }) {
    const { pathname, origin } = req.nextUrl;
    const token = req.nextauth.token;

    /* =========================
       NOT AUTHENTICATED
    ========================= */
    if (!token) {
      return NextResponse.redirect(new URL("/auth", origin));
    }

    /* =========================
       UNAUTHORIZED ACCESS
    ========================= */
    if (pathname.startsWith("/admin") && token.role !== "ADMIN") {
      const logoutUrl = new URL("/api/auth/signout", origin);
      logoutUrl.searchParams.set("callbackUrl", "/unauthorized");

      return NextResponse.redirect(logoutUrl);
    }

    return NextResponse.next();
  },
  {
    callbacks: {
      authorized: ({ token }) => !!token,
    },
  },
);

export const config = {
  matcher: ["/admin/:path*", "/dashboard/:path*", "/profile/:path*"],
};
