import { auth } from "@/auth/edge";

export default auth((req) => {
  const path = req.nextUrl.pathname;
  if (path.startsWith("/dashboard") && !req.auth) {
    const url = new URL("/login", req.nextUrl.origin);
    url.searchParams.set("callbackUrl", path);
    return Response.redirect(url);
  }
});

export const config = {
  matcher: ["/dashboard/:path*"],
};
