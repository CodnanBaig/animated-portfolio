import { NextResponse, type NextRequest } from "next/server";

const subpaths = new Set(["/streetfighter", "/lamartiniere3d"]);

export function middleware(request: NextRequest) {
  const { pathname, search } = request.nextUrl;
  if (subpaths.has(pathname)) {
    const location = new URL(`${pathname}/${search}`, request.url).toString();
    return new NextResponse(null, {
      status: 308,
      headers: { Location: location },
    });
  }
  return NextResponse.next();
}

export const config = {
  matcher: ["/streetfighter", "/lamartiniere3d"],
};
