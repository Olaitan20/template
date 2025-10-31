import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      {
        source: "/",
        destination: "/dnabygaza",
        permanent: false,
      },
    ];
  }
};

export default nextConfig;
