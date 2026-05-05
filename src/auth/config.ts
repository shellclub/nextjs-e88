import type { NextAuthConfig } from "next-auth";

export const authConfig = {
  trustHost: true,
  session: { strategy: "jwt" },
  pages: {
    signIn: "/login",
  },
  callbacks: {
    jwt({ token, user }) {
      if (user && "id" in user && user.id) {
        token.id = user.id as string;
        token.username = (user as { username?: string }).username ?? "";
      }
      return token;
    },
    session({ session, token }) {
      if (session.user) {
        session.user.id = String(token.id ?? "");
        session.user.username = String(token.username ?? "");
      }
      return session;
    },
  },
} satisfies Omit<NextAuthConfig, "providers">;
