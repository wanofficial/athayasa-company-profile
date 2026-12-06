import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  async redirects() {
    return [
      {
        source: "/about.html",
        destination: "/#about",
        permanent: true,
      },
      {
        source: "/projects.html",
        destination: "/#projects",
        permanent: true,
      },
      {
        source: "/contact.html",
        destination: "/#contact",
        permanent: true,
      },
    ];
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
