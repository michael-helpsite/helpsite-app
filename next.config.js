module.exports = {
  eslint: {
    // Warning: This allows production builds to successfully complete even if
    // your project has ESLint errors.
    ignoreDuringBuilds: true,
  },
  images: {
    domains: [
      "helpsite-uploads.s3.amazonaws.com",
      "s3.amazonaws.com",
      "dqs1ohfu95tqb.cloudfront.net",
    ],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "s3.amazonaws.com",
        pathname: "/helpsite-uploads/**",
      },
      {
        protocol: "https",
        hostname: "dqs1ohfu95tqb.cloudfront.net",
        pathname: "/**",
      },
    ],
  },
};
