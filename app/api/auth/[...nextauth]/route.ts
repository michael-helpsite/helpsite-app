import NextAuth from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import api from "@/lib/axios";

const authOptions = {
  debug: true,
  providers: [
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
        otp_attempt: { label: "OTP Attempt", type: "text" },
        // ✅ include remember_me so we can forward to Rails/Devise
        remember_me: { label: "Remember me", type: "text" }, // "1" or "0"
      },
      async authorize(credentials) {
        try {
          // ✅ forward remember_me and allow cookies so Rails can set its remember cookie
          const res = await api.post(
            "/api/login",
            {
              user: {
                email: credentials?.email,
                password: credentials?.password,
                otp_attempt: credentials?.otp_attempt,
                remember_me: credentials?.remember_me, // <- important
              },
            },
            { withCredentials: true },
          );

          if (!res || !res.data) {
            throw new Error("Invalid credentials");
          }

          const authHeader = res.headers?.["authorization"];
          if (!authHeader || !authHeader.startsWith("Bearer ")) {
            throw new Error("Missing or invalid Authorization header");
          }

          const token = authHeader.split("Bearer ")[1];

          const user = res.data;
          user.token = token;
          return user;
        } catch (error: any) {
          // Surface server-provided error when available
          const msg =
            error?.response?.data?.error || error?.message || "Login failed";
          throw new Error(msg);
        }
      },
    }),
  ],
  callbacks: {
    async jwt({ token, trigger, session, user }: any) {
      if (user) {
        token.accessToken = user.token;
        token.full_name = user.full_name;
        token.email = user.email;
        token.site_id = user.root_site;
        token.is_invited = user.is_invited;
        token.stripe_customer_id = user.stripe_customer_id;
        token.account_id = user.account_id;
        token.user_id = user.id;
        token.credentials = {};
      }

      if (trigger === "update" && session?.credentials) {
        token.site_id = session.site_id;
        token.credentials = session.credentials;
      }

      return token;
    },
    async session({ session, token }: any) {
      session.accessToken = token.accessToken;
      session.full_name = token.full_name;
      session.site_id = token.site_id;
      session.is_invited = token.is_invited;
      session.stripe_customer_id = token.stripe_customer_id;
      session.email = token.email;
      session.account_id = token.account_id;
      session.credentials = token.credentials;
      session.user_id = token.user_id;
      return session;
    },
  },
  session: { strategy: "jwt", maxAge: 30 * 24 * 60 * 60 },
  secret: process.env.NEXTAUTH_SECRET,
};

// @ts-ignore
const handler = NextAuth(authOptions);
export { handler as GET, handler as POST };
