import type { NextAuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import { login } from "../api/auth.api";
import { loginSchema } from "../schemas/auth.schema";

export const authOptions: NextAuthOptions = {
  providers: [
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        username: {
          label: "Username",
          type: "text",
        },
        password: {
          label: "Password",
          type: "password",
        },
      },
      // Gets the user and token from Express.
      async authorize(credentials) {
        console.log("Credentials received:", {
          username: credentials?.username,
          hasPassword: !!credentials?.password,
        });

        const validation = loginSchema.safeParse(credentials);

        if (!validation.success) {
          return null;
        }

        try {
          const response = await login(validation.data);
          const { user, token } = response.payload;
          if (!user || !token) {
            console.log("Missing user or token in response");
            return null;
          }

          return {
            ...user,
            token,
          };
        } catch (error) {
          console.error("Express login request failed:", error);
          throw error;
        }
      },
    }),
  ],

  session: {
    strategy: "jwt",
  },

  callbacks: {
    // Stores the role and user information in the JWT.
    async jwt({ token, user }) {
      if (user) {
        token.token = user.token;
        token.id = user.id;
        token.role = user.role;
        token.username = user.username;
        token.firstName = user.firstName;
        token.lastName = user.lastName;
        token.phone = user.phone;
        token.profilePhoto = user.profilePhoto;
        token.emailVerified = user.emailVerified;
        token.phoneVerified = user.phoneVerified;
      }

      return token;
    },
    // Transfers the user information into the session.
    async session({ session, token }) {
      if (session.user) {
        session.user.id = token.id;
        session.user.role = token.role;
        session.user.username = token.username;
        session.user.firstName = token.firstName;
        session.user.lastName = token.lastName;
        session.user.phone = token.phone;
        session.user.profilePhoto = token.profilePhoto;
        session.user.emailVerified = token.emailVerified;
        session.user.phoneVerified = token.phoneVerified;
      }

      return session;
    },
  },

  pages: {
    signIn: "/",
  },

  secret: process.env.NEXTAUTH_SECRET,
};
