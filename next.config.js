module.exports = {
  eslint: {
    // Warning: This allows production builds to successfully complete even if
    // your project has ESLint errors.
    ignoreDuringBuilds: true,
  },
  images: {
    // Allow loading images from your S3 bucket
    domains: ["helpsite-uploads.s3.amazonaws.com", "s3.amazonaws.com"],
  },
};
