import "server-only";

import { getToken } from "next-auth/jwt";
import { headers } from "next/headers";

export async function getAccessToken() {
  const headersList = await headers();

  const token = await getToken({
    req: {
      headers: {
        cookie: headersList.get("cookie") ?? "",
      },
    } as never,
    secret: process.env.NEXTAUTH_SECRET,
  });

  return typeof token?.token === "string" ? token.token : null;
}
