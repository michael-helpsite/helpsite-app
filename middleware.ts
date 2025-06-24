import { withAuth } from "next-auth/middleware";

export default withAuth({
  callbacks: {
    authorized({ token }) {
      return !!token;
    },
  },
  pages: {
    signIn: "/",
    error: "/",
  },
});

export const config = {
  matcher: ["/sites/:path*", "/settings/:path*"],
};
