import NextAuth from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";

const authOptions = {
  debug: true,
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

          const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/signin`, {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              Accept: "application/json",
            },
            body: JSON.stringify({ user: credentials })
          });

          if (!res.ok) {
            console.error(`Login failed: ${res.statusText}`);
            throw new Error("Invalid credentials");
          }

          // Extract JWT token from the `Authorization` header
          const authHeader = res.headers.get("Authorization");
          if (!authHeader || !authHeader.startsWith("Bearer ")) {
            throw new Error("Missing or invalid Authorization header");
          }

          const token = authHeader.split("Bearer ")[1];

          const user = await res.json();
          user.token = token; // Attach token to the user object

          console.log("User authenticated:", user);
          return user;
        } catch (error) {
          console.error("Login error:", error);
          throw new Error("Login failed. Please check your credentials.");
        }
      },
    }),
  ],
  callbacks: {
    // eslint-disable-next-line @typescript-eslint/ban-ts-comment
    // @ts-expect-error
    async jwt({ token, user }) {
      if (user) {
        token.accessToken = user.token;
      }
      return token;
    },
    // eslint-disable-next-line @typescript-eslint/ban-ts-comment
    // @ts-expect-error
    async session({ session, token }) {
      session.accessToken = token.accessToken;
      return session;
    },
  },
  session: { strategy: "jwt" },
  secret: process.env.NEXTAUTH_SECRET,
};

// eslint-disable-next-line @typescript-eslint/ban-ts-comment
// @ts-expect-error
const handler = NextAuth(authOptions);
export { handler as GET, handler as POST };
