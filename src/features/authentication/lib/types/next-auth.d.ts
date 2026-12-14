import type { DefaultSession } from "next-auth";

declare module "next-auth" {
  interface User {
    token: string;
    username: string;
    phone: string;
    firstName: string;
    lastName: string;
    profilePhoto?: string | null;
    emailVerified: boolean | null | Date;
    phoneVerified: boolean;
    role: string;
  }

  interface Session {
    user: {
      id: string;
      username: string;
      phone: string;
      firstName: string;
      lastName: string;
      profilePhoto?: string | null;
      emailVerified: boolean | null | Date;
      phoneVerified: boolean;
      role: string;
    } & DefaultSession["user"];
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    token: string;
    id: string;
    role: string;
    username: string;
    phone: string;
    firstName: string;
    lastName: string;
    profilePhoto?: string | null;
    emailVerified: boolean | null | Date;
    phoneVerified: boolean;
  }
}
