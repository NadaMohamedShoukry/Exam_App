import "server-only";

import { getToken } from "next-auth/jwt";
import { cookies, headers } from "next/headers";

export async function getAccessToken() {
  //Gets the current request's cookies
  const cookieStore = await cookies();
  // Gets the current request's headers
  const headersList = await headers();

  // Picks the cookie name: __Secure- prefixed (HTTPS) or plain (local HTTP)
  // startsWith: also matches chunked cookies (.0, .1, ...)
  const secureCookie = cookieStore
    .getAll()
    .some((c) => c.name.startsWith("__Secure-next-auth.session-token"));

  // Find and dcrypt cookie
  const token = await getToken({
    req: { cookies: cookieStore, headers: headersList } as never,
    secret: process.env.NEXTAUTH_SECRET,
    secureCookie,
  });

  console.log("Cookie exists:", !!cookies);
  console.log("JWT decoded:", !!token);
  console.log("Express token exists:", !!token?.token);

  return typeof token?.token === "string" ? token.token : null;
}
