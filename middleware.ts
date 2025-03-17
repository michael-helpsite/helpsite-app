import { withAuth } from "next-auth/middleware";

export default withAuth({
  pages: {
    signIn: "/login", // Redirects unauthorized users to login page
  },
});

export const config = {
  matcher: ["/sites/:path*"], // Protect all routes under `/sites/`
};
