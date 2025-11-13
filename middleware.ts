// middleware.ts
import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import api from "./lib/api";

export async function middleware(req: NextRequest) {
  const cookie = req.cookies.get("JSESSIONID")?.value;

  // If no session cookie, redirect to login
  if (!cookie) {
    return NextResponse.redirect(new URL("/login", req.url));
  }

  // Optionally verify session validity via backend
  const res = await api("/auth/islogged", {
    headers: {
      cookie: `JSESSIONID=${cookie}`,
    },
    method: "GET",
  });

  // console.log("Middleware auth check status:", res);


  if (res.status !== 200) {
    return NextResponse.redirect(new URL("/login", req.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/dashboard/:path*", "/accounts/:path*", "/profile/:path*"], // protected routes
};
