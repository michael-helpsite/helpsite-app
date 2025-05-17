import { withAuth } from "next-auth/middleware";

export default withAuth({
  pages: {
    signIn: "/", // Redirects unauthorized users to login page
  },
});

export const config = {
  matcher: ["/sites/:path*", "/settings/:path*"],
};
