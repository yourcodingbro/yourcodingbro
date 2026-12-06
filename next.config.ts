import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const nextConfig: NextConfig = {
  // Retired pages. About had no replacement page: who I am and how I work now live on the homepage.
  async redirects() {
    return [
      { source: "/rolam", destination: "/", permanent: true },
      { source: "/en/about", destination: "/en", permanent: true },
    ];
  },
  images: {
    remotePatterns: [
      {
        hostname: "xlrbnndmoofhuzmejjfa.supabase.co",
      },
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
    ],
  },
};

const withNextIntl = createNextIntlPlugin();

export default withNextIntl(nextConfig);
