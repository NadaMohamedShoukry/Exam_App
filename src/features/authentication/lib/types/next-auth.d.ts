import type { DefaultSession } from "next-auth";
import { IRole } from "./auth";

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
    role: IRole;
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
      role: IRole;
    } & DefaultSession["user"];
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    token: string;
    id: string;
    role: IRole;
    username: string;
    phone: string;
    firstName: string;
    lastName: string;
    profilePhoto?: string | null;
    emailVerified: boolean | null | Date;
    phoneVerified: boolean;
  }
}
