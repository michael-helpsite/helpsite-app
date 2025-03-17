import NextAuth from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import api from "@/lib/axios"; // ✅ Import global Axios instance

const authOptions = {
  debug: true, // Enable debug mode for logging
  providers: [
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        try {
          console.log("Attempting login with:", credentials);

          // Use the global `api.ts` Axios instance
          const res = await api.post("/signin", { user: credentials });

          if (!res || !res.data) {
            console.error("Invalid API response");
            throw new Error("Invalid credentials");
          }

          console.log(res.data);

          // Extract JWT token from headers
          const authHeader = res.headers["authorization"];
          if (!authHeader || !authHeader.startsWith("Bearer ")) {
            throw new Error("Missing or invalid Authorization header");
          }

          const token = authHeader.split("Bearer ")[1];

          const user = res.data;
          user.token = token;

          console.log("User authenticated:", user);
          return user;
        } catch (error) {
          console.error("Login error:", error.response?.data || error.message);
          throw new Error("Login failed. Please check your credentials.");
        }
      },
    }),
  ],
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.accessToken = user.token;
        token.full_name = user.full_name;
        token.root_site = user.root_site;
      }
      return token;
    },
    async session({ session, token }) {
      session.accessToken = token.accessToken;
      session.full_name = token.full_name;
      session.root_site = token.root_site;
      return session;
    },
  },
  session: { strategy: "jwt" },
  secret: process.env.NEXTAUTH_SECRET,
};

const handler = NextAuth(authOptions);
export { handler as GET, handler as POST };
