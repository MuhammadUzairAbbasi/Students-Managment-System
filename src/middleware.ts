import { NextResponse } from "next/server";
import { NextRequest } from "next/server";
import jwt from "jsonwebtoken";
import { url } from "inspector";

export function middleware(req: NextRequest) {
  const token = req.cookies.get("token")?.value;

  const publicPaths = ["/auth/login"];

  if (token && !publicPaths.includes(req.nextUrl.pathname)) {
    return NextResponse.next();
  } else {
    return NextResponse.redirect(new URL("/auth/login", req.nextUrl));
  }
}

export const config = {
  matcher: ["/superadmin/:path*"],
};
