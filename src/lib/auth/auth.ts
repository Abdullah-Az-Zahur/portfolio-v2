import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";
import { consumeRateLimit } from "@/lib/rate-limit/rateLimit";
import { adminLoginRateLimitPolicy } from "@/lib/rate-limit/policies";

export const { handlers, auth, signIn, signOut } = NextAuth({
  session: {
    strategy: "jwt",
    maxAge: 30 * 60, // 30 minutes
  },

  pages: {
    signIn: "/login",
  },

  callbacks: {
    authorized({ auth: session, request }) {
      const isLoginRoute = request.nextUrl.pathname === "/login";

      return isLoginRoute || Boolean(session?.user);
    },
  },

  providers: [
    Credentials({
      name: "Admin credentials",

      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },

      async authorize(credentials, request) {
        const email = process.env.ADMIN_EMAIL;
        const password = process.env.ADMIN_PASSWORD;

        if (!email || !password) return null;

        try {
          const rateLimit = await consumeRateLimit(
            request,
            adminLoginRateLimitPolicy,
          );
          if (!rateLimit.allowed) return null;
        } catch (error) {
          console.error("Failed to enforce admin login rate limit", error);
          return null;
        }

        if (credentials?.email !== email || credentials?.password !== password)
          return null;

        return {
          id: email,
          name: "Portfolio Admin",
          email,
        };
      },
    }),
  ],
});
